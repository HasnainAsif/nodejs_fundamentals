const http = require('node:http');

const agent = new http.Agent({ keepAlive: true }); // make or destroy as many tcp connections with server, as we want to
// If we send another requests on different methods and paths, but agent is same on http.request, then there is no need to create no TCP connection. TCP connection will only be created for 1st request. becasue "keepAlive" is true while creating agent.

// // send a request to a server
// // this request is a duplex stream. We can send data to server and could read response sent by server
// const request = http.request({
//   agent: agent, // if we donot specify agent, nodejs will automatically create one and use it.
//   hostname: 'localhost',
//   port: '8000',
//   method: 'POST',
//   path: '/create-post',
//   headers: {
//     'Content-Type': 'application/json',
//     // 'Content-Length': Buffer.byteLength(
//     //   JSON.stringify({ message: 'Are you still there!' }),
//     //   'utf-8'
//     // ), // Use this if we are sured about content lenth. If we use this header, there is no need to use request.end to end a request
//     // "transfer-encoding": "chuned", Its used when we don't know length of our body. Its opposite to 'Content-Length'. request.end is required to end request
//   },
// });

// // This event is emitted only once
// request.on('response', (response) => {
//   //
// });

// request.write(JSON.stringify({ message: 'Assalam-O-Alaikum!!!' }));
// request.write(JSON.stringify({ message: 'How are you doing!' }));
// request.write(JSON.stringify({ message: 'Are you still there!' }));

// request.end(JSON.stringify({ message: 'Last message!' })); // it mentioned we are done writing

// -----------------------------------------------------
const request = http.request({
  agent: agent, // if we donot specify agent, nodejs will automatically create one and use it.
  hostname: 'localhost',
  port: '8000',
  method: 'POST',
  path: '/create-post',
  headers: {
    'Content-Type': 'application/json',
    name: 'Joe',
  },
});

// This event is emitted only once
request.on('response', (response) => {
  console.log('----- STATUS ------', response.statusCode);
  console.log('----- HEADERS ------', response.headers);
  console.log('----- BODY ------');
  response.on('data', (chunk) => {
    console.log(chunk.toString('utf-8'));
  });
  response.on('end', (chunk) => {
    console.log(`No more data in response`);
  });
});

request.write(
  JSON.stringify({ title: 'Post title!!!', body: 'Last message!' })
);

request.end();
