const http = require('node:http');

const fs = require('fs/promises');

const server = http.createServer();

// request is a readable stream
server.on('request', (request, response) => {
  // console.log('----- METHOD ------', request.method);
  // console.log('----- URL ------', request.url);
  // console.log('----- HEADERS ------', request.headers);

  const name = request.headers.name;

  let data = '';
  request.on('data', (chunk) => {
    data = chunk.toString('utf-8');
  });

  request.on('end', async () => {
    // data = JSON.parse(data);
    // console.log(data);
    // console.log(name);

    // response.writeHead(200, { 'Content-Type': 'application/json' });

    const fileHandleRead = await fs.open('test.txt', 'r');
    const streamRead = fileHandleRead.createReadStream();

    streamRead.pipe(response);

    console.log(streamRead.readableFlowing); // true - when reading data from readable stream

    // setTimeout(() => {
    //   streamRead.unpipe(response);
    // }, 3000);

    // console.log(streamRead.readableFlowing);

    // response.end('asd');

    streamRead.on('end', () => {
      // it will work, when writting ends on pipes
      console.log('end reading');
    });
  });
});

server.listen(8000, () => {
  console.log(`Server listening on http://localhost:8000`);
});
