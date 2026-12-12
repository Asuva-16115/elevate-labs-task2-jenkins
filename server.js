const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Welcome to Elevate Labs!</h1>
        <p>My first DevOps CI/CD application.</p>
        <p>Successfully running with Node.js.</p>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});