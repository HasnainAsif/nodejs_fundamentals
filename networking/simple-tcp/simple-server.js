// net module is used to build TCP applications
const net = require('net'); // http is built on top of net module - net module is lowest level networking module

// Creating TCP server
const server = net.createServer((socket) => {
  socket.on('data', (data) => {
    console.log(data.toString('utf-8'));
  });
});

// '127.0.0.1' ==> loopback address --> localhost
server.listen(3099, '127.0.0.1', () => {
  console.log('Opened server on', server.address());
});
