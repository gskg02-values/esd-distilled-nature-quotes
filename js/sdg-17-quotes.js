/**
 * ============================================================================
 * UN 17 Sustainable Development Goals (SDGs) — Exclusive Bilingual Awareness Edition
 * English & Tamil (தமிழ்) | Botanical Glassmorphism Theme | Zero-Dependency Vanilla JS
 * Beyond Sustainability — The Continuity (esd-distilled-nature-quotes)
 * ============================================================================
 *
 * HOW TO USE ON index.html (2 lines):
 *   <div id="sdg-17-quotes-section"
 *        data-default-lang="both"
 *        data-show-icons="true"
 *        data-icon-base="assets/sdg/"></div>
 *   <script src="js/sdg-17-quotes.js" defer></script>
 *
 * Place all 17 official SDG icons in:
 *   assets/sdg/sdg-01.webp  through  assets/sdg/sdg-17.webp
 * ============================================================================
 */

(function (global) {
  "use strict";

  const SDG_17_QUOTES = [
  {
    "id": 1,
    "sdg": "SDG 01",
    "color": "#E5243B",
    "icon": "assets/sdg/sdg-01.webp",
    "en": {
      "title": "No Poverty",
      "line1": "lift every hand,",
      "line2": "Share the harvest, heal the land!",
      "full": "No Poverty—lift every hand,\nShare the harvest, heal the land!"
    },
    "ta": {
      "title": "வறுமை ஒழிப்பு",
      "line1": "கை கோர்ப்போம்,",
      "line2": "வளத்தைப் பகிர்ந்து மண் காப்போம்!",
      "full": "வறுமை ஒழிப்பு—கை கோர்ப்போம்,\nவளத்தைப் பகிர்ந்து மண் காப்போம்!"
    }
  },
  {
    "id": 2,
    "sdg": "SDG 02",
    "color": "#DDA63A",
    "icon": "assets/sdg/sdg-02.webp",
    "en": {
      "title": "Zero Hunger",
      "line1": "plant the seed,",
      "line2": "Nourish soil, leave none in need!",
      "full": "Zero Hunger—plant the seed,\nNourish soil, leave none in need!"
    },
    "ta": {
      "title": "பசியின்மை",
      "line1": "விதை விதைப்போம்,",
      "line2": "மண்வளம் காத்துப் பசி துடைப்போம்!",
      "full": "பசியின்மை—விதை விதைப்போம்,\nமண்வளம் காத்துப் பசி துடைப்போம்!"
    }
  },
  {
    "id": 3,
    "sdg": "SDG 03",
    "color": "#4C9F38",
    "icon": "assets/sdg/sdg-03.webp",
    "en": {
      "title": "Good Health and Well-Being",
      "line1": "breathe clean air,",
      "line2": "Healthy Earth is real self-care!",
      "full": "Good Health and Well-Being—breathe clean air,\nHealthy Earth is real self-care!"
    },
    "ta": {
      "title": "நல்ல உடல்நலம் மற்றும் நல்வாழ்வு",
      "line1": "தூய காற்றைச் சுவாசிப்போம்,",
      "line2": "பூமி நலனை நாமே நேசிப்போம்!",
      "full": "நல்ல உடல்நலம் மற்றும் நல்வாழ்வு—தூய காற்றைச் சுவாசிப்போம்,\nபூமி நலனை நாமே நேசிப்போம்!"
    }
  },
  {
    "id": 4,
    "sdg": "SDG 04",
    "color": "#C5192D",
    "icon": "assets/sdg/sdg-04.webp",
    "en": {
      "title": "Quality Education",
      "line1": "dare to know,",
      "line2": "Think green first, and futures grow!",
      "full": "Quality Education—dare to know,\nThink green first, and futures grow!"
    },
    "ta": {
      "title": "தரமான கல்வி",
      "line1": "துணிந்து கற்போம்,",
      "line2": "பசுமையாய் எண்ணி, எதிர்காலம் வளர்ப்போம்!",
      "full": "தரமான கல்வி—துணிந்து கற்போம்,\nபசுமையாய் எண்ணி, எதிர்காலம் வளர்ப்போம்!"
    }
  },
  {
    "id": 5,
    "sdg": "SDG 05",
    "color": "#FF3A21",
    "icon": "assets/sdg/sdg-05.webp",
    "en": {
      "title": "Gender Equality",
      "line1": "stand up tall,",
      "line2": "Same bright sun shines down on all!",
      "full": "Gender Equality—stand up tall,\nSame bright sun shines down on all!"
    },
    "ta": {
      "title": "பாலினச் சமத்துவம்",
      "line1": "நிமிர்ந்து எழுவோம்,",
      "line2": "ஒரே சூரிய ஒளி சமமாய்ப் பெறுவோம்!",
      "full": "பாலினச் சமத்துவம்—நிமிர்ந்து எழுவோம்,\nஒரே சூரிய ஒளி சமமாய்ப் பெறுவோம்!"
    }
  },
  {
    "id": 6,
    "sdg": "SDG 06",
    "color": "#26BDE2",
    "icon": "assets/sdg/sdg-06.webp",
    "en": {
      "title": "Clean Water and Sanitation",
      "line1": "save each drop,",
      "line2": "Safe, pure streams must never stop!",
      "full": "Clean Water and Sanitation—save each drop,\nSafe, pure streams must never stop!"
    },
    "ta": {
      "title": "தூய நீர் மற்றும் சுகாதாரம்",
      "line1": "துளிகளைப் பிடிப்போம்,",
      "line2": "தெளிந்த ஓடை வற்றுவதைத் தடுப்போம்!",
      "full": "தூய நீர் மற்றும் சுகாதாரம்—துளிகளைப் பிடிப்போம்,\nதெளிந்த ஓடை வற்றுவதைத் தடுப்போம்!"
    }
  },
  {
    "id": 7,
    "sdg": "SDG 07",
    "color": "#FCC30B",
    "icon": "assets/sdg/sdg-07.webp",
    "en": {
      "title": "Affordable and Clean Energy",
      "line1": "catch the breeze,",
      "line2": "Power homes and spare the trees!",
      "full": "Affordable and Clean Energy—catch the breeze,\nPower homes and spare the trees!"
    },
    "ta": {
      "title": "மலிவான மற்றும் தூய ஆற்றல்",
      "line1": "காற்றால் ஒளி எடுப்போம்,",
      "line2": "மரங்கள் காத்து இல்லம் தோறும் கொடுப்போம்!",
      "full": "மலிவான மற்றும் தூய ஆற்றல்—காற்றால் ஒளி எடுப்போம்,\nமரங்கள் காத்து இல்லம் தோறும் கொடுப்போம்!"
    }
  },
  {
    "id": 8,
    "sdg": "SDG 08",
    "color": "#A21942",
    "icon": "assets/sdg/sdg-08.webp",
    "en": {
      "title": "Decent Work and Economic Growth",
      "line1": "help skills thrive,",
      "line2": "Fair green jobs keep Earth alive!",
      "full": "Decent Work and Economic Growth—help skills thrive,\nFair green jobs keep Earth alive!"
    },
    "ta": {
      "title": "கண்ணியமான வேலை மற்றும் பொருளாதார வளர்ச்சி",
      "line1": "திறன்கள் வளர்ப்போம்,",
      "line2": "நேர்மையான பசுமை வேலையால் பூமி காப்போம்!",
      "full": "கண்ணியமான வேலை மற்றும் பொருளாதார வளர்ச்சி—திறன்கள் வளர்ப்போம்,\nநேர்மையான பசுமை வேலையால் பூமி காப்போம்!"
    }
  },
  {
    "id": 9,
    "sdg": "SDG 09",
    "color": "#FD6925",
    "icon": "assets/sdg/sdg-09.webp",
    "en": {
      "title": "Industry, Innovation and Infrastructure",
      "line1": "build it smart,",
      "line2": "Green design right from the start!",
      "full": "Industry, Innovation and Infrastructure—build it smart,\nGreen design right from the start!"
    },
    "ta": {
      "title": "தொழில்துறை, புதுமை மற்றும் உள்கட்டமைப்பு",
      "line1": "நுட்பமாய் அமைப்போம்,",
      "line2": "தொடக்கம் முதலே பசுமை வடிவம் படைப்போம்!",
      "full": "தொழில்துறை, புதுமை மற்றும் உள்கட்டமைப்பு—நுட்பமாய் அமைப்போம்,\nதொடக்கம் முதலே பசுமை வடிவம் படைப்போம்!"
    }
  },
  {
    "id": 10,
    "sdg": "SDG 10",
    "color": "#DD1367",
    "icon": "assets/sdg/sdg-10.webp",
    "en": {
      "title": "Reduced Inequalities",
      "line1": "save a seat,",
      "line2": "Level ground where all paths meet!",
      "full": "Reduced Inequalities—save a seat,\nLevel ground where all paths meet!"
    },
    "ta": {
      "title": "ஏற்றத்தாழ்வுகளைக் குறைத்தல்",
      "line1": "இடம் கொடுப்போம்,",
      "line2": "எல்லாப் பாதையும் சமமாய்த் தொடுப்போம்!",
      "full": "ஏற்றத்தாழ்வுகளைக் குறைத்தல்—இடம் கொடுப்போம்,\nஎல்லாப் பாதையும் சமமாய்த் தொடுப்போம்!"
    }
  },
  {
    "id": 11,
    "sdg": "SDG 11",
    "color": "#FD9D24",
    "icon": "assets/sdg/sdg-11.webp",
    "en": {
      "title": "Sustainable Cities and Communities",
      "line1": "room to roam,",
      "line2": "Green-lined streets that feel like home!",
      "full": "Sustainable Cities and Communities—room to roam,\nGreen-lined streets that feel like home!"
    },
    "ta": {
      "title": "நிலையான நகரங்கள் மற்றும் சமூகங்கள்",
      "line1": "உலா வர வெளி வைப்போம்,",
      "line2": "பசுமைத் தெருக்களை வீடுபோல் அமைப்போம்!",
      "full": "நிலையான நகரங்கள் மற்றும் சமூகங்கள்—உலா வர வெளி வைப்போம்,\nபசுமைத் தெருக்களை வீடுபோல் அமைப்போம்!"
    }
  },
  {
    "id": 12,
    "sdg": "SDG 12",
    "color": "#BF8B2E",
    "icon": "assets/sdg/sdg-12.webp",
    "en": {
      "title": "Responsible Consumption and Production",
      "line1": "skip the mess,",
      "line2": "Mend, reuse, and waste far less!",
      "full": "Responsible Consumption and Production—skip the mess,\nMend, reuse, and waste far less!"
    },
    "ta": {
      "title": "பொறுப்பான நுகர்வு மற்றும் உற்பத்தி",
      "line1": "கழிவைத் தவிர்ப்போம்,",
      "line2": "சரிசெய்து, மறுபயன் செய்து, விரயம் குறைப்போம்!",
      "full": "பொறுப்பான நுகர்வு மற்றும் உற்பத்தி—கழிவைத் தவிர்ப்போம்,\nசரிசெய்து, மறுபயன் செய்து, விரயம் குறைப்போம்!"
    }
  },
  {
    "id": 13,
    "sdg": "SDG 13",
    "color": "#3F7E44",
    "icon": "assets/sdg/sdg-13.webp",
    "en": {
      "title": "Climate Action",
      "line1": "cool the skies,",
      "line2": "Watch a greener future rise!",
      "full": "Climate Action—cool the skies,\nWatch a greener future rise!"
    },
    "ta": {
      "title": "காலநிலை நடவடிக்கை",
      "line1": "வானைக் குளிர்விப்போம்,",
      "line2": "பசுமை எதிர்காலத்தை மலர்விப்போம்!",
      "full": "காலநிலை நடவடிக்கை—வானைக் குளிர்விப்போம்,\nபசுமை எதிர்காலத்தை மலர்விப்போம்!"
    }
  },
  {
    "id": 14,
    "sdg": "SDG 14",
    "color": "#0A97D9",
    "icon": "assets/sdg/sdg-14.webp",
    "en": {
      "title": "Life Below Water",
      "line1": "guard the deep,",
      "line2": "Reef and whale are ours to keep!",
      "full": "Life Below Water—guard the deep,\nReef and whale are ours to keep!"
    },
    "ta": {
      "title": "நீருக்கடியில் உயிர்",
      "line1": "ஆழ்கடலை காப்போம்,",
      "line2": "பவளப்பாறைகளையும் திமிங்கலங்களையும் என்றும் பார்ப்போம்!",
      "full": "நீருக்கடியில் உயிர்—ஆழ்கடலை காப்போம்,\nபவளப்பாறைகளையும் திமிங்கலங்களையும் என்றும் பார்ப்போம்!"
    }
  },
  {
    "id": 15,
    "sdg": "SDG 15",
    "color": "#56C02B",
    "icon": "assets/sdg/sdg-15.webp",
    "en": {
      "title": "Life on Land",
      "line1": "let forests sing,",
      "line2": "Save the root, the paw, the wing!",
      "full": "Life on Land—let forests sing,\nSave the root, the paw, the wing!"
    },
    "ta": {
      "title": "நிலத்தில் உயிர்",
      "line1": "காடுகளைப் பாட விடுவோம்,",
      "line2": "வேர், பாதம், சிறகு யாவும் காத்திடுவோம்!",
      "full": "நிலத்தில் உயிர்—காடுகளைப் பாட விடுவோம்,\nவேர், பாதம், சிறகு யாவும் காத்திடுவோம்!"
    }
  },
  {
    "id": 16,
    "sdg": "SDG 16",
    "color": "#00689D",
    "icon": "assets/sdg/sdg-16.webp",
    "en": {
      "title": "Peace, Justice and Strong Institutions",
      "line1": "stand for truth,",
      "line2": "Fair rules build a fearless youth!",
      "full": "Peace, Justice and Strong Institutions—stand for truth,\nFair rules build a fearless youth!"
    },
    "ta": {
      "title": "அமைதி, நீதி மற்றும் வலுவான நிறுவனங்கள்",
      "line1": "உண்மையாய் நிற்போம்,",
      "line2": "நியாய விதியால் அஞ்சா இளையோரை வளர்ப்போம்!",
      "full": "அமைதி, நீதி மற்றும் வலுவான நிறுவனங்கள்—உண்மையாய் நிற்போம்,\nநியாய விதியால் அஞ்சா இளையோரை வளர்ப்போம்!"
    }
  },
  {
    "id": 17,
    "sdg": "SDG 17",
    "color": "#19486A",
    "icon": "assets/sdg/sdg-17.webp",
    "en": {
      "title": "Partnerships for the Goals",
      "line1": "join the crew,",
      "line2": "One shared Earth needs me and you!",
      "full": "Partnerships for the Goals—join the crew,\nOne shared Earth needs me and you!"
    },
    "ta": {
      "title": "இலக்குகளுக்கான கூட்டாண்மை",
      "line1": "ஒன்றாய் ஆற்றும் சேவை,",
      "line2": "நாம் பகிரும் ஒரே பூமிக்கு நீயும் நானும் தேவை!",
      "full": "இலக்குகளுக்கான கூட்டாண்மை—ஒன்றாய் ஆற்றும் சேவை,\nநாம் பகிரும் ஒரே பூமிக்கு நீயும் நானும் தேவை!"
    }
  }
];

  // Expose globally for direct access in any page script
  global.SDG_17_QUOTES = SDG_17_QUOTES;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SDG_17_QUOTES;
  }

  const STYLE_ID = "sdg17q-scoped-styles";
  const SCHEMA_ID = "sdg17q-jsonld-schema";

  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .sdg17q-wrap {
        --sdg-text: var(--text-light, #eae8ce);
        --sdg-soft: var(--text-soft, rgba(234, 232, 206, 0.88));
        --sdg-muted: var(--text-muted, rgba(234, 232, 206, 0.72));
        --sdg-gold: var(--brand-gold, #e3c45a);
        --sdg-olive: var(--tab-yellow-green, #64791c);
        --sdg-border: var(--glass-border, rgba(234, 232, 206, 0.28));
        --sdg-serif: var(--font-serif, "Playfair Display", Georgia, serif);
        --sdg-sans: var(--font-sans, "Montserrat", -apple-system, BlinkMacSystemFont, sans-serif);
        --sdg-ta-serif: var(--font-tamil-serif, "Noto Serif Tamil", Georgia, serif);
        --sdg-ta-sans: var(--font-tamil-sans, "Noto Sans Tamil", sans-serif);

        position: relative;
        z-index: 2;
        max-width: 1200px;
        margin: 0 auto;
        padding: 2.75rem 1.5rem 3.5rem;
        font-family: var(--sdg-sans);
        color: var(--sdg-text);
        box-sizing: border-box;
      }

      .sdg17q-wrap *,
      .sdg17q-wrap *::before,
      .sdg17q-wrap *::after {
        box-sizing: border-box;
      }

      .sdg17q-shell {
        background: rgba(16, 32, 22, 0.66);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border: 1px solid var(--sdg-border);
        border-radius: 22px;
        padding: 2.35rem 2.2rem 2.4rem;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.34);
      }

      .sdg17q-header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: space-between;
        gap: 1.25rem;
        padding-bottom: 1.5rem;
        margin-bottom: 1.65rem;
        border-bottom: 1px solid rgba(227, 196, 90, 0.32);
      }

      .sdg17q-header-copy {
        max-width: 780px;
      }

      .sdg17q-kicker {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--sdg-gold);
        margin: 0 0 0.5rem 0;
      }

      .sdg17q-kicker-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--sdg-gold);
        display: inline-block;
      }

      .sdg17q-heading {
        font-family: var(--sdg-serif);
        font-size: clamp(1.55rem, 2.7vw, 2.25rem);
        font-weight: 700;
        color: var(--sdg-text);
        margin: 0;
        line-height: 1.22;
        letter-spacing: 0.01em;
      }

      .sdg17q-lead {
        font-size: 0.93rem;
        line-height: 1.72;
        color: var(--sdg-soft);
        margin: 0.75rem 0 0 0;
      }

      .sdg17q-lead-ta {
        font-family: var(--sdg-ta-sans);
        font-size: 0.88rem;
        line-height: 1.85;
        color: var(--sdg-muted);
        margin: 0.55rem 0 0 0;
      }

      .sdg17q-controls {
        display: inline-flex;
        align-items: center;
        background: rgba(11, 24, 17, 0.65);
        border: 1px solid rgba(234, 232, 206, 0.3);
        border-radius: 999px;
        padding: 4px;
        gap: 4px;
        flex-shrink: 0;
      }

      .sdg17q-lang-btn {
        appearance: none;
        border: none;
        border-radius: 999px;
        background: transparent;
        color: var(--sdg-soft);
        font-family: var(--sdg-sans);
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        padding: 0.45rem 0.95rem;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
      }

      .sdg17q-lang-btn:hover {
        color: var(--sdg-text);
        background: rgba(255, 255, 255, 0.1);
      }

      .sdg17q-lang-btn[aria-pressed="true"] {
        background: var(--sdg-olive);
        color: #ffffff;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      }

      /* 17-Goal Rainbow Accent Strip */
      .sdg17q-spectrum {
        display: grid;
        grid-template-columns: repeat(17, 1fr);
        height: 4px;
        border-radius: 999px;
        overflow: hidden;
        margin-bottom: 1.75rem;
        opacity: 0.9;
      }

      .sdg17q-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
        gap: 1.25rem;
      }

      .sdg17q-card {
        position: relative;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(234, 232, 206, 0.22);
        border-top: 4px solid var(--sdg-color, #e3c45a);
        border-radius: 16px;
        padding: 1.35rem 1.35rem 1.25rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1rem;
        transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease;
      }

      .sdg17q-card:hover {
        transform: translateY(-3px);
        background: rgba(255, 255, 255, 0.125);
        border-color: rgba(234, 232, 206, 0.42);
        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.28);
      }

      .sdg17q-card-top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.8rem;
      }

      .sdg17q-badge-group {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        min-width: 0;
      }

      .sdg17q-icon {
        width: 58px;
        height: 58px;
        border-radius: 0;
        object-fit: cover;
        display: block;
        flex-shrink: 0;
        border: none;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.32);
        background: var(--sdg-color, #153828);
      }

      .sdg17q-meta-stack {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
      }

      .sdg17q-badge {
        display: inline-block;
        align-self: flex-start;
        background: var(--sdg-color, #64791c);
        color: #ffffff;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 0.2rem 0.58rem;
        border-radius: 999px;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
      }

      .sdg17q-goal-name {
        margin: 0;
        font-family: var(--sdg-sans);
        font-size: 0.84rem;
        font-weight: 700;
        color: var(--sdg-gold);
        line-height: 1.3;
      }

      .sdg17q-copy-btn {
        appearance: none;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(234, 232, 206, 0.26);
        border-radius: 8px;
        color: var(--sdg-soft);
        font-family: var(--sdg-sans);
        font-size: 0.72rem;
        font-weight: 600;
        padding: 0.34rem 0.68rem;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
      }

      .sdg17q-copy-btn:hover {
        background: var(--sdg-olive);
        border-color: rgba(234, 232, 206, 0.6);
        color: #ffffff;
      }

      .sdg17q-copy-btn.is-copied {
        background: #2e6b3e;
        border-color: #7ee081;
        color: #ffffff;
      }

      .sdg17q-body {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }

      .sdg17q-quote {
        margin: 0;
      }

      .sdg17q-quote-en {
        font-family: var(--sdg-serif);
        font-size: 1.06rem;
        line-height: 1.58;
        color: var(--sdg-text);
      }

      .sdg17q-quote-ta {
        font-family: var(--sdg-ta-serif);
        font-size: 0.94rem;
        line-height: 1.82;
        color: var(--sdg-soft);
      }

      .sdg17q-wrap[data-lang="both"] .sdg17q-quote-ta {
        padding-top: 0.78rem;
        border-top: 1px dashed rgba(227, 196, 90, 0.28);
      }

      .sdg17q-wrap[data-lang="ta"] .sdg17q-quote-ta {
        font-size: 1.02rem;
        color: var(--sdg-text);
      }

      .sdg17q-title-inline {
        font-weight: 700;
        color: var(--sdg-gold);
      }

      .sdg17q-wrap[data-lang="en"] .sdg17q-quote-ta,
      .sdg17q-wrap[data-lang="ta"] .sdg17q-quote-en {
        display: none;
      }

      .sdg17q-footer-pledge {
        margin-top: 1.85rem;
        padding-top: 1.25rem;
        border-top: 1px solid rgba(227, 196, 90, 0.26);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        font-size: 0.8rem;
        color: var(--sdg-muted);
      }

      .sdg17q-pledge-strong {
        color: var(--sdg-gold);
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        font-size: 0.74rem;
      }

      .sdg17q-pledge-ta {
        font-family: var(--sdg-ta-sans);
        color: var(--sdg-soft);
        font-size: 0.84rem;
      }

      @media (max-width: 720px) {
        .sdg17q-wrap {
          padding: 1.75rem 1rem 2.5rem;
        }
        .sdg17q-shell {
          padding: 1.45rem 1.15rem 1.65rem;
          border-radius: 16px;
        }
        .sdg17q-grid {
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        .sdg17q-icon {
          width: 50px;
          height: 50px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function injectSdgSchema() {
    if (typeof document === "undefined" || document.getElementById(SCHEMA_ID)) return;

    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "UN 17 Sustainable Development Goals (SDGs) — Bilingual Rhyming Awareness Quotes (English & Tamil)",
      "description": "Exclusive bilingual awareness collection of 17 rhyming quotes covering all 17 UN Sustainable Development Goals (SDG 1 to SDG 17) in English and Tamil for students, educators, and ESD programs.",
      "numberOfItems": SDG_17_QUOTES.length,
      "itemListElement": SDG_17_QUOTES.map(function (item) {
        return {
          "@type": "ListItem",
          "position": item.id,
          "item": {
            "@type": "Quotation",
            "name": item.sdg + ": " + item.en.title,
            "text": item.en.full.replace(/\n/g, " ") + " | " + item.ta.full.replace(/\n/g, " "),
            "inLanguage": ["en", "ta"],
            "keywords": item.sdg + ", " + item.en.title + ", UN SDGs, ESD, Green Skills, Tamil SDG Quotes"
          }
        };
      })
    };

    const script = document.createElement("script");
    script.id = SCHEMA_ID;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyText(text, button) {
    const markCopied = function () {
      const prev = button.textContent;
      button.textContent = "Copied!";
      button.classList.add("is-copied");
      setTimeout(function () {
        button.textContent = prev;
        button.classList.remove("is-copied");
      }, 1500);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text);
        markCopied();
      });
    } else {
      fallbackCopy(text);
      markCopied();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function renderSdg17QuotesSection(target, options) {
    if (typeof document === "undefined") return;

    const container =
      typeof target === "string"
        ? document.querySelector(target.startsWith("#") || target.startsWith(".") ? target : "#" + target)
        : target;

    if (!container) return;

    injectStyles();
    injectSdgSchema();

    const showIconsAttr = container.getAttribute("data-show-icons");
    const opts = Object.assign(
      {
        defaultLang: container.getAttribute("data-default-lang") || "both",
        showIcons: showIconsAttr === null ? true : showIconsAttr !== "false",
        iconBase: container.getAttribute("data-icon-base") || "",
        kicker: "UN 2030 Agenda • Exclusive 17-Goal Awareness Edition",
        heading: "UN 17 Sustainable Development Goals — Bilingual Awareness Quotes",
        leadEn:
          "Seventeen shared global commitments distilled into memorable English and Tamil couplets—bringing the UN 2030 Agenda out of policy documents and into classrooms, campuses, and everyday village conversations so Green Thinking takes root before Green Skills.",
        leadTa:
          "ஐ.நா.வின் 17 நிலைத்தன்மை வளர்ச்சி இலக்குகளை (UN 17 SDGs) கொள்கை ஆவணங்களிலிருந்து வகுப்பறைகளுக்கும், மாணவர்களுக்கும், அன்றாட வாழ்விற்கும் கொண்டு சேர்க்கும் எளிமையான இருமொழி விழிப்புணர்வுத் தொகுப்பு."
      },
      options || {}
    );

    const validLang = ["both", "en", "ta"].includes(opts.defaultLang) ? opts.defaultLang : "both";

    const spectrumHtml = SDG_17_QUOTES.map(function (item) {
      return `<span style="background:${escapeHtml(item.color)};" title="${escapeHtml(item.sdg)}: ${escapeHtml(item.en.title)}"></span>`;
    }).join("");

    const cardsHtml = SDG_17_QUOTES.map(function (item) {
      const iconPath = opts.iconBase
        ? opts.iconBase.replace(/\/$/, "") + "/sdg-" + String(item.id).padStart(2, "0") + ".webp"
        : item.icon;

      const iconHtml = opts.showIcons
        ? `<img class="sdg17q-icon" src="${escapeHtml(iconPath)}" alt="Official ${escapeHtml(item.sdg)} icon — ${escapeHtml(item.en.title)}" width="58" height="58" loading="lazy" decoding="async" onerror="this.style.display='none'">`
        : "";

      return `
        <article class="sdg17q-card" style="--sdg-color: ${escapeHtml(item.color)};" data-sdg-id="${item.id}">
          <div class="sdg17q-card-top">
            <div class="sdg17q-badge-group">
              ${iconHtml}
              <div class="sdg17q-meta-stack">
                <span class="sdg17q-badge">${escapeHtml(item.sdg)}</span>
                <h3 class="sdg17q-goal-name">${escapeHtml(item.en.title)}</h3>
              </div>
            </div>
            <button type="button" class="sdg17q-copy-btn" data-copy-id="${item.id}" aria-label="Copy ${escapeHtml(item.sdg)} bilingual quote">Copy</button>
          </div>
          <div class="sdg17q-body">
            <blockquote class="sdg17q-quote sdg17q-quote-en" lang="en">
              <span class="sdg17q-title-inline">${escapeHtml(item.en.title)}</span>—${escapeHtml(item.en.line1)}<br>
              ${escapeHtml(item.en.line2)}
            </blockquote>
            <blockquote class="sdg17q-quote sdg17q-quote-ta" lang="ta">
              <span class="sdg17q-title-inline">${escapeHtml(item.ta.title)}</span>—${escapeHtml(item.ta.line1)}<br>
              ${escapeHtml(item.ta.line2)}
            </blockquote>
          </div>
        </article>
      `;
    }).join("");

    container.innerHTML = `
      <div class="sdg17q-wrap" data-lang="${validLang}">
        <div class="sdg17q-shell">
          <header class="sdg17q-header">
            <div class="sdg17q-header-copy">
              <p class="sdg17q-kicker">
                <span class="sdg17q-kicker-dot" aria-hidden="true"></span>
                ${escapeHtml(opts.kicker)}
              </p>
              <h2 class="sdg17q-heading">${escapeHtml(opts.heading)}</h2>
              <p class="sdg17q-lead">${escapeHtml(opts.leadEn)}</p>
              <p class="sdg17q-lead-ta" lang="ta">${escapeHtml(opts.leadTa)}</p>
            </div>
            <div class="sdg17q-controls" role="group" aria-label="UN 17 SDG language display">
              <button type="button" class="sdg17q-lang-btn" data-set-lang="both" aria-pressed="${validLang === "both"}">Both</button>
              <button type="button" class="sdg17q-lang-btn" data-set-lang="en" aria-pressed="${validLang === "en"}">EN</button>
              <button type="button" class="sdg17q-lang-btn" data-set-lang="ta" lang="ta" aria-pressed="${validLang === "ta"}">தமிழ்</button>
            </div>
          </header>

          <div class="sdg17q-spectrum" aria-hidden="true">${spectrumHtml}</div>

          <div class="sdg17q-grid">
            ${cardsHtml}
          </div>

          <div class="sdg17q-footer-pledge">
            <span class="sdg17q-pledge-strong">Think Green, Then Skill Green &bull; 17 Goals, One Living Earth</span>
            <span class="sdg17q-pledge-ta" lang="ta">பசுமையாய் சிந்திப்போம், பிறகு செயல்படுவோம் &bull; 17 இலக்குகள், ஒரே பூமி</span>
          </div>
        </div>
      </div>
    `;

    const wrap = container.querySelector(".sdg17q-wrap");
    const langButtons = container.querySelectorAll(".sdg17q-lang-btn");

    langButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-set-lang");
        wrap.setAttribute("data-lang", nextLang);
        langButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });

    container.addEventListener("click", function (e) {
      const copyBtn = e.target.closest(".sdg17q-copy-btn");
      if (!copyBtn) return;

      const id = Number(copyBtn.getAttribute("data-copy-id"));
      const item = SDG_17_QUOTES.find(function (q) {
        return q.id === id;
      });
      if (!item) return;

      const mode = wrap.getAttribute("data-lang") || "both";
      let payload = "";
      if (mode === "en") {
        payload = item.sdg + ": " + item.en.full + " (Beyond Sustainability — UN 17 SDGs)";
      } else if (mode === "ta") {
        payload = item.sdg + ": " + item.ta.full + " (Beyond Sustainability — UN 17 SDGs)";
      } else {
        payload = item.sdg + "\n" + item.en.full + "\n\n" + item.ta.full + "\n— Beyond Sustainability (UN 17 SDGs)";
      }

      copyText(payload, copyBtn);
    });
  }

  global.renderSdg17QuotesSection = renderSdg17QuotesSection;

  // Auto-mount if #sdg-17-quotes-section exists on the page
  if (typeof document !== "undefined") {
    const autoMount = function () {
      const el = document.getElementById("sdg-17-quotes-section");
      if (el) renderSdg17QuotesSection(el);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", autoMount);
    } else {
      autoMount();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
