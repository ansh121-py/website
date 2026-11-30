const http = require("http");
const fs = require("fs");
const path = require("path");
const { fileURLToPathBuffer } = require("url");
const { stringify } = require("querystring");

const PORT = 3000;
const DIR = __dirname;


const MIME = {
    ".html": "text/html",
    ".css" : "text/css",
    ".js" : "application/javascript",
    ".png" : "image/png",
    ".jpg" : "image/jpeg",
    ".svg" : "image/svg+xml",
    ".ico" : "image/x-icon"
};

http.createServer((req, res) => {
    const urlPath = req.url.split("?")[0];
    let filePath = path.join(
        DIR, 
        urlPath === "/" ? "index.html" : 
        urlPath === "/projects" ? "projects/index.html" :
        urlPath === "/about" ? "about/index.html" :
        urlPath === "/home" ? "index.html" :
        urlPath === "/contact" ? "contact/index.html" :
        urlPath);


    if (!filePath.startsWith(DIR)) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    fs.readFile(filePath, (err,data) => {
        if (err) {
            res.writeHead(err.code === "ENOENT" ? 404 : 500);
            return res.end(err.code === "ENOENT" ? "404 Not Found" : "Server Error");
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
            "content-Type" : MIME[ext] || "application/oclet-stream",
            "cache-control" : "no-store"
        });

        res.end(data);
    });
}).listen(PORT, "127.0.0.1", () => {
    console.log("Serving $"+ DIR + "on port " + stringify(PORT));
});

