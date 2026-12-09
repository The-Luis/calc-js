const btns = document.querySelectorAll('.btn');
const visor = document.querySelector('#visor');
btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        visor.value += btn.textContent
    });
})