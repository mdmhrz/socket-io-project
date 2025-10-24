const express = require('express');
const app = express();
const port = 3000;
const http = require('http');
const expressServer = http.createServer(app);


const { Server } = require('socket.io')
const io = new Server(expressServer);

io.on('connection', (socket) => {
    console.log('a user connected');

    setTimeout(() => {
        socket.send('Hello from server after 5 seconds!');
    }, 5000);




    socket.on('disconnect', () => {
        console.log('user disconnected');
    });
});



app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

expressServer.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});