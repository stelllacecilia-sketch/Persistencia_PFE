const btn = document.getElementById("buscar");

const latitude = document.getElementById("latitude");
const longitude = document.getElementById("longitude");
const ultima = document.getElementById("ultima");

const ultimaLat = localStorage.getItem("latitude");
const ultimaLong = localStorage.getItem("longitude");

if(ultimaLat && ultimaLong){
    ultima.innerHTML =
    `Sua última localização salva foi:<br>
    Latitude: ${ultimaLat}<br>
    Longitude: ${ultimaLong}`;
}


btn.addEventListener("click", ()=>{

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition((posicao)=>{

            const lat = posicao.coords.latitude;
            const long = posicao.coords.longitude;

            latitude.textContent = `Latitude: ${lat}`;
            longitude.textContent = `Longitude: ${long}`;

            localStorage.setItem("latitude", lat);
            localStorage.setItem("longitude", long);

            ultima.innerHTML =
            `Sua última localização salva foi:<br>
            Latitude: ${lat}<br>
            Longitude: ${long}`;

        }, ()=>{

            alert("Não foi possível obter sua localização.");

        });

    }else{

        alert("Seu navegador não suporta Geolocalização.");

    }

});

const papel = document.getElementById("papel");
const lixeira = document.getElementById("lixeira");

papel.addEventListener("dragstart",(e)=>{
    e.dataTransfer.setData("text","papel");
});

lixeira.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

lixeira.addEventListener("drop",(e)=>{
    e.preventDefault();

    localStorage.clear();

    ultima.textContent = "Localização apagada!";

    latitude.textContent = "Latitude: --";
    longitude.textContent = "Longitude: --";

    alert("LocalStorage limpo com sucesso!");
});