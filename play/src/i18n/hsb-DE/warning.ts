import type { DeepPartial } from "../DeepPartial";
import type { Translation } from "../i18n-types";

const warning: DeepPartial<Translation["warning"]> = {
    title: "Warnowanje!",
    content: `Tutón swět docpěje bórze maksimalnu kapacitu. Móžeš kapacitu wosoby <a href="{upgradeLink}" target="_blank">tule<a> powyšić`,
    limit: "Tutón swět docpěje bórze maksimalnu kapacitu!",
    accessDenied: {
        camera: "Přistup ke kamerje zapowěł. Tu kliknješ, zo bychu so twoje browser woprawnjenja pruwowałi. ",
        room: "Přistup njedowoleny. Tebi faluje woprawnje, zo do tuteho ruma zastupiš. ",
        teleport: "Woni njesmědźa so k tutemu wužiwarjej přisamjenić.",
    },
    connectionLost: "Zwiski přetorhnjene. Zaso zwjazować.. ",
    connectionLostTitle: "zwiski přetorhnjene",
    connectionLostSubtitle: "zaso zwjazować",
    waitingConnectionTitle: "na zwisk čakać",
    waitingConnectionSubtitle: "zwjazać",
    megaphoneNeeds:
        "Zo by megafon wužiwał, dyrbiš swoju kameru abo swój mikrofon aktiwować abo swoju wobrazowku dźělić.",
    mapEditorShortCut: "Při pospyšanju editora kartow wočinić je zmylk wustupił.",
    mapEditorNotEnabled: "Editor kartow njeje na tutym swěće zmóžnjeny.",
    backgroundProcessing: {
        failedToApply: "Nałoženje pozadkowych efektow je so njeporadźiło",
        notSupportedOnThisBrowser: "Pozadkowe efekty njejsu w tutym wobhladowaku podpěrane",
    },
    popupBlocked: {
        title: "Blokěrowanje wuskakowaceho wokna",
        content: "Prošu w browseru wuskakowace wokna za tutu stronu dowolić.",
        done: "Ok",
    },
    duplicateUserConnected: {
        title: "Hižo zwjazany",
        message:
            "Tutón wužiwar je hižo z druheje rajtarki abo přistawa zwjazany z tutej rumu. Prošu začinjće druhu rajtarku abo wokno, zo by konflikty wobešli.",
        confirmContinue: "Rozumju, pokročować",
        dontRemindAgain: "Tutu powěsć wjace njepokazać",
    },
    browserNotSupported: {
        title: "😢 Wobhladowak so njepodpěruje",
        message: "Waš wobhladowak ({browserName}) so wjace njepodpěruje wot All For One's Meetings.",
        description:
            "Waš wobhladowak je přestarši, zo by All For One's Meetings wuwjedł. Prošu aktualizujće jón na najnowšu wersiju, zo byšće pokročowali.",
        whatToDo: "Što móžeće činić?",
        option1: "{browserName} na najnowšu wersiju aktualizować",
        option2: "All For One's Meetings wopušćić a druhi wobhladowak wužiwać",
        updateBrowser: "Wobhladowak aktualizować",
        leave: "Wopušćić",
    },
    pwaInstall: {
        title: "All For One's Meetings instalować",
        description:
            "Instalujće app za lěpše dožiwjenje: spěšny přistup, start při startowanju a dožiwjenje kaž w app.",
        descriptionIos: "Přidajće All For One's Meetings na swój startowy wobraz za lěpše dožiwjenje a spěšny přistup.",
        feature1Title: "Spěšny přistup",
        feature1Description: "Startujće All For One's Meetings ze startoweho menija, Docka abo z desktopa.",
        feature2Title: "Swójske wokno app",
        feature2Description:
            "Dźeržće All For One's Meetings wot browserowych rajtarkow dźělene a namakajće jo spěšnje w swojej nadawkowej lajsće.",
        feature3Title: "Z wašim kompjutorom startować",
        feature3Description: "Startujće All For One's Meetings, hdyž so waš grat startuje.",
        iosStepsTitle: "Kak instalować",
        iosStep1: "Tłóč na tłóčatko „Dźělić“ (kwadrat ze šipku) deleka w Safari.",
        iosStep2: "Skuluj deleka a tłóč na „K startowemu wobrazowej přidać“.",
        iosStep3: "Tłóč na „Přidać“, zo by wobkrućił.",
        install: "All For One's Meetings-app instalować",
        installing: "Instaluje so…",
        skip: "W wobhladowaku pokročować",
        continue: "W wobhladowaku pokročować",
        neverShowPage: "Hižo njeprašować",
    },
    otherMeetingMuted:
        "Sće nětko tu na zetkanju. Waš mikrofon, kamera a dźělenje wobrazowki su so w {world} wotšaltowali.",
    desktopAppOutdated: "Nowa wersija aplikacije All For One's Meetings je k dispoziciji: {url}",
};

export default warning;
