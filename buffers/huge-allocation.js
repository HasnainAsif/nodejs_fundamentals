const { Buffer, constants } = require('buffer');

const b = Buffer.alloc(1e9); // 1 000 000 000 bytes (1GB)

setInterval(() => {
  //   for (let i = 0; i < b.length; i++) {
  //     // b.length is size of buffer in bytes
  //     b[i] = 0x22;
  //   }

  b.fill(0x22); // its faster than for loop
}, 5000);

console.log(constants.MAX_LENGTH); // default maximum buffer storage length is 4 GiB
