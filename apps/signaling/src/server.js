const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
io.on('connection', (socket) => {
  socket.emit('online_count', { count: io.engine.clientsCount });
  socket.on('join_queue', (payload) => io.emit('queue_position', { position: 1, eta: 10, userId: payload.userId }));
});
httpServer.listen(4001, () => console.log('signaling on :4001'));
