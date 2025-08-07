const buttons = document.querySelectorAll('.option');
const result =  document.getElementById("result");

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selected = btn.dataset.answer;
        if (selected === 'Paris'){
            result.textContent = '✅ Correct!';
            result.style.color = 'green';
        } else {
            result.textContent = '❌ Wrong! Try again.';
            result.style.color = 'red';
        }
    });
});
