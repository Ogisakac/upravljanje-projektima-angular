const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const jwt = require('jsonwebtoken');

const tokenSecret = "secret!";

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.post('/login', (req, res) => {
    try {
        const users = router.db.get("users").value();

        for (let u of users) {
            if (req.body.username === u.username && req.body.password === u.password) {
                return res.json({
                    token: jwt.sign(
                        {
                            id: u.id,
                            username: u.username,
                            roles: u.roles
                        },
                        tokenSecret,
                        { expiresIn: '7200s' }
                    )
                });
            }
        }
    } catch (error) {
        console.log(error);
    }

    res.sendStatus(401);
});

server.use(router);

server.listen(3000, () => {
    console.log('JSON Server is running on port 3000');
});