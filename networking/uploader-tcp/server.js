const net = require('net');

const server = net.createServer(() => {});

server.listen(5050, '::1', () => {
  console.log(`Uploader server opened on`, server.address());
});
