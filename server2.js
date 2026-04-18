import {createServer} from 'http';
const PORT = process.env.PORT;

const users = [
   {id: 1, name: 'Alice Doe'},
   {id: 2, name: 'Bob Doe'},
   {id: 3, name: 'Charlie Doe'}
];

//Logger middleware
const logger = (req, res, next ) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

//JSON Middleware
const jsonMiddleware = (req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  next();
}

//Route handler for GET /api/users
const getUsers =(req, res) => {
   res.write(JSON.stringify(users));
   res.end();
};

//Route handler for GET /api/users/:id
const getUserById = (req, res) => {
   const id = req.url.split('/')[3];
   const user = users.find(user => user.id === parseInt(id));

   if(user){
       res.write(JSON.stringify({user}));
     } else {
        res.statusCode = 404;
        res.write(JSON.stringify({message: 'User Not Found'}));
     }
    res.end();
}

//Not Found Handler
const notFoundHandler = (req, res) => {
   res.statusCode = 404;
   res.write(JSON.stringify({message: 'Route Not Found'}));
   res.end();
}

//Router handler for POST /api/users
const createUser = (req, res) => {
   let body = '';
   //Listen for data
   req.on('data', (chunk) => {
      body += chunk.toString();
   });

   req.on('end', () => {
      const newUser =JSON.parse(body);
      users.push(newUser);
      res.statusCode = 201;
      res.write(JSON.stringify(newUser));
      res.end();
   });
};

const server = createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            if(req.url === '/api/users' && req.method === 'GET'){
               getUsers(req, res);
            } else if(req.url.match(/^\/api\/users\/\[0-9]+/) && req.method === 'GET'){
               getUserById(req, res);
            } else if(req.url === '/api/users' && req.method === 'POST'){
               createUser(req, res);
            } else {
                notFoundHandler(req, res);
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
});