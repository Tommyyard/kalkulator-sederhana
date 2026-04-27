class Kalkulator {
    constructor() {
        this.display = document.getElementById('display');
        this.input = document.querySelector('.input');
        this.currentInput = '0';
        this.init();
    }

    init() {
        // Event delegation untuk buttons
        this.input.addEventListener('click', (e) => {
            if (e.target.matches('button')) {
                const key = e.target.dataset.key;
                this.handleInput(key);
            }
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            const key = e.key;
            if (this.isNumber(key) || ['+', '-', '*', '/', '.', 'Enter', 'Escape', 'Backspace'].includes(key)) {
                this.handleInput(key === 'Enter' ? '=' : key === 'Backspace' ? 'C' : key) ;
            }
        });

        this.display.value = this.currentInput;
    }

    handleInput(key) {
        if (this.isNumber(key) || key === '.') {
            this.appendNumber(key);
        } else if (['+', '-', '*', '/', '÷'].includes(key)) {
            this.appendOperator(key === '÷' ? '/' : key);
        } else if (key === '=') {
            this.calculate();
        } else if (key === 'C') {
            this.clear();
        }
    }

    appendNumber(num) {
        if (this.currentInput === '0' || this.currentInput === 'Ekspresi Salah') {
            this.currentInput = num;
        } else {
            this.currentInput += num;
        }
        this.updateDisplay();
    }

    appendOperator(op) {
        // Hindari operator beruntun
        if (['+', '-', '*', '/'].includes(this.currentInput.slice(-1))) {
            this.currentInput = this.currentInput.slice(0, -1) + op;
        } else {
            this.currentInput += op;
        }
        this.updateDisplay();
    }

    calculate() {
        try {
            // Sanitize & ganti simbol
            let expr = this.currentInput
                .replace(/×/g, '*')
                .replace(/÷/g, '/');

            // Parser aman tanpa eval
            const result = this.safeEval(expr);
            this.currentInput = isNaN(result) ? 'Ekspresi Salah' : result.toString().slice(0, 12);
        } catch {
            this.currentInput = 'Ekspresi Salah';
        }
        this.updateDisplay();
    }

    safeEval(expr) {
        // Simple parser: precedence handling
        const tokens = expr.match(/(\d+\.?\d*|\.?\d+|[+\-*/])/g);
        if (!tokens) return NaN;

        let result = parseFloat(tokens[0]);
        let i = 1;
        while (i < tokens.length) {
            const op = tokens[i];
            const next = parseFloat(tokens[i + 1]);
            if (isNaN(next)) break;

            switch (op) {
                case '+': result += next; break;
                case '-': result -= next; break;
                case '*': result *= next; break;
                case '/': result /= next; break;
            }
            i += 2;
        }
        return result;
    }

    clear() {
        this.currentInput = '0';
        this.updateDisplay();
    }

    isNumber(key) {
        return /\d/.test(key);
    }

    updateDisplay() {
        this.display.value = this.currentInput;
    }
}

// Inisialisasi
new Kalkulator();