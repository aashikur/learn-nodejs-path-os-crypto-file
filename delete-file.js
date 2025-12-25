const fs = require("fs");

fs.writeFileSync("./output/temp.txt", "this is temp file");


if (fs.existsSync("./output/temp.txt")) {
    console.log("file exist!!!!");

    setTimeout(() => {
        try {
            fs.unlinkSync("./output/temp.txt");
            console.log("file Deleted!!!");
        } catch(err){
            console.error("ERROR1: ", err.message)
        }

    }, 1000)
}

try {
    fs.unlinkSync("./output/temp.txt")
    console.log("File Deleted 2nd cmd!")
}
catch (err) {
    console.log("ERROR: ", err.message)
}

