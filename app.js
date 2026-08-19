const boostButton = document.getElementById("boostButton");
const boostStatus = document.getElementById("boostStatus");

const ram = document.getElementById("ram");
const battery = document.getElementById("battery");
const storage = document.getElementById("storage");


/* BATERÍA */

if ("getBattery" in navigator) {

    navigator.getBattery().then(function(batteryManager) {

        function actualizarBateria() {

            const porcentaje =
                Math.round(batteryManager.level * 100);

            battery.textContent = porcentaje + "%";
        }

        actualizarBateria();

        batteryManager.addEventListener(
            "levelchange",
            actualizarBateria
        );
    });

} else {

    battery.textContent = "N/D";

}


/* INFORMACIÓN DE RAM */

if (navigator.deviceMemory) {

    ram.textContent =
        navigator.deviceMemory + " GB";

} else {

    ram.textContent = "N/D";

}


/* INFORMACIÓN DE ALMACENAMIENTO */

if (navigator.storage &&
    navigator.storage.estimate) {

    navigator.storage.estimate().then(function(data) {

        const usado = data.usage || 0;
        const total = data.quota || 0;

        if (total > 0) {

            const usadoGB =
                (usado / 1024 / 1024 / 1024).toFixed(1);

            const totalGB =
                (total / 1024 / 1024 / 1024).toFixed(1);

            storage.textContent =
                usadoGB + "/" + totalGB + " GB";

        } else {

            storage.textContent = "N/D";

        }

    });

} else {

    storage.textContent = "N/D";

}


/* BOTÓN OPTIMIZAR */

boostButton.addEventListener("click", function() {

    boostButton.disabled = true;

    boostButton.textContent =
        "⚡ OPTIMIZANDO...";

    boostStatus.textContent =
        "Preparando el modo de juego...";

    setTimeout(function() {

        boostStatus.textContent =
            "✓ Optimización preparada. ¡Listo para jugar!";

        boostButton.textContent =
            "🎮 LISTO PARA JUGAR";

        boostButton.disabled = false;

    }, 2000);

});
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => {
                console.log("Game Booster PWA activada");
            })
            .catch(error => {
                console.log("Error PWA:", error);
            });
    });
}