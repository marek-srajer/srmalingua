function StepUpModal({
  from,
  to,
  doneCount,
  onGo,
  onStay
}: {
  from: Section;
  to: Section;
  doneCount: number;
  onGo: () => void;
  onStay: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl p-6 space-y-4 text-center">
        <div className="text-4xl">🚀</div>
        <h3 className="text-xl font-black text-slate-800 dark:text-white">
          Máš hotovo {doneCount} lekcí {from.level}!
        </h3>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
          Chceš přejít na těžší obtížnost {to.level}? Není to povinné – v {from.level} můžeš pokračovat dál.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onGo}
            className="flex-1 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 cursor-pointer"
          >
            Přejít na {to.level}
          </button>
          <button
            type="button"
            onClick={onStay}
            className="flex-1 px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-sm rounded-2xl border-2 border-b-4 border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            Zůstat na {from.level}
          </button>
        </div>
      </div>
    </div>
  );
}




// ============================================================================
// LOCALSTORAGE KEYS & INITIAL SEED ACCOUNTS
// ============================================================================
const STORAGE_KEYS = {
  // old browser-only accounts, read once to carry progress over at registration
  LEGACY_USERS: 'srmalingua_users_v4',
  DARK_MODE: 'srmalingua_dark_mode_v4',
  EMAIL_LOGS: 'srmalingua_email_logs_v4',
  LISTENING_MUTED_UNTIL: 'srmalingua_listening_muted_until_v4'
};

const INITIAL_CHANGELOG: ChangelogEntry[] = [
  {
    id: 'cl-v2-0',
    version: 'v2.0',
    date: '3. 12. 2026',
    title: 'Učivo ze školy',
    badge: 'Novinka',
    highlights: [
      '🎒 V angličtině si můžeš přepnout z celého kurzu na Učivo ze školy: 42 témat gramatiky podle ročníků, třeba minulý čas, trpný rod nebo podmínkové věty.',
      '📖 Každé téma má krátké vysvětlení, tři lekce a test. Za lekce a test sbíráš u témat hvězdičky.',
      '🔀 Přepínáš to v Profilu, kdykoli se můžeš vrátit k celému kurzu.',
      '👩‍🏫 Učitel může třídě zadat celé téma jako úkol.'
    ]
  },
  {
    id: 'cl-v1-9-5',
    version: 'v1.9.5',
    date: '28. 11. 2026',
    title: 'Přívětivější první kroky',
    badge: 'Vylepšení',
    highlights: [
      '👋 Když si aplikaci zkoušíš bez účtu, přivítá tě obyčejné „Ahoj!“.',
      '💾 Po lekci bez účtu je jasněji vidět, co se ti po registraci uloží: XP, série i to, kde jsi skončil(a).'
    ]
  },
  {
    id: 'cl-v1-9-4',
    version: 'v1.9.4',
    date: '27. 11. 2026',
    title: 'Pexeso mluví a hezčí tisk listů',
    badge: 'Vylepšení',
    highlights: [
      '🔊 Pexeso přečte slovo nahlas při každém otočení kartičky.',
      '🖨 Pracovní listy se lépe tisknou: dlouhá slova se vejdou na stránku a delší listy mají okraje i na dalších stránkách.',
      '🧭 Návod po registraci teď ukáže i dětské profily a co aplikace nabízí učitelům.'
    ]
  },
  {
    id: 'cl-v1-9-3',
    version: 'v1.9.3',
    date: '27. 11. 2026',
    title: 'Den podle českého času a výsledky třídy do Excelu',
    badge: 'Vylepšení',
    highlights: [
      '🕛 Nový den (série, Věta dne, denní cíl) teď začíná o půlnoci českého času. Dřív to bylo až v 1:00, v létě ve 2:00.',
      '📥 Učitel si v třídě stáhne výsledky žáků jako tabulku pro Excel: lekce, XP nebo hvězdičky, týdny, úkol a kvíz.'
    ]
  },
  {
    id: 'cl-v1-9-2',
    version: 'v1.9.2',
    date: '27. 11. 2026',
    title: 'Pexeso pro malé',
    badge: 'Novinka',
    highlights: [
      '🃏 V dětském režimu je nová hra Pexeso: dítě hledá dvojice obrázek a anglické slovo. Slova bere z témat, která už hrálo.',
      '⭐ Za hru jsou hvězdičky a po třech hrách nálepka.'
    ]
  },
  {
    id: 'cl-v1-9-1',
    version: 'v1.9.1',
    date: '27. 11. 2026',
    title: 'Týdenní souhrn pro rodiče',
    badge: 'Novinka',
    highlights: [
      '📬 Rodiče dětských profilů dostanou každou neděli e-mail: kolik lekcí a hvězdiček děti za týden získaly a která slova si mají zopakovat.',
      '🔕 Vypneš ho v Profilu v kartě Moje děti nebo odkazem „Odhlásit odběr“ v e-mailu.'
    ]
  },
  {
    id: 'cl-v1-9',
    version: 'v1.9',
    date: '27. 11. 2026',
    title: 'Pracovní listy k vytištění',
    badge: 'Novinka',
    highlights: [
      '🖨 Rodiče a učitelé si teď můžou vytisknout pracovní listy. Najdeš je v Profilu v kartě Moje děti a v dětské třídě u tématu.',
      '🧸 Pro malé: 23 témat a 5 druhů listů (spojování, doplň písmenko, osmisměrka, napiš slovo a mix). Každé zamíchání dá nový list.',
      '✏️ Vlastní list: zaškrtni slova z libovolných témat a napiš si nadpis.',
      '🎓 Pro starší: list z lekce nebo celé úrovně, z vlastních slov a vět, nebo Trénink k maturitě B1. Cvičení si vybereš sám a řešení je na další stránce.'
    ]
  },
  {
    id: 'cl-v1-8-1',
    version: 'v1.8.1',
    date: '26. 11. 2026',
    title: 'Chybovníček pro malé',
    badge: 'Novinka',
    highlights: [
      '🔁 Když se dítě v dětském režimu splete, slovo si zapamatujeme. Na úvodní stránce pak uvidí dlaždici „Zopakuj si“ s krátkou lekcí jen z těchto slov.',
      '✅ Když dítě slovo dvakrát uhodne správně, z opakování zmizí.',
      '👨‍👩‍👧 Rodič v Profilu v kartě Moje děti uvidí, která slova si dítě ještě potřebuje zopakovat.'
    ]
  },
  {
    id: 'cl-v1-8',
    version: 'v1.8',
    date: '26. 11. 2026',
    title: 'Přehled pro rodiče',
    badge: 'Novinka',
    highlights: [
      '👨‍👩‍👧 V Profilu v kartě Moje děti teď u každého dítěte vidíš hvězdičky, nálepky a kolik témat už má hotových.',
      '📅 Uvidíš taky, kolik lekcí dítě udělalo v posledních čtyřech týdnech, a pod „Témata“ postup v každém tématu.'
    ]
  },
  {
    id: 'cl-v1-7',
    version: 'v1.7',
    date: '26. 11. 2026',
    title: 'Hra Protiklady pro malé',
    badge: 'Novinka',
    highlights: [
      '🎲 V Angličtině pro malé je nová hra Protiklady: dítě uvidí obrázek, uslyší slovo (třeba big) a najde jeho opak (small).',
      '⭐ Za hru jsou hvězdičky a po třech kolech nálepka, stejně jako u témat.',
      '🏫 Učitel může Protiklady zadat dětské třídě a v přehledu teď vidí postup ve všech tématech.',
      '📜 Lekce v dětském režimu se teď vždy otevře nahoře, i když dítě klepne na téma dole na stránce.'
    ]
  },
  {
    id: 'cl-v1-6',
    version: 'v1.6',
    date: '26. 11. 2026',
    title: 'Připomínka po pauze',
    badge: 'Novinka',
    highlights: [
      '👋 Když se týden neučíš, pošleme ti krátký e-mail, ať víš, kde jsi skončil(a). Po měsíci přijde ještě jeden, poslední.',
      '🔕 Nechceš je? Vypneš je v Profilu nebo odkazem „Odhlásit odběr“ přímo v e-mailu.'
    ]
  },
  {
    id: 'cl-v1-5',
    version: 'v1.5',
    date: '26. 11. 2026',
    title: 'Nová Pevnost',
    badge: 'Novinka',
    highlights: [
      '🧱 Cihly a dřevo teď dostáváš jen za učení: za správné věty, zopakovaná slovíčka a dokončené lekce.',
      '⚡ Budovy se postaví hned, bez čekání.',
      '📋 Každý den máš v Pevnosti denní úkoly a za splněný denní cíl truhlu. Za 3 a 7 dní v řadě je bonus.',
      '🏰 Po hradu V se otevře Předhradí s dalšími budovami a pak můžeš stavět ozdoby.',
      '✅ Postavené budovy i suroviny ti zůstaly.'
    ]
  },
  {
    id: 'cl-v1-4',
    version: 'v1.4',
    date: '25. 11. 2026',
    title: 'Kvízy pro malé',
    badge: 'Novinka',
    highlights: [
      '🖼 Učitel může spustit obrázkový kvíz pro malé jako Kahoot: na tabuli i na tabletech dětí.',
      '🔗 Kvíz „na doma“ jde zadat odkazem, který lze poslat e-mailem nebo přes Bakaláře.',
      '⭐ Dítě s profilem za kvíz dostane hvězdičky a učitel vidí, kdo kvíz splnil.',
      '🗑 Odehranou hru můžeš smazat i s výsledky žáků.'
    ]
  },
  {
    id: 'cl-v1-3',
    version: 'v1.3',
    date: '24. 11. 2026',
    title: 'Dětské třídy',
    badge: 'Novinka',
    highlights: [
      '🏫 Učitel si založí třídu „Angličtina pro malé“, uvidí hvězdičky a lekce dětí a může jim zadat téma.',
      '👧 Dítě se do třídy přidá kódem od učitele. Rodič o tom dostane e-mail a může ho ze třídy kdykoli odebrat.',
      '🔑 Dítě si může třídu zahrát i jen s kódem, bez účtu. Nic se přitom neukládá.',
      '🎓 Třídy teď učitel najde i v Učitelském profilu, v nové záložce Třídy.',
      '✅ Potvrzení „Přeskočit“ při živém kvízu se teď zobrazí hned nad tabulí.'
    ]
  },
  {
    id: 'cl-v1-2',
    version: 'v1.2',
    date: '24. 11. 2026',
    title: 'Angličtina pro malé',
    badge: 'Novinka',
    highlights: [
      '👨‍👩‍👧 Rodič si může ke svému účtu přidat až 5 dětí. Každé dítě má vlastní profil s přezdívkou a PINem.',
      '🧸 Děti se učí anglicky z obrázků a se zvukem, sbírají hvězdičky a nálepky a pokračují od tématu k tématu.',
      '🔒 Děti nejsou nikde veřejně vidět: žádný žebříček, přátelé ani výzvy.',
      '📱 Dítě se může přihlásit i na jiném zařízení – stačí e-mail rodiče a jeho vlastní PIN.'
    ]
  },
  {
    id: 'cl-v1-1-2',
    version: 'v1.1.2',
    date: '24. 11. 2026',
    title: 'Výslovnost na počítači',
    badge: 'Oprava',
    highlights: [
      '🔊 Na počítači už anglická, německá ani španělská slova nečte český hlas. Když se hlasy v prohlížeči načítají pomalu, aplikace na ně chvilku počká.',
      '💡 Když v počítači hlas pro daný jazyk chybí, výslovnost se nepřehraje a aplikace poradí, jak ho doinstalovat.',
      '🇬🇧 Angličtinu v Chromu teď čte přirozenější hlas a samostatné slovo „I“ zazní správně jako „aj“.'
    ]
  },
  {
    id: 'cl-v1-1-1',
    version: 'v1.1.1',
    date: '23. 11. 2026',
    title: 'Kvízy: plynulejší odpovídání',
    badge: 'Vylepšení',
    highlights: [
      '⏱️ V kvízu na doma se po kliknutí na odpověď hned zastaví odpočet. Když odpovíš v poslední vteřině, uvidíš správné vyhodnocení, a ne hlášku, že vypršel čas.'
    ]
  },
  {
    id: 'cl-v1-1',
    version: 'v1.1',
    date: '21. 11. 2026',
    title: 'Nová hra: Spoj dvojice',
    badge: 'Novinka',
    highlights: [
      '🃏 V Trezoru slovíček je nová hra Spoj dvojice. Vlevo česká slova, vpravo překlady v barvách slovních druhů. Klepneš na slovo a pak na jeho dvojici. Hraješ sám a kdykoli, v němčině, angličtině i španělštině.',
      '🎯 Vybereš si, která slovíčka chceš: svoje (ta, co umíš nebo procvičuješ), celou úroveň A1 až C1, nebo ta, která máš dnes k opakování. V kole je 6, 8 nebo 10 dvojic.',
      '⚡ Za každou dvojici spojenou bez chyby dostaneš +1 XP. Spletená slovíčka se ti druhý den ukážou v Opakování.',
      '⏱️ Hra si pamatuje tvůj nejlepší čas pro každý jazyk a počet dvojic. Zkus ho překonat.'
    ]
  },
  {
    id: 'cl-v1-0',
    version: 'v1.0',
    date: '20. 11. 2026',
    title: 'SrmaLingua 1.0: tři jazyky a věty skládané z kartiček',
    badge: 'Nové vydání',
    highlights: [
      '🎉 SrmaLingua je zdarma a bez reklam. Učíš se němčinu, angličtinu nebo španělštinu od úplných začátků (A1) až po C1. Jazyk přepneš nahoře na Cestě, XP se sčítají.',
      '🧩 Věty skládáš z barevných kartiček, nic nepíšeš. Modrá jsou podstatná jména a zájmena, červená slovesa, žlutá předložky, přídavná jména a příslovce. Dvě kartičky navíc jsou vždy chyták.',
      '📍 Cesta vede po kapitolách A1 až C1. Každá lekce začíná krátkým vysvětlením gramatiky. Jsou tu i lekce s příběhy podle klasických pohádek a knih a za každou kapitolou je nekonečný trénink s novými větami.',
      '⏩ Když už něco umíš, „Umím slovíčka“ nebo „Umím věty“ tě pustí rovnou dál.',
      '🎧 Některé věty jen posloucháš. Výslovnost zajišťuje syntéza řeči tvého prohlížeče, poslech jde na 15 minut vypnout. Na iPhonu vypni tichý režim.',
      '📚 Trezor má v každém jazyce zhruba 2 500 nejdůležitějších slovíček s příkladovou větou, tvary a výslovností. Po složení věty klepneš na kterékoli slovo a uvidíš překlad.',
      '🔁 Slovíčka, která umíš, ti připomeneme těsně předtím, než by se zapomněla. Věty s chybou se ukládají do Chybovníku a vrátí se ti po pár dnech.',
      '❤️ V lekci máš 5 životů, v Klidném režimu neomezeně. Za každý den učení ti roste 🔥 série (pojistíš ji zmrazením), sbíráš ⚡ XP a plníš si denní cíl.',
      '⭐ Každý den dostanou všichni stejnou Větu dne a žebříček ukáže, kdo ji složil nejrychleji.',
      '🏆 V Komunitě najdeš žebříček (jen když chceš), přátele a pozvánky, výzvy, živý souboj se stejnými slovíčky a cechy, které spolu soutěží.',
      '🏰 V Pevnosti si za učení postupně stavíš hrad, od palisády až po královský. Za správné věty a lekce dostáváš cihly a dřevo, plníš denní úkoly a budovy ti dávají bonusy.',
      '🏫 Ověření učitelé zakládají třídy, zadávají lekce a vlastní kvízy na tabuli i na doma a vidí pokrok žáků.',
      '🙋 Bez registrace si vyzkoušíš úroveň A1. Účet zdarma odemkne všechno a uloží ti postup. SrmaLingua si přidáš i na plochu mobilu jako aplikaci.',
      '🧭 Návod po aplikaci spustíš kdykoli v Profilu. Když ti něco nefunguje, klikni na „Nahlásit chybu“ a opravíme to.'
    ]
  }
];
