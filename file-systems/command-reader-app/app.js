const fs = require('node:fs/promises');

(async () => {
  try {
    const commandFileHandler = await fs.open('./command.txt', 'r');

    // NOTE: All filehandler object are Event Emitters.
    commandFileHandler.on('change', async () => {
      // Get the size of our file
      const fileSize = (await commandFileHandler.stat()).size;
      // allocate buffer with the size of file
      const buff = Buffer.alloc(fileSize); // buffer with zero values
      // the location at which we want to start filling our buffer
      const offset = 0;
      // how many bytes we want to read
      const length = buff.byteLength;
      // the position that we want to start reading the file from
      const position = 0;

      // we want to read the whole content (from beginning to the end)
      const content = await commandFileHandler.read(
        buff,
        offset,
        length,
        position
      );

      // buff and content both are same
      console.log('content', buff.toString('utf-8'));
    });

    const watcher = fs.watch('./command.txt');

    // watcher...
    for await (const event of watcher) {
      if (event.eventType === 'change') {
        commandFileHandler.emit('change');

        // // Get the size of our file
        // const fileSize = (await commandFileHandler.stat()).size;
        // // allocate buffer with the size of file
        // const buff = Buffer.alloc(fileSize); // buffer with zero values
        // // the location at which we want to start filling our buffer
        // const offset = 0;
        // // how many bytes we want to read
        // const length = buff.byteLength;
        // // the position that we want to start reading the file from
        // const position = 0;

        // // we want to read the whole content (from beginning to the end)
        // const content = await commandFileHandler.read(
        //   buff,
        //   offset,
        //   length,
        //   position
        // );
        // console.log('content', content);
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') return;
    throw err;
  }
})();
