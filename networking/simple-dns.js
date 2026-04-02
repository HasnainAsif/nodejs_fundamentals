const dns = require('dns/promises');

(async () => {
  const result = await dns.lookup('www.google.com'); // returns Ip address
  console.log(result);
})();
