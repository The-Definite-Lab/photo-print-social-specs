# Photo Print, Passport & Social Media Specs (`photo-print-social-specs`)

A free, zero-dependency open-source reference for **300 DPI wall-art print sizes**, **passport/ID sheet packing**, **social media image dimensions**, and **exact-KB compression targets**.

Built and maintained alongside **[D-Pix](https://pix.thedefinite.one)** — a free, offline-first suite of browser-based photo & PDF tools (zero uploads, no watermarks).

---

## 1. Wall-Art Print Sizes (Inches → Pixels)

Formula: `pixels = inches × DPI`

| Print Size (in) | Aspect Ratio | 300 DPI (Gallery Sharp) | 200 DPI (Good Wall Art) | 150 DPI (Large Poster) |
| :--- | :--- | :--- | :--- | :--- |
| **5 × 7** | 5:7 | `1500 × 2100 px` | `1000 × 1400 px` | `750 × 1050 px` |
| **8 × 10** | 4:5 | `2400 × 3000 px` | `1600 × 2000 px` | `1200 × 1500 px` |
| **11 × 14** | ~4:5 | `3300 × 4200 px` | `2200 × 2800 px` | `1650 × 2100 px` |
| **16 × 20** | 4:5 | `4800 × 6000 px` | `3200 × 4000 px` | `2400 × 3000 px` |
| **18 × 24** | 3:4 | `5400 × 7200 px` | `3600 × 4800 px` | `2700 × 3600 px` |
| **24 × 36** | 2:3 | `7200 × 10800 px` | `4800 × 7200 px` | `3600 × 5400 px` |

Check any photo's exact print sharpness offline with the [Print DPI Checker](https://pix.thedefinite.one/print-dpi-checker/).

---

## 2. Passport & ID Photo Sheet Packing

| Standard | Physical Size | 300 DPI Size | Fits on 4×6 in (Landscape) | Fits on A4 (210×297 mm) |
| :--- | :--- | :--- | :--- | :--- |
| **EU / UK / India** | `35 × 45 mm` | `413 × 531 px` | Up to **8** photos | Up to **30** photos |
| **US Passport** | `2 × 2 in` (`51 × 51 mm`) | `600 × 600 px` | Up to **6** photos | Up to **20** photos |
| **India Digital Portal** | `630 × 810 px` | Digital (`< 250 KB`) | — | — |

Build print-ready lossless PDF/PNG sheets locally with the [Passport Photo Sheet Maker](https://pix.thedefinite.one/passport-photo-sheet-maker/).

---

## 3. Social Media Image Dimensions (Safe No-Crop Reference)

| Platform Placement | Aspect Ratio | Recommended Pixels | Notes |
| :--- | :--- | :--- | :--- |
| **Instagram Portrait Post** | `4:5` | `1080 × 1350 px` | Safest default across web & app |
| **Instagram Tall Portrait** | `3:4` | `1080 × 1440 px` | Best for native Instagram app posts |
| **Instagram Square** | `1:1` | `1080 × 1080 px` | Profile grid thumbnails |
| **Instagram Story / Reels** | `9:16` | `1080 × 1920 px` | Keep text inside central `4:5` safe zone |
| **YouTube Thumbnail** | `16:9` | `1280 × 720 px` | Keep file size under `2 MB` |
| **LinkedIn Banner** | ~`4:1` | `1584 × 396 px` | Center focal subject |
| **X (Twitter) Post** | `16:9` / `1:1` | `1200 × 675 px` / `1080 × 1080 px` | Clean preview in timeline |
| **WhatsApp Profile (DP)** | `1:1` | `640 × 640 px` | Circular crop safe margin |

Resize locally without cropping using the [Social Media Image Resizer](https://pix.thedefinite.one/social-media-image-resizer/) or slice multi-slide posts with the [Carousel Slicer](https://pix.thedefinite.one/instagram-carousel-splitter/).

---

## 4. Exact-KB Compression Presets

| Common Portal Limit | Recommended Format | Tip |
| :--- | :--- | :--- |
| **10 – 20 KB** | JPG (white bg) | Signatures & thumb impressions |
| **20 – 50 KB** | JPG | Standard exam/ID photo portals |
| **50 – 100 KB** | JPG / WebP | Profile uploads & resume photos |
| **100 – 250 KB** | JPG / WebP | Digital passport & marketplace thumbnails |

Compress batches locally to an exact KB ceiling with the [Exact-KB Compressor](https://pix.thedefinite.one/compress-image-to-kb/).

---

## 5. Files Included

- [`specs.json`](./specs.json) — Machine-readable dimensions, print ratios, passport packing, and KB limits.
- [`dpi.js`](./dpi.js) — Zero-dependency ES module helper for print DPI & aspect-fit math.

```js
import { computePrintSize, requiredPixels } from './dpi.js';

console.log(computePrintSize(2400, 3000, 300)); // { widthIn: 8, heightIn: 10 }
console.log(requiredPixels(16, 20, 300));       // { widthPx: 4800, heightPx: 6000 }
```

## License

MIT © 2026 Definite Studio. Free to use, fork, and adapt.
