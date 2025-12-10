let string = "";
let buttons = document.querySelectorAll('.button');
let inputVal = document.querySelector('input');

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML;

        // Operators list
        let operators = ['+', '-', '*', '/', '.'];

        if (value === '=') {
            try {
                string = eval(string);
                inputVal.value = string;
            } catch {
                inputVal.value = "Error";
            }
        } 
        else if (value === 'c') {
            string = "";
            inputVal.value = string;
        } 
        else {

            // Prevent adding two operators in a row
            if (operators.includes(value) && operators.includes(string.slice(-1))) {
                return; // stop here, don't add second operator
            }

            string += value;
            inputVal.value = string;
        }
    });
});