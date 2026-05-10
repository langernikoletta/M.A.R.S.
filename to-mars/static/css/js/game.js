let oxygen = parseFloat(localStorage.getItem('mars_oxy')) || 95.0;
let energy = parseFloat(localStorage.getItem('mars_energy')) || 80.0;


function updateInterface() {
    const oxyDisp = document.getElementById('oxy-val');
    const energyDisp = document.getElementById('energy-val');

    if (oxyDisp) oxyDisp.innerText = oxygen.toFixed(1) + "%";
    if (energyDisp) energyDisp.innerText = energy.toFixed(1) + "%";
    
    localStorage.setItem('mars_oxy', oxygen);
    localStorage.setItem('mars_energy', energy);
}

setInterval(() => {
    if (oxygen > 0) oxygen -= 0.05;
    if (energy > 0) energy -= 0.02;
    
    updateInterface();
    if (oxygen <= 0 || energy <= 0) {
        console.error("КРИТИЧНИЙ СТАН: Життєзабезпечення вимкнено!");
    }
}, 2000);

const waterBtn = document.getElementById('water-btn');
if (waterBtn) {
    waterBtn.addEventListener('click', () => {
        if (energy >= 5) {
            oxygen = Math.min(100, oxygen + 8);
            energy -= 5;
            updateInterface();
        } else {
            alert("Недостатньо енергії для поливу!");
        }
    });
}

const chargeBtn = document.getElementById('charge-btn');
if (chargeBtn) {
    chargeBtn.addEventListener('click', () => {
        if (energy < 100) {
            energy = Math.min(100, energy + 10);
            updateInterface();
        }
    });
}

updateInterface();