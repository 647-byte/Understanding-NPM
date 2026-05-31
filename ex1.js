import leftPad from "left-pad"
import fs from "node:fs/promises"
const str="hello world";
let tmp="";
let contentFile="";
for(let i=1;i<=15;i++){
    tmp=leftPad(str,str.length+i,' ');
    console.log(tmp);
    contentFile+=tmp+"\n";    
}
fs.appendFile("newFile.txt",contentFile)
.catch((err)=>console.log("error!!!"));