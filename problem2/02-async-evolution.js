// using callback to read the files and write 
import fs from "fs";
import { readFile } from 'node:fs/promises';
import { start } from "node:repl";
import path from "path"
const store1FilePath = path.join("sample-data"   , "store1.txt" );
const store2FilePath = path.join("sample-data" , "store2.txt");
const store3FilePath = path.join("sample-data" , "store3.txt");

let store1Rev ; 
let completed = 0; 
// reading file with the callback 
fs.readFile(store1FilePath , 'utf-8' , (err , data)=>{
    completed++;
    if(err){
            console.log("error occured while reading the data of store 1  ");
            return; 
    }
    const  storeData = JSON.parse(data);
    store1Rev = storeData.reduce((acc , data)=>{
        return acc + (data.price  * data.quantity);

    } , 0 );
    checkCompleted();


});

// reading file with the promise 
let store2Rev; 

readFile(store2FilePath , 'utf-8').then((data)=>{
    completed++;
    const  storeData = JSON.parse(data);
    store2Rev = storeData.reduce((acc , data)=>{
        return acc + (data.price  * data.quantity);

    } , 0 );
    checkCompleted();



}).catch((err)=>{
    console.log("error occured while reading the data of store 2");
    return ; 
})

let store3Rev = 0 ; 

// reading  data using async await

 function readFileWithAsync (filePath ){
    return readFile (filePath, 'utf-8');

}

async function main () {
    let rawstore3Data;
    let store3Data
try {


   rawstore3Data  =  await readFileWithAsync (store3FilePath);
   
   store3Data = JSON.parse(rawstore3Data);
}catch(e){
    console.log("error while reading the file from shop3 ");
    
}


  store3Data.forEach((data)=>{
    store3Rev += (data.quantity * data.price);
  })
  completed++;
  checkCompleted()


}
main ();

function checkCompleted() {
    if (completed === 3) {
        const content = `
store 1 revenue is ${store1Rev}
store 2 revenue is ${store2Rev}
store 3 revenue is ${store3Rev}
`;

        fs.writeFileSync("summary.txt", content, "utf-8");
    }
}





// promise.allsettled (concurrent) vs sequential promises

async function ConcurrentvsSequential(){


let  startTime = Date.now();
async function readFiles (filePath ){
    return readFile(filePath , 'utf-8');
}


const promise1 =  await readFiles(store1FilePath);
const promise2 =  await readFiles(store2FilePath);
const promise3 =  await readFiles(store3FilePath);
 let endTime = Date.now(); 

console.log("time taked while reading through sequential promises is " +  (endTime - startTime));

const concPromise1 = readFiles(store1FilePath);
const concPromise2 = readFiles(store2FilePath);
const concPromise3 = readFiles(store3FilePath);
startTime = Date.now();
const result = await Promise.allSettled([concPromise1 , concPromise2 , concPromise3]);
endTime = Date.now(); 
console.log("time taken while reading through concurrent promises is " + (endTime - startTime));

}


ConcurrentvsSequential();
















// more to learn  about how to edit the file using the write . 

