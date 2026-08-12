export const configs = {
    name : process.env.REPORT_TITLE,
    author : process.env.AUTHOR,
    OUTPUT_FILE : process.env.OUTPUT_FILE,
    containsAll : true
}

 export function checkSetup(config) {
if(!config.name || !config.author || !config.OUTPUT_FILE){
    console.log("missing envoirnment varialbes");
    config.containsAll = false;
}
else {
    console.log("setup has all the envoirnment variable");
}
}