const { createServer } = require('http');
const staticHandler = require('serve-handler');
const WebSocket = require('ws');

const server = createServer((req, res) => {
    return staticHandler(req, res, { public: 'public' });
});

const wss = new WebSocket.Server({ server });

wss.on('connection', (client) => {
    console.log('Client connected!');
    client.on('message', (msg) => {
        console.log(`Message: ${msg}`);
        broadcast(msg);
    });
});

function broadcast(msg) {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(msg);
        }
    });
}

server.listen(process.env.PORT || 8080, () => {
    console.log(`Server listening at port ${process.env.PORT || 8080}`);
});
