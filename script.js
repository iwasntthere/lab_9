function greetUser() {
    var nameInput = document.getElementById('nameInput');
    var output = document.getElementById('greeting-output');
    var name = nameInput.value.trim();

    if (name === '') {
        output.textContent = 'Пожалуйста, введите ваше имя!';
        output.style.color = '#e74c3c';
        return;
    }

    output.textContent = 'Привет, ' + name + '! Добро пожаловать в мир веб-технологий!';
    output.style.color = '#27ae60';
    nameInput.value = '';
}
