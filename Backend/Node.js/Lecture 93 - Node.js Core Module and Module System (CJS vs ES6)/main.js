import { createRequire } from "node:module"
const require = createRequire(import.meta.url)


//--------- commom JavaScript ---------

// const { addProduct, removeProduct } = require("./product.cjs")
const Product = require("./product.cjs")
const {updateUser, createUser} = require("./user.cjs")

Product.addProduct()
updateUser()
createUser()
// Product.addProduct()
// Product.removeProduct()

// removeProduct()

//--------- EcmaScript method ---------

import { deleteChat, readMsg } from "./chat.js"

deleteChat()
readMsg()

console.log(import.meta.dirname);
console.log(import.meta.filename);

