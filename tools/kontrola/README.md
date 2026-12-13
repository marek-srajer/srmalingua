# Kontrola pravopisu a členů

Pomocné skripty, běží jen lokálně (nic z toho se nenahrává na web).
Data jsou v `zdroje/` (Hunspell slovníky, německo-český slovník FreeDict).

1. `python3 hun.py <aff> <dic> de.pkl` – rozbalí Hunspell slovník do množiny tvarů (stejně pro en_GB, en_US).
2. `python3 tei.py` – převede deu-ces.tei do deu_ces.json (rod, výslovnost, překlady).
3. `python3 check.py de|en` – neznámá slova v lekcích, slovíčkách a příkladových větách.
4. `python3 gen_check.py de|en` – slova v generátoru vět.
5. `python3 art.py` – der/die/das proti slovníku (rozdíly ve 3. pádě a množném čísle jsou v pořádku).

Cesty v skriptech počítají s /home/claude/sp a /mnt/user-data/uploads – při použití je uprav.
