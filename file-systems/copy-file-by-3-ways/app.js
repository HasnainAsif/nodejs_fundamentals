// --------------------- Promise API --------------------
//// 99% of time, this approach is used
// const fs = require('fs/promises');

// (async () => {
//   try {
//     await fs.copyFile('file.txt', 'copied-promise.txt');
//   } catch (error) {
//     console.log('error', error);
//   }
// })();

// -------------------- Callback API ------------------
//// only use, when performance matters alot
// const fs = require('fs');

// fs.copyFile('file.txt', 'copied-callback.txt', (error) => {
//   if (error) console.log('error', error);
// });

// -------------------- Synchronous API ---------------------
//// Its blocks main thread and nothing will be executed on current node instance
const fs = require('fs');

fs.copyFileSync('file.txt', 'copied-sync.txt'); // no error handling here. if error occurs, node instance will crash and application will close
