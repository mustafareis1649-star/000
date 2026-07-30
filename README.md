# itdocsy

Fully client-side file-tools website. No file is ever uploaded to a server —
every conversion/edit runs in the visitor's own browser (Canvas/WASM/Web
Audio/WebCodecs depending on the tool).

## This is the single source of truth
Previously this project existed as several unmerged pieces (a nested
`itdocsy-app/`, a `pdf-fix/` patch, a `changed-files/` patch, and orphan tool
folders sitting outside the app). That's what broke the Vercel deploy — there
was no single, flat Vite project for Vercel to build. Everything has been
merged into this one folder. **Deploy this folder as the project root.**

## Structure
```
itdocsy-app/
├── index.html
├── package.json
├── vite.config.js
├── scripts/create-tool.js     scaffolds a new tool (see below)
└── src/
    ├── main.jsx / App.jsx      routing — one lazy-loaded page per tool
    ├── styles/style.css
    ├── config/                 languages, pricing
    ├── shell/                  Header, Footer, Pricing, FAQ, i18n, auth (shared)
    └── tools/
        ├── pdf-tools/          PDF → Word — working
        ├── photo-editor/       resize, format convert, manual background removal — working
        ├── vector-editor/      working (see its README)
        ├── video-editor/       working (see its README)
        ├── audio-trimmer/      working
        ├── batch-resize/       working (zips multiple resized images via jszip)
        ├── social-post-maker/  working
        └── word-counter/       working
```

## Running it
```
npm install
npm run dev
```

## Adding a new tool
```
node scripts/create-tool.js <slug> <ComponentName> "<Nav label (EN)>"
```
This scaffolds `src/tools/<slug>/` with the same shape as every other tool
(`components/`, `i18n/` with all 9 languages, `logic/`, a `<Name>Page.jsx`).
Then register it in `src/App.jsx` (lazy import + one route) and
`src/shell/components/Header.jsx` (nav link) — printed at the end of the
script as a reminder.

## Roadmap — tools not built yet
Requested categories, cross-referenced against what already exists above:

**PDF (15)** — have: PDF → Word. Missing: PDF Düzenle, PDF Birleştir, PDF Böl,
PDF Sıkıştır, Word → PDF, PDF → JPG, JPG → PDF, PDF Döndür, PDF Sayfa Sil,
PDF Sayfa Ekle, PDF Yeniden Sırala, PDF Şifrele, PDF Şifre Kaldır, PDF İmzala

**Görsel (20)** — have: Fotoğraf Düzenle (resize/convert), Arka Plan Kaldır
(manual). Missing: Kırp, Döndür, Filtreler, Parlaklık/Kontrast, Kolaj
Oluştur, Watermark Ekle, Watermark Kaldır, Blur, Keskinleştir, PNG↔JPG,
WEBP↔PNG, SVG↔PNG, ICO Oluştur, GIF Oluştur, Renk Seçici, Renk Paleti
Oluştur, EXIF Bilgisi Görüntüle

**Tasarım / Vektör (15)** — have via vector-editor: Kalem (Pen) Aracı, Şekil
Araçları, Metin Aracı (all built into the one SVG editor). Plus: Sosyal Medya
Gönderisi (social-post-maker). Missing: Vektör Çizim (freehand — partially
covered by the pen tool, but no dedicated brush/vector-drawing mode yet),
Logo Oluşturucu, Poster Tasarımı, Kartvizit Tasarımı, Broşür Tasarımı,
Banner Tasarımı, Sunum Tasarımı, Katman Yönetimi (no explicit layers panel
yet — shapes have front/back reorder only), Gradient Editörü, İkon Editörü

**Video (10)** — have via video-editor: Video Kırp (trim), Video Sıkıştır
(re-encode at chosen bitrate). Plus: Audio Trimmer (extract/trim audio —
covers "Video'dan Ses Çıkar" in spirit, not file-identical). Missing: Video
Birleştir, Video Döndür, MP4↔WebM (true forced conversion — today's output
format follows whatever the browser's MediaRecorder supports), GIF → Video,
Altyazı Ekle, Video Hızlandır/Yavaşlat, Ekran Kaydı Düzenleme

**Bonus (already built, not on the original list)** — Word Counter.

60 tools total requested; roughly 8 exist today. Given the size, best to
build these a handful at a time rather than all at once — see chat for which
ones to prioritize next.
