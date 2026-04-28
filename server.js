require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const { createClient } = require('@supabase/supabase-js');

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = __dirname;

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

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end(body);
}

function sendText(res, statusCode, message) {
    res.writeHead(statusCode, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Length': Buffer.byteLength(message),
        'Access-Control-Allow-Origin': '*'
    });
    res.end(message);
}

function normalizeOrderPayload(payload) {
    if (!payload || typeof payload !== 'object') {
        throw new Error('Corpo da requisição inválido.');
    }

    const customer = payload.customer || {};
    const items = Array.isArray(payload.items) ? payload.items : [];
    const payment = String(payload.payment || '').trim();
    const notes = String(payload.notes || '').trim();

    const name = String(customer.name || '').trim();
    const phone = String(customer.phone || '').trim();
    const address = String(customer.address || '').trim();

    if (!name || !phone || !address) {
        throw new Error('Nome, telefone e endereço são obrigatórios.');
    }

    if (!items.length) {
        throw new Error('O pedido precisa ter pelo menos um item.');
    }

    const normalizedItems = items.map((item, index) => {
        const id = Number(item.id);
        const itemName = String(item.name || '').trim();
        const qty = Number(item.qty);
        const price = Number(item.price);

        if (!itemName || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) {
            throw new Error(`Item do pedido inválido na posição ${index + 1}.`);
        }

        return {
            id: Number.isFinite(id) ? id : null,
            name: itemName,
            qty,
            price,
            subtotal: Number((qty * price).toFixed(2))
        };
    });

    const total = Number(
        normalizedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2)
    );

    return {
        customer: { name, phone, address },
        payment,
        notes,
        items: normalizedItems,
        total
    };
}

async function readOrders() {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(row => ({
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
    }));
}

async function createOrder(orderData) {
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

    return {
        id: data.id,
        orderNumber: data.order_number,
        status: data.status,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        customer: {
            name: data.customer_name,
            phone: data.customer_phone,
            address: data.customer_address
        },
        payment: data.payment,
        notes: data.notes,
        items: data.items,
        total: data.total
    };
}

async function readRequestBody(req) {
    const chunks = [];

    for await (const chunk of req) {
        chunks.push(chunk);
    }

    const raw = Buffer.concat(chunks).toString('utf8');
    if (!raw) return {};

    try {
        return JSON.parse(raw);
    } catch {
        throw new Error('JSON inválido.');
    }
}

function resolveStaticPath(urlPathname) {
    const cleanPath = urlPathname === '/' ? '/index.html' : urlPathname;
    const decodedPath = decodeURIComponent(cleanPath);
    const filePath = path.normalize(path.join(ROOT_DIR, decodedPath));

    if (!filePath.startsWith(ROOT_DIR)) {
        return null;
    }

    return filePath;
}

function serveStaticFile(res, urlPathname) {
    const filePath = resolveStaticPath(urlPathname);
    if (!filePath) {
        sendText(res, 403, 'Acesso negado.');
        return;
    }

    fs.readFile(filePath, (error, file) => {
        if (error) {
            if (error.code === 'ENOENT') {
                sendText(res, 404, 'Arquivo não encontrado.');
                return;
            }
            sendText(res, 500, 'Erro ao carregar arquivo.');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
        });
        res.end(file);
    });
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }

    if (req.method === 'GET' && url.pathname === '/api/health') {
        sendJson(res, 200, { ok: true, service: 'cesmar-api' });
        return;
    }

    if (req.method === 'GET' && url.pathname === '/api/orders') {
        try {
            const orders = await readOrders();
            sendJson(res, 200, { orders });
        } catch (error) {
            console.error('Erro ao buscar pedidos:', error.message);
            sendJson(res, 500, { message: 'Erro ao buscar pedidos.' });
        }
        return;
    }

    if (req.method === 'POST' && url.pathname === '/api/orders') {
        const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress;
        if (!checkRateLimit(ip)) {
            sendJson(res, 429, { message: 'Muitas requisições. Tente novamente em alguns minutos.' });
            return;
        }
        try {
            const payload = await readRequestBody(req);
            const normalizedOrder = normalizeOrderPayload(payload);
            const order = await createOrder(normalizedOrder);
            sendJson(res, 201, {
                message: 'Pedido criado com sucesso.',
                order
            });
        } catch (error) {
            console.error('Erro ao criar pedido:', error.message);
            const status = error.message.includes('obrigatório') || error.message.includes('inválido') ? 400 : 500;
            sendJson(res, status, {
                message: error.message || 'Não foi possível criar o pedido.'
            });
        }
        return;
    }

    if (req.method === 'GET') {
        serveStaticFile(res, url.pathname);
        return;
    }

    sendJson(res, 404, { message: 'Rota não encontrada.' });
});

server.listen(PORT, () => {
    console.log(`Cesmar disponível em http://localhost:${PORT}`);
    console.log(`Supabase: ${process.env.SUPABASE_URL}`);
});
