const http = require('node:http');
const fs = require('node:fs/promises');

const server = http.createServer();

// request is a readable stream
server.on('request', async (request, response) => {
  if (request.url === '/' && request.method === 'GET') {
    response.setHeader('Content-Type', 'text/html');

    const fileHandle = await fs.open('./public/index.html', 'r');
    const fileStream = fileHandle.createReadStream();

    fileStream.pipe(response); // response is a writable stream and draining is handled automatically by pipe
  }

  if (request.url === '/styles.css' && request.method === 'GET') {
    response.setHeader('Content-Type', 'text/css');

    const fileHandle = await fs.open('./public/style.css', 'r');
    const fileStream = fileHandle.createReadStream();

    fileStream.pipe(response);
  }
  if (request.url === '/scripts.js' && request.method === 'GET') {
    response.setHeader('Content-Type', 'text/javascript');

    const fileHandle = await fs.open('./public/script.js', 'r');
    const fileStream = fileHandle.createReadStream();

    fileStream.pipe(response);
  }

  if (request.url === '/login' && request.method === 'POST') {
    response.setHeader('Content-Type', 'application/json');
    response.statusCode = 200;

    const body = {
      message: 'Logged In',
    };

    response.end(JSON.stringify(body));
  }

  if (request.url === '/user' && request.method === 'PUT') {
    response.setHeader('Content-Type', 'application/json');
    response.statusCode = 200;

    const body = {
      message: 'Updated your info',
    };

    response.end(JSON.stringify(body));
  }

  // Upload Route

  if (request.url === '/upload' && request.method === 'PUT') {
    const fileHandle = await fs.open('./storage/image.png', 'w');
    const fileStream = fileHandle.createWriteStream();

    request.pipe(fileStream); // request is a readable stream

    response.setHeader('Content-Type', 'application/json');
    request.on('end', () => {
      // upon reading all content from file, this event will be called
      response.end(JSON.stringify({ message: 'File Uploaded...' }));
    });
  }
});

server.listen(8000, () => {
  console.log(`Server listening on http://localhost:8000`);
});
