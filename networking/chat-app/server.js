const net = require('net');

const server = net.createServer();

// an array of client sockets
const clients = [];

// sockets are duplex streams. because it can read and write using socket.on('data', () => {}) and socket.write
server.on('connection', (socket) => {
  // above socket argument is same as of client socket - its a client connection
  // each client will have different socket in server

  console.log('a new connection from client!!!');

  const clientId = clients.length + 1;

  // broadcasting a message to everyone, when someone joins chat room
  clients.map(({ id, socket: s }) => {
    s.write(`User ${clientId}: joined!!!`);
  });

  socket.write(`id-${clientId}`); // it will send data to client, who is just connected

  clients.push({ id: clientId.toString(), socket }); // Whenever a new connection occurs, append it to clients array -- its going to be used like io.broadcast (socket library)

  socket.on('data', (data) => {
    // socket.write(data); // it will send data to only that client, which sent this data

    const dataString = data.toString('utf-8');
    const dataSenderId = dataString.substring(0, dataString.indexOf('-'));
    const message = dataString.substring(dataString.indexOf('-message-') + 9);

    clients.map(({ id, socket: s }) => {
      // sending data to all connected clients
      s.write(`> User ${dataSenderId}: ${message}`);
    });
  });

  // broadcasting a message to everyone, when someone leaves chat room
  socket.on('end', () => {
    clients.map(({ id, socket: s }) => {
      s.write(`User ${clientId}: left!!!`);
    });
  });
});

server.listen(3008, '127.0.0.1', () => {
  console.log('opened server on', server.address());
});
