/**
 * ============================================================================
 * INTERGENERATIONAL — 17 Letters • 17 UN SDGs Reusable Circular Wheel Section
 * Bilingual (English & தமிழ்) | Zero-Dependency Standalone Vanilla JS
 * ============================================================================
 *
 * INSERT RIGHT AFTER ANY HERO BANNER & HERO TITLE SECTION (2 LINES):
 *
 *   <div id="intergenerational-sdg-wheel"></div>
 *   <script src="intergenerational-sdg-wheel.js"></script>
 *
 * ACTUAL UN SDG LOGOS (ENABLED BY DEFAULT):
 *   Place your 17 official UN SDG logo files at:
 *     assets/sdg/sdg-01.webp  ...  assets/sdg/sdg-17.webp
 *   (Or set data-icon-base="your/folder/" and data-icon-ext="webp" on the div.
 *    If any logo file is not found, the tile gracefully shows its SDG badge.)
 *
 * OPTIONAL HTML ATTRIBUTES ON THE CONTAINER DIV:
 *   data-default-lang="both"      -> "both" (default) | "en" | "ta"
 *   data-theme="light"            -> "light" (warm cream, default) | "dark"
 *   data-step-ms="1150"           -> Milliseconds per SDG pop (default: 1150)
 *   data-show-icons="true"        -> "true" (default) | "false"
 *   data-icon-base="assets/sdg/"  -> Folder containing sdg-01.webp .. sdg-17.webp
 *   data-icon-ext="webp"           -> File extension (default: "jpg", e.g. "png" or "webp")
 *
 * MANUAL MOUNT (OPTIONAL):
 *   window.mountIntergenerationalWheel("#custom-id", {
 *     defaultLang: "both",
 *     theme: "light",
 *     stepMs: 1150,
 *     showIcons: true,
 *     iconBase: "assets/sdg/"
 *   });
 * ============================================================================
 */

(function (global) {
  "use strict";

  const INTERGENERATIONAL_SDGS = [
  {
    "id": 1,
    "sdg": "SDG 01",
    "letter": "I",
    "color": "#E5243B",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-01.webp",
    "en": {
      "synonym": "Income dignity",
      "goal": "No Poverty"
    },
    "ta": {
      "synonym": "கண்ணியமான வாழ்வாதாரம்",
      "goal": "வறுமை ஒழிப்பு"
    }
  },
  {
    "id": 2,
    "sdg": "SDG 02",
    "letter": "N",
    "color": "#DDA63A",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-02.webp",
    "en": {
      "synonym": "Nourished lives",
      "goal": "Zero Hunger"
    },
    "ta": {
      "synonym": "ஊட்டமிகு வாழ்வு",
      "goal": "பசியின்மை"
    }
  },
  {
    "id": 3,
    "sdg": "SDG 03",
    "letter": "T",
    "color": "#4C9F38",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-03.webp",
    "en": {
      "synonym": "Thriving health",
      "goal": "Good Health and Well-Being"
    },
    "ta": {
      "synonym": "செழிக்கும் நல்வாழ்வு",
      "goal": "நல்ல உடல்நலம் மற்றும் நல்வாழ்வு"
    }
  },
  {
    "id": 4,
    "sdg": "SDG 04",
    "letter": "E",
    "color": "#C5192D",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-04.webp",
    "en": {
      "synonym": "Education for all",
      "goal": "Quality Education"
    },
    "ta": {
      "synonym": "அனைவருக்கும் கல்வி",
      "goal": "தரமான கல்வி"
    }
  },
  {
    "id": 5,
    "sdg": "SDG 05",
    "letter": "R",
    "color": "#FF3A21",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-05.webp",
    "en": {
      "synonym": "Respect & equal rights",
      "goal": "Gender Equality"
    },
    "ta": {
      "synonym": "மதிப்பும் சம உரிமையும்",
      "goal": "பாலினச் சமத்துவம்"
    }
  },
  {
    "id": 6,
    "sdg": "SDG 06",
    "letter": "G",
    "color": "#26BDE2",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-06.webp",
    "en": {
      "synonym": "Groundwater & pure streams",
      "goal": "Clean Water and Sanitation"
    },
    "ta": {
      "synonym": "நிலத்தடி நீரும் தூய ஓடைகளும்",
      "goal": "தூய நீர் மற்றும் சுகாதாரம்"
    }
  },
  {
    "id": 7,
    "sdg": "SDG 07",
    "letter": "E",
    "color": "#FCC30B",
    "ink": "#1C1917",
    "icon": "assets/sdg/sdg-07.webp",
    "en": {
      "synonym": "Energy that stays clean",
      "goal": "Affordable and Clean Energy"
    },
    "ta": {
      "synonym": "தூய்மை மாறா ஆற்றல்",
      "goal": "மலிவான மற்றும் தூய ஆற்றல்"
    }
  },
  {
    "id": 8,
    "sdg": "SDG 08",
    "letter": "N",
    "color": "#A21942",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-08.webp",
    "en": {
      "synonym": "Noble, fair work",
      "goal": "Decent Work and Economic Growth"
    },
    "ta": {
      "synonym": "கண்ணியமான, நியாயமான பணி",
      "goal": "கண்ணியமான வேலை மற்றும் பொருளாதார வளர்ச்சி"
    }
  },
  {
    "id": 9,
    "sdg": "SDG 09",
    "letter": "E",
    "color": "#FD6925",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-09.webp",
    "en": {
      "synonym": "Eco-smart innovation",
      "goal": "Industry, Innovation and Infrastructure"
    },
    "ta": {
      "synonym": "சூழல் காக்கும் நுட்பப் புதுமை",
      "goal": "தொழில்துறை, புதுமை மற்றும் உள்கட்டமைப்பு"
    }
  },
  {
    "id": 10,
    "sdg": "SDG 10",
    "letter": "R",
    "color": "#DD1367",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-10.webp",
    "en": {
      "synonym": "Reduced inequalities",
      "goal": "Reduced Inequalities"
    },
    "ta": {
      "synonym": "குறைந்த ஏற்றத்தாழ்வுகள்",
      "goal": "ஏற்றத்தாழ்வுகளைக் குறைத்தல்"
    }
  },
  {
    "id": 11,
    "sdg": "SDG 11",
    "letter": "A",
    "color": "#FD9D24",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-11.webp",
    "en": {
      "synonym": "Alive, green cities",
      "goal": "Sustainable Cities and Communities"
    },
    "ta": {
      "synonym": "உயிர்ப்புள்ள பசுமை நகரங்கள்",
      "goal": "நிலையான நகரங்கள் மற்றும் சமூகங்கள்"
    }
  },
  {
    "id": 12,
    "sdg": "SDG 12",
    "letter": "T",
    "color": "#BF8B2E",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-12.webp",
    "en": {
      "synonym": "Thoughtful consumption",
      "goal": "Responsible Consumption and Production"
    },
    "ta": {
      "synonym": "சிந்தித்து நுகர்தல்",
      "goal": "பொறுப்பான நுகர்வு மற்றும் உற்பத்தி"
    }
  },
  {
    "id": 13,
    "sdg": "SDG 13",
    "letter": "I",
    "color": "#3F7E44",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-13.webp",
    "en": {
      "synonym": "Immediate climate action",
      "goal": "Climate Action"
    },
    "ta": {
      "synonym": "உடனடி காலநிலை நடவடிக்கை",
      "goal": "காலநிலை நடவடிக்கை"
    }
  },
  {
    "id": 14,
    "sdg": "SDG 14",
    "letter": "O",
    "color": "#0A97D9",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-14.webp",
    "en": {
      "synonym": "Oceans kept thriving",
      "goal": "Life Below Water"
    },
    "ta": {
      "synonym": "செழிப்புடன் காக்கப்படும் கடல்கள்",
      "goal": "நீருக்கடியில் உயிர்"
    }
  },
  {
    "id": 15,
    "sdg": "SDG 15",
    "letter": "N",
    "color": "#56C02B",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-15.webp",
    "en": {
      "synonym": "Nature guarded on land",
      "goal": "Life on Land"
    },
    "ta": {
      "synonym": "மண்ணில் காக்கப்படும் இயற்கை",
      "goal": "நிலத்தில் உயிர்"
    }
  },
  {
    "id": 16,
    "sdg": "SDG 16",
    "letter": "A",
    "color": "#00689D",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-16.webp",
    "en": {
      "synonym": "Accountable peace & justice",
      "goal": "Peace, Justice and Strong Institutions"
    },
    "ta": {
      "synonym": "பொறுப்புள்ள அமைதியும் நீதியும்",
      "goal": "அமைதி, நீதி மற்றும் வலுவான நிறுவனங்கள்"
    }
  },
  {
    "id": 17,
    "sdg": "SDG 17",
    "letter": "L",
    "color": "#19486A",
    "ink": "#FFFFFF",
    "icon": "assets/sdg/sdg-17.webp",
    "en": {
      "synonym": "Linked hands worldwide",
      "goal": "Partnerships for the Goals"
    },
    "ta": {
      "synonym": "உலகளாவிய கைகோர்ப்பு",
      "goal": "இலக்குகளுக்கான கூட்டாண்மை"
    }
  }
];

  global.INTERGENERATIONAL_SDGS = INTERGENERATIONAL_SDGS;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = INTERGENERATIONAL_SDGS;
  }

  const STYLE_ID = "igw-scoped-styles-v3";

  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .igw-section {
        --igw-bg: #FAF6EB;
        --igw-surface: #FFF9F0;
        --igw-ink: #221E1A;
        --igw-muted: #5C5349;
        --igw-accent: #6C0000;
        --igw-border: #D9CEBC;
        --igw-track: #D6C7B2;
        --igw-idle-bg: #FFFBF2;
        --igw-idle-ink: #5A5146;
        font-family: "Montserrat", "Helvetica Neue", Arial, sans-serif;
        background: var(--igw-bg);
        color: var(--igw-ink);
        padding: 44px 18px 48px;
        border-top: 2px solid var(--igw-accent);
        border-bottom: 2px solid var(--igw-accent);
      }
      .igw-section[data-theme="dark"] {
        --igw-bg: #1E1D1B;
        --igw-surface: #282623;
        --igw-ink: #FAF6EB;
        --igw-muted: #CFC5B4;
        --igw-accent: #D4A64A;
        --igw-border: #46413A;
        --igw-track: #4A443B;
        --igw-idle-bg: #2E2B27;
        --igw-idle-ink: #D4CBB8;
      }
      .igw-section,
      .igw-section *,
      .igw-section *::before,
      .igw-section *::after {
        box-sizing: border-box;
        border-radius: 0;
      }
      .igw-inner {
        max-width: 980px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      /* Top Header & Controls */
      .igw-top {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 14px;
        padding-bottom: 18px;
        margin-bottom: 26px;
        border-bottom: 1px solid var(--igw-border);
      }
      .igw-kicker {
        margin: 0 0 5px 0;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--igw-accent);
      }
      .igw-title-en {
        margin: 0;
        font-size: clamp(1.35rem, 3vw, 2rem);
        font-weight: 900;
        letter-spacing: 0.08em;
        line-height: 1.15;
        color: var(--igw-ink);
      }
      .igw-title-ta {
        margin: 5px 0 0 0;
        font-size: clamp(0.95rem, 2vw, 1.12rem);
        font-weight: 700;
        color: var(--igw-muted);
      }
      .igw-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .igw-btn-group {
        display: inline-flex;
        border: 1px solid var(--igw-accent);
        background: var(--igw-surface);
      }
      .igw-btn {
        appearance: none;
        border: none;
        background: transparent;
        color: var(--igw-accent);
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 8px 12px;
        cursor: pointer;
        transition: background 0.16s ease, color 0.16s ease;
      }
      .igw-btn + .igw-btn {
        border-left: 1px solid var(--igw-accent);
      }
      .igw-btn[aria-pressed="true"],
      .igw-btn:hover {
        background: var(--igw-accent);
        color: var(--igw-bg);
      }
      .igw-action-btn {
        appearance: none;
        border: 1px solid var(--igw-border);
        background: var(--igw-surface);
        color: var(--igw-ink);
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 700;
        padding: 8px 12px;
        cursor: pointer;
        transition: border-color 0.16s ease, color 0.16s ease;
      }
      .igw-action-btn:hover {
        border-color: var(--igw-accent);
        color: var(--igw-accent);
      }

      /* Wheel Stage */
      .igw-stage {
        position: relative;
        width: min(94vw, 590px);
        height: min(94vw, 590px);
        margin: 8px auto 18px;
        user-select: none;
      }

      /* Circular orbital dashed track connecting the 17 outer letter circles */
      .igw-orbit-track {
        position: absolute;
        inset: 6.5%;
        border: 2px dashed var(--igw-track);
        border-radius: 50% !important;
        pointer-events: none;
      }
      .igw-orbit-inner-track {
        position: absolute;
        inset: 15.5%;
        border: 1.5px solid var(--igw-border);
        border-radius: 50% !important;
        pointer-events: none;
        transition: opacity 0.25s ease;
      }
      .igw-stage.is-spotlight-mode .igw-orbit-inner-track {
        opacity: 0;
      }

      /* Rotating Outer 17-Letter Ring */
      .igw-wheel-ring {
        position: absolute;
        inset: 0;
        transform-origin: 50% 50%;
        will-change: transform;
        z-index: 2;
      }

      /* Radial connector spoke joining the active outer circle to the center circle */
      .igw-active-spoke {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 43.5%;
        height: 3px;
        margin-top: -1.5px;
        transform-origin: 0 50%;
        pointer-events: none;
        opacity: 0;
        background: linear-gradient(
          to right,
          transparent 0%,
          transparent 75%,
          var(--spoke-color, transparent) 75%,
          var(--spoke-color, transparent) 93%,
          transparent 93%
        );
        transition: opacity 0.2s ease;
        z-index: 1;
      }
      .igw-active-spoke.is-visible {
        opacity: 1;
      }

      /* Outer 17 Letter Nodes — Circles */
      .igw-letter-node {
        position: absolute;
        width: clamp(32px, 7.8vw, 48px);
        height: clamp(32px, 7.8vw, 48px);
        border-radius: 50% !important;
        transform: translate(-50%, -50%) rotate(var(--igw-counter-rot, 0deg));
        border: 1.5px solid var(--igw-track);
        background: var(--igw-idle-bg);
        color: var(--igw-idle-ink);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 0;
        cursor: pointer;
        font-family: inherit;
        z-index: 2;
        transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
      }
      .igw-letter-char {
        font-size: clamp(0.76rem, 2.15vw, 1.04rem);
        font-weight: 900;
        line-height: 1;
      }
      .igw-letter-num {
        font-size: clamp(0.46rem, 1.15vw, 0.56rem);
        font-weight: 700;
        line-height: 1;
        margin-top: 2px;
        opacity: 0.88;
      }
      .igw-letter-node.is-revealed {
        background: var(--sdg-color);
        color: var(--sdg-ink);
        border-color: var(--sdg-color);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
      }
      .igw-letter-node.is-active {
        background: var(--sdg-color);
        color: var(--sdg-ink);
        border-color: var(--sdg-color);
        box-shadow: 0 0 0 3px var(--igw-bg), 0 0 0 5.5px var(--sdg-color), 0 4px 16px rgba(0, 0, 0, 0.16);
        z-index: 5;
      }

      /* Center Viewport inside the 17-letter circular ring */
      .igw-core {
        position: absolute;
        inset: 16.5%;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3;
      }

      /* PHASE 1: Circular Full-Color Pop-out Spotlight Disc (SDG 01 -> 17) */
      .igw-spotlight {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 50% !important;
        background:
          radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.14), transparent 58%),
          linear-gradient(165deg, var(--spot-color, var(--igw-accent)) 0%, var(--spot-color, var(--igw-accent)) 72%, rgba(0, 0, 0, 0.08) 100%);
        background-color: var(--spot-color, var(--igw-accent));
        color: var(--spot-ink, #FFFFFF);
        box-shadow:
          0 0 0 4px var(--igw-bg),
          0 0 0 7px var(--spot-color, var(--igw-accent)),
          0 14px 34px rgba(0, 0, 0, 0.14);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: clamp(14px, 6.5%, 30px) clamp(18px, 10%, 40px);
        overflow: hidden;
        opacity: 0;
        transform: scale(0.86);
        transition: opacity 0.28s ease, transform 0.28s ease, background-color 0.28s ease;
      }
      .igw-spotlight::before {
        content: "";
        position: absolute;
        left: -15%;
        right: -15%;
        bottom: -24%;
        height: 46%;
        border-radius: 50% !important;
        background: rgba(255, 255, 255, 0.08);
        pointer-events: none;
      }
      .igw-spotlight::after {
        content: "";
        position: absolute;
        left: -22%;
        right: -8%;
        bottom: -30%;
        height: 44%;
        border-radius: 50% !important;
        background: rgba(0, 0, 0, 0.05);
        pointer-events: none;
      }
      .igw-spotlight > * {
        position: relative;
        z-index: 1;
      }
      .igw-spotlight.is-popped {
        opacity: 1;
        transform: scale(1);
      }
      .igw-spotlight.is-hidden {
        display: none;
      }

      .igw-spot-top {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(6px, 1.8vw, 10px);
        margin-bottom: clamp(8px, 2vw, 13px);
      }
      /* Sharp 90-deg official UN SDG icon inside spotlight so corner numbers never clip */
      .igw-spot-icon {
        width: clamp(28px, 6.4vw, 42px);
        height: clamp(28px, 6.4vw, 42px);
        object-fit: cover;
        border: 2px solid var(--spot-ink, #FFFFFF);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
        display: block;
      }
      .igw-spot-badge {
        display: inline-block;
        background: var(--spot-ink, #FFFFFF);
        color: var(--spot-color, #221E1A);
        border-radius: 999px !important;
        font-size: clamp(0.62rem, 1.7vw, 0.8rem);
        font-weight: 800;
        letter-spacing: 0.07em;
        padding: clamp(3px, 0.9vw, 5px) clamp(10px, 2.6vw, 15px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
      }
      .igw-spot-letter {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: clamp(24px, 5.4vw, 32px);
        height: clamp(24px, 5.4vw, 32px);
        border-radius: 50% !important;
        border: 1.8px solid var(--spot-ink, #FFFFFF);
        background: rgba(255, 255, 255, 0.14);
        color: var(--spot-ink, #FFFFFF);
        font-size: clamp(0.76rem, 2vw, 0.96rem);
        font-weight: 900;
      }
      .igw-spot-syn-en {
        margin: 0;
        max-width: 92%;
        font-size: clamp(0.86rem, 2.8vw, 1.38rem);
        font-weight: 800;
        color: var(--spot-ink, #FFFFFF);
        line-height: 1.2;
        letter-spacing: -0.01em;
      }
      .igw-spot-goal-en {
        margin: clamp(3px, 1vw, 6px) 0 0 0;
        max-width: 94%;
        font-size: clamp(0.66rem, 1.8vw, 0.86rem);
        font-weight: 700;
        color: var(--spot-ink, #FFFFFF);
        opacity: 0.94;
        line-height: 1.28;
      }
      .igw-spot-divider {
        width: clamp(64px, 26%, 116px);
        height: 10px;
        margin: clamp(5px, 1.6vw, 10px) auto;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0.65;
      }
      .igw-spot-divider svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .igw-spot-syn-ta {
        margin: 0;
        max-width: 92%;
        font-size: clamp(0.74rem, 2.2vw, 1.04rem);
        font-weight: 700;
        color: var(--spot-ink, #FFFFFF);
        line-height: 1.38;
      }
      .igw-spot-goal-ta {
        margin: clamp(2px, 0.8vw, 5px) 0 0 0;
        max-width: 88%;
        font-size: clamp(0.62rem, 1.6vw, 0.8rem);
        font-weight: 600;
        color: var(--spot-ink, #FFFFFF);
        opacity: 0.9;
        line-height: 1.34;
      }
      .igw-spot-progress {
        margin-top: clamp(6px, 1.8vw, 12px);
        font-size: clamp(0.62rem, 1.5vw, 0.76rem);
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--spot-ink, #FFFFFF);
        opacity: 0.88;
      }

      /* PHASE 2: Final Still State — Pure Circular Frame Holding All 17 Official UN SDG Logos (2-4-5-4-2) */
      .igw-still-grid {
        display: none;
        width: 100%;
        height: 100%;
        border-radius: 50% !important;
        background: var(--igw-surface);
        border: 2px solid var(--igw-border);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.06);
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: clamp(3px, 0.9vw, 6px);
        padding: clamp(10px, 4%, 18px);
        animation: igwBloom 0.55s ease forwards;
      }
      .igw-still-grid.is-visible {
        display: flex;
      }
      @keyframes igwBloom {
        0% { opacity: 0; transform: scale(0.88); }
        100% { opacity: 1; transform: scale(1); }
      }
      .igw-still-row {
        display: flex;
        justify-content: center;
        gap: clamp(3px, 0.9vw, 6px);
      }
      /* Enlarged sharp 90-degree square tiles sized cleanly for actual UN SDG .webp logos */
      .igw-sdg-tile {
        position: relative;
        width: clamp(32px, 9.6vw, 61px);
        height: clamp(32px, 9.6vw, 61px);
        background: var(--sdg-color);
        color: var(--sdg-ink);
        border: 1px solid rgba(0, 0, 0, 0.12);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 0;
        cursor: pointer;
        font-family: inherit;
        overflow: hidden;
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }
      .igw-sdg-tile:hover,
      .igw-sdg-tile.is-active {
        transform: scale(1.12);
        z-index: 4;
        box-shadow: 0 0 0 2px var(--igw-bg), 0 0 0 4px var(--igw-ink);
      }
      .igw-sdg-tile-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        z-index: 2;
      }
      /* Fallback SDG badge visible only if .webp logo is missing or icons disabled */
      .igw-sdg-tile-fallback {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        line-height: 1;
        z-index: 1;
      }
      .igw-sdg-tile-tag {
        font-size: clamp(0.42rem, 1.05vw, 0.56rem);
        font-weight: 800;
        letter-spacing: 0.06em;
        opacity: 0.9;
      }
      .igw-sdg-tile-num {
        font-size: clamp(0.74rem, 2.05vw, 1.08rem);
        font-weight: 900;
        margin-top: 2px;
      }

      /* Centered Separate Bilingual Caption Below the Rotating Orbit */
      .igw-orbit-caption {
        width: 100%;
        max-width: 760px;
        text-align: center;
        margin: 0 auto 18px;
        padding: 12px 14px 14px;
        border-top: 1px solid var(--igw-border);
        border-bottom: 1px solid var(--igw-border);
      }
      .igw-cap-en-title {
        margin: 0;
        font-size: clamp(1rem, 2.3vw, 1.24rem);
        font-weight: 900;
        letter-spacing: 0.12em;
        color: var(--igw-accent);
        line-height: 1.25;
      }
      .igw-cap-en-sub {
        margin: 4px 0 0 0;
        font-size: clamp(0.84rem, 1.9vw, 0.98rem);
        font-weight: 700;
        color: var(--igw-ink);
        line-height: 1.4;
      }
      .igw-cap-ta-title {
        margin: 8px 0 0 0;
        font-size: clamp(0.92rem, 2.1vw, 1.08rem);
        font-weight: 800;
        color: var(--igw-accent);
        line-height: 1.4;
      }
      .igw-cap-ta-sub {
        margin: 3px 0 0 0;
        font-size: clamp(0.8rem, 1.8vw, 0.94rem);
        font-weight: 600;
        color: var(--igw-muted);
        line-height: 1.45;
      }
      .igw-section[data-lang="ta"] .igw-cap-ta-title {
        margin-top: 0;
      }

      /* Bottom Bilingual Readout & Word Strip */
      .igw-word-strip {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 3px;
        margin-bottom: 14px;
        width: 100%;
      }
      .igw-strip-cell {
        width: clamp(22px, 4.6vw, 32px);
        height: clamp(22px, 4.6vw, 32px);
        border: 1px solid var(--igw-border);
        background: var(--igw-idle-bg);
        color: var(--igw-idle-ink);
        font-family: inherit;
        font-size: clamp(0.68rem, 1.6vw, 0.85rem);
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
      }
      .igw-strip-cell.is-revealed {
        background: var(--sdg-color);
        color: var(--sdg-ink);
        border-color: var(--sdg-color);
      }
      .igw-strip-cell.is-active {
        transform: translateY(-2px);
        box-shadow: 0 0 0 2px var(--igw-ink);
      }

      .igw-readout {
        width: 100%;
        max-width: 760px;
        background: var(--igw-surface);
        border: 1px solid var(--igw-border);
        border-left: 5px solid var(--read-color, var(--igw-accent));
        padding: 16px 20px;
        text-align: center;
      }
      .igw-readout-meta {
        margin: 0 0 6px 0;
        font-size: 0.74rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--igw-accent);
      }
      .igw-readout-en {
        margin: 0;
        font-size: clamp(0.95rem, 2.2vw, 1.12rem);
        font-weight: 700;
        color: var(--igw-ink);
        line-height: 1.45;
      }
      .igw-readout-ta {
        margin: 6px 0 0 0;
        font-size: clamp(0.88rem, 2vw, 1.02rem);
        color: var(--igw-muted);
        line-height: 1.5;
      }
      .igw-readout-hint {
        margin: 8px 0 0 0;
        font-size: 0.72rem;
        color: var(--igw-muted);
        opacity: 0.85;
      }

      /* Language visibility rules */
      .igw-section[data-lang="en"] .igw-ta-only {
        display: none !important;
      }
      .igw-section[data-lang="ta"] .igw-en-only {
        display: none !important;
      }
      .igw-section[data-lang="en"] .igw-spot-divider,
      .igw-section[data-lang="ta"] .igw-spot-divider {
        display: none !important;
      }

      @media (max-width: 600px) {
        .igw-section {
          padding: 30px 12px 36px;
        }
        .igw-top {
          margin-bottom: 18px;
        }
        .igw-orbit-caption {
          padding: 10px 8px 12px;
        }
        .igw-readout {
          padding: 13px 14px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mountIntergenerationalWheel(target, options) {
    if (typeof document === "undefined") return;

    const container =
      typeof target === "string"
        ? document.querySelector(target.startsWith("#") || target.startsWith(".") ? target : "#" + target)
        : target;

    if (!container) return;

    injectStyles();

    const stepMsAttr = parseInt(container.getAttribute("data-step-ms") || "", 10);
    const showIconsAttr = container.getAttribute("data-show-icons");
    const opts = Object.assign(
      {
        defaultLang: container.getAttribute("data-default-lang") || "both",
        theme: container.getAttribute("data-theme") || "light",
        stepMs: Number.isFinite(stepMsAttr) && stepMsAttr >= 300 ? stepMsAttr : 1150,
        showIcons: showIconsAttr === null ? true : showIconsAttr !== "false",
        iconBase: container.getAttribute("data-icon-base") || "",
        iconExt: (container.getAttribute("data-icon-ext") || "webp").replace(/^\./, "")
      },
      options || {}
    );

    const validLang = ["both", "en", "ta"].includes(opts.defaultLang) ? opts.defaultLang : "both";
    const validTheme = opts.theme === "dark" ? "dark" : "light";

    function getIconPath(item) {
      const numStr = String(item.id).padStart(2, "0");
      if (opts.iconBase) {
        return opts.iconBase.replace(/\/$/, "") + "/sdg-" + numStr + "." + opts.iconExt;
      }
      if (opts.iconExt && opts.iconExt !== "webp") {
        return "assets/sdg/sdg-" + numStr + "." + opts.iconExt;
      }
      return item.icon;
    }

    // Build 17 outer letter circles around a 43.5% radius circle (index 0 at 12 o'clock)
    const outerNodesHtml = INTERGENERATIONAL_SDGS.map(function (item, i) {
      const theta = (i / 17) * Math.PI * 2 - Math.PI / 2;
      const x = (50 + 43.5 * Math.cos(theta)).toFixed(3);
      const y = (50 + 43.5 * Math.sin(theta)).toFixed(3);
      const numStr = String(item.id).padStart(2, "0");
      return `
        <button
          type="button"
          class="igw-letter-node"
          data-idx="${i}"
          style="left:${x}%; top:${y}%; --sdg-color:${item.color}; --sdg-ink:${item.ink};"
          aria-label="${escapeHtml(item.sdg)} — ${escapeHtml(item.letter)}: ${escapeHtml(item.en.synonym)}"
          title="${escapeHtml(item.sdg)} • ${escapeHtml(item.en.goal)}"
        >
          <span class="igw-letter-char">${escapeHtml(item.letter)}</span>
          <span class="igw-letter-num">${numStr}</span>
        </button>
      `;
    }).join("");

    // Symmetrical 2-4-5-4-2 = 17 inner official UN SDG logo mosaic for the final still state
    const rowSlices = [
      [0, 2],
      [2, 6],
      [6, 11],
      [11, 15],
      [15, 17]
    ];

    const stillRowsHtml = rowSlices.map(function (pair) {
      const slice = INTERGENERATIONAL_SDGS.slice(pair[0], pair[1]);
      const tiles = slice.map(function (item) {
        const idx = item.id - 1;
        const numStr = String(item.id).padStart(2, "0");
        const iconHtml = opts.showIcons
          ? `<img class="igw-sdg-tile-img" src="${escapeHtml(getIconPath(item))}" alt="${escapeHtml(item.sdg)}: ${escapeHtml(item.en.goal)}" loading="lazy" onerror="this.remove()">`
          : "";
        return `
          <button
            type="button"
            class="igw-sdg-tile"
            data-idx="${idx}"
            style="--sdg-color:${item.color}; --sdg-ink:${item.ink};"
            aria-label="${escapeHtml(item.sdg)}: ${escapeHtml(item.en.goal)}"
            title="${escapeHtml(item.sdg)} — ${escapeHtml(item.en.goal)}"
          >
            ${iconHtml}
            <span class="igw-sdg-tile-fallback" aria-hidden="true">
              <span class="igw-sdg-tile-tag">SDG</span>
              <span class="igw-sdg-tile-num">${numStr}</span>
            </span>
          </button>
        `;
      }).join("");
      return `<div class="igw-still-row">${tiles}</div>`;
    }).join("");

    // Bottom horizontal spelling strip (I-N-T-E-R-G-E-N-E-R-A-T-I-O-N-A-L)
    const stripHtml = INTERGENERATIONAL_SDGS.map(function (item, i) {
      return `
        <button
          type="button"
          class="igw-strip-cell"
          data-idx="${i}"
          style="--sdg-color:${item.color}; --sdg-ink:${item.ink};"
          aria-label="${escapeHtml(item.sdg)} — ${escapeHtml(item.letter)}"
          title="${escapeHtml(item.sdg)}: ${escapeHtml(item.en.synonym)}"
        >${escapeHtml(item.letter)}</button>
      `;
    }).join("");

    container.innerHTML = `
      <section class="igw-section" data-lang="${validLang}" data-theme="${validTheme}" aria-label="INTERGENERATIONAL — 17 Letters, 17 UN SDGs">
        <div class="igw-inner">
          <header class="igw-top">
            <div>
              <p class="igw-kicker">17 Letters • 17 UN SDGs • One Continuity</p>
              <h2 class="igw-title-en igw-en-only">INTERGENERATIONAL</h2>
              <p class="igw-title-ta igw-ta-only" lang="ta">தலைமுறைகள் கடந்து – தலைமுறைத் தொடர்ச்சி</p>
            </div>
            <div class="igw-toolbar">
              <div class="igw-btn-group" role="group" aria-label="Language switch">
                <button type="button" class="igw-btn" data-set-lang="both" aria-pressed="${validLang === "both"}">Bilingual</button>
                <button type="button" class="igw-btn" data-set-lang="en" aria-pressed="${validLang === "en"}">English</button>
                <button type="button" class="igw-btn" data-set-lang="ta" aria-pressed="${validLang === "ta"}">தமிழ்</button>
              </div>
              <button type="button" class="igw-action-btn" data-action="replay">↻ Replay</button>
              <button type="button" class="igw-action-btn" data-action="skip">Show All 17</button>
            </div>
          </header>

          <div class="igw-stage">
            <div class="igw-orbit-track" aria-hidden="true"></div>
            <div class="igw-orbit-inner-track" aria-hidden="true"></div>
            <div class="igw-wheel-ring">
              <div class="igw-active-spoke" aria-hidden="true"></div>
              ${outerNodesHtml}
            </div>
            <div class="igw-core">
              <div class="igw-spotlight" aria-live="polite"></div>
              <div class="igw-still-grid">
                ${stillRowsHtml}
              </div>
            </div>
          </div>

          <div class="igw-orbit-caption">
            <p class="igw-cap-en-title igw-en-only">INTERGENERATIONAL</p>
            <p class="igw-cap-en-sub igw-en-only">17 Letters. 17 UN SDGs. One Unbroken Continuity.</p>
            <p class="igw-cap-ta-title igw-ta-only" lang="ta">தலைமுறைகள் கடந்து – தலைமுறைத் தொடர்ச்சி</p>
            <p class="igw-cap-ta-sub igw-ta-only" lang="ta">17 எழுத்துகள். 17 ஐ.நா. இலக்குகள். அறுபடாத ஒரே தொடர்ச்சி.</p>
          </div>

          <div class="igw-word-strip" role="group" aria-label="INTERGENERATIONAL letter selector">
            ${stripHtml}
          </div>

          <div class="igw-readout" aria-live="polite"></div>
        </div>
      </section>
    `;

    const sectionEl = container.querySelector(".igw-section");
    const stageEl = container.querySelector(".igw-stage");
    const ringEl = container.querySelector(".igw-wheel-ring");
    const spokeEl = container.querySelector(".igw-active-spoke");
    const spotlightEl = container.querySelector(".igw-spotlight");
    const stillGridEl = container.querySelector(".igw-still-grid");
    const readoutEl = container.querySelector(".igw-readout");
    const outerNodes = Array.prototype.slice.call(container.querySelectorAll(".igw-letter-node"));
    const innerTiles = Array.prototype.slice.call(container.querySelectorAll(".igw-sdg-tile"));
    const stripCells = Array.prototype.slice.call(container.querySelectorAll(".igw-strip-cell"));
    const langBtns = Array.prototype.slice.call(container.querySelectorAll(".igw-btn[data-set-lang]"));
    const replayBtn = container.querySelector("[data-action='replay']");
    const skipBtn = container.querySelector("[data-action='skip']");

    let rafId = null;
    let isFinished = false;
    let currentPopIdx = -1;
    let selectedIdx = -1;
    let startTime = 0;

    function setWheelAngle(deg) {
      ringEl.style.transform = "rotate(" + deg.toFixed(3) + "deg)";
      stageEl.style.setProperty("--igw-counter-rot", (-deg).toFixed(3) + "deg");
    }

    function updateSpoke(idx) {
      if (idx < 0 || idx >= INTERGENERATIONAL_SDGS.length) {
        spokeEl.classList.remove("is-visible");
        return;
      }
      const item = INTERGENERATIONAL_SDGS[idx];
      const angleDeg = (idx / 17) * 360 - 90;
      spokeEl.style.setProperty("--spoke-color", item.color);
      spokeEl.style.transform = "rotate(" + angleDeg.toFixed(3) + "deg)";
      spokeEl.classList.add("is-visible");
    }

    function renderSpotlight(idx) {
      const item = INTERGENERATIONAL_SDGS[idx];
      if (!item) return;

      const iconHtml = opts.showIcons
        ? `<img class="igw-spot-icon" src="${escapeHtml(getIconPath(item))}" alt="${escapeHtml(item.sdg)}" onerror="this.remove()">`
        : "";

      spotlightEl.style.setProperty("--spot-color", item.color);
      spotlightEl.style.setProperty("--spot-ink", item.ink);
      spotlightEl.classList.remove("is-popped");
      spotlightEl.innerHTML = `
        <div class="igw-spot-top">
          ${iconHtml}
          <span class="igw-spot-badge">${escapeHtml(item.sdg)}</span>
          <span class="igw-spot-letter">${escapeHtml(item.letter)}</span>
        </div>
        <p class="igw-spot-syn-en igw-en-only">${escapeHtml(item.en.synonym)}</p>
        <p class="igw-spot-goal-en igw-en-only">${escapeHtml(item.en.goal)}</p>
        <div class="igw-spot-divider" aria-hidden="true">
          <svg viewBox="0 0 120 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 6C24 2 40 10 60 6C80 2 96 10 118 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </div>
        <p class="igw-spot-syn-ta igw-ta-only" lang="ta">${escapeHtml(item.ta.synonym)}</p>
        <p class="igw-spot-goal-ta igw-ta-only" lang="ta">${escapeHtml(item.ta.goal)}</p>
        <div class="igw-spot-progress">${String(item.id).padStart(2, "0")} / 17</div>
      `;

      void spotlightEl.offsetWidth;
      spotlightEl.classList.add("is-popped");
    }

    function renderReadout(idx) {
      if (idx < 0 || idx >= INTERGENERATIONAL_SDGS.length) {
        readoutEl.style.setProperty("--read-color", "var(--igw-accent)");
        readoutEl.innerHTML = `
          <p class="igw-readout-meta">INTERGENERATIONAL • 17 LETTERS • 17 UN SDGs</p>
          <p class="igw-readout-en igw-en-only">True sustainability is INTERGENERATIONAL — 17 letters, 17 global goals, one promise carried forward across generations.</p>
          <p class="igw-readout-ta igw-ta-only" lang="ta">உண்மையான நிலைத்தன்மை என்பது தலைமுறைகள் கடந்த தொடர்ச்சி — 17 எழுத்துகள், 17 உலகளாவிய இலக்குகள்; இன்றைய நம் செயல், நாளைய தலைமுறையின் வாழ்வைக் காக்கும் ஒரே வாக்குறுதி.</p>
          <p class="igw-readout-hint">Click any outer letter circle or inner UN SDG logo to inspect • எந்த வட்டத்தையோ இலக்கையோ தொட்டுப் பார்க்கவும்</p>
        `;
        return;
      }

      const item = INTERGENERATIONAL_SDGS[idx];
      readoutEl.style.setProperty("--read-color", item.color);
      readoutEl.innerHTML = `
        <p class="igw-readout-meta">${escapeHtml(item.sdg)} • LETTER "${escapeHtml(item.letter)}" (${String(item.id).padStart(2, "0")} / 17)</p>
        <p class="igw-readout-en igw-en-only"><strong>${escapeHtml(item.en.synonym)}</strong> — ${escapeHtml(item.en.goal)}</p>
        <p class="igw-readout-ta igw-ta-only" lang="ta"><strong>${escapeHtml(item.ta.synonym)}</strong> — ${escapeHtml(item.ta.goal)}</p>
      `;
    }

    function markActive(idx, revealedUpTo) {
      outerNodes.forEach(function (node, i) {
        node.classList.toggle("is-revealed", i <= revealedUpTo);
        node.classList.toggle("is-active", i === idx);
      });
      stripCells.forEach(function (cell, i) {
        cell.classList.toggle("is-revealed", i <= revealedUpTo);
        cell.classList.toggle("is-active", i === idx);
      });
      innerTiles.forEach(function (tile, i) {
        tile.classList.toggle("is-active", i === idx);
      });
      updateSpoke(idx);
    }

    function enterStillState(inspectIdx) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isFinished = true;
      setWheelAngle(0);
      stageEl.classList.remove("is-spotlight-mode");
      spotlightEl.classList.add("is-hidden");
      stillGridEl.classList.add("is-visible");
      selectedIdx = typeof inspectIdx === "number" ? inspectIdx : -1;
      markActive(selectedIdx, 16);
      renderReadout(selectedIdx);
    }

    function startSequence() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isFinished = false;
      currentPopIdx = -1;
      selectedIdx = -1;

      stageEl.classList.add("is-spotlight-mode");
      stillGridEl.classList.remove("is-visible");
      spotlightEl.classList.remove("is-hidden", "is-popped");
      markActive(-1, -1);
      setWheelAngle(0);

      const totalSteps = 17;
      const rollDuration = totalSteps * opts.stepMs;
      const settleExtra = 900;
      const totalDuration = rollDuration + settleExtra;
      const u0 = 0.86;

      startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const u = Math.min(elapsed / totalDuration, 1);

        const v = 360 / ((1 + u0) / 2);
        let deg;
        if (u <= u0) {
          deg = v * u;
        } else {
          const du = u - u0;
          deg = v * u0 + v * du - (v / (2 * (1 - u0))) * du * du;
        }
        setWheelAngle(deg);

        const stepIdx = Math.min(Math.floor(elapsed / opts.stepMs), 16);
        if (stepIdx !== currentPopIdx && elapsed <= rollDuration + 100) {
          currentPopIdx = stepIdx;
          markActive(stepIdx, stepIdx);
          renderSpotlight(stepIdx);
          renderReadout(stepIdx);
        }

        if (u < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          enterStillState(-1);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    // Language toggle
    langBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-set-lang");
        sectionEl.setAttribute("data-lang", nextLang);
        langBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });

    // Replay & Show All 17 buttons
    replayBtn.addEventListener("click", function () {
      startSequence();
    });

    skipBtn.addEventListener("click", function () {
      enterStillState(-1);
    });

    // Interactive click on any outer letter circle, inner UN SDG logo, or bottom strip letter
    function handleSelect(e) {
      const trigger = e.target.closest("[data-idx]");
      if (!trigger) return;
      const idx = parseInt(trigger.getAttribute("data-idx"), 10);
      if (Number.isNaN(idx)) return;
      if (!isFinished) {
        enterStillState(idx);
      } else {
        selectedIdx = selectedIdx === idx ? -1 : idx;
        markActive(selectedIdx, 16);
        renderReadout(selectedIdx);
      }
    }

    container.addEventListener("click", handleSelect);

    // Start when scrolled into view (right after hero banner), or respect reduced motion
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      enterStillState(-1);
    } else if (typeof IntersectionObserver !== "undefined") {
      let hasStarted = false;
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !hasStarted) {
              hasStarted = true;
              observer.disconnect();
              startSequence();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(sectionEl);
    } else {
      startSequence();
    }
  }

  global.mountIntergenerationalWheel = mountIntergenerationalWheel;

  // Auto-mount if #intergenerational-sdg-wheel is present on the page
  if (typeof document !== "undefined") {
    const autoMount = function () {
      const el = document.getElementById("intergenerational-sdg-wheel");
      if (el) mountIntergenerationalWheel(el);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", autoMount);
    } else {
      autoMount();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
