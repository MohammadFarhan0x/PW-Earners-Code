import http from "node:http"

const shoes = [
    { title: "adda", price: 2822 },
    { title: "bata", price: 2131 },
    { title: "rupani", price: 282122 },
    { title: "crocs", price: 34687 },
    { title: "flite", price: 9123 },
]

const phones = [
    { title: "i phone", price: 282299 },
    { title: "samsung", price: 8937982890 },
    { title: "oppo", price: 282122 },
    { title: "vivo", price: 34687 },
    { title: "redme", price: 9123 },
]


const server = http.createServer((req, res) => {
    // console.log("kaise ho");
    // console.log("HTTP method", req.method);
    // console.log("header", req.headers);
    // console.log("url" , req.url);

    let {url , method} = req
    if (url === "/") {
        res.end("<h1>Welcome to E-commerce website</h1>")
    } else if (url === "/shoes" && method === 'GET') {
        res.setHeader("Content-type" , "application/json")
        res.end(JSON.stringify(shoes))
    } else if (url === "/shoes" && method === 'POST') {
        req.on("data", (chunks) => {
           shoes.push(JSON.parse(chunks.toString()))
        })
        res.end("shoe Added")
    } else if (url === "/phones" , method === 'GET') {
        res.setHeader("Content-type" , "application/json")
        res.end(JSON.stringify(phones))
    } else {
        res.end("not found")
    }

    

    console.log("request has arrived");
})

server.listen(3000, () => {
    console.log("server started on port" , 3000);
})