let panorama = new PANOLENS.ImagePanorama("imagen/1.jpg");

let viewer = new PANOLENS.Viewer({
    container: document.querySelector("#container_principal")
});

viewer.add(panorama);

function infoCollar() {
    Swal.fire({
        title: "📿 Collares",
        html: `
Collares elegantes <br>
Oro blanco y amarillo <br>
Piedras preciosas <br><br>
Precio desde: $320
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}


function infoAnillo() {
    Swal.fire({
        title: "💍 Anillos",
        html: `
Anillos en oro 18k <br>
Diseños exclusivos <br>
Con diamantes certificados <br><br>
Precio desde: $150
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}


function infoPulsera() {
    Swal.fire({
        title: "✨ Pulseras",
        html: `
Pulseras finas <br>
Diseños modernos <br>
Ideal para regalo <br><br>
Precio desde: $300
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}

function infoPendientes() {
    Swal.fire({
        title: "💎 Pendientes Aura Dorada",
        html: `
Pendientes en oro 18k <br>
Diseños exclusivos <br>
Con diamantes certificados <br><br>
Precio desde: $200
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}

function infoAnillosPlata() {
    Swal.fire({
        title: "💍 Anillos dePlata",
        html: `
Anillos elaborados en plata 925 <br>
Diseños modernos y minimalistas <br>
Alta durabilidad y brillo elegante <br><br>
Perfectos para uso diario <br>
Precio desde: $90
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}

function infoCadenasOro() {
    Swal.fire({
        title: "⛓️ Cadena Oro Blanco",
        html: `
Cadena en oro blanco 18k <br>
Diseño fino y elegante <br>
Ideal para ocasiones especiales <br><br>
Incluye estuche premium <br>
Precio desde: $280
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}


function infoEsmeralda() {
    Swal.fire({
        title: "💚 Anillo Esmeralda",
        html: `
Anillo con piedra esmeralda natural <br>
Montura en oro amarillo <br>
Diseño exclusivo artesanal <br><br>
Ideal para regalo especial <br>
Precio desde: $450
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}


function infoPulseraPlata() {
    Swal.fire({
        title: "✨ Pulsera de Plata",
        html: `
Pulsera en plata italiana 925 <br>
Diseño elegante y ligero <br>
Ajustable a cualquier muñeca <br><br>
Perfecta para uso diario <br>
Precio desde: $110
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}

function infoAretesPerlas() {
    Swal.fire({
        title: "🤍 Aretes con Perlas",
        html: `
Aretes con perlas naturales <br>
Montura en plata fina <br>
Diseño clásico y elegante <br><br>
Ideales para eventos formales <br>
Precio desde: $140
`,
        icon: "info",
        confirmButtonColor: "#d4af37"
    });
}


const infospot1 = new PANOLENS.Infospot(100, PANOLENS.DataImage.Info);
infospot1.position.set(1000, 200, -100);
infospot1.addHoverText("Pulseras");
infospot1.addEventListener("click", infoPulsera);

panorama.add(infospot1);



const infospot2 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot2.position.set(1900, -500, -2500);
infospot2.addHoverText("Anillos Diamante");
infospot2.addEventListener("click", infoAnillo);

panorama.add(infospot2);

const infospotVideo = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospotVideo.position.set(1000, 176, 3000);
infospotVideo.addHoverText("Video Colección");

infospotVideo.addEventListener("click", function () {
    Swal.fire({
        title: "Nuestra Colección",
        html: `
        <div id="videoContainer">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/3RbXC_dieCg?si=OdFt0v26QVBAXPLQ" 
        title="YouTube video player" 
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
    `,
        width: 700,
        confirmButtonText: "Cerrar",
        confirmButtonColor: "#ffc107",
        didClose: () => {
            const video = document.getElementById("videoContainer");
            if (video) {
                video.innerHTML = "";
            }
        }
    });
});

panorama.add(infospotVideo);

panorama.add(infospotVideo);

const infospot4 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot4.position.set(1900, -500, 2500);
infospot4.addHoverText("Pendientes");
infospot4.addEventListener("click", infoPendientes);

panorama.add(infospot4);

const infospot5 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot5.position.set(4700, 500, 2500);
infospot5.addHoverText("Collares");
infospot5.addEventListener("click", infoCollar);

panorama.add(infospot5);




const infospot6 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot6.position.set(4000, -1000 , 400);
infospot6.addHoverText("Anillos Plata");
infospot6.addEventListener("click", infoAnillosPlata);

panorama.add(infospot6);




const infospot7 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot7.position.set(2718, 176, 3000);
infospot7.addHoverText("Cadenas Oro");
infospot7.addEventListener("click", infoCadenasOro);

panorama.add(infospot7);




const infospot8 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot8.position.set(-431, -200, 4940);
infospot8.addHoverText("Anillo Esmeralda");
infospot8.addEventListener("click", infoEsmeralda);

panorama.add(infospot8);




const infospot9 = new PANOLENS.Infospot(300, PANOLENS.DataImage.Info);
infospot9.position.set(4000, 900 , 400);
infospot9.addHoverText("Pulsera Plata");
infospot9.addEventListener("click", infoPulseraPlata);

panorama.add(infospot9);


const infospot10 = new PANOLENS.Infospot(350, PANOLENS.DataImage.Info);
infospot10.position.set(2718, 176, 4180);
infospot10.addHoverText("Catálogo Completo");
infospot10.addEventListener("click", function () {

Swal.fire({
title: "Catálogo Aura Dorada",
width: 800,
html: `

<h3>Catálogo oficial</h3>

<img src="imagen/joyas.avif" width="250"><br><br>

<audio controls>
<source src="audio/joyas.mp3" type="audio/mpeg">
</audio>

<br><br>

<a href="docs/Catalogo_Aura_Dorada.pdf" target="_blank">
📄 Ver catálogo PDF
</a>

`,
confirmButtonColor:"#d4af37"
});

});

panorama.add(infospot10);


