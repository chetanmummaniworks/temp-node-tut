const sayHi = (name)=>{
    console.log(`Hi there ${name}`)
    return null
}
module.exports = sayHi
const names = require('./names')
const nam = 'Chetan'
const fn = require('./fn')
 console.log(names.john)
fn(nam)
const os  = require('os')
const user = os.userInfo()
console.log(user)
const currentdata = {
    name : os.type(),
   release : os.release(),
   version : os.version(), 
   totalmem : os.totalmem(),
   freemem : os.freemem()
}
console.log(currentdata)
const path = require('path')
console.log(path.sep)
const filename = path.join('\content','\subfolder','text.txt')
const base = path.basename(filename)
console.log(base)
const aboslutepath = path.resolve(__dirname,'content','subfolder','tet.txt')
console.log(aboslutepath)


//
const first = readFileSync('./content/First.txt','utf8')
const second = readFileSync('./content/second.txt','utf8')
 writeFileSync(
    './content/result-sync.txt',` Result : ${first} and ${second}`,
    {flag: 'a'}
 )
 //

 //
 const {readFile,writeFile} = require('fs')

readFile('./content/First.txt','utf8',(err,result)=>{
    if(err){
        console.log(err)
        return 
    }
   const first = result
    readFile('./content/second.txt','utf8',(err,result)=>{
      if(err){
        console.log(err)
        return 
    }
    const second = result 
    writeFile('./content/result-async.txt',` Result : ${first} and ${second}`,
   (err,result)=>{
    if(err){
        console.log(err)
        return 
    }
    console.log(result)
   })
   })
})//



const http = require('http')

const server  = http.createServer((req,res)=>{
if(req.url === '/'){
res.end('Welcome to our page')
return 
}
if(req.url === '/about'){
res.end('Welcome to our About page')
return 
}
res.end(`
    <h1>Oops</h1>
    <p>we cant see the page u are looking for</p>
    <a href="/">Back Home</a>
    `)
})
server.listen(5000)