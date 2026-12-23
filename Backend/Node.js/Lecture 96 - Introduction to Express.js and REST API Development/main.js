import express from "express"

const server = express()

server.get("/", (req, res) => {
    res.end("Welcome to our server")
})   

server.get("/Shoes", (req, res) => {
    res.json({
        "id": 1,
        "title": "sport shoes",
        "category" : "shoes",
        "brand": "Adidas",
        "price": 2499,
        "size": ['6', '7', '8', '9'],
        "discount": 30,
        "color": ['black', 'white', 'blue', 'red', 'dark-Blue', "gray"],
        "rating": 4.5,
        "stock": 25,
        "return" : " in 7 days"
    })
})

server.listen(8000, () => {
    console.log("server is running on port", 8000);
})