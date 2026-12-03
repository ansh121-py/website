// Simple Node.js server to Host the files

// Add the required library
// Define Constants 
const http = require("http");
const fs = require("fs");
const path = require("path");
const { fileURLToPathBuffer } = require("url");
const { stringify } = require("querystring");

// Other Variables for server
const PORT = 3000;
const DIR = __dirname;

// Type definitions for file types
const MIME = {
    ".html": "text/html",
    ".css" : "text/css",
    ".js" : "application/javascript",
    ".png" : "image/png",
    ".jpg" : "image/jpeg",
    ".svg" : "image/svg+xml",
    ".ico" : "image/x-icon"
};

// Create a http server that listens on PORT 
// Take the request and response and make a function where we serve the request with proper response
http.createServer((req, res) => {
    
    // Logging the stats
    const start = Date.now();
    res.on("finish", () => {
        console.log(
            `${req.socket.remoteAddress} - "${req.method} ${req.url}" HTTP/${req.httpVersion}" ${res.statusCode} - ${Date.now()-start}ms`  
        );
    });

    // Split the url
    const urlPath = req.url.split("?")[0];
    
    // Get the the path the url asked for and check for /page requests and send them the proper file so there is no /page.html ==> It looks ugly!
    let filePath = path.join(
        DIR, 
        urlPath == "/" ? "index.html" : 
        urlPath == "/projects" ? "projects/index.html" :
        urlPath == "/about" ? "about/index.html" :
        urlPath == "/home" ? "index.html" :
        urlPath == "/contact" ? "contact/index.html" :
        urlPath == "/photography" ? "photography/index.html" :
        urlPath);

    // If the path is out the project Directory reject the request to protect data
    if (!filePath.startsWith(DIR)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }
    // read the file that the path asked for
    fs.readFile(filePath, (err,data) => {
        if (err) {
            res.writeHead(err.code == "ENOENT" ? 404 : 500);
            return res.end(err.code == "ENOENT" ? "404 Not Found" : "Server Error");
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
            "content-Type" : MIME[ext] || "application/oclet-stream",
            "cache-control" : "no-store"
        });
        
        res.end(data);
    });
}).listen(PORT, "127.0.0.1", () => {
    console.log("Serving $"+ DIR + "on port " + String(PORT));
});

 