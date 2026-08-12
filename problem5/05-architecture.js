import { readFile } from "fs/promises";
import fs from "fs";
import { EventEmitter } from "node:events";


// readfile vs readfileSync
const timeEmitter = new EventEmitter();

let startTime = Date.now();
fs.readFileSync("sampledata.txt" , "utf-8");
let endTime = Date.now(); 


console.log("time taken to read the file synchrnously " + (endTime - startTime));




function read () {
    let start = Date.now(); 
    return  readFile("sampledata.txt" , "utf-8").then((data)=>{
        timeEmitter.emit("file:read" ,  start  , Date.now());
     });

}

read();

timeEmitter.on("file:read" ,(start , end )=>{
    console.log("time tken to read the file async.. " + (end - start));
} )






// emit on 

