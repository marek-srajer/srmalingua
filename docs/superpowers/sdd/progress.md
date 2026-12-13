# SDD ledger — plan: docs/superpowers/plans/2026-11-20-vzhled-uvodni-stranky.md
Ruling: projekt není git repozitář — bez worktree a commitů; „commit“ = build + archiv tgz — cost: žádná historie mezi kroky (archivy na Macu ji nahrazují).
Pre-flight: no shared interfaces (Task 2 a 3 nezávislé, Task 1 jen interně TryDemo↔AuthView).
Task 1: Ruling: text účtu „celá úroveň A1“ → „první lekce“ — host má v kódu jen sec-1 a bez Chybovníku/opakování — cost: žádný
Task 1: Ruling: 4 SEO karty „Proč se učit…“ z úvodní stránky odstraněny dle schváleného návrhu; jejich obsah nesou nové sekce hero/barvy/úrovně a <noscript> v šabloně — cost: mírně méně textu pro vyhledávače
Task 1: complete (tests: tLanding.js → register/demo/socialNoEmoji true, bez přetečení, bez chyb; typecheck 5/5/5)
Task 2: complete (tests: grep zdrojů na zdvojené popisky → 0 nálezů; finální ověření v buildu v Task 4)
Task 3: complete (tests: tHead.js Uživatel bez odznaku, Admin/Helfer s odznakem, bez sloganu a karty v panelu; typecheck 5/5/5)
