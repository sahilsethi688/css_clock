let input = document.getElementById('inputbox');
let button = document.querySelectorAll('button');
let string = "";
let arr = Array.from(button);

const operators = ["+", "-", "*", "/", "%", "."];

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        
        if (value == '=') {
            try {
                string = eval(string);
                input.value = string;
            } catch {
                input.value = "Error";
            }
            return;
        }
        if (value == 'AC') {
            string = "";
            input.value = string;
            return;
        }
        if (value == 'Del') {
            string = string.slice(0, -1);
            input.value = string;
            return;
        }
        if (operators.includes(value)) {
            if (string === "") return; 

            let lastChar = string[string.length - 1];

            if (operators.includes(lastChar)) {
                string = string.slice(0, -1) + value;
                input.value = string;
                return;
            }
        }
        string += value;
        input.value = string;
    });
});
