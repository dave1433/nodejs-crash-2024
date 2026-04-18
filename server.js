import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import url from 'url';

const PORT = process.env.PORT;

//Get current path

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename, __dirname);

const server = http.createServer(async(req, res) => {

    try{
        // Check if GET
        if (req.method === 'GET') {
            let filePath;
          if (req.url === '/') {
            filePath = path.join(__dirname, 'public', 'index.html');
          } else if (req.url === '/about') {
            filePath = path.join(__dirname, 'public', 'about.html');
          } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found');
            return;
          }

          const data = await fs.readFile(filePath);
          res.setHeader('Content-Type', 'text/html');
          res.write(data);
          res.end();

        } else {
          res.writeHead(405, { 'Content-Type': 'text/plain' });
          res.end('Method Not Allowed');
        }
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
 });