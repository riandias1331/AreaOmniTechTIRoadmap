// 
import inquirer from "inquirer";
inquerer
.prompt({
    type: 'input',
    name: 'name',
    message: 'What is your name?',
}).then(answers => {
    console.log(`Hello, ${answers.name}!`);
}).catch(error => {
    console.error('An error occurred:', error);
})