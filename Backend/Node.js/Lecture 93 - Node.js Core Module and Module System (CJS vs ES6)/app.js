const { resolve } = require("node:dns");
const fs = require("node:fs");
const fsP = require("node:fs/promises");
const path = require("node:path")
const os = require("node:os")

//synchronous

// fs.writeFileSync("Hello.txt", "Hello kaise ho dosto")

// callback asynchronous

// fs.writeFile("Hello.txt", "hii", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("data print ho gaya");
// });

// promise based asynchronous

async function writeFile(data = "Hii this is promise based fs") {
  try {
    await fsP.writeFile("Hello.txt", data);
  } catch (error) {
    console.log(error.message);
  }
}

// writeFile(`hi , kya
//     hal chal dosto?,
//     badhiya`)

async function readFile() {
  try {
    const data = await fsP.readFile("hello.txt", "utf8");
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

// readFile()

const student = {
  name: "farhan",
  age: 20,
  gender: "male",
};

async function writeJson() {
  try {
    await fsP.writeFile("student.json", JSON.stringify(student, null, 2));
  } catch (error) {
    console.log(error.message);
  }
}

// writeJson()

async function readJson() {
  try {
    const data = await fsP.readFile("student.json", "utf8");
    console.log(JSON.parse(data));
  } catch (error) {
    console.log(error.message);
  }
}

// readJson()

async function append() {
  try {
      // await fsP.appendFile("student.json", JSON.stringify(student, null, 2));
      await fsP.appendFile("Hello.txt" , "hello ji\n")
  } catch (error) {
    console.log(error.message);
  }
}

// append()

async function deleteFile() {
    try {
        await fsP.unlink("student.json")
    } catch (error) {
        console.log(error.message);
    }
}

// deleteFile()

async function createFolder() {
    try {
        await fsP.mkdir("media/photo/2036", {
            recursive : true
        })
        // await fsP.writeFile("media/photo/2026/image.png" , "photos are here")
    } catch (error) {
        console.log(error.message);
    }
}

// createFolder()

async function readFolder() {
    try {
        const data = await fsP.readdir(".", {recursive : true})
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}

// readFolder()

// console.log(__dirname);
// console.log(__filename);

async function readUser() {
    try {
        const data = await fsP.readFile(path.join("data", "user.json"),"utf8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readUser()


console.log(path.join("data", "user.json"));
// data/user.json (relative path)

console.log(path.resolve("data", "user.json"));
// C:\Users\DELL\OneDrive\Desktop\web dev earners\Backend\Node.js\Lecture 93 - Node.js Core Modules\data\user.json (absolute path)

console.log(path.basename("media/photo/2026/image.png")); // last file/folder name

console.log(path.extname("media/photo/2026/image.png")); // extension name(.png, .js , .html

console.log(path.isAbsolute(__dirname));

console.log(path.parse("media/photo/2026/image.png"));

console.log(os.arch());
console.log(os.platform());
console.log(os.hostname());
console.log(os.version());
console.log(os.availableParallelism());
console.log(os.machine());
console.log(os.cpus().length);
console.log(os.uptime());
console.log(os.freemem());
console.log(os.release());
console.log(os.endianness());
console.log(os.getPriority());
console.log(os.homedir());
console.log(os.loadavg());
console.log(os.totalmem());
console.log(os.networkInterfaces());
console.log(os.userInfo());
console.log(os.type());
console.log(os.tmpdir());

