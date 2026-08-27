// const fs = require("fs");
// const http = require("http")
// const path = require("path");
// const os=require("os");
// const readline = require("readline")

// const fs = require("fs");
// fs.writeFileSync("hello.txt", "Hello World");
// const data = fs.readFileSync("hello.txt", "utf8");
// console.log(data);

// const http = require("http");
// const server = http.createServer((req, res) => {
//     res.end("Hello World");
// });
// server.listen(3000);
// http://localhost:3000


// const path = require("path");
// console.log(path.join("folder","file.txt"));


const os = require("os");
console.log(os.platform());
console.log(os.arch());
console.log(os.hostname());
console.log(os.cpus());
console.log(os.totalmem());
console.log(os.freemem());

