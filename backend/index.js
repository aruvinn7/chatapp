const express = require('express');
     const http = require('http');
     const { Server } = require('socket.io');
     const cors = require('cors');

     const app = express();
     const server = http.createServer(app);
     const io = new Server(server, {
       cors: {
         origin: 'http://localhost:5173', // Frontend URL
         methods: ['GET', 'POST'],
       },
     });

     app.use(cors());

     io.on('connection', (socket) => {
       console.log('A user connected:', socket.id);

       socket.on('chat message', (msg) => {
         io.emit('chat message', msg); // Broadcast pesan ke semua klien
       });

       socket.on('disconnect', () => {
         console.log('User disconnected:', socket.id);
       });
     });

     server.listen(4000, () => {
       console.log('Server running on http://localhost:4000');
     });