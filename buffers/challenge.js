//  0100 1000 0110 1001 0010 0001

const { Buffer } = require('buffer');

const myBuf = Buffer.alloc(3); // need to save 24 bits. 24 / 8 = 3 bytes

myBuf[0] = 0x48;
myBuf[1] = 0x69;
myBuf[2] = 0x21;

console.log('myBuf', myBuf);
console.log('myBuf', myBuf.toString('utf-8'));
