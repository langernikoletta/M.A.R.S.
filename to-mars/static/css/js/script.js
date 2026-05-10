    let oxygen = 95;
    let energy = 80;

    const oxyElement = document.getElementById('oxy-val');
    const energyElement = document.getElementById('energy-val');
    const waterBtn = document.getElementById('water-btn');

    function consumption() {
        if (oxygen > 0) {
            oxygen -= 0.5;
            energy -= 0.1;
            updateDisplay();
        }
        
        if (oxygen < 30) {
            oxyElement.style.color = "#ff4500";
        } else {
            oxyElement.style.color = "#2ecc71";
        }
    }
    
    waterBtn.addEventListener('click', () => {
        if (energy >= 5) {
            oxygen = Math.min(100, oxygen + 10);
            energy -= 5;
            
            waterBtn.innerText = "✅ ВИКОНАНО";
            setTimeout(() => { waterBtn.innerText = "💧 ПОЛИТИ РОСЛИНИ"; }, 1000);
            
            updateDisplay();
        } else {
            alert("Недостатньо енергії для роботи насосів!");
        }
    });

    function updateDisplay() {
        oxyElement.innerText = oxygen.toFixed(1) + "%";
        energyElement.innerText = energy.toFixed(1) + "%";
    }
    setInterval(consumption, 2000);