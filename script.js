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
                const result = eval(display.value);
                display.value = result;
            } catch (error) {
                display.value = 'ERR';
                isError = true; // Set error state
            }
        } else {
            display.value += value;
        }
    });
});