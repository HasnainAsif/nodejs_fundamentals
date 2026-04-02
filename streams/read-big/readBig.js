// // ----------------------- READING A VERY LARGE FILE AND WRITING INTO ANOTHER FILE OPTIMALLY ----------------------
// const fs = require('fs/promises');
// (async () => {
//   const fileHandleRead = await fs.open('test-gigantic.txt', 'r');
//   const fileHandleWrite = await fs.open('dest.txt', 'w');

//   const streamRead = fileHandleRead.createReadStream({
//     highWaterMark: 64 * 1024, // optional param - default chunk size is also 64kibs = 64 * 1024 bytes
//   });
//   //   console.log(stream.readableHighWaterMark); // returns size of stream buffer - by default its 64kibs(65536 bytes)

//   const streamWrite = fileHandleWrite.createWriteStream();

//   streamRead.on('data', (chunk) => {
//     const isBuffHasSomeSpace = streamWrite.write(chunk);

//     if (!isBuffHasSomeSpace) {
//       // if write stream, buffer size is completely filled, we are pausing readable stream and letting writable stream to drained out
//       streamRead.pause();
//     }
//   });

//   streamWrite.on('drain', () => {
//     streamRead.resume();
//   });

//   streamRead.on('end', () => {
//     console.log('Read stream has ended!!!');
//   });
// })();

// ----------------------- READING A VERY LARGE FILE AND WRITING ONLY EVEN NUMBERS INTO ANOTHER FILE OPTIMALLY ----------------------
// const fs = require('fs/promises');
// (async () => {
//   console.time('readBig');
//   const fileHandleRead = await fs.open('test-small.txt', 'r');
//   const fileHandleWrite = await fs.open('dest.txt', 'w');

//   const streamRead = fileHandleRead.createReadStream({
//     highWaterMark: 64 * 1024, // optional param - default chunk size is also 64kibs = 64 * 1024 bytes
//   });
//   //   console.log(stream.readableHighWaterMark); // returns size of stream buffer - by default its 64kibs(65536 bytes)

//   const streamWrite = fileHandleWrite.createWriteStream();

//   let split = '';

//   streamRead.on('data', (chunk) => {
//     const numbers = chunk.toString('utf-8').split('  ');

//     /** SPLITTING ISSUE
//      * Sometimes last number and first number of chunk are not as per expectation. Because Chunk read byte size is completed and fews bytes left to complete original number and remaining bytes comes into next chunk
//      * e.g; Suppose last element of our 1st chunk is 45235 ==> each number(character) represents 1 byte as per utf-8 format
//      * its possible that, after getting 452 in last element of our 1st chunk; our read buffer is filled. Hence, 35 is left; which will now come into 1st element of 2nd chunk.
//      * In this case, we need to add last element of 1st chunk with 1st element of 2nd chunk to complete our number.

//      */

//     // check if 1st number is correct;
//     // Decrement 2nd number by one. and if 1st number is not equal to this number then it means 1st number is not correct and it need to be merged with last number of previous chunk
//     if (Number(numbers[0]) !== Number(numbers[1] - 1)) {
//       // This check will never work for 1st chunk

//       if (split) {
//         numbers[0] = split + numbers[0];
//       }
//     }

//     // To check if last element of chunk is correct a number or not. We will add 1 to second last element. if its equal to last element then it means last element of 1st chunk is correct and Hence, first element of 2nd chunk is also correct.
//     const secondLastNoIncrement = Number(numbers[numbers.length - 2]) + 1; // get second last number. adding 1 to that number should be equal to last number
//     const lastNo = Number(numbers[numbers.length - 1]);
//     if (secondLastNoIncrement !== lastNo) {
//       // this check will work if last element of chunk is incorrect
//       // This check will never work for last element of last chunk because no new chunk is coming and hence no bytes are going to split for next chunk

//       split = numbers.pop(); // delete last element
//     }

//     numbers.forEach((number) => {
//       let n = Number(number);

//       if (n % 2 === 0) {
//         const isBuffHasSomeSpace = streamWrite.write(' ' + n + ' ');
//         if (!isBuffHasSomeSpace) {
//           // if write stream, buffer size is completely filled, we are pausing readable stream and letting writable stream to drained out
//           streamRead.pause();
//         }
//       }
//     });
//   });

//   streamWrite.on('drain', () => {
//     streamRead.resume();
//   });

//   streamRead.on('end', () => {
//     console.timeEnd('readBig');
//     console.log('Read stream has ended!!!');
//   });
// })();

// ---------------------------------- PIPES - READING FROM AND WRITING INTO A FILE -------------------------------------------
// all of the pausing and resuming read stream, all of the draining of writable stream will automatically be handled
const fs = require('fs/promises');
const { pipeline } = require('stream');
(async () => {
  console.time('pipeWrite');
  const srcFile = await fs.open('test-big.txt', 'r');
  const destFile = await fs.open('test-dest.txt', 'w');

  const readStream = srcFile.createReadStream();
  const writeStream = destFile.createWriteStream();

  // readStream.pipe(writeStream);
  // readStream.on('end', () => {
  //   // it will work, when writting ends on pipes
  //   console.timeEnd('pipeWrite');
  // });

  // ----------------------- BETTER WAY
  /**
   * If any error occured, it will automatically destroy stream and help us managing memory leakages
   * For simple pipe solution(above solution), we need to handle errors and destroy streams by ourselves
   */
  pipeline(readStream, writeStream, (err) => {
    console.log(err);
    console.timeEnd('pipeWrite');
  });
})();

// ---------------------------------- PIPE - UNPIPE -------------------------------------------
// // all of the pausing and resuming read stream, all of the draining of writable stream will automatically be handled
// const fs = require('fs/promises');
// (async () => {
//   console.time('pipeWrite');
//   const srcFile = await fs.open('test-big.txt', 'r');
//   const destFile = await fs.open('test-dest.txt', 'w');

//   const readStream = srcFile.createReadStream();
//   const writeStream = destFile.createWriteStream();

//   console.log(readStream.readableFlowing); // null - when not reading anything from readable stream

//   readStream.pipe(writeStream);

//   console.log(readStream.readableFlowing); // true - when reading data from readable stream

//   readStream.unpipe(writeStream);

//   console.log(readStream.readableFlowing); // false - when readstream is in pause state - unpipe makes readable stream in pause state

//   readStream.pipe(writeStream); // stream continued again

//   console.log(readStream.readableFlowing); // true - because reading data from readable stream is resumed

//   readStream.on('end', () => {
//     // it will work, when writting ends on pipes
//     console.timeEnd('pipeWrite');
//   });
// })();
