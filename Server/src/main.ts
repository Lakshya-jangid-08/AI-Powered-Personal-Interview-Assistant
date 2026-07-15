import app from './app'
import http from 'http'

const PORT = process.env.PORT;
const server = http.createServer(app);

server.listen(PORT, ()=>{
    console.log(`Server listening on ${PORT}`);
})