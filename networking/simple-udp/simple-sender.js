const dgram = require('dgram');

const senderServer = dgram.createSocket({
  type: 'udp4',
  sendBufferSize: 20000,
});

// max size of sending segment(packet) is 9216 bytes
senderServer.send('This is a string', 8000, '127.0.0.1', (error, bytes) => {
  if (error) console.log('error:' + error);
  console.log(bytes);
});
