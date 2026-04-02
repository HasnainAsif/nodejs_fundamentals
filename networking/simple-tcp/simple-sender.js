const net = require('net');

// Creating client and connecting it with a server by providing host and port of server
const socket = net.createConnection({ host: '127.0.0.1', port: 3099 }, () => {
  const buff = Buffer.alloc(2);
  buff[0] = 57;
  buff[1] = 94;

  socket.write(buff); // we can write buffer/strings etc
});
