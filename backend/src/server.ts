import { createServer } from 'node:http'
import app from './app.js'


async function server(){
    try{
 const server = createServer(app)

 const PORT: number = Number(process.env.PORT) || 3000

  server.listen(PORT, () => {
 console.log(`Server is running on port ${PORT}`)
  })
    }
    catch(err){
        console.error('Error starting server:', err);
    }

}

server()