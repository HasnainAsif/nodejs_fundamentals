const Butter = require('./butter');

const server = new Butter();

server.route('get', '/', (req, res) => {
  res.sendFile('./public/index.html', 'text/html');
});

server.route('get', '/styles.css', (req, res) => {
  res.sendFile('./public/style.css', 'text/css');
});

server.route('get', '/scripts.js', (req, res) => {
  res.sendFile('./public/script.js', 'text/javascript');
});

server.route('post', '/login', (req, res) => {
  res.status(400).json({ message: 'Back login info' });
});

server.listen(8000, () => {
  console.log(`Server running on http://localhost:8000`);
});
