// Obtém a referência para o campo de exibição da calculadora
const display = document.getElementById('display');

// Adiciona o valor do botão clicado ou da tecla pressionada ao campo de exibição
function appendToDisplay(value) {
    display.value += value;
}

// Limpa o campo de exibição
function clearDisplay() {
    display.value = '';
}

// Calcula a expressão matemática no campo de exibição
function calculate() {
    try {
        // Usa a função eval() para avaliar a expressão
        display.value = eval(display.value.replaceAll('%', '/100*'));
    } catch (error) {
        // Se houver um erro, exibe 'Erro'
        display.value = 'Erro';
    }
}

// Adiciona um "ouvinte de eventos" para a tecla pressionada em todo o documento
document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Verifica se a tecla pressionada é um número ou um operador
    // e o adiciona ao display
    if (/[0-9]|\+|-|\*|\/|\.|\(|\)/.test(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        // Se a tecla for 'Enter', calcula o resultado
        calculate();
        // Previne o comportamento padrão (ex: enviar formulário)
        event.preventDefault();
    } else if (key === 'Backspace') {
        // Se a tecla for 'Backspace', remove o último caractere
        display.value = display.value.slice(0, -1);
    } else if (key === 'c' || key === 'C') {
        // Se a tecla for 'c' ou 'C', limpa o display
        clearDisplay();
    }
});