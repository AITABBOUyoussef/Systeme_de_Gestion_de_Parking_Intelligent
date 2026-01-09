async function refresh() {
    try {
      
        const responseP = await fetch('http://localhost:3000/places');
        
        
        const slotsP = await responseP.json(); 

        
        const total = slotsP.length;
        const occupied = slotsP.filter(s => s.occupied === true).length;
        const disponible = total - occupied;
        
        
        const taux = total > 0 ? Math.round((occupied / total) * 100) : 0;

        
        document.getElementById('Tplaces').innerText = total;
        document.getElementById('occupees').innerText = occupied;
        document.getElementById('disponibles').innerText = disponible;
        document.getElementById('taux').innerText = taux + "%";

        console.log("Data refresh !");
    } catch (error) {
        console.error("Error ", error);
    }
}

window.onload = refresh;