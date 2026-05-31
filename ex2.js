import fs from "node:fs/promises"
import colors from "colors"
import { log } from "node:console";
const colorsList = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan'];
fs.readFile("products.txt", "utf8")
    .then((content) => {
        const arr = content.split("\n");
        arr.forEach((prod, index) => {
            const colorName = colorsList[index % colorsList.length];
            console.log(prod[colorName])
        })
    })
    .catch((err) => console.log(`error ${err.message}`));
colors.setTheme({ newTheme: ['green', 'underline'], });
console.log("hello world".newTheme);
