# TioSam13 — Art Portfolio Website

A responsive, mobile-first artist portfolio built with **HTML5, CSS3 and vanilla JavaScript**. It brings the presentation, commission information and artwork gallery together in one website.

## Project structure

```text
 tiosam13-portfolio/
 ├── index.html
 ├── README.md
 ├── css/
 │   └── style.css
 ├── js/
 │   ├── config.js          # Contact details, external links and prices
 │   ├── translations.js    # English and Portuguese interface text
 │   ├── gallery-data.js    # Artwork file paths and categories
 │   └── main.js            # Navigation, gallery, filters, language, prices and modals
 └── assets/
     └── images/
         ├── logo.png            # Your square logo (replaces the TS13 mark)
         ├── hero-featured.jpg
         ├── sfw/
         │   ├── semi-realistic/
         │   ├── anime/
         │   └── furry/
         └── nsfw/
             ├── semi-realistic/
             ├── anime/
             └── furry/
```

## 1. Add your artwork

Open `js/gallery-data.js`. Each object is one artwork. You can now use **two image files per artwork**:

- `thumbnail`: a lightweight **JPEG (`.jpg`)** shown in the gallery cards and in **Find your style**.
- `full`: the larger, higher-resolution image opened in the lightbox when a visitor clicks the thumbnail.

Example:

```js
{
  id: "sfw-anime-01",
  audience: "sfw",
  style: "anime",
  thumbnail: "assets/images/sfw/anime/artwork-01-thumb.jpg",
  full: "assets/images/sfw/anime/artwork-01.jpg",
  alt: "Anime-style character illustration",
  featured: true
}
```

Place the two files in the matching category folder. For example:

```text
assets/images/sfw/anime/
├── artwork-01-thumb.jpg  # JPEG thumbnail: gallery + Find your style
└── artwork-01.jpg        # Full-size artwork opened on click
```

Recommended sizes: use a **4:5 JPEG thumbnail**, around **900 × 1125 px**, with JPEG quality around 80–90%. Keep your full-size file at its original artwork dimensions; a longest side around 2500–3500 px is generally a good web portfolio balance. You do not need to rename the existing full-size `artwork-01.jpg` file: simply add the matching `artwork-01-thumb.jpg` alongside it. If your full-size file uses another extension, update only the `full` path in `gallery-data.js`.

To add more images, duplicate an object in `gallery-data.js`, give it a unique `id`, set `audience` to `sfw` or `nsfw`, choose the `style`, set both image paths, and update the alt text. Set `featured: true` on SFW pieces that should appear in the featured-work area. The **Find your style** cards automatically use the JPEG thumbnail of one featured SFW piece for each style (or the first available SFW piece if none is featured). The gallery grid also shows this thumbnail immediately; clicking it still opens the full-size file. If a full-size file fails to load, the viewer falls back to its thumbnail.

**Existing entries remain compatible:** if an object only has the old `src` property, the website uses that same file for both the thumbnail and the enlarged view. To use separate files, add `thumbnail` and `full`. The supplied starter entries keep each existing `artwork-01.jpg` as the full-size file and add a new `artwork-01-thumb.jpg` path for its thumbnail. If you already have a working `src` path for the full-size artwork, you can keep it and add only `thumbnail`; the site will use `src` as the full-size fallback.

For the header logo, add your logo as `assets/images/logo.png`. The header reserves the same 37 × 37 px square used by the previous TS13 mark; the logo is contained inside it without stretching. Until that file is added, the TS13 mark remains as a fallback.

The SFW and NSFW gallery sections now start collapsed with up to **8 artworks** visible. Their separate **Show more / Show less** buttons expand or collapse each collection independently. The **All styles** filter mixes Semi-realistic, Anime and Furry artworks in a randomized order each time the page is freshly loaded. Selecting a specific style restores the order in which those entries appear in `js/gallery-data.js`. This behavior applies to both the SFW and age-confirmed NSFW collections.

For the large hero artwork, add your image as `assets/images/hero-featured.jpg`. If that file is not present, the website shows a designed placeholder instead. The gallery thumbnails are displayed directly; clicking an artwork still opens the enlarged lightbox view.

## 2. Change prices and contact details

Edit `js/config.js`.

The current USD defaults match the values visible on your existing commission page and are repeated for each art style:

- Bust-up: **$70**
- Thigh-up / full body: **$80**
- Detailed background: **+$20**
- Commercial usage rights: **+$40**

Each style has its own prices in the configuration, so you can change semi-realistic, anime and furry rates independently. Brazilian real values are intentionally set to `null` because a BRL price list has not been supplied yet. The Portuguese site will show **“Sob consulta”** until you add your values. For example:

```js
brl: {
  "semi-realistic": { bustUp: 250, thighUp: 300 },
  anime: { bustUp: 220, thighUp: 280 },
  furry: { bustUp: 250, thighUp: 320 },
  detailedBackground: 80,
  commercialRights: 150
}
```

Those numbers are only examples — replace them with your real prices. The same file contains your email, Discord username, Patreon, store and social profile URLs.

## 3. Change text or add translations

Edit `js/translations.js`. The website currently supports English (`en`) and Portuguese (`pt`). Keep the translation keys consistent between both languages.

## 4. NSFW gallery and image protection

The NSFW gallery is hidden until visitors confirm that they are at least 18. NSFW image URLs are not assigned to image elements until confirmation, and the confirmation is remembered for the current browser tab session only.

The gallery also omits download buttons and blocks basic context-menu, drag and text-selection interactions on mature artwork. **These are deterrents, not complete security.** A browser must receive an image to display it, so a determined visitor can still save it through browser tools, capture the screen or photograph the display. Also, on a static host such as GitHub Pages, files placed in the public website folder can be requested directly by URL; the age prompt is not an access-control system. For public NSFW previews, use reduced-resolution, watermarked copies. Keep original/high-resolution files private and deliver them only to clients through a suitable private service.

For stronger restrictions, the NSFW files need to be stored behind server-side access control or a specialist service that authorizes each request; hiding the gallery with JavaScript alone cannot secure the files. The age check in this starter project is a self-confirmation prompt, not formal age or identity verification. If you need stronger age assurance or legal compliance for a specific country, use an appropriate age-verification provider and review the applicable rules.

## 5. Run locally

You can open `index.html` directly in a browser. For a more reliable local preview, open the project folder in VS Code and run it with the **Live Server** extension.

## 6. Publish the website

You can publish this static website using GitHub Pages:

1. Create a new GitHub repository.
2. Upload the contents of this project folder (not the outer ZIP file).
3. Open **Settings → Pages** in the repository.
4. Select the deployment branch and root folder, then save.
5. Open the published URL provided by GitHub Pages.

No framework, build step or server-side code is required.

## Notes

- Layout starts from mobile screens and expands at 640px, 900px and 1200px.
- Colours and font families are controlled through CSS custom properties at the top of `css/style.css`.
- Google Fonts are used for Cormorant Garamond and Montserrat; system fallbacks are provided.
- All artwork shown in this project is a placeholder until you add your own files.


### Contact and payment details

Edit `email` and `discord` in `js/config.js`. The commission dialog and PayPal payment section read those values from that configuration. Payments are currently shown as PayPal only.
