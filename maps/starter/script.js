/// <reference path="../node_modules/@workadventure/iframe-api-typings/iframe_api.d.ts" />

// ---------------------------------------------------------------------------
// Clock (kept from the starter kit)
// ---------------------------------------------------------------------------
let currentPopup = undefined;
const today = new Date();
const time = today.getHours() + ":" + String(today.getMinutes()).padStart(2, "0");

WA.room.onEnterZone("clock", () => {
    currentPopup = WA.ui.openPopup("clockPopup", "São " + time, []);
});

WA.room.onLeaveZone("clock", closePopUp);

function closePopUp() {
    if (currentPopup !== undefined) {
        currentPopup.close();
        currentPopup = undefined;
    }
}

// ---------------------------------------------------------------------------
// "Não perturbe": each personal room has a switch on its desk. Turning it on
// blocks the door for everyone and shows a barrier in the doorway. People who
// reach a blocked door can knock, and whoever is inside gets a banner.
//
// State lives in map variables (declared as "variable" objects in the map), so
// every player sees the same doors. dnd<Room> holds the time the switch was
// turned on (0 = off); it expires after DND_MAX_MS (5 minutes) so a room can
// never stay locked after its owner leaves without turning it off.
// ---------------------------------------------------------------------------
const BLOCK_TILE = 443; // Special_Zones "collides" tile, drawn under the floor
const SIGN_TILE = 527; // custom_props #72: barrier with a no-entry sign
const DND_MAX_MS = 5 * 60 * 1000;

const ROOMS = {
    Atelie: { label: "Ateliê de Arte", inside: "insideAtelie", door: [[7, 11], [8, 11]] },
    Estudio: { label: "Estúdio Criativo", inside: "insideEstudio", door: [[22, 11], [23, 11]] },
    TI: { label: "Sala de TI", inside: "insideTI", door: [[37, 11], [38, 11]] },
    Executivo: { label: "Sala Executiva", inside: "insideExecutivo", door: [[22, 24], [23, 24]] },
};

function isOn(value) {
    return typeof value === "number" && value > 0 && Date.now() - value < DND_MAX_MS;
}

function setupRoom(key, room) {
    const dndVar = "dnd" + key;
    const knockVar = "knock" + key;
    let inside = false;
    let buttonMessage = undefined;
    let doorMessage = undefined;
    let shownState = undefined;

    function applyDoor() {
        const on = isOn(WA.state[dndVar]);
        if (on === shownState) return;
        shownState = on;
        WA.room.setTiles(
            room.door.flatMap(([x, y]) => [
                { x, y, tile: on ? BLOCK_TILE : null, layer: "dndBlock" },
                { x, y, tile: on ? SIGN_TILE : null, layer: "dndSign" },
            ]),
        );
    }

    function showButtonMessage() {
        const on = isOn(WA.state[dndVar]);
        buttonMessage = WA.ui.displayActionMessage({
            message: on
                ? "Não perturbe ATIVO na " + room.label + ". Pressione E para liberar a porta."
                : "Pressione E para ativar o Não perturbe da " + room.label + ".",
            type: on ? "warning" : "message",
            key: "KeyE",
            callback: () => {
                WA.state
                    .saveVariable(dndVar, on ? 0 : Date.now())
                    .then(showButtonMessage)
                    .catch((e) => console.error(e));
            },
        });
    }

    applyDoor();
    WA.state.onVariableChange(dndVar).subscribe(applyDoor);
    // The expiry has to be noticed even when nobody touches the switch.
    setInterval(applyDoor, 15 * 1000);

    WA.room.onEnterLayer("dndButton" + key).subscribe(showButtonMessage);
    WA.room.onLeaveLayer("dndButton" + key).subscribe(() => {
        buttonMessage?.remove();
        buttonMessage = undefined;
    });

    WA.room.onEnterLayer("dndDoor" + key).subscribe(() => {
        if (!isOn(WA.state[dndVar])) return;
        doorMessage = WA.ui.displayActionMessage({
            message: room.label + " está em Não perturbe. Pressione ESPAÇO para bater na porta.",
            type: "warning",
            callback: () => {
                WA.state.saveVariable(knockVar, Date.now()).catch((e) => console.error(e));
            },
        });
    });
    WA.room.onLeaveLayer("dndDoor" + key).subscribe(() => {
        doorMessage?.remove();
        doorMessage = undefined;
    });

    WA.room.onEnterLayer(room.inside).subscribe(() => (inside = true));
    WA.room.onLeaveLayer(room.inside).subscribe(() => (inside = false));
    WA.state.onVariableChange(knockVar).subscribe(() => {
        if (!inside) return;
        WA.ui.banner.openBanner({
            id: "knock" + key,
            text: "Alguém está batendo na porta da " + room.label + ".",
            bgColor: "#e67e22",
            textColor: "#ffffff",
            closable: true,
            timeToClose: 10000,
        });
    });
}

WA.onInit()
    .then(() => {
        for (const [key, room] of Object.entries(ROOMS)) {
            setupRoom(key, room);
        }
    })
    .catch((e) => console.error(e));
