const display = document.getElementById('display');


function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}


function calculate() {
    try {
        display.value = eval(display.value.replaceAll('%', '/100*'));
    } catch (error) {
        display.value = 'Erro';
    }
}


document.addEventListener('keydown', function(event) {
    const key = event.key;

    
    if (/[0-9]|\+|-|\*|\/|\.|\(|\)/.test(key)) {
        appendToDisplay(key);
    } else if (key === 'Enter') {
      
        calculate();
    
        event.preventDefault();
    } else if (key === 'Backspace') {
   
        display.value = display.value.slice(0, -1);
    } else if (key === 'c' || key === 'C') {

        clearDisplay();
    }
});