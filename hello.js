import chalk from 'chalk';

console.log("Hello from Node.js!");
console.log("My Node version is:", process.version);



// globals.js
console.log(typeof window); // "undefined" → no window here, this is not a browser
console.log(typeof process); // "object" → Node gives us process
// console.log(__dirname); // the folder where this file is
// console.log(__filename); // the full path of this file


console.log("Process id:", process.pid); 
console.log("Platform:", process.platform);
console.log("Current folder:", process.cwd());
console.log("Node version:", process.version);


const port = process.env.PORT || 3000;
const appName = process.env.APP_NAME;

console.log(chalk.red('Hello world!'));

console.log(chalk.bgBlueBright("Running Port: ", port))
console.log(chalk.bgCyanBright("App Name: ", appName))

import add, {subtract, multiply} from './new.js';

console.log(add(3,5))

console.log(subtract(10,5))

console.log(multiply(2,4))



class Wallet {
#money = 0; // # = private. Only code inside the class can touch it
add(amount) { this.#money += amount; }
get balance() { return this.#money; }
}
const w = new Wallet();
w.add(500);
console.log(w.balance); // 500
// console.log(w.#money); // ✗ SyntaxError