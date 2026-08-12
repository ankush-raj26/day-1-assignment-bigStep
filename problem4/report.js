import { formatAuthor , formatReport , formatTitle } from "./formatter.js";
import { configs } from "./config.js";
import { checkSetup } from "./config.js";
import fs from "fs";
checkSetup(configs);
let content ;
if(configs.containsAll == false){
    content = "missing .env keys"
    
}
else {
    let author = formatAuthor(configs.author);
    let title = formatTitle(configs.name); 
    content = `${author} has written the ${title}`
}



fs.writeFileSync("markdown.md" , content);
