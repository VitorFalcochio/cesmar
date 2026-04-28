const { createClient } = require('@supabase/supabase-js');

const rateLimitMap = new Map();
const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(ip) {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    if (!entry || now > entry.resetAt) {
        rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return true;
    }
    if (entry.count >= RATE_LIMIT_MAX) return false;
    entry.count++;
    return true;
}

function normalizeOrderPayload(payload) {
    if (!payload || typeof payload !== 'object') throw new Error('Corpo da requisição inválido.');

    const customer = payload.customer || {};
    const items = Array.isArray(payload.items) ? payload.items : [];
    const payment = String(payload.payment || '').trim();
    const notes = String(payload.notes || '').trim();
    const name = String(customer.name || '').trim();
    const phone = String(customer.phone || '').trim();
    const address = String(customer.address || '').trim();

    if (!name || !phone || !address) throw new Error('Nome, telefone e endereço são obrigatórios.');
    if (!items.length) throw new Error('O pedido precisa ter pelo menos um item.');

    const normalizedItems = items.map((item, index) => {
        const id = Number(item.id);
        const itemName = String(item.name || '').trim();
        const qty = Number(item.qty);
        const price = Number(item.price);
        if (!itemName || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) {
            throw new Error(`Item do pedido inválido na posição ${index + 1}.`);
        }
        return { id: Number.isFinite(id) ? id : null, name: itemName, qty, price, subtotal: Number((qty * price).toFixed(2)) };
    });

    const total = Number(normalizedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2));
    return { customer: { name, phone, address }, payment, notes, items: normalizedItems, total };
}

function mapRow(row) {
    return {
        id: row.id,
        orderNumber: row.order_number,
        status: row.status,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        customer: {
            name: row.customer_name,
            phone: row.customer_phone,
            address: row.customer_address
        },
        payment: row.payment,
        notes: row.notes,
        items: row.items,
        total: row.total
    };
}

async function readOrders(supabase) {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map(mapRow);
}

async function createOrder(supabase, orderData) {
    const { customer, payment, notes, items, total } = orderData;
    const { data, error } = await supabase
        .from('orders')
        .insert({
            customer_name: customer.name,
            customer_phone: customer.phone,
            customer_address: customer.address,
            payment,
            notes,
            items,
            total
        })
        .select()
        .single();
    if (error) throw error;
    return mapRow(data);
}

module.exports = async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(204).end();
    }

    const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SECRET_KEY
    );

    if (req.method === 'GET') {
        try {
            const orders = await readOrders(supabase);
            return res.status(200).json({ orders });
        } catch (err) {
            console.error('Erro ao buscar pedidos:', err.message);
            return res.status(500).json({ message: 'Erro ao buscar pedidos.' });
        }
    }

    if (req.method === 'POST') {
        const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
        if (!checkRateLimit(ip)) {
            return res.status(429).json({ message: 'Muitas requisições. Tente novamente em alguns minutos.' });
        }
        try {
            const normalizedOrder = normalizeOrderPayload(req.body);
            const order = await createOrder(supabase, normalizedOrder);
            return res.status(201).json({ message: 'Pedido criado com sucesso.', order });
        } catch (err) {
            console.error('Erro ao criar pedido:', err.message);
            const status = /obrigatório|inválido/i.test(err.message) ? 400 : 500;
            return res.status(status).json({ message: err.message || 'Não foi possível criar o pedido.' });
        }
    }

    return res.status(405).json({ message: 'Método não permitido.' });
};
