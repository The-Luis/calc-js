const visor = document.querySelector('#visor');
const btns = document.querySelectorAll('.btn');
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '-', '*', '/', '.', '=', 'Backspace', '(', ')'];

btns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        if (keys.includes(e.target.textContent)) {
            visor.value += e.target.textContent;
            visor.value = expressionFix(visor.value);
        }
    });
});




//refuses
function expressionFix(expression) {
    if (specialCharacterHandler(expression)) {
        return expression.slice(0, -1);
    }
    return expression;
}


//verify if the text have two+ special characteres in a row
function specialCharacterHandler(expression) {
    return (/[\+\-\*\/\(\)]{2,}/.test(expression));
}