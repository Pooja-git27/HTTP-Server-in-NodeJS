const http = require("http");
const fs = require("fs");
const myserver = http.createServer((req,res) => {
    const log = `${Date.now()}:new request recieved\n`;
    console.log(req.headers);
    switch(req.url){
        case "/": res.end("home page");
        break;
        case "/about": res.end("hiii i am pooja");
        break;
        default: res.end("404 error");

    }
    fs.appendFile("log.txt",log, (err,data) =>{
        res.end("server this side");
    });
});

myserver.listen(8000,() => {
    console.log("server started");
});
