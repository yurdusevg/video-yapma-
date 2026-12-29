# Antigravity (agy) İçin Hazır Görev Emri — Mehmet (Bordolu Çocuk) & Dayı Evi (10 Bölüm)

Antigravity IDE veya CLI (`agy`) içinde proje klasörünü açtıktan sonra aşağıdaki komutu/metni doğrudan ajan paneline yapıştır:

```text
Bu klasördeki Remotion (1080x1920, 30 fps) 2D seri iskeletini incele:
- `src/episodes.ts`: İlk 10 bölümün (her biri 3600 kare = 2 dakika) sahne, altyazı ve ses akışını tutar. İlk 10 bölümde kullanıcıya veya karaktere karar/seçim dayatması YOKTUR; tamamen gözlem, mekan detayı ve beklenti birikimi işlenir.
- Başkarakter: Mehmet (bordo kapüşonlu/ceketli çocuk, gözlemci, not defteri tutar).
- Yardımcı/Merkez figür: Dayı (evin kurallarını koyan, anahtarları ve yarım cümleleri tutan figür).
- Açılış mekanı: Dayı Evi (ahşap kirişler, loş lamba, radyo/saat tıkırtısı, eşik ve kilitli odalar).

Görevin:
1. `src/episodes.ts` içindeki 10 bölümü koruyarak önce Bölüm 1 (`MehmetBordoEp01`, 3600 kare = 120 sn) için 2D SVG/CSS katmanlı sahne geçişlerini (`Ep01Scene.tsx`) zenginleştir.
2. `src/Root.tsx` içinde `episodeNumber` prop'u (`1` ile `10` arası) ile tek kompozisyondan tüm 10 bölümü render edilebilir yap.
3. Harici ücretli API kullanma; sesler için `public/ep01/music.mp3`, `voiceover.mp3`, `room-ambience.mp3` ve `clock-sfx.mp3` yollarını `staticFile()` ile bağla (dosya yoksa `enableAudio: false` ile kırılmadan çalışsın).
4. Önce `npx tsc --noEmit` ile tip kontrolü yap, ardından test için ilk 15 saniyelik (0-449 kare) önizleme render'ını doğrula.
```
