# Verification-JWT-NODEJS

Verificação JWT para proteger a API e o banco, dando permissão ao sistema através de token

- Link do Vídeo
https://www.youtube.com/watch?v=V9vRkvWrMac

# Criação do Projeto

- Primeiro Comando (criando o package.json do node.js)

npm init -y

- Dentro do package.json

Adicione:
  "type": "module",(em baixo da main)
  "dev": "node server.js"(em "scripts" em baixo do test)

# Instalação de bibliotecas

- Express:
    npm i express
##

- Token:
    npm i jsonwebtoken

# Criando um arquivo "server.js" dentro da pasta "src" PS: NÃO TENHO POIS É ALGO RAPIDO PARA SE FAZER

- Dentro do arquivo server.js
- Importe as bibliotecas
    import express from 'express'
    import jwt from 'jsonwebtoken'
##

- Inicialização do express:
    const app = express();
- Rodando o Projeto na porta 3000
    const PORT = 3000;
- Já colocando a chave secreta 
    const SECRET_KEY = 'cf64cae1888107c6ededc53b6cab6e08e6cae78c'
- PS: O QUE TA DENTRO DA ASPAS SIMPLES É UM NOME "meusegredo" QUE FOI MANDADO PARA UM SITE: https://www.md5hashgenerator.com/ DEIXANDO MAIS SEGURO
##

- Passando para o sistema que vamos trabalhar com dados via json
    app.use(express.json());
- Vamos ter agora um conjunto de usuários
    const users = [<br/>{id: 1, username: 'Igor Victor', password: '12345', role: 'admin'} <br/>{id: 2, username: 'Pigor', password: '12345678', role: 'user'}<br/>];

# Rota para realizar a autentificação e gerar o token

- Rota login
    app.post('/login', (req, res) => {<br/>
    const { username, password} = req.body;<br/>
    const user = users.find(user => user.username === username && user.password === password);<br/>

    if (user) {<br/>
        const token = jwt.sign({id: user.id, username: user.username, role: user.role}, SECRET_KEY, {expiresIn: '1h'});<br/>
    } else {<br/>
        res.status(401).json({message: 'Usuário ou senha inválido'});<br/>
    }<br/>
});

- CRIANDO A PORTA 
    app.listen(PORT, () => {console.log('SERVIDOR ONLINE');});

## TESTE NO POSTMAN AGORA

- Crie uma nova requisição http para testar
- Utilize a URL do seu projeto na rota de fazer login (nesse projeto o endpoint do login é /login)
- Setar a requisição como POST
- No Body setar como JSON, e no "raw" faça o login e senha normal
- SEND
- TESTE AS DUAS CONTAS CADASTRADAS
##

- CASO DE CERTO VAI RETORNA O PREVISTO: 
{"message":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJJZ29yIFZpY3RvciIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1ODA0OTE5NywiZXhwIjoxNzU4MDUyNzk3fQ.skNhWAi--ky8YLcyu3dqi020yWinx0sTeXhURFS1VZU"}

- OU UMA MENSSAGEM DE ERRO "Usuário ou senha inválido"

# ROTA DE AUTENTIFICAÇÃO (18:58 do vídeo parte importante)

- Criando a função Middleware para autenticar o token
<br/>
const authenticateToken = (req, res, next) => {<br/>
    const token = req.headers['authorization'];<br/>
<br/>
    if(!token) return res.status(403).json({message: 'Token não fornecido!'});<br/>
<br/>
    jwt.verify(token, SECRET_KEY, (err, user) => {<br/>
        if(err) return res.status(403).json({message: 'Token inválido!'});<br/>
        req.user = user;<br/>
        next();<br/>
    })<br/>
}

##

- Rota autenticada
<br/>
app.get('/protected', authenticateToken, (req,res) => {<br/>
    res.status(200).json({message: 'Bem-Vindo à rota autenticada!'});<br/>
})<br/>

# TESTAR A ROTA "/protected" NO POSTMAN

- Start o projeto novamente
- E crie uma nova requisição http com o endpoint /protected setar como GET
- Em headers crie uma Key "Authorization" e o Value coloca a SECRETE_KEY para dar acesso ao sistema (SECRETE_KEY É O QUE VC COLOCOU LA EM CIMA)
    EX: Key: Authorization Value: cf64cae1888107c6ededc53b6cab6e08e6cae78c
- SEND.
 TEM QUE RETORNA "Bem-Vindo à rota autenticada! - Token inválido! OU Token não fornecido!"

# ROTA AUTENTICADA E PRIVADA PARA O USUÁRIO ADMIN 25:39 DO VÍDEO

app.get('/admin', authenticateToken, (req,res) => {<br/>
    if(req.user.role !== 'admin'){<br/>
        return res.status(403).json({message: 'Acesso Negado!'})<br/>
    }else{<br/>
        return res.status(200).json({message: 'Bem-Vindo à área administrativa!'})<br/>
    }<br/>

# TESTAR A NOVA ROTA NO POSTMAN

- Start o projeto novamente
- E crie uma nova requisição http com o endpoint /admin setar como GET
- Em headers crie uma Key "Authorization" e o Value coloca a SECRETE_KEY para dar acesso ao sistema (SECRETE_KEY É O QUE VC COLOCOU LA EM CIMA)
    EX: Key: Authorization Value: cf64cae1888107c6ededc53b6cab6e08e6cae78c
- SEND.
 TEM QUE RETORNA "Bem-Vindo à área administrativa! ou Acesso negado"
 
 Testar as duas SECRETE_KEY
})

# VERIFICAR O FINAL DO VÍDEO QUE ELE FALA COISAS PARA MELHORAR NO FUTURO, MINUTO: 29:10 DO VÍDEO




















