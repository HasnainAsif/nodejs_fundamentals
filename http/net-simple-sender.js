const net = require('net');

// Creating client and connecting it with a server by providing host and port of server
const socket = net.createConnection({ host: 'localhost', port: 8000 }, () => {
  const head = Buffer.from(
    '504f5354202f6372656174652d706f737420485454502f312e310d0a436f6e74656e742d547970653a206170706c69636174696f6e2f6a736f6e0d0a6e616d653a204a6f650d0a486f73743a206c6f63616c686f73743a383030300d0a436f6e6e656374696f6e3a206b6565702d616c6976650d0a5472616e736665722d456e636f64696e673a206368756e6b65640d0a0d0a', // got from wireshark
    'hex'
  ); // got from wireshark

  const bridge = Buffer.from('33300d0a', 'hex');

  const body = Buffer.from(
    '7b227469746c65223a22506f7374207469746c65212121222c22626f6479223a224c617374206d65737361676521227d', // got from wireshark
    'hex'
  );

  socket.write(Buffer.concat([head, bridge, body]));
});

socket.on('data', (chunk) => {
  console.log(`Response received: `);
  console.log(chunk.toString('utf-8'));

  socket.end(); // close TCP connection
});

socket.on('end', () => {
  console.log('Connection closed');

  // socket.destroy(); // destroy TCP connection
});
