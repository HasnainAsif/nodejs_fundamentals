const net = require('net');
const readline = require('readline/promises'); // for command line applications - read oneline at a time of a stream

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const clearLine = (dir) => {
  return new Promise((resolve, reject) => {
    process.stdout.clearLine(dir, () => {
      resolve();
    });
  });
};
const moveCursor = (dx, dy) => {
  return new Promise((resolve, reject) => {
    process.stdout.moveCursor(dx, dy, () => {
      resolve();
    });
  });
};

let id = '';

// Client will get a random port number automatically from IANA port numbers, So that it could connect to a server
const socket = net.createConnection(
  { host: '127.0.0.1', port: 3008 },
  async () => {
    console.log('connected to server!!!');

    const ask = async () => {
      const message = await rl.question('Enter a message > ');

      await moveCursor(0, -1); // move the cursor on terminal; one line up
      await clearLine(0); // clear the current line of terminal that the cursor is in

      socket.write(`${id}-message-${message}`); // send message to server
    };

    ask(); // run first time upon connection

    socket.on('data', async (data) => {
      console.log(); // log an empty line
      await moveCursor(0, -1);
      await clearLine(0);

      if (data.toString('utf-8').substring(0, 2) === 'id') {
        // When we are getting the id...

        id = data.toString('utf-8').substring(3); // all data from 3rd character to end
        console.log(`Your id is ${id}!!!\n`);
      } else {
        // When we are getting the message...

        console.log(data.toString('utf-8'));
      }

      ask();
    });
  }
);

socket.on('end', () => {
  console.log('connection was ended');
});
