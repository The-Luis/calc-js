
//i will need to learn Lexing, Parsing and Evaluation
function calc(expression) {
    //lets say that the expression is 67+12*5
    //this function must return 127 without using eval();

}



const tokenTypes = ['Number', 'Identifier', 'Symbol', 'Stop'];
const Identifiers = ['+', '-', '*', '/', '(', ')'];
//identifiers does not matter dor this project im pretty sure

//thats why i don't need a numbers array
// console.log(typeof (21.111321345678968543246789)) //returns number



//expression = 67+12*5
function tokenizer(expression) {
    const fixedExpression = expression.replace(' ', '');
    const map = new Map();
    for (let i = 0; i < fixedExpression.length; i++) {
        //test
        map.set(fixedExpression[i], tokenTypes[0]);
        console.log(`Token: ${map.get(fixedExpression[i])}(${fixedExpression[i]})`)
    }
}
tokenizer('Hello, World')
