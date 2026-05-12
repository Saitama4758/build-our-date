/* RESET AUTOMATICO */

localStorage.removeItem("weekendData");

const menu = {

    colazione: [

        {
            nome:"🥐 Colazione sgarro",
            img:"images/colazionesgarro.jpg"
        },

        {
            nome:"☕ Colazione al bar",
            img:"images/colazionebar.jpg"
        },

        {
            nome:"🍓 Colazione sana",
            img:"images/colazionesana.jpg"
        },

        {
            nome:"🛏️ Colazione a letto",
            img:"images/colazionealetto.jpg"
        }

    ],

    pranzo: [

        {
            nome:"🍝 Pranzo fuori",
            img:"images/pranzofuori.jpg"
        },

        {
            nome:"🍣 Sushi",
            img:"images/sushi.jpg"
        },

        {
            nome:"🏠 Pranzo salutare a casa",
            img:"images/pranzosalutarecasa.jpg"
        },

        {
            nome:"🍔 Pranzo sgarro a casa",
            img:"images/pranzosgarrocasa.jpg"
        }

    ],

    cena: [

        {
            nome:"🍷 Cena salutare a casa",
            img:"images/cenasalutarecasa.jpg"
        },

        {
            nome:"🍕 Pizza homemade",
            img:"images/pizza.jpg"
        },

        {
            nome:"🍽️ Cena fuori",
            img:"images/cenafuori.jpg"
        },

        {
            nome:"🍣 Sushi dinner",
            img:"images/sushi.jpg"
        },

        {
            nome:"🥪 Panino Zio Tom",
            img:"images/food.jpg"
        }

    ],

    escursioni: [

        {
            nome:"🧖‍♀️ SPA di coppia",
            img:"images/spa.jpg"
        },

        {
            nome:"🐎 Giro a cavallo",
            img:"images/horse.jpg"
        },

        {
            nome:"🌊 Giornata al mare",
            img:"images/beach.jpg"
        },

        {
            nome:"🏝️ Gita a Procida",
            img:"images/procida.jpg"
        },

        {
            nome:"🌈 Raimbow",
            img:"images/Rainbow.jpg"
        }

    ],

    svago: [

        {
            nome:"🎮 Sala giochi (rivincita)",
            img:"images/bowling.jpg"
        },

        {
            nome:"🍜 Alla scoperta di cibi con TikTok",
            img:"images/foodporn.jpg"
        },

        {
            nome:"🎬 Film, copertine e coccole",
            img:"images/film.jpg"
        },

        {
            nome:"👨‍🍳 Masterchef fai da te",
            img:"images/MasterChef.jpg"
        }

    ],

    perros: [

        {
            nome:"❤️ Abbracci, coccole e baci",
            img:"images/coccole.jpg"
        },

        {
            nome:"💆 Massaggi e favori personali",
            img:"images/massaggio.jpg"
        },

        {
            nome:"🐶 Schiavo senza lamentele",
            img:"images/cameriere.jpg"
        },

        {
            nome:"🥊 Sacco da boxe",
            img:"images/saccoboxe.jpg"
        },

        {
            nome:"🔥 Hot",
            img:"images/hot.jpg"
        }

    ]

};

let sceltaCorrente = "";

let musicPlaying = false;

/* LOADER */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader")
        .style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader")
            .style.display = "none";

        },2000);

    },1500);

});

/* MENU */

function apriMenu(categoria){

    const popup = document.getElementById("popup");

    const title = document.getElementById("popup-title");

    const options = document.getElementById("popup-options");

    title.innerHTML = categoria.toUpperCase() + " 💛";

    options.innerHTML = "";

    if(!menu[categoria]) return;

    menu[categoria].forEach(opzione => {

        const card = document.createElement("button");

        card.classList.add("option-card");

        card.innerHTML = `
            <img src="${opzione.img}">
            <span>${opzione.nome}</span>
        `;

        card.onclick = () => {

            sceltaCorrente = opzione.nome;

            chiudiPopup();

            apriDayPopup();

        };

        options.appendChild(card);

    });

    popup.style.display = "flex";

}

function chiudiPopup(){

    document.getElementById("popup")
    .style.display = "none";

}

function apriDayPopup(){

    document.getElementById("day-popup")
    .style.display = "flex";

}

function chiudiDayPopup(){

    document.getElementById("day-popup")
    .style.display = "none";

}

/* AGGIUNGI */

function aggiungiAlGiorno(dayId){

    const lista = document.getElementById(dayId);

    const elemento = document.createElement("li");

    elemento.textContent = sceltaCorrente + " 💛";

    lista.appendChild(elemento);

    mostraToast();

    chiudiDayPopup();

}

/* TOAST */

function mostraToast(){

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    },2000);

}

/* MUSIC */

function toggleMusic(){

    const music = document.getElementById("music");

    const btn = document.getElementById("music-btn");

    if(musicPlaying){

        music.pause();

        btn.innerHTML = "🔈";

    }else{

        music.play();

        btn.innerHTML = "🔊";

    }

    musicPlaying = !musicPlaying;

}

/* SCROLL */

function scrollToActivities(){

    document.getElementById("activities")
    .scrollIntoView({
        behavior:"smooth"
    });

}

/* COUNTDOWN */

const countdown =
document.getElementById("countdown");

const targetDate =
new Date("May 29, 2026 19:58:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days =
    Math.floor(distance / (1000*60*60*24));

    const hours =
    Math.floor((distance % (1000*60*60*24))
    / (1000*60*60));

    const minutes =
    Math.floor((distance % (1000*60*60))
    / (1000*60));

    countdown.innerHTML =
    `Mancano: ${days} giorni • ${hours} ore • ${minutes} min 💛`;

},1000);

/* EXPORT */

function scaricaItinerario(){

    html2canvas(document.querySelector(".timeline"))
    .then(canvas => {

        const link =
        document.createElement("a");

        link.download = "our-weekend.png";

        link.href = canvas.toDataURL();

        link.click();

    });

}

/* MAPPA */

const map =
L.map('map').setView([40.8518,16.8719],7);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
    attribution:'© OpenStreetMap'
}).addTo(map);

const places = [

    {
        coords:[40.72080796737008, 17.583105167216484],
        text:"🏡 Via Dott G Tanzarella n°3"
    },

    {
        coords:[40.734196741583105, 17.57882662010108],
        text:"⛪ Centro storico di Ostuni"
    },

    {
        coords:[41.09823600285663, 16.89122028072948],
        text:"🏨 Campus X Bari"
    },

    {
        coords:[41.09914152502325, 16.8881625625724],
        text:"🏥 Ospedale Pediatrico Giovanni XXIII Bari (parchetto)"
    },

    {
        coords:[41.127781363199695, 16.868640796073457],
        text:"🏘️ Bari Vecchia & Panificio Santa Rita"
    },

    {
        coords:[41.12437850267341, 16.876150923211917],
        text:"🌊 Lungomare di Bari"
    },

    {
        coords:[41.28246648685665, 16.418424847758633],
        text:"🌅 Trani"
    },

    {
        coords:[40.76440057187516, 14.028804295088774],
        text:"🏝️ Procida"
    }, 

    {
        coords:[41.0929692431329, 14.246610497970087],
        text:"🏡 Via Raffaello, 3"
    },

    {
        coords:[41.10156038290629, 14.210537874588459],
        text:"🚉 Stazione di Capua"
    },

    {
        coords:[40.78975866131861, 17.58549469605586],
        text:"🦭 La Boutique della Foca"
    },

    {
        coords:[41.00547645000917, 13.977698332574018],
        text:"🍹 Umoya"
    },

    {
        coords:[41.073282817327325, 14.327118696070661],
        text:"🏰 Reggia di Caserta"
    },

    {
        coords:[40.83636144710906, 14.249445611400796],
        text:"🏰 Palazzo Reale di Napoli"
    },

    {
        coords:[40.82848615357588, 14.24761512489344],
        text:"🏰 Castel dell'Ovo"
    },

    {
        coords:[41.022446370662756, 14.140250211410557],
        text:"🦘 Jump & Fly"
    },

    {
        coords:[41.89038580691668, 12.492230874973433],
        text:"🏛️ Colosseo"
    },

    {
        coords:[41.11635784519926, 13.88947022921564],
        text:"🏖️ Mondragone"
    },

    {
        coords:[35.63834980693627, 139.72799845614279],
        text:"🎌 Tokyo"
    }


];

places.forEach(place => {

    L.marker(place.coords)
    .addTo(map)
    .bindPopup(place.text);

});

/* FINALE */

const testo = `

Patì, non so come sarà questa esperienza, ma so che sarà nostra.

Ogni luogo, ogni alba e tramonto, ogni risata, ogni gaffe e ogni abbraccio...

voglio vivere tutto insieme a te e godermi la fantastica ragazza che sei e che voglio avere affianco per il resto della mia vita 💛`;

let i = 0;

function scriviLettera(){

    const lettera =
    document.getElementById("lettera");

    lettera.innerHTML = "";

    function type(){

        if(i < testo.length){

            lettera.innerHTML += testo.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}

function finale(){

    i = 0;

    document.getElementById("final-screen")
    .style.display = "flex";

    scriviLettera();

}

/* CUORI */

setInterval(() => {

    const heart =
    document.createElement("div");

    heart.innerHTML = "💛";

    heart.classList.add("heart");

    heart.style.left =
    Math.random() * 100 + "vw";

    heart.style.fontSize =
    Math.random() * 20 + 20 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },6000);

},500);