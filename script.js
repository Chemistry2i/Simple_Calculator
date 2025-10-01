const display = document.getElementById('display');
const clock = document.getElementById('clock');

const buttons = document.querySelectorAll('input[type="button"]');

let isError = false; // Error state variable

// Real-time clock functionality
function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    // Format: HH:MM:SS
    clock.textContent = `${hours}:${minutes}:${seconds}`;
}

// Update clock every second
updateClock(); // Initial call
setInterval(updateClock, 1000);

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.value;

        // If in error state, only allow AC to clear
        if (isError && value !== 'AC') {
            return; // Do nothing if error and not AC
        }

        if (value === 'AC') {
            display.value = '';
            isError = false; // Clear error state
        } else if (value === 'ON') {
            display.value = '';
            isError = false; // Clear error state
        } else if (value === 'OFF') {
            display.value = '';
            isError = false; // Clear error state
        } else if (value === 'DEL') {
            display.value = display.value.slice(0, -1);
        } else if (value === '=') {
            try {
                let expression = display.value;
                
                // Handle trigonometric functions
                expression = expression.replace(/sin\(([^)]+)\)/g, (match, angle) => {
                    return Math.sin(parseFloat(angle) * Math.PI / 180);
                });
                
                expression = expression.replace(/cos\(([^)]+)\)/g, (match, angle) => {
                    return Math.cos(parseFloat(angle) * Math.PI / 180);
                });
                
                expression = expression.replace(/tan\(([^)]+)\)/g, (match, angle) => {
                    return Math.tan(parseFloat(angle) * Math.PI / 180);
                });
                
                expression = expression.replace(/sqrt\(([^)]+)\)/g, (match, number) => {
                    return Math.sqrt(parseFloat(number));
                });
                
                const result = eval(expression);
                display.value = result;
            } catch (error) {
                display.value = 'ERR';
                isError = true; // Set error state
            }
        } else if (value === 'sin') {
            display.value += 'sin(';
        } else if (value === 'cos') {
            display.value += 'cos(';
        } else if (value === 'tan') {
            display.value += 'tan(';
        } else if (value === 'π') {
            display.value += Math.PI;
        } else if (value === '√') {
            display.value += 'sqrt(';
        } else if (value === 'x²') {
            display.value += '**2';
        } else {
            display.value += value;
        }
    });
});