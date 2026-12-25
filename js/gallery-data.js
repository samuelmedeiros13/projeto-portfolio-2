/*
  GALLERY CONTENT
  Each artwork uses two separate files:
    thumbnail: JPEG preview used in gallery cards and Find your style.
    full:      full-size image opened when a visitor clicks the artwork.
  The full-size file keeps the existing artwork-01.jpg name. Add a matching
  artwork-01-thumb.jpg file for the thumbnail. Old entries using only `src`
  are still supported by main.js. NSFW thumbnails/full images are not loaded
  until the visitor confirms they are 18 or older.

  Example:
  {
    id: "sfw-anime-01",
    audience: "sfw",
    style: "anime",
    thumbnail: "assets/images/sfw/anime/artwork-01-thumb.jpg",
    full: "assets/images/sfw/anime/artwork-01.jpg",
    alt: "Anime-style character illustration",
    featured: true
  }
*/
window.GALLERY_ITEMS = [
  // SFW — Semi-realistic
  { id: "sfw-semi-01", audience: "sfw", style: "semi-realistic", thumbnail: "assets/images/sfw/semi-realistic/artwork-01-thumb.jpg", full: "assets/images/sfw/semi-realistic/artwork-01.jpg", alt: "Semi-realistic character illustration", featured: true },
  { id: "sfw-semi-02", audience: "sfw", style: "semi-realistic", thumbnail: "assets/images/sfw/semi-realistic/artwork-02-thumb.jpg", full: "assets/images/sfw/semi-realistic/artwork-02.jpg", alt: "Semi-realistic character portrait", featured: true },
  { id: "sfw-semi-03", audience: "sfw", style: "semi-realistic", thumbnail: "assets/images/sfw/semi-realistic/artwork-03-thumb.jpg", full: "assets/images/sfw/semi-realistic/artwork-03.jpg", alt: "Semi-realistic character artwork", featured: false },
  // SFW — Anime
  { id: "sfw-anime-01", audience: "sfw", style: "anime", thumbnail: "assets/images/sfw/anime/artwork-01-thumb.jpg", full: "assets/images/sfw/anime/artwork-01.jpg", alt: "Anime-style character illustration", featured: true },
  { id: "sfw-anime-02", audience: "sfw", style: "anime", thumbnail: "assets/images/sfw/anime/artwork-02-thumb.jpg", full: "assets/images/sfw/anime/artwork-02.jpg", alt: "Anime-style character portrait", featured: false },
  { id: "sfw-anime-03", audience: "sfw", style: "anime", thumbnail: "assets/images/sfw/anime/artwork-03-thumb.jpg", full: "assets/images/sfw/anime/artwork-03.jpg", alt: "Anime-style character artwork", featured: false },
  // SFW — Furry
  { id: "sfw-furry-01", audience: "sfw", style: "furry", thumbnail: "assets/images/sfw/furry/artwork-01-thumb.jpg", full: "assets/images/sfw/furry/artwork-01.jpg", alt: "Furry character illustration", featured: true },
  { id: "sfw-furry-02", audience: "sfw", style: "furry", thumbnail: "assets/images/sfw/furry/artwork-02-thumb.jpg", full: "assets/images/sfw/furry/artwork-02.jpg", alt: "Furry character portrait", featured: false },
  { id: "sfw-furry-03", audience: "sfw", style: "furry", thumbnail: "assets/images/sfw/furry/artwork-03-thumb.jpg", full: "assets/images/sfw/furry/artwork-03.jpg", alt: "Furry character artwork", featured: false },

  // NSFW — these image paths are only assigned after the visitor confirms they are 18+.
  { id: "nsfw-semi-01", audience: "nsfw", style: "semi-realistic", thumbnail: "assets/images/nsfw/semi-realistic/artwork-01-thumb.jpg", full: "assets/images/nsfw/semi-realistic/artwork-01.jpg", alt: "Mature semi-realistic artwork" },
  { id: "nsfw-semi-02", audience: "nsfw", style: "semi-realistic", thumbnail: "assets/images/nsfw/semi-realistic/artwork-02-thumb.jpg", full: "assets/images/nsfw/semi-realistic/artwork-02.jpg", alt: "Mature semi-realistic character artwork" },
  { id: "nsfw-semi-03", audience: "nsfw", style: "semi-realistic", thumbnail: "assets/images/nsfw/semi-realistic/artwork-03-thumb.jpg", full: "assets/images/nsfw/semi-realistic/artwork-03.jpg", alt: "Mature semi-realistic character portrait" },
  { id: "nsfw-anime-01", audience: "nsfw", style: "anime", thumbnail: "assets/images/nsfw/anime/artwork-01-thumb.jpg", full: "assets/images/nsfw/anime/artwork-01.jpg", alt: "Mature anime-style artwork" },
  { id: "nsfw-anime-02", audience: "nsfw", style: "anime", thumbnail: "assets/images/nsfw/anime/artwork-02-thumb.jpg", full: "assets/images/nsfw/anime/artwork-02.jpg", alt: "Mature anime-style character artwork" },
  { id: "nsfw-anime-03", audience: "nsfw", style: "anime", thumbnail: "assets/images/nsfw/anime/artwork-03-thumb.jpg", full: "assets/images/nsfw/anime/artwork-03.jpg", alt: "Mature anime-style character portrait" },
  { id: "nsfw-furry-01", audience: "nsfw", style: "furry", thumbnail: "assets/images/nsfw/furry/artwork-01-thumb.jpg", full: "assets/images/nsfw/furry/artwork-01.jpg", alt: "Mature furry artwork" },
  { id: "nsfw-furry-02", audience: "nsfw", style: "furry", thumbnail: "assets/images/nsfw/furry/artwork-02-thumb.jpg", full: "assets/images/nsfw/furry/artwork-02.jpg", alt: "Mature furry character artwork" },
  { id: "nsfw-furry-03", audience: "nsfw", style: "furry", thumbnail: "assets/images/nsfw/furry/artwork-03-thumb.jpg", full: "assets/images/nsfw/furry/artwork-03.jpg", alt: "Mature furry character portrait" }
];
