import leftPad from "left-pad"
import fs from "node:fs/promises"
import { titleCase } from "title-case";
const str = "hello world";
let tmp = "";
let contentFile = "";
for (let i = 0; i < 15; i++) {
    tmp = leftPad(str, str.length + i + 1, ' ');
    if (i%2!=0)
        tmp=titleCase(tmp);
    console.log(tmp);
    contentFile += tmp + "\n";
}
fs.appendFile("newFile.txt", contentFile)
    .catch((err) => console.log("error!!!"));
//הערה מסמלת שחבילה זו ישנה ואינה נתמכת יותר ע"י המפתח. מאחר וכבר קיימת גרסה שמחליפה אותה ב java scipt
