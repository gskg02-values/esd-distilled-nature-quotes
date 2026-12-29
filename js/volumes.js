// Volume Registry — Shared by app.js for tabs, live grand total & lazy loading
// Vol 1 reads directly from js/datas.js (DISTILLED_QUOTES & HERO_IMAGES).
// Vol 2 and Vol 3 are lazy-loaded only when a visitor clicks their tab.

const VOLUMES = [
  {
    id: "vol-1",
    label: "Vol 1",
    title: "Original Collection",
    subtitle: "Observations decoded from living systems — aligned with UN Sustainable Development Goals and Education for Sustainable Development (ESD).",
    inline: true,
    count: (typeof DISTILLED_QUOTES !== "undefined" && Array.isArray(DISTILLED_QUOTES))
      ? DISTILLED_QUOTES.length
      : 0,
    images: (typeof HERO_IMAGES !== "undefined" && Array.isArray(HERO_IMAGES) && HERO_IMAGES.length > 0)
      ? HERO_IMAGES
      : ["assets/images/hero-image-1.jpg"],
    emptyTitle: "Volume 1 quotes are being prepared.",
    emptyNote: "Add entries to DISTILLED_QUOTES in js/datas.js."
  },
  {
    id: "vol-2",
    label: "Vol 2",
    title: "Bilingual Collection (EN + தமிழ்)",
    subtitle: "Values distilled from living nature in English and Tamil — aligned with UN Sustainable Development Goals and Education for Sustainable Development (ESD).",
    file: "js/vol-2.js",
    count: 100, // Update to exact quote count (e.g., 100) once you populate js/vol-2.js
    images: [
      "assets/images/vol-2/hero-image-1.jpg",
      "assets/images/vol-2/hero-image-2.jpg",
      "assets/images/vol-2/hero-image-3.jpg",
      "assets/images/vol-2/hero-image-4.jpg",
      "assets/images/vol-2/hero-image-5.jpg",
      "assets/images/vol-2/hero-image-6.jpg",
      "assets/images/vol-2/hero-image-7.jpg",
      "assets/images/vol-2/hero-image-8.jpg",
      "assets/images/vol-2/hero-image-9.jpg",
      "assets/images/vol-2/hero-image-10.jpg"
    ],
    emptyTitle: "Volume 2 (English + தமிழ்) is coming soon.",
    emptyNote: "Add bilingual quotes into js/vol-2.js and update count in js/volumes.js to publish this collection."
  },
  {
    id: "vol-3",
    label: "Vol 3",
    title: "Upcoming Volume (EN + தமிழ்)",
    subtitle: "Future bilingual collection of nature-distilled principles — aligned with UN Sustainable Development Goals and Education for Sustainable Development (ESD).",
    file: "js/vol-3.js",
    count: 100,
    images: [
      "assets/images/vol-3/hero-image-1.jpg",
      "assets/images/vol-3/hero-image-2.jpg",
      "assets/images/vol-3/hero-image-3.jpg",
      "assets/images/vol-3/hero-image-4.jpg",
      "assets/images/vol-3/hero-image-5.jpg",
      "assets/images/vol-3/hero-image-6.jpg",
      "assets/images/vol-3/hero-image-7.jpg",
      "assets/images/vol-3/hero-image-8.jpg",
      "assets/images/vol-3/hero-image-9.jpg",
      "assets/images/vol-3/hero-image-10.jpg"
    ],
    emptyTitle: "Volume 3 is coming soon.",
    emptyNote: "Add quotes into js/vol-3.js and update count in js/volumes.js when ready."
  }
];