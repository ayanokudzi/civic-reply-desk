const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const pages = {"/":"index.html","/index.html":"index.html","/engine.js":"engine.js","/desk.js":"desk.js","/cases.js":"cases.js"};
const server=http.createServer((req,res)=>{
  const file=Object.hasOwn(pages,req.url)?pages[req.url]:null;
  if(!file){res.writeHead(404);res.end();return;}
  res.setHeader("Content-Type",file.endsWith(".js")?"application/javascript; charset=utf-8":"text/html; charset=utf-8");
  res.end(fs.readFileSync(path.join(__dirname,file)));
});
server.on("error",err=>{console.error("Could not open the local desk:",err.message);process.exit(1);});
server.listen(7130,"127.0.0.1",()=>console.log("Open http://127.0.0.1:7130 in your browser. Press Ctrl+C to stop."));
