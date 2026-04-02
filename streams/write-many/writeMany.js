// USING 12 cores CPU. means 8% CPU usage = 1 CPU core

// ---------------------------- FILE SYSTEM SIMPLE WAY - Writting to a file ---------------------------

// // its fast because we are writing into file one time only but it will take a lot of memory and for large files it will break memory because we cannot put million of records in one variable(data) only
// const fs = require('fs');
// const data = [];
// console.time('writeMany');
// for (let i = 1; i <= 100000000; i++) data.push(i);
// fs.writeFileSync('text.txt', data.join(' '));
// console.timeEnd('writeMany');

// ----------------------------- FILE SYSTEM AND PROMISE - Writting to a file -------------------------------

// // Execution Time: 14s
// // CPU Usage: 17% on linux with 12 cores (each core contain 8% of CPU Usage) -- means cpu usage is more than 2 cores
// // Memory Usage: 38MB
// const fs = require('fs/promises');
// (async () => {
//   console.time('writeMany');
//   const fileHandle = await fs.open('test.txt', 'w');
//   for (let i = 1; i <= 1000000; i++) {
//     await fileHandle.write(` ${i} `);
//   }
//   fileHandle.close();
//   console.timeEnd('writeMany');
// })();

// --------------------------- FILE SYSTEM AND CALLBACK - Writting to a file ---------------------------------

// // Execution Time: 2s
// // CPU Usage: 8% (one core)
// // Memory Usage: 40MB
// const fs = require('fs');
// (async () => {
//   console.time('writeMany');
//   fs.open('test.txt', 'w', (err, fileDescriptior) => {
//     for (let i = 1; i <= 1000000; i++) {
//       const buff = Buffer.from(` ${i} `, 'utf-8');
//       fs.writeSync(fileDescriptior, buff);
//       // fs.write(fileDescriptior, buff, () => {}); // it will take 1.8s, 8% CPU and 1.1 GB memory
//     }
//     console.timeEnd('writeMany');
//   });
// })();

// ----------------------------------------------------------------------------------------------
// --------------------------- BASIC STREAM - Writting to a file --------------------------------

// // DON't DO IT THIS WAY!!!
// // Execution Time: 550ms
// // CPU Usage: 8% (1 core)
// // Memory Usage: 200MB
// const fs = require('fs/promises');
// (async () => {
//   console.time('writeMany');
//   const fileHandle = await fs.open('test.txt', 'w');

//   const stream = fileHandle.createWriteStream();

//   for (let i = 1; i <= 1000000; i++) {
//     const buff = Buffer.from(` ${i} `, 'utf-8');
//     stream.write(buff);
//   }

//   console.timeEnd('writeMany');
// })();

// ------------------------------------ Basic Stream and Draning Concept - Writing to a file -----------------------------------
// (async () => {
//   const fs = require('fs/promises');
//   const fileHandle = await fs.open('test.txt', 'w');

//   const stream = fileHandle.createWriteStream();
//   console.log(stream.writableHighWaterMark); // returns size of stream buffer - by default its 16kibs(16384 bytes)
//   console.log(stream.writableLength); // indicated how much of our buffer is filled (from 16kibs) -- this value should never be greater than stream.writableHighWaterMark

//   // 8 bits = 1 byte
//   // 1000 bytes = 1 kilebyte
//   // 1000 kilobytes = 1 megabyte
//   // 100 megabytes = 100000000 bytes

//   // 10 = 0x0a (hex)
//   // 0a = 0000 1010 (8 bits = 1 byte)

//   const buff = Buffer.alloc(16383, 10); // 16384 bytes = 16kibs (default size of buffer in a stream)
//   // 10 = 0x0a (hex) - which is equal to 1 byte (NOTE: each hexadecimal element is equal to 4 bits)
//   /**
//    * if below console returns true: means; it has some space left in its buffer (by default its size is 16kibs)
//    * if it returns false: means; all of its buffer space is filled
//    * -- we should not write to stream if its returning false. because in this case we will over pressure our stream.
//    */
//   console.log(stream.write(buff));
//   console.log(stream.write(Buffer.alloc(1, 's')));
//   console.log(stream.write(Buffer.alloc(1, 's')));
//   console.log(stream.writableLength);

//   stream.on('drain', () => {
//     // if buffer of our stream is completelly filled and then emptied, then this event will be called
//     console.log('we are now safe to write more!!!');
//   });
// })();

// ------------------------------------ Stream optimal way - Writing to a file -----------------------------------
// // Execution Time: 650ms
// // CPU Usage: 8% (1 core)
// // Memory Usage: 36MB
// // -- above stats is as per noOfWrites = 1000000
(async () => {
  const fs = require('fs/promises');
  const fileHandle = await fs.open('test.txt', 'w');

  console.time('writeMany');
  const stream = fileHandle.createWriteStream();

  let i = 0;
  const noOfWrites = 1000000;
  const writeMany = () => {
    while (i < noOfWrites) {
      const buff = Buffer.from(` ${i} `, 'utf-8');
      const allowMoreData = stream.write(buff);
      i++;
      if (i === noOfWrites) {
        // this is our last write
        stream.end(); // this will emit finish event
        return;
      }

      if (!allowMoreData) {
        // If this check is called, it means our stream is full.
        // this statement will call drain event.

        break;
      }
    }
  };

  // resume our loop, once our stream's internal buffer is empty
  stream.on('drain', () => {
    writeMany();
  });

  stream.on('finish', () => {
    console.timeEnd('writeMany');
    fileHandle.close(); // it will emit close event
  });

  stream.on('close', () => {
    console.log('Stream Closed!!!');
  });

  writeMany();
})();
