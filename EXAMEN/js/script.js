const URL = 'https://api.open-meteo.com/v1/forecast?latitude=21.8823&longitude=-102.2826&hourly=temperature_2m&forecast_days=3';

const btn = document.getElementById('btn');
const cards = document.getElementById('cards');

btn.addEventListener('click', function(){
    fetch(URL)
    .then(res => res.json())
    .then(data => {
        const horas = data.hourly.time.slice(0, 3);
        const temps = data.hourly.temperature_2m.slice(0, 3);

        let html = '';
        for(let i = 0; i < horas.length; i++){
            html += `
            <div class="card shadow-sm border-1" style="width: 18rem; background: transparent;">
                <div class="card-body">
                    <h5 class="card-title">${temps[i]} °C</h5>
                    <p class="card-text">Hora: ${horas[i]}</p>
                </div>
            </div>
            `;
        }
        cards.innerHTML = html;
    })
    .catch(() => alert("Error al obtener el clima"));
});