// const os = require('os')
// const user = os.userInfo()
// // console.log(user)

// console.log(`The system uptime is ${os.uptime()} seconds`)

const http = require('http')

const server = http.createServer((req,res)=>{
    res.write( 'Welcome to Dev Kim Server');
    res.end();
})
server.listen(3000)