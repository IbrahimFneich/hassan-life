# Recitation sources for this page; run from anywhere. 3:61 and 33:33a clips are copied from mohammad-life/audio/q (same fragments).
# 42:23 (mihrab, partial) is cut by cut.py from quran.com's per-ayah files + word segments; w-42-23.json = its word list.
cd "$(dirname "$0")" && mkdir -p ea qdc
[ -s w-42-23.json ] || curl -s -f -m 60 -o w-42-23.json "https://api.quran.com/api/v4/verses/by_key/42:23?words=true&word_fields=text_imlaei_simple,text_uthmani" || echo FAIL words
[ -s ea/qc-basit-042023.mp3 ] || curl -s -f -m 120 -o ea/qc-basit-042023.mp3 https://verses.quran.com/AbdulBaset/Murattal/mp3/042023.mp3 || echo FAIL basit
[ -s ea/qc-minshawi-042023.mp3 ] || curl -s -f -m 120 -o ea/qc-minshawi-042023.mp3 https://verses.quran.com/Minshawi/Murattal/mp3/042023.mp3 || echo FAIL minshawi
for r in 2 9; do [ -s qdc/seg-$r-42-23.json ] || curl -s -f -m 60 -o qdc/seg-$r-42-23.json "https://api.quran.com/api/v4/verses/by_key/42:23?audio=$r" || echo FAIL seg $r; done
echo done
