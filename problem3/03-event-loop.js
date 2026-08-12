console.log("A");

process.nextTick(() => {
    console.log("B");
});

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");



// expected answer - A  D B  C  bcz of nextTick > Promise microtask > timer/immediate(macrotask)
// actual answer  - A D B C

console.log("start");

setTimeout(() => {
    console.log("timeout");
}, 0);

setImmediate(() => {
    console.log("immediate");
});

Promise.resolve().then(() => {
    console.log("promise");
});

process.nextTick(() => {
    console.log("nextTick");
});

console.log("end");


// expected answer -  start end nextTick promise timeout immediate 
// actual answer - start end nextTick promise timeout immediate 




// alll other examples are bit easy and i am able to solve the harder one  so skipping them 