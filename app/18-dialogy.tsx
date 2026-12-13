// ============================================================================
// 8. LEGAL MODALS: VOP & GDPR (Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682)
// ============================================================================
function LegalModal({
  type,
  onSwitchType,
  onClose
}: {
  type: 'vop' | 'gdpr';
  onSwitchType: (type: 'vop' | 'gdpr') => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden m-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black uppercase">
              {type === 'vop' ? <Scale size={14} /> : <Shield size={14} />}
              <span>Právní dokumentace SrmaLingua</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              {type === 'vop'
                ? 'Všeobecné obchodní podmínky (VOP)'
                : 'Zásady ochrany osobních údajů (GDPR)'}
            </h2>
            <p className="text-xs font-bold text-slate-300">
              Provozovatel a správce osobních údajů: Fyzická osoba podnikající Marek Šrajer, sídlo: Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682
            </p>
          </div>
          <button aria-label="Zavřít"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Switch Tabs between VOP & GDPR */}
        <div className="px-6 pt-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex gap-2">
          <button
            type="button"
            onClick={() => onSwitchType('vop')}
            className={`px-4 py-2.5 rounded-t-2xl font-extrabold text-xs sm:text-sm border-t-2 border-x-2 transition-all cursor-pointer ${
              type === 'vop'
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400'
                : 'bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            1. Všeobecné obchodní podmínky (VOP)
          </button>
          <button
            type="button"
            onClick={() => onSwitchType('gdpr')}
            className={`px-4 py-2.5 rounded-t-2xl font-extrabold text-xs sm:text-sm border-t-2 border-x-2 transition-all cursor-pointer ${
              type === 'gdpr'
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400'
                : 'bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            2. Ochrana osobních údajů (GDPR)
          </button>
        </div>

        {/* Legal Content Body */}
        <div className="p-6 sm:p-8 max-h-[65vh] overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {type === 'vop' ? (
            <>
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-semibold">
                <strong>Důležité upozornění:</strong> Webová aplikace <strong>SrmaLingua</strong> je uživatelům poskytována <strong>zdarma</strong> pro osobní vzdělávací účely. Kontakt na provozovatele: <strong>info@mareksrajer.cz</strong>.
              </div>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  1. Úvodní ustanovení a provozovatel
                </h3>
                <p>
                  1.1. Tyto Všeobecné obchodní podmínky (dále jen „VOP“) upravují práva a povinnosti při užívání výukové webové aplikace <strong>SrmaLingua</strong> na adrese www.srma.cz (dále jen „aplikace“).
                </p>
                <p>
                  1.2. Provozovatelem aplikace je fyzická osoba podnikající <strong>Marek Šrajer</strong>, se sídlem <strong>Malá Bělá 134, Bakov nad Jizerou</strong>, <strong>IČO: 19177682</strong>, zapsaná v živnostenském rejstříku (dále jen „Provozovatel“). Kontaktní e-mail: <strong>info@mareksrajer.cz</strong>.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  2. Předmět a bezplatný charakter služby
                </h3>
                <p>
                  2.1. Aplikace slouží ke studiu cizích jazyků (němčina A1–C1, angličtina A1–C1, španělština A1–C1): slovní zásoba, skládání vět z bloků, poslechová cvičení a Chybovník.
                </p>
                <p>
                  2.2. Aplikace i registrace jsou bezplatné. Provozovatel neúčtuje žádné poplatky ani předplatné. Osobní údaje uživatelů nejsou protiplněním za službu; zpracovávají se jen k jejímu poskytování (viz Zásady ochrany osobních údajů).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  3. Uzavření smlouvy a věk uživatele
                </h3>
                <p>
                  3.1. Aplikaci lze používat bez registrace v režimu hosta; postup se pak neukládá.
                </p>
                <p>
                  3.2. Smlouva o užívání účtu vzniká dokončením registrace, tj. zadáním 6místného kódu, který Provozovatel zašle na e-mail uživatele. Smlouva se uzavírá v češtině; tyto VOP jsou trvale dostupné v aplikaci.
                </p>
                <p>
                  3.3. Samostatně se může registrovat uživatel starší 15 let. Mladší uživatel se smí registrovat jen se souhlasem rodiče nebo jiného zákonného zástupce. Rodič nebo zákonný zástupce může v rámci svého účtu vytvořit dětské profily pro děti mladší 15 let a odpovídá za jejich používání.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  4. Uživatelský účet a pravidla užívání
                </h3>
                <p>
                  4.1. Uživatel chrání své heslo a nesděluje ho třetím osobám. Provozovatel heslo nezná, ukládá ho jen v jednosměrně zašifrované podobě.
                </p>
                <p>
                  4.2. Uživatel nesmí zasahovat do technického chodu aplikace, obcházet její zabezpečení, hromadně ani strojově stahovat její obsah, ani vkládat do hlášení chyb nezákonný či urážlivý obsah. Takové hlášení může Provozovatel smazat.
                </p>
                <p>
                  4.3. Provozovatel může vybraným uživatelům přidělit pomocnou roli (Helfer, Korektor, Editor). Kdo takovou roli má, smí údaje jiných uživatelů, které při ní uvidí, použít jen k plnění této role a je povinen o nich zachovávat mlčenlivost.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  5. Obsah aplikace a autorská práva
                </h3>
                <p>
                  5.1. Výukový obsah (slovíčka, věty, cvičení, texty, logo a grafika) je chráněn autorským právem. Uživatel jej smí užívat jen pro své osobní studium; jiné užití (kopírování, šíření, prodej) vyžaduje souhlas Provozovatele.
                </p>
                <p>
                  5.2. Odesláním hlášení chyby dává uživatel Provozovateli bezplatné svolení použít text a přiložený snímek obrazovky k opravě a zlepšení aplikace.
                </p>
                <p>
                  5.3. Aplikace je zdarma. Uživatel může projekt dobrovolně podpořit převodem na účet Provozovatele (sekce „Podpořit projekt“). Příspěvek není podmínkou používání aplikace a není za něj poskytováno žádné protiplnění: dárce nezískává žádné funkce, výhody ani zvýhodnění v aplikaci. Na přání dárce může Provozovatel po ověření platby zveřejnit poděkování v Síni slávy.
                </p>
                <p>
                  5.4. Členové týmu (role Helfer, Korektor a Editor) před začátkem spolupráce přijímají v aplikaci Dohodu o spolupráci a licenci. Udělují v ní Provozovateli licenci ke svým příspěvkům a zavazují se k mlčenlivosti o osobních údajích uživatelů.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  6. Dostupnost a odpovědnost
                </h3>
                <p>
                  6.1. Protože je aplikace bezplatná, Provozovatel nezaručuje její nepřetržitou dostupnost ani úplnou bezchybnost výukového obsahu. Chyby lze nahlásit tlačítkem „Nahlásit chybu“.
                </p>
                <p>
                  6.2. Výslovnost v poslechových cvičeních vytváří hlasová syntéza prohlížeče, nikoli rodilí mluvčí.
                </p>
                <p>
                  6.3. Tím není dotčena odpovědnost Provozovatele za škodu způsobenou úmyslně nebo z hrubé nedbalosti ani jiná práva, která spotřebiteli přiznává zákon.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  7. Ukončení smlouvy
                </h3>
                <p>
                  7.1. Uživatel může smlouvu kdykoli ukončit smazáním účtu v sekci Profil (tlačítko „Smazat účet“) nebo e-mailem na <strong>info@mareksrajer.cz</strong>. Před smazáním si může v Profilu stáhnout svá data.
                </p>
                <p>
                  7.2. Provozovatel může účet zrušit, pokud uživatel závažně nebo opakovaně porušuje tyto VOP, a dále při ukončení provozu aplikace. Ukončení provozu oznámí uživatelům e-mailem nejméně 30 dní předem.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  8. Změny VOP
                </h3>
                <p>
                  8.1. Provozovatel může VOP změnit, zejména kvůli změně funkcí aplikace nebo právních předpisů. Změnu oznámí registrovaným uživatelům e-mailem nebo v aplikaci nejméně 14 dní před její účinností.
                </p>
                <p>
                  8.2. Uživatel, který se změnou nesouhlasí, může do její účinnosti smazat účet. Pokud účet dále používá, platí nové znění.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  9. E-maily z aplikace
                </h3>
                <p>
                  9.1. Provozní e-maily: ověřovací kód při registraci, kód pro obnovu hesla a pro změnu e-mailu, upozornění na změnu e-mailu, uvítání, potvrzení změny profilu, potvrzení přijetí či opravy nahlášené chyby, oznámení o schválení učitelského účtu a e-mail rodiči, když se jeho dítě přidá do školní třídy. Odesílají se z adres <strong>noreply@srma.cz</strong> a <strong>danke@srma.cz</strong>.
                </p>
                <p>
                  9.2. Volitelné e-maily, které lze vypnout v Profilu nebo odkazem v e-mailu: večerní připomínka série (jen pokud si ji uživatel zapne), připomínka po 7 a po 30 dnech bez učení (nejvýše dvě za jednu pauzu), týdenní přehled o učení, týdenní souhrn pro rodiče o učení dětí a nejvýše tři tipy pro nové učitele v prvních 10 dnech po schválení učitelského účtu. Nejde o obchodní sdělení.
                </p>
                <p>
                  9.3. Provozovatel dále nabízí aplikaci školám jednotlivými e-maily ze schránky <strong>skoly@srma.cz</strong> (kontakt z veřejného rejstříku škol, nejvýše jedna nabídka a jedna připomínka); škola, která odpoví, že nemá zájem, další e-mail nedostane. Tyto e-maily nejsou určeny uživatelům aplikace.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  10. Řešení sporů a závěrečná ustanovení
                </h3>
                <p>
                  10.1. Stížnosti vyřizuje Provozovatel na adrese <strong>info@mareksrajer.cz</strong>.
                </p>
                <p>
                  10.2. Spotřebitel má právo na mimosoudní řešení sporu. Příslušným subjektem je <strong>Česká obchodní inspekce</strong>, Gorazdova 1969/24, 120 00 Praha 2, adr.coi.gov.cz.
                </p>
                <p>
                  10.3. Tyto VOP se řídí právním řádem České republiky a jsou účinné od 3. 12. 2026.
                </p>
              </section>

            </>
          ) : (
            <>
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-semibold">
                <strong>Správce osobních údajů:</strong> fyzická osoba podnikající <strong>Marek Šrajer</strong>, se sídlem <strong>Malá Bělá 134, Bakov nad Jizerou</strong>, <strong>IČO: 19177682</strong>, zapsaná v živnostenském rejstříku. Dotazy a žádosti týkající se osobních údajů posílejte na <strong>info@mareksrajer.cz</strong>.
              </div>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  1. Kdo Vaše údaje zpracovává
                </h3>
                <p>
                  Správcem osobních údajů podle nařízení (EU) 2016/679 (GDPR) je fyzická osoba podnikající <strong>Marek Šrajer</strong>, se sídlem <strong>Malá Bělá 134, Bakov nad Jizerou</strong>, <strong>IČO: 19177682</strong>, zapsaná v živnostenském rejstříku, provozovatel aplikace <strong>SrmaLingua</strong>. Kontakt: <strong>info@mareksrajer.cz</strong>. Pověřence pro ochranu osobních údajů správce nejmenoval, protože mu to zákon neukládá.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  2. Jaké údaje, proč, na jakém základě a jak dlouho
                </h3>
                <div className="overflow-x-auto"><table className="w-full text-left border-collapse text-[11px] sm:text-xs"><thead className="bg-slate-50 dark:bg-slate-800"><tr><th className="p-2 border border-slate-200 dark:border-slate-700 font-black">Účel</th><th className="p-2 border border-slate-200 dark:border-slate-700 font-black">Údaje</th><th className="p-2 border border-slate-200 dark:border-slate-700 font-black">Právní základ (čl. 6 odst. 1 GDPR)</th><th className="p-2 border border-slate-200 dark:border-slate-700 font-black">Doba uložení</th></tr></thead><tbody><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Vedení účtu a ukládání studijního postupu</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, přezdívka, otisk hesla (hash), role, studijní postup a nastavení, datum poslední návštěvy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, čl. 6 odst. 1 písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Ověření e-mailu při registraci</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, 6místný kód</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">kód platí 10 minut; nedokončená registrace zaniká s koncem relace</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Provozní e-maily (ověření, uvítání, změna profilu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, přezdívka</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">po dobu existence účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Hlášení chyb</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">popis, kategorie, případný snímek obrazovky; u přihlášeného e-mail a přezdívka z účtu, u hosta dobrovolně zadaný e-mail</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na opravě a zlepšení aplikace, písm. f)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vyřešení a poté 2 roky; pak se automaticky maže</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Dobrovolná podpora projektu a Síň slávy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">jméno nebo přezdívka, částka, vzkaz, datum; u přihlášeného e-mail z účtu, u hosta dobrovolně zadaný e-mail</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">zveřejnění v Síni slávy: souhlas, písm. a); spárování platby a poděkování: oprávněný zájem, písm. f)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do odvolání souhlasu, smazání účtu nebo smazání záznamu; souhlas lze odvolat na info@mareksrajer.cz</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Večerní připomínky e-mailem</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, údaj o zapnutí připomínek, datum posledního odeslání</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">souhlas, písm. a) (přepínač v Profilu, lze kdykoli vypnout i odkazem v e-mailu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí připomínek nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">E-mail po pauze v učení (po 7 a po 30 dnech)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, datum poslední změny účtu, jazyk s nejvíce XP a počet dokončených lekcí v něm, který e-mail a kdy byl odeslán</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na tom, aby se uživatel mohl vrátit k rozpracované výuce, písm. f); vypnutím v Profilu nebo odkazem v e-mailu vznesete námitku a e-maily už nechodí</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Týdenní souhrn pro rodiče (e-mail v neděli)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail rodiče; přezdívky jeho dětských profilů, jejich lekce a hvězdičky za týden, celkové hvězdičky, nálepky, hotová témata a slova k opakování; týden posledního odeslání</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na tom, aby rodič věděl, jak se dítě učí, písm. f); vypnutím v Profilu nebo odkazem v e-mailu vznesete námitku a e-maily už nechodí</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí, smazání dětských profilů nebo účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Upozornění v mobilu (připomínka série)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">technická adresa odběru, kterou vytvoří prohlížeč zařízení (bez jména a e-mailu); den učení a série z Vašeho postupu</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">souhlas, písm. a) (přepínač v Profilu, lze kdykoli vypnout; vypnutím v prohlížeči odběr zanikne)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí, zániku odběru v prohlížeči nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Týdenní přehled o učení (e-mail v neděli)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail; počet lekcí a XP za týden po jazycích, série dní; týden posledního odeslání</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na tom, abyste viděli svůj pokrok a neztratili sérii, písm. f); posíláme jen v týdnech, kdy jste se učili; vypnutím v Profilu nebo odkazem v e-mailu vznesete námitku a e-maily už nechodí</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Žebříček, přátelé a výzvy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">ve veřejném žebříčku přezdívka, XP a série dní; přátelům navíc počet ovládnutých slovíček a dokončených úrovní; seznam přátel, výsledky výzev a kód Vaší pozvánky s počtem registrací přes ni; za registraci přes pozvánku si oba připíšete ochranu série; v týdenní lize vidí ostatní hráči skupiny (do 20 lidí) Vaše XP za týden a přezdívku jen při veřejném profilu, jinak „Anonymní hráč“</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">veřejný žebříček: souhlas, písm. a) (přepínač v sekci Komunita, lze kdykoli vypnout); přátelé a výzvy: plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do vypnutí žebříčku, odebrání přítele nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Cechy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">název a popis cechu (vidí všichni přihlášení); členům cechu navíc přezdívky ostatních členů, jejich role, přinesené XP a historie dění v cechu</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do odchodu z cechu nebo smazání účtu; nasbírané XP zůstávají cechu bez vazby na osobu, cech zaniká odchodem posledního člena</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Věta dne</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">denní výsledek (čas a zda bez chyby); jménem se v denním žebříčku zobrazí jen hráči s veřejným profilem v žebříčku</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b); zobrazení jména: souhlas, písm. a) (přepínač v sekci Komunita)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Školní třídy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">název třídy a kód; učiteli třídy přezdívka žáka, XP, série, počet dokončených lekcí, poslední den učení, splnění úkolu v jazyce třídy a týdenní souhrn za poslední 4 týdny (počet lekcí a XP)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">souhlas žáka při vstupu do třídy, písm. a) (odchodem ze třídy se souhlas odvolá); vedení třídy: plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do odchodu ze třídy, smazání třídy nebo smazání účtu; týdenní souhrn nejvýše 8 týdnů</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Školní třídy – kdo je smí zakládat</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">třídu zakládá jen ověřený učitelský účet (role Učitel, schvaluje provozovatel nebo pověřený člen týmu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na ochraně žáků, písm. f)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">–</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Žádost o učitelský účet a učitelský účet</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">název školy, vyučované jazyky, nepovinná poznámka, stav a datum žádosti; u schváleného učitele role Učitel a jím vytvořené kvízy</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Kvízy pro třídu (i pro hráče bez účtu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">hráč bez účtu: zvolená přezdívka (stačí přezdívka, celé jméno nepište), odpovědi, body a čas odpovědi; náhodný identifikátor hry, který se drží jen v paměti otevřené stránky (do prohlížeče nic neukládáme); hráč s účtem: přezdívka z účtu a stejné výsledky. Výsledky hry vidí učitel, který kvíz spustil, a ostatní hráči v pořadí (přezdívka a body)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">hráč s účtem: plnění smlouvy, písm. b); hráč bez účtu: oprávněný zájem na provedení hry, kterou spustil učitel, písm. f); IP adresa při vstupu do hry kvůli ochraně proti zneužití (viz Zabezpečení)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">hra se i s hráči a odpověďmi maže 60 dní po skončení; účast v kvízech se maže i se smazáním účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Tipy pro nové učitele e-mailem (nejvýše 3 e-maily v prvních 10 dnech po schválení učitelského účtu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">e-mail, datum schválení účtu, zda už máte třídu a kvíz (abychom neposílali zbytečný tip), který tip a kdy byl odeslán</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem pomoci učiteli začít s aplikací, písm. f); odkazem v e-mailu vznesete námitku a další tipy už nechodí</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do odhlášení nebo smazání účtu</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Nabídka aplikace školám e-mailem (oslovování škol)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">název školy a její kontaktní e-mail z veřejného rejstříku škol, oslovení; kdy jsme poslali e-mail a připomínku; zda a kdy škola odpověděla a naše vzájemná korespondence; zda a kdy někdo otevřel odkaz v e-mailu (datum prvního otevření a počet)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem nabídnout školám bezplatnou výukovou aplikaci, písm. f); proti dalším e-mailům se lze ohradit odpovědí nebo na skoly@srma.cz a škola už žádný další nedostane</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">po dobu oslovování; údaje o otevření odkazu nejvýše 1 rok od odeslání e-mailu; u školy, která si další e-maily nepřeje, ponecháme jen adresu, abychom ji znovu neoslovili</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Zabezpečení a ochrana proti zneužití (omezení pokusů o přihlášení, spamu)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">IP adresa, zadaný e-mail či přezdívka, typ události, čas</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem na bezpečnosti aplikace, písm. f)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">90 dní; pak se automaticky maže</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Udržení přihlášení</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">identifikátor relace v cookie SRMASESSID</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">plnění smlouvy, písm. b)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">nejvýše 30 dní</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Zálohy databáze (obnova po havárii)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">kopie všech výše uvedených údajů</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">oprávněný zájem, písm. f)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">na serveru 14 dní, šifrované kopie mimo server nejvýše 3 měsíce</td></tr><tr><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">Dětský profil: výuka dítěte v dětském režimu</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">přezdívka, školní ročník (třída), PIN jako otisk (hash), postup (hvězdičky, nálepky a nejvýše 30 slov k opakování), výsledky kvízů od učitele (body a odpovědi)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">souhlas rodiče nebo zákonného zástupce, písm. a)</td><td className="p-2 border border-slate-200 dark:border-slate-700 align-top">do smazání dětského profilu nebo účtu rodiče; hra s výsledky kvízu se maže zpravidla 60 dní po skončení, nebo dřív, když ji učitel smaže</td></tr></tbody></table></div>
                <p>
                  Uplatňuje-li správce oprávněný zájem, posoudil, že nepřevažuje nad Vašimi právy: jde o malý rozsah údajů a krátké lhůty.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  3. Je poskytnutí údajů povinné?
                </h3>
                <p>
                  Bez e-mailu a hesla nelze založit účet, protože jsou potřeba k přihlášení a ověření. Aplikaci ale můžete používat i jako host bez poskytnutí jakýchkoli údajů. E-mail v hlášení chyby od hosta je dobrovolný. Automatizované rozhodování ani profilování neprobíhá.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  4. Kdo k údajům má přístup
                </h3>
                <ul className="list-disc pl-5 space-y-1"><li><strong>Webglobe, s.r.o.</strong> (služba Endora): webhosting, server a databáze v České republice.</li><li><strong>Seznam.cz, a.s.</strong>: e-mailové schránky domény srma.cz, přes které odcházejí a přicházejí e-maily.</li><li>Jen když si zapnete upozornění v mobilu: služba upozornění výrobce Vašeho prohlížeče (např. Google, Apple, Mozilla), která upozornění doručí. Posíláme jí jen technickou adresu odběru bez jakéhokoli obsahu; text upozornění je uložený přímo ve Vašem zařízení.</li><li>Osoby s pomocnou rolí (Helfer, Korektor, Editor) a administrátor, kteří vidí hlášení chyb. Členové týmu jsou vázáni mlčenlivostí podle Dohody o spolupráci a e-mail nahlašovatele vidí jen administrátor. U věty, kterou člen týmu označí jako ověřenou, si ukládáme jeho účet a čas ověření.</li></ul>
                <p>
                  Písmo, knihovny a styly aplikace se načítají přímo z našeho serveru, takže Vaše IP adresa se při návštěvě nepředává dalším firmám (např. Googlu). Údaje neprodáváme a mimo Evropskou unii je nepředáváme; jedinou výjimkou je technická adresa odběru u upozornění v mobilu, pokud si je zapnete: služby upozornění Googlu a Applu mohou běžet i v USA (v rámci EU–US Data Privacy Framework).
                </p>
                <p>
                  Poslechová cvičení používají hlasovou syntézu Vašeho prohlížeče. Některé prohlížeče (např. Chrome s online hlasy) k tomu posílají cizojazyčný text výrobci prohlížeče; nejde o Vaše osobní údaje.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  5. Cookies a data v prohlížeči
                </h3>
                <p>
                  Používáme jen technicky nezbytná úložiště, proto nepotřebujeme cookie lištu:
                </p>
                <ul className="list-disc pl-5 space-y-1"><li>cookie <strong>SRMASESSID</strong>: udržení přihlášení (nejvýše 30 dní, chráněná proti čtení skripty),</li><li>cookie <strong>srma_dev</strong>: jen u účtu správce (Admin) – rozpozná známé zařízení, aby správce dostal upozornění na přihlášení z nového zařízení,</li><li>localStorage: zvolený tmavý režim, režim snadnějšího čtení, dočasné ztlumení poslechu, zvolený jazyk kurzu (<strong>srma_course</strong>) a to, že jste zavřeli nabídku instalace aplikace (<strong>srma_install_dismissed</strong>); pokud rodič při přihlášení dítěte zaškrtne „Zapamatovat na tomto zařízení“, také e-mail rodiče a přezdívka dítěte (viz bod 6).</li></ul>
                <p>
                  Analytické ani reklamní cookies nepoužíváme.
                </p>
                <p>
                  Pro zlepšování lekcí počítáme jen anonymní souhrny: kolikrát byla daná úroveň za den spuštěna a dokončena, do které věty se v ní došlo, ve kterých větách se chybovalo (každá věta nejvýš jednou za spuštění lekce) a kolikrát v ní došla srdíčka, a kolikrát za den někdo vyzkoušel aplikaci jako host, dokončil v ní lekci a poté se zaregistroval, zkusil ukázkovou větu na úvodní stránce a prošel jednotlivými kroky registrace (otevření formuláře, odeslání, potvrzení kódu), a kolikrát se někdo zaregistroval poté, co přišel z odkazu v e-mailu, který jsme poslali škole. Neukládáme k tomu žádný identifikátor uživatele, IP adresu ani cookie, takže z těchto čísel nelze nikoho poznat. Když aplikace ve Vašem prohlížeči narazí na chybu, pošle nám jen text chyby, místo v kódu a verzi aplikace, opět bez identifikátoru uživatele, IP adresy a cookie, abychom chybu mohli opravit; tato hlášení mažeme po 30 dnech.
                </p>
                <p>
                  Měříme také návštěvnost, tedy kolik návštěv má web za den, jak dlouho průměrně trvají a kolik z nich je bez přihlášení. Děláme to bez cookies a bez ukládání čehokoli do Vašeho prohlížeče: stránka si při otevření vytvoří náhodné číslo návštěvy, které existuje jen v paměti otevřené záložky a zavřením zmizí, a zhruba jednou za minutu pošle krátký signál, že je stránka stále otevřená. IP adresu ani údaje o zařízení k tomu neukládáme. Náhodné číslo návštěvy smažeme nejpozději do 2 dnů, dál uchováváme jen denní součty, ze kterých nelze nikoho poznat. K součtům přidáváme i to, odkud návštěva přišla, jen jako druh zdroje (např. vyhledávač Google nebo Seznam, sociální síť, jiný web, přímý vstup) nebo název naší stránky, ze které přišla, a kolik registrací z kterého zdroje vzniklo; celou adresu předchozí stránky neukládáme. Při registraci si k novému účtu uložíme i tento druh zdroje (u našich stránek jen „naše stránky“, bez názvu stránky), abychom viděli, ze kterých zdrojů se lidé k učení vracejí; údaj je součástí exportu Vašich dat a po 3 měsících od registrace se automaticky maže. Právním základem je náš oprávněný zájem na zlepšování aplikace (čl. 6 odst. 1 písm. f) GDPR).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  6. Dětské profily
                </h3>
                <p>
                  Rodič nebo jiný zákonný zástupce starší 18 let může ve svém účtu vytvořit až 5 dětských profilů. Při jejich přidání potvrdí svým heslem a zaškrtnutím, že je starší 18 let a že za dítě odpovídá; tímto způsobem rodič uděluje souhlas se zpracováním údajů dítěte.
                </p>
                <p>
                  O dítěti zpracováváme jen přezdívku, školní ročník (třídu), PIN (uložený pouze jako jednosměrný otisk, nikoli v čitelné podobě) a postup v učení, tedy hvězdičky, nálepky a nejvýše 30 slov, ve kterých se dítě spletlo (aby si je mohlo zopakovat; vidí je i rodič v Profilu a slovo se smaže, když ho dítě dvakrát uhodne správně), a technické záznamy o přihlášení (viz Zabezpečení). Nic o dítěti se nezveřejňuje: dítě se neobjevuje v žebříčku a nemá přátele, cechy ani výzvy; přezdívku v kvízu vidí jen spoluhráči téže hry. Dítěti nikdy neposíláme e-maily; všechna sdělení chodí rodiči. Rodiči v neděli posíláme krátký týdenní souhrn o učení jeho dětí (jen když se v posledních 4 týdnech učily); vypnout ho lze v Profilu v kartě Moje děti nebo odkazem v e-mailu.
                </p>
                <p>
                  Dítě se může kódem od učitele přidat do dětské školní třídy. Učitel pak uvidí jeho přezdívku, školní ročník, hvězdičky a dokončené lekce, i po týdnech za poslední 4 týdny, nikoli e-mail ani jiné údaje. Rodič o přidání dostane e-mail a může dítě ze třídy kdykoli odebrat v Profilu v části Moje děti.
                </p>
                <p>
                  Dítě si může dětskou třídu zahrát i jako host, jen se zadáním kódu třídy. O hostovi se nic neukládá: žádná přezdívka ani výsledky, hvězdičky zůstanou jen v otevřené stránce.
                </p>
                <p>
                  Když dítě s profilem hraje kvíz od učitele, uloží se k němu výsledek včetně jednotlivých odpovědí (body, správné odpovědi a čas odpovědi). Přezdívku a body vidí učitel, který kvíz spustil, a ostatní hráči téže hry v pořadí, u živé hry také na tabuli. Hra se i s výsledky maže zpravidla 60 dní po skončení, nebo dřív, když ji učitel smaže. Hvězdičky za kvíz se ukládají do postupu dítěte. Host se v kvízu zapíše jen přezdívkou, stejně jako v ostatních kvízech. Výsledky kvízů dětí jsou součástí exportu údajů rodiče.
                </p>
                <p>
                  Rodič může dětský profil kdykoli smazat. Smazáním účtu rodiče se smažou i všechny jeho dětské profily a export údajů rodiče obsahuje i údaje dětí.
                </p>
                <p>
                  Pokud rodič při přihlášení dítěte zaškrtne „Zapamatovat na tomto zařízení“, prohlížeč si pod klíčem <strong>srma_kid_device</strong> uloží e-mail rodiče a přezdívku dítěte (PIN ne). Údaj lze odstranit tlačítkem „Zapomenout toto zařízení“.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  7. Zabezpečení
                </h3>
                <p>
                  Hesla ukládáme jen jako jednosměrný otisk (hash), komunikace probíhá šifrovaně (HTTPS), počet pokusů o přihlášení je omezen a přístup k údajům mají jen oprávněné osoby. Změna e-mailu vyžaduje heslo a kód z nové adresy, po změně hesla se odhlásí všechna ostatní zařízení. Zálohy databáze se drží na serveru 14 dní; kopie, které odcházejí mimo server, jsou zašifrované a správce je uchovává nejvýše 3 měsíce. Pokud by došlo k úniku údajů, správce ho do 72 hodin ohlásí Úřadu pro ochranu osobních údajů a při vysokém riziku bez zbytečného odkladu informuje i dotčené uživatele.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  8. Vaše práva
                </h3>
                <ul className="list-disc pl-5 space-y-1"><li><strong>přístup</strong> k údajům a jejich <strong>přenositelnost</strong>: v sekci Profil tlačítkem „Stáhnout moje data“,</li><li><strong>oprava</strong>: přezdívku a e-mail upravíte v sekci Profil (změnu e-mailu potvrdíte heslem a kódem z nové adresy),</li><li><strong>výmaz</strong>: v sekci Profil tlačítkem „Smazat účet“; účet i studijní postup se smažou okamžitě,</li><li><strong>omezení zpracování</strong>,</li><li><strong>stížnost</strong> u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, www.uoou.gov.cz.</li></ul>
                <strong>Právo vznést námitku:</strong> proti zpracování na základě oprávněného zájmu (hlášení chyb, bezpečnostní záznamy) můžete kdykoli vznést námitku na <strong>info@mareksrajer.cz</strong>. Údaje pak přestaneme zpracovávat, ledaže prokážeme závažné důvody, které převažují nad Vašimi zájmy.
                <p>
                  Žádosti posílejte z e-mailu svého účtu na <strong>info@mareksrajer.cz</strong>. Vyřídíme je bez zbytečného odkladu, nejpozději do 1 měsíce.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-black text-slate-900 dark:text-white text-base">
                  9. Účinnost a změny
                </h3>
                <p>
                  Tyto zásady jsou účinné od 30. 11. 2026 (doplněny tipy pro nové učitele e-mailem, anonymní počet chyb ve větách, zdroj návštěvy, zdroj registrace a datum poslední návštěvy u účtu; 28. 11. 2026 doplněn týdenní přehled o učení, anonymní hlášení chyb aplikace, upozornění v mobilu, týdenní ligy, odměna za pozvánku, oslovování škol e-mailem a měření kroků ukázky a registrace; 26. 11. 2026 týdenní souhrn pro rodiče, opakování slov v dětském režimu a e-mail po pauze v učení; dříve týdenní přehled ve školních třídách, kvízy pro malé, dětské profily, měření návštěvnosti bez cookies, kvízy pro třídu a učitelské účty). O podstatných změnách budeme registrované uživatele informovat e-mailem nebo v aplikaci.
                </p>
              </section>

            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-8 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            SrmaLingua • Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou • IČO: 19177682
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs sm:text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 cursor-pointer"
          >
            Rozumím a zavřít
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. "NOVINKY A AKTUALIZACE" (CHANGELOG TIMELINE MODAL + ADMIN PUBLISHER)
// ============================================================================
function ChangelogModal({
  entries,
  isAdmin,
  onPublish,
  onClose
}: {
  entries: ChangelogEntry[];
  isAdmin: boolean;
  onPublish: (entry: {
    version: string;
    title: string;
    badge: string;
    highlights: string[];
  }) => void;
  onClose: () => void;
}) {
  const [version, setVersion] = useState('v2.1');
  const [badge, setBadge] = useState('Aktualizace');
  const [title, setTitle] = useState('');
  const [highlightsRaw, setHighlightsRaw] = useState('');

  const handleAdminAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const list = highlightsRaw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    onPublish({
      version: version.trim() || 'v2.1',
      title: title.trim(),
      badge: badge.trim() || 'Novinka',
      highlights: list.length > 0 ? list : [title.trim()]
    });
    setTitle('');
    setHighlightsRaw('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-indigo-600 text-white p-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-black uppercase">
              <Bell size={14} />
              <span>Přehled aktualizací SrmaLingua</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Novinky a aktualizace SrmaLingua
            </h2>
            <p className="text-xs font-bold text-indigo-100">
              Přehled nových funkcí, oprav a vylepšení výukové platformy.
            </p>
          </div>
          <button aria-label="Zavřít"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[68vh] overflow-y-auto space-y-6">
          {/* Admin Quick Publisher inside Modal */}
          {isAdmin && (
            <form
              onSubmit={handleAdminAdd}
              className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-800 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-black uppercase text-purple-700 dark:text-purple-300">
                <ShieldCheck size={16} />
                <span>Admin: Přidat novou aktualizaci do přehledu</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="Verze (např. v2.1)"
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-xs font-bold text-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="Štítek"
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-xs font-bold text-slate-800 dark:text-white"
                />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Nadpis aktualizace"
                  className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-xs font-bold text-slate-800 dark:text-white"
                />
              </div>
              <textarea
                rows={2}
                value={highlightsRaw}
                onChange={(e) => setHighlightsRaw(e.target.value)}
                placeholder="Body změn (každý na nový řádek)…"
                className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-700 text-xs font-medium text-slate-800 dark:text-white"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs cursor-pointer"
                >
                  Publikovat novinku
                </button>
              </div>
            </form>
          )}

          {/* Timeline Feed */}
          <div className="relative pl-6 border-l-2 border-indigo-200 dark:border-indigo-900 space-y-6">
            {entries.map((item, idx) => (
              <div key={item.id} className="relative">
                <div
                  className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 ${
                    idx === 0
                      ? 'bg-indigo-600 border-indigo-200 dark:border-indigo-950'
                      : 'bg-slate-300 dark:bg-slate-700 border-white dark:border-slate-900'
                  }`}
                />
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-black text-xs">
                        {item.version}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs">
                        {item.badge}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-400">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-800 dark:text-white">
                    {item.title}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                    {item.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 sm:px-8 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm rounded-2xl border-b-4 border-indigo-800 active:border-b-0 active:translate-y-0.5 cursor-pointer"
          >
            Zavřít novinky
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. BUG REPORT MODAL WITH SCREENSHOT UPLOAD & AUTOMATED EMAIL CONFIRMATION
// ============================================================================
function BugReportModal({
  accountEmail,
  defaultName,
  onSubmit,
  onClose
}: {
  accountEmail: string | null;
  defaultName: string;
  onSubmit: (payload: {
    reporterEmail: string;
    reporterName: string;
    category: BugCategory;
    description: string;
    screenshotDataUrl?: string;
  }) => Promise<void>;
  onClose: () => void;
}) {
  const [reporterEmail, setReporterEmail] = useState('');
  const [sending, setSending] = useState(false);
  const confirmEmail = accountEmail || reporterEmail.trim();
  const [reporterName, setReporterName] = useState(defaultName);
  const [category, setCategory] = useState<BugCategory>('Gramatika/Věta');
  const [description, setDescription] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState<
    string | undefined
  >(undefined);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const original = ev.target?.result;
      if (typeof original !== 'string') return;
      // Downscale & compress screenshot (max 1600 px, JPEG) so the e-mail stays small
      const img = new Image();
      img.onload = () => {
        try {
          const MAX_SIDE = 1600;
          const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setScreenshotDataUrl(original);
            return;
          }
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setScreenshotDataUrl(canvas.toDataURL('image/jpeg', 0.8));
        } catch {
          setScreenshotDataUrl(original);
        }
      };
      img.onerror = () => setScreenshotDataUrl(original);
      img.src = original;
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!accountEmail && reporterEmail.trim() && !isValidEmailAddress(reporterEmail.trim())) {
      setErrorMsg('Zadaný e-mail není platný. Můžeš ho také nechat prázdný.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Popiš prosím stručně chybu, na kterou jsi narazil(a).');
      return;
    }

    setSending(true);
    onSubmit({
      reporterEmail: accountEmail ? '' : reporterEmail.trim(),
      reporterName: reporterName.trim(),
      category,
      description: description.trim(),
      screenshotDataUrl
    })
      .then(() => setSubmitted(true))
      .catch((err) => setErrorMsg(err.message))
      .finally(() => setSending(false));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-rose-600 text-white p-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-black uppercase">
              <Bug size={14} />
              <span>Podpora SrmaLingua</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">
              Nahlásit chybu
            </h2>
            <p className="text-xs font-bold text-rose-100">
              Narazil(a) jsi na překlep nebo chybu? Napiš nám krátký popis nebo přilož snímek obrazovky. Obratem ti pošleme potvrzení o přijetí, a jakmile chybu opravíme, dáme ti vědět e-mailem.
            </p>
          </div>
          <button aria-label="Zavřít"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-xl font-black text-slate-800 dark:text-white">
              Hlášení jsme přijali – Danke! 🙌
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
              Moc děkujeme, že nám pomáháš vylepšovat aplikaci{' '}
              <strong>SrmaLingua</strong>! Tvoje hlášení jsme v pořádku přijali a předali k prověření.{' '}
              {confirmEmail ? (
                <>
                  Na tvou adresu{' '}
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {confirmEmail}
                  </strong>{' '}
                  jsme právě odeslali potvrzovací e-mail, a jakmile chybu opravíme, dáme ti vědět.
                </>
              ) : (
                'Protože jsi nezadal(a) e-mail, potvrzení ani zprávu o opravě ti poslat nemůžeme.'
              )}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 cursor-pointer"
            >
              Zpět do aplikace SrmaLingua
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {accountEmail ? (
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Potvrzení přijde na
                  </label>
                  <div className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-600 dark:text-slate-300 truncate">
                    {accountEmail}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Tvůj e-mail (nepovinný)
                  </label>
                  <input
                    type="email"
                    value={reporterEmail}
                    onChange={(e) => setReporterEmail(e.target.value)}
                    placeholder="pro potvrzení a zprávu o opravě"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Kategorie chyby
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BugCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="Gramatika/Věta">Gramatika/Věta</option>
                  <option value="Vzhled/UI">Vzhled/UI</option>
                  <option value="Účet/Přihlášení">Účet/Přihlášení</option>
                  <option value="Jiné">Jiné</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Popis chyby *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Popiš prosím, v jaké lekci nebo větě se chyba objevila…"
                className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-medium text-sm text-slate-800 dark:text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            {/* Screenshot / Photo Upload with Live Base64 Thumbnail Preview */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Snímek obrazovky / Fotografie (volitelné)
              </label>
              <div className="flex flex-col gap-3">
                <label className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2.5 text-xs font-extrabold text-slate-600 dark:text-slate-300 cursor-pointer transition-colors">
                  <ImageIcon size={18} className="text-rose-500" />
                  <span>
                    {screenshotDataUrl
                      ? 'Změnit nahraný snímek obrazovky'
                      : 'Vybrat obrázek ze zařízení (PNG, JPG, WebP)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {screenshotDataUrl && (
                  <div className="relative p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <img
                        src={screenshotDataUrl}
                        alt="Náhled snímku obrazovky"
                        className="w-16 h-16 rounded-xl object-cover border border-slate-300 dark:border-slate-600 shrink-0"
                      />
                      <div className="text-xs">
                        <p className="font-black text-slate-800 dark:text-white">
                          Náhled přiloženého snímku
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                          Obrázek bude přiložen k hlášení chyby.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScreenshotDataUrl(undefined)}
                      className="p-1.5 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold cursor-pointer"
                      title="Odebrat snímek"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-extrabold text-xs sm:text-sm cursor-pointer"
              >
                Zrušit
              </button>
              <button
                type="submit"
                disabled={sending}
                className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs sm:text-sm border-b-4 border-rose-800 active:border-b-0 active:translate-y-0.5 flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Send size={15} />
                <span>{sending ? 'Odesílám…' : 'Odeslat hlášení'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 11. AUTOMATED EMAIL NOTIFICATION TOAST PREVIEW
// ============================================================================
function EmailToastNotification({
  emailLog,
  onClose
}: {
  emailLog: EmailNotificationLog;
  onClose: () => void;
}) {
  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:w-full max-w-md z-50 bg-slate-900 text-white rounded-3xl border-2 border-emerald-500 shadow-2xl p-5 space-y-2.5 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <SrmaLogo className="w-10 h-10 rounded-xl" />
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400 block">
              E-mail odeslán • SrmaLingua
            </span>
            <h4 className="font-black text-xs sm:text-sm leading-snug">
              {emailLog.subject}
            </h4>
          </div>
        </div>
        <button aria-label="Zavřít"
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>

      <div className="text-xs text-slate-300 bg-slate-800/90 rounded-2xl p-3 border border-slate-700 space-y-1.5">
        <div className="font-bold text-slate-400">
          Odesílatel:{' '}
          <span className="text-emerald-400">
            {emailLog.from ||
              (emailLog.type === 'welcome_general'
                ? 'SrmaLingua <noreply@srma.cz>'
                : 'Tým SrmaLingua <danke@srma.cz>')}
          </span>
        </div>
        <div className="font-bold text-slate-400">
          Adresát: <span className="text-white">{emailLog.to}</span>
        </div>
        <p className="leading-relaxed text-slate-200 whitespace-pre-line">
          {emailLog.body}
        </p>
        <div className="pt-2 mt-1 border-t border-slate-700/80 text-[10px] font-semibold text-slate-400">
          SrmaLingua (www.srma.cz) • Provozovatel: Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682
        </div>
      </div>
    </div>
  );
}

