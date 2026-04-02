const dgram = require('dgram');

const receiverServer = dgram.createSocket('udp4');

receiverServer.on('message', (msg, remoteInfo) => {
  console.log(
    `Server got: ${msg} from ${remoteInfo.address}:${remoteInfo.port}`
  );
});

receiverServer.bind({ address: '127.0.0.1', port: 8000 });

receiverServer.on('listening', () => {
  const address = receiverServer.address();
  console.log(`server listening ${address.address}:${address.port}`);
});
