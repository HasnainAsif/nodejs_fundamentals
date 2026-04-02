const { Buffer } = require('buffer');

const buffer = Buffer.alloc(10000, 0); // allocate 10000 bytes to buffer and if value is not specified, 0 is allocated

const unsafeBuffer = Buffer.allocUnsafe(10000); // it leaves some security loop holes but its faster than alloc.
// If we wanna use reserved nodejs buffer space then it should be less than (Buffer.poolSize >>> 1)
// allocUnsafe contain some buffer element values even we didn't specify any value

// for (let i = 0; i < unsafeBuffer.length; i++) {
//   if (unsafeBuffer[i] !== 0) {
//     console.log(
//       `element at position ${i} has value ${unsafeBuffer[i].toString(2)}` // return data in base 2 (binary numbers)
//     );
//   }
// }

// console.log('bufspace', console.log(Buffer.poolSize >>> 1)); // this formula is same as Math.floor(Buffer.poolSize / 2)

const slowUnsafeBuffer = Buffer.allocUnsafeSlow(10000); // its same as allocUnsafe but it will not use nodejs reserved space for buffer in any case

//// OTHER WAYS TO ALLOCATED BUFFER
// Buffer.from();
// Buffer.concat();
