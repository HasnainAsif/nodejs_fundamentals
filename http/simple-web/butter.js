const fs = require('node:fs/promises');
const http = require('http');

class Butter {
  constructor() {
    this.server = http.createServer();
    /**
     * {
     *   "get/": () => {},
     *   "post/upload": () => {}
     * }
     */
    this.routes = {};

    this.server.on('request', (req, res) => {
      //   console.log('A new request came in');

      // send a file back to the client
      res.sendFile = async (path, mimeType) => {
        const fileHandle = await fs.open(`${path}`, 'r');
        const fileStream = fileHandle.createReadStream();

        res.setHeader('Content-Type', mimeType);

        fileStream.pipe(res);
      };

      // set the status code of the response
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };

      // send a json data back to the client (for small json data, less than highWaterMark value)
      res.json = (data) => {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data));
      };

      // if the routes object does not have a key of req.method + req.url, return 404
      if (!this.routes[req.method.toLowerCase() + req.url]) {
        return res
          .status(404)
          .json({ error: `Cannot ${req.method} ${req.url}` });
      }

      this.routes[req.method.toLowerCase() + req.url](req, res);
    });
  }

  // registering route
  route(method, path, cb) {
    this.routes[method + path] = cb;
  }

  listen = (port, cb) => {
    this.server.listen(port, () => {
      cb();
    });
  };
}

module.exports = Butter;
