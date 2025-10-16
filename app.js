let inputBox = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = '';

buttons.forEach(Element => {
    Element.addEventListener('click', (b) => {
        const value = b.target.innerText;

        if (value === 'AC') {
            string = '';
            inputBox.value = '0';
        }
        else if (value === 'DEL') {
            string = string.substring(0, string.length - 1);
            inputBox.value = string || '0';
        }
        else if (b.target.id === 'plusMinus') { // fixed: check id, not innerText
            if(string) {
                string = String(-eval(string));
                inputBox.value = string;
            }
        }
        else if (value === '=') {
            try {
                string = String(eval(string));
                inputBox.value = string;
            } catch {
                inputBox.value = 'Error';
                string = '';
            }
        }
        else {
            string += value; // fixed: was "string +- value"
            inputBox.value = string;
        }
    });
});
