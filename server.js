import express from 'express'
import jwt from 'jsonwebtoken'

const app = express();
const PORT = 3000;
//colocar em variavel de ambiente
const SECRET_KEY = 'cf64cae1888107c6ededc53b6cab6e08e6cae78c'

app.use(express.json());

const users = [
    {id: 1, username: 'Igor Victor', password: '12345', role: 'admin'},
    {id: 2, username: 'Pigor', password: '12345678', role: 'user'}
];

// Rota para realizar a autentificação e gerar o token
app.post('/login', (req, res) => {
    //Variavel recebe o nome e senha vinda da requisição do projeto do front-end
    const { username, password} = req.body;

    //Verifica se tem usuário dentro do sistema com mesmo nome / e-mail dentro do banco de dados
    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        //PAYLOAD - E SECRET_KEY DO JWT - expiresIn: '1h' (da para vc colocar o tempo para expirar e ter que refazer o login dentro do site) ou outras coisas dentro das "{}"
        //Aperte control + espaço para saber de tudo que da para fazer dentro do " SECRET_KEY, {"CONTROL + ESPAÇO"}"
        const token = jwt.sign({id: user.id, username: user.username, role: user.role}, SECRET_KEY, {expiresIn: '1h'});

        res.status(201).json({message: token})
    } else {
        res.status(401).json({message: 'Usuário ou senha inválido'});
    }
});

//Middleware para autenticar o token
const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization'];

    if(!token) return res.status(403).json({message: 'Token não fornecido!'});

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if(err) return res.status(403).json({message: 'Token inválido!'});
        req.user = user;
        next();
    })
}

//Rota autenticada
app.get('/protected', authenticateToken, (req,res) => {
    res.status(200).json({message: 'Bem-Vindo à rota autenticada!'});
})

//Rota autenticada e privada para o usuário admin 
app.get('/admin', authenticateToken, (req,res) => {
    if(req.user.role !== 'admin'){
        return res.status(403).json({message: 'Acesso Negado!'})
    }else{
        return res.status(200).json({message: 'Bem-Vindo à área administrativa!'})
    }
})

app.listen(PORT, () => {
    console.log('SERVIDOR ONLINE');
});

