const path = require("path");

console.log("Current File Info: \n")
console.log("filename: ", __filename)
console.log("directory: ", __dirname)

console.log("\n" + "_".repeat(50) + "\n")


const DemoFilePath = "/Skill/learn-nodejs-commonJS-ESM/result.pdf";

console.log("Analysis Path : ", DemoFilePath)
console.log("Directory: ", path.dirname(DemoFilePath))
console.log("Base Name: ", path.basename(DemoFilePath))
console.log("File Extension: ", path.extname(DemoFilePath))
console.log("File Name: ",path.basename(DemoFilePath, path.extname(DemoFilePath)))


console.log("\n" + "_".repeat(50) + "\n")


const parsed = path.parse(DemoFilePath);
console.log("Parsed path object: ", parsed);

console.log("\n" + "_".repeat(50) + "\n")

console.log("formatted path: ", path.format(parsed));