export type Guide = {slug:string;category:string;title:string;summary:string;imageId:string;credit:string;photoPage:string;alt:string;intro:string;criteria:string[];products:{name:string;asin:string;best:string;spec:string;why:string;tradeoff:string}[];verdict:string;faq:[string,string][]};
export const guides: Guide[] = [
  {
    "slug": "philips-ac0920-vs-ac3221",
    "category": "Air quality",
    "title": "Philips AC0920 vs AC3221: which air purifier fits your room?",
    "summary": "Choose the right clean-air delivery rate for a bedroom or living room, without paying for capacity you do not need.",
    "imageId": "36665794",
    "credit": "tommy picone",
    "photoPage": "https://www.pexels.com/photo/modern-interior-decor-with-pink-flower-vase-36665794/",
    "alt": "Air purifier in a furnished room",
    "intro": "The two models are designed for different room sizes. Compare their stated CADR at equivalent conditions, then check filter replacement availability and the room’s actual volume.",
    "criteria": [
      "Room size and ceiling height",
      "Clean-air delivery rate (CADR)",
      "Filter availability and noise at your preferred speed"
    ],
    "products": [
      {
        "name": "Philips AC0920",
        "asin": "B0DB83LFM3",
        "best": "Smaller room",
        "spec": "250 m³/h CADR; listed 320 sq ft at 3.5 ACH",
        "why": "Compact design and AeraSense sensor suit a smaller space.",
        "tradeoff": "Lower stated CADR than the AC3221."
      },
      {
        "name": "Philips AC3221",
        "asin": "B0H3PJKRXC",
        "best": "Larger living room",
        "spec": "520 m³/h CADR; listed 660 sq ft at 3.5 ACH",
        "why": "Dual-fan design and higher listed air delivery.",
        "tradeoff": "Check footprint and replacement filter cost before ordering."
      }
    ],
    "verdict": "Start with the AC0920 for a smaller room; shortlist AC3221 if the room volume calls for the higher stated air delivery.",
    "faq": [
      [
        "Does room coverage guarantee performance?",
        "No. Actual air changes depend on room volume, fan speed and air leakage."
      ],
      [
        "Should I buy the larger model automatically?",
        "No. Compare replacement filter cost, noise and room volume, not just maximum coverage."
      ]
    ]
  },
  {
    "slug": "honeywell-v1-vs-xiaomi-4-compact",
    "category": "Air quality",
    "title": "Honeywell Air Touch V1 vs Xiaomi 4 Compact: smaller-room choices",
    "summary": "A practical comparison of filtration design, controls and the compromises to consider for a compact home.",
    "imageId": "2123430",
    "credit": "Cats Coming",
    "photoPage": "https://www.pexels.com/photo/white-floor-lamp-beside-white-painted-wall-2123430/",
    "alt": "A purifier next to a floor lamp in a minimalist room",
    "intro": "For a smaller room, the best value depends on filter replacement, controls and the air-cleaning capacity suited to that space. These are two options listed on Amazon India.",
    "criteria": [
      "Filter replacement model and availability",
      "Control preference",
      "Manufacturer-stated CADR and coverage"
    ],
    "products": [
      {
        "name": "Honeywell Air Touch V1",
        "asin": "B0DB65HXZP",
        "best": "Three-stage filtration",
        "spec": "Pre-filter, H13 HEPA and activated carbon",
        "why": "Listed three-stage design includes carbon filtration.",
        "tradeoff": "Check exact CADR and compatible replacement filter before purchasing."
      },
      {
        "name": "Mijia by Xiaomi Air Purifier 4 Compact",
        "asin": "B0HCZ1W1SN",
        "best": "Smart controls",
        "spec": "230 m³/h CADR; three-stage high-efficiency filter",
        "why": "Listed smart control and real-time filter-usage monitoring.",
        "tradeoff": "Check app requirements and replacement filter price."
      }
    ],
    "verdict": "Shortlist Honeywell if you want the stated three-stage H13 configuration; consider Xiaomi if app control and listed CADR fit your room.",
    "faq": [
      [
        "Is a HEPA label enough to choose?",
        "No. Filter availability, CADR, room volume and maintenance also matter."
      ],
      [
        "Do air purifiers remove every indoor pollutant?",
        "No. Ventilation and source control remain important; this guide makes no health-outcome claims."
      ]
    ]
  },
  {
    "slug": "havells-bt4001-vs-bombay-power-play-nxt",
    "category": "Grooming",
    "title": "Havells BT4001 vs Bombay Shaving Company Power Play NXT",
    "summary": "Two practical grooming picks for stubble and everyday beard maintenance, with different attachment configurations.",
    "imageId": "7697436",
    "credit": "RDNE Stock project",
    "photoPage": "https://www.pexels.com/photo/barber-using-trimmer-7697436/",
    "alt": "Barber trimming a beard, illustrative lifestyle photograph",
    "intro": "If you want a straightforward trimmer for a daily grooming routine, compare comb lengths, charging and warranty instead of choosing by the size of a discount.",
    "criteria": [
      "Comb lengths and attachments",
      "Charging and stated runtime",
      "Warranty and replacement parts"
    ],
    "products": [
      {
        "name": "Havells BT4001",
        "asin": "B0GNRN5619",
        "best": "Beard and hair comb options",
        "spec": "Four beard combs, two hair combs; USB-C charging",
        "why": "Several listed length choices, including 1, 2, 3, 6, 9 and 12 mm; two-year guarantee listed.",
        "tradeoff": "Verify the included accessories and charging details for the variant."
      },
      {
        "name": "Bombay Shaving Company Power Play NXT",
        "asin": "B0D2HFN2N1",
        "best": "Cordless routine",
        "spec": "USB-C; stated 90-minute runtime; six combs",
        "why": "Listed self-sharpening blades and versatile comb set.",
        "tradeoff": "Actual runtime depends on use; check warranty terms and replacement combs."
      }
    ],
    "verdict": "Choose the Havells if listed hair-and-beard comb lengths suit your routine; compare the Power Play NXT if the stated runtime is a priority.",
    "faq": [
      [
        "Does a self-sharpening blade mean no maintenance?",
        "No. Follow manufacturer cleaning and care instructions."
      ],
      [
        "What should I check before ordering?",
        "Check included comb sizes, warranty terms and whether charging accessories are supplied."
      ]
    ]
  },
  {
    "slug": "philips-bt1244-vs-bt3325",
    "category": "Grooming",
    "title": "Philips BT1244 vs BT3325: which beard trimmer is better for your routine?",
    "summary": "Compare two Philips trimmers by listed runtime, charging method and everyday convenience.",
    "imageId": "15613461",
    "credit": "Pexels contributor",
    "photoPage": "https://www.pexels.com/photo/man-holding-hair-trimmer-15613461/",
    "alt": "A trimmer held in a hand, illustrative photograph",
    "intro": "For a simple trim, a shorter runtime might be enough. If you use the trimmer frequently or travel, compare battery duration, charging and comb options carefully.",
    "criteria": [
      "Listed battery runtime",
      "Comb and blade system",
      "Warranty and charging setup"
    ],
    "products": [
      {
        "name": "Philips BT1244",
        "asin": "B0GSQQNKQC",
        "best": "Basic beard maintenance",
        "spec": "30-minute stated runtime; USB charging; skin-protect comb",
        "why": "Straightforward listed features for routine grooming.",
        "tradeoff": "Shorter stated runtime; verify the exact variant and accessories."
      },
      {
        "name": "Philips BT3325",
        "asin": "B0GRGP1B8Y",
        "best": "Longer grooming sessions",
        "spec": "60-minute stated runtime; Lift & Trim system",
        "why": "Twice the stated runtime of BT1244 and self-sharpening blades.",
        "tradeoff": "Check actual warranty conditions and charging accessories."
      }
    ],
    "verdict": "Shortlist BT1244 for a simple routine; consider BT3325 when longer listed runtime or its blade system matters.",
    "faq": [
      [
        "Are listed runtimes measured in actual daily use?",
        "They are manufacturer/listing claims, not our own battery tests."
      ],
      [
        "Does this compare beard and body grooming?",
        "This guide focuses on beard trimming; confirm the intended use in the product instructions."
      ]
    ]
  },
  {
    "slug": "hp-gk400f-vs-zebronics-max-ninja-61",
    "category": "Desk setup",
    "title": "HP GK400F vs Zebronics Max Ninja 61: full-size or compact keyboard?",
    "summary": "Compare two mechanical keyboards for a home office, from numpad convenience to compact desk space.",
    "imageId": "4792724",
    "credit": "Anete Lusina",
    "photoPage": "https://www.pexels.com/photo/crop-unrecognizable-man-working-on-modern-computer-4792724/",
    "alt": "Hands using a mechanical keyboard at a desk",
    "intro": "A compact keyboard frees desk space for your mouse, but a full-size layout can be better for spreadsheets and regular number entry. Choose the layout before focusing on lighting.",
    "criteria": [
      "Full-size versus compact layout",
      "Switch sound and feel",
      "Connection and shortcut needs"
    ],
    "products": [
      {
        "name": "HP GK400F",
        "asin": "B0CW2VHDS4",
        "best": "Full-size work desk",
        "spec": "Full-size mechanical layout; RGB backlighting; metal panel",
        "why": "Full-size arrangement is useful if you regularly need a number pad.",
        "tradeoff": "Occupies more desk space; confirm switch type and sound."
      },
      {
        "name": "Zebronics Max Ninja 61 (white)",
        "asin": "B0GRG9SRDN",
        "best": "Compact workspace",
        "spec": "61-key layout; listed silent linear red switches; wired",
        "why": "Small footprint and listed linear switches make it an option for tight desks.",
        "tradeoff": "No dedicated full-size numpad; some keys require shortcuts."
      }
    ],
    "verdict": "Choose HP for a conventional full-size desk layout; shortlist Zebronics when compactness matters more than dedicated keys.",
    "faq": [
      [
        "Is a mechanical keyboard always quieter?",
        "No. Switch type, build and typing style affect noise; we have not measured these models."
      ],
      [
        "Is a 61-key layout convenient for spreadsheets?",
        "It can work, but a full-size keyboard may be more convenient when number entry is frequent."
      ]
    ]
  }
];
export const guideDate = "2026-12-29";
export const photoUrl=(g:Guide)=> "https://images.pexels.com/photos/"+g.imageId+"/pexels-photo-"+g.imageId+".jpeg?auto=compress&cs=tinysrgb&w=1400";
export const guidePath=(g:Guide)=>"/guides/"+g.slug;
// Only enable verified affiliate tag for approved Vercel production, or explicit matching environment configuration.
export function merchantUrl(asin:string){const tag=process.env.AMAZON_ASSOCIATE_TAG || (process.env.VERCEL_ENV==="production" ? "branbtss17-21" : ""); return tag==="branbtss17-21" ? "https://www.amazon.in/dp/"+asin+"?tag="+encodeURIComponent(tag) : null;}
