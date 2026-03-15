const form = document.getElementById('form-recrutamento');
const emailInput = document.getElementById('email');
const errorMsg = document.querySelector('.error-message');
const errorIcon = document.querySelector('.error-icon');
const container = document.querySelector('.input-group-container');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailValue = emailInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const btn = document.getElementById('submit-btn');

    if (!emailPattern.test(emailValue)) {
        form.classList.add('invalid');
    } else {
        form.classList.remove('invalid');

        btn.style.opacity = "0.5";
        btn.innerHTML = "...";
        
       setTimeout(() => {
            alert("⚠️ Recrutamento 2026: Parabéns, você foi selecionado para a guerra que está ocorrendo nesse exato momento. Aguarde o contato da sua junta militar.");
            emailInput.value = "";
            btn.style.opacity = "1";
            btn.innerHTML = ">"; // Volta o ícone original
        }, 1500);
    }
});