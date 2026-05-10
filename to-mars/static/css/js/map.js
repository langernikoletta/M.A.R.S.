document.addEventListener('DOMContentLoaded', () => {

    const locations = document.querySelectorAll('.location-node');

    locations.forEach(node => {
        node.addEventListener('mouseenter', () => {
            const name = node.querySelector('.label').innerText;
            console.log(`Система: Наведення на відсік "${name}"`);
        });

        // Головна дія при кліку
        node.addEventListener('click', function() {
            const destination = this.getAttribute('onclick').replace("location.href='", "").replace("'", "");
            
            this.style.background = '#ff4500';
            this.style.boxShadow = '0 0 30px #ff4500';
            
            console.log(`Система: Перехід до ${destination}...`);
            setTimeout(() => {
                window.location.href = destination;
            }, 300);
        });
    });
});