export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export interface ModuleQuiz {
  moduleId: number;
  questions: QuizQuestion[];
}

export const quizData: ModuleQuiz[] = [
  {
    moduleId: 1,
    questions: [
      {
        question:
          "How long should hands be washed with antibacterial soap before and after each client?",
        options: [
          "At least 5 seconds",
          "At least 10 seconds",
          "At least 20 seconds",
          "At least 60 seconds",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What is the golden rule that prevents cross-contamination through the shared wax supply?",
        options: [
          "Always use gloves",
          "Never double-dip your applicator",
          "Change aprons between clients",
          "Use fresh paper towels only",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Which of the following is an absolute contraindication for waxing?",
        options: [
          "Mild eczema",
          "Varicose veins",
          "Current use of Accutane/isotretinoin",
          "Diabetes",
        ],
        correctIndex: 2,
      },
      {
        question: "How long should client consent forms be kept on file?",
        options: ["6 months", "1 year", "2 years", "At least 3 years"],
        correctIndex: 3,
      },
      {
        question:
          "When should the waxing bed be disinfected with hospital-grade disinfectant?",
        options: [
          "Once per day at opening",
          "Once per day at closing",
          "Between every client",
          "Once per week",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    moduleId: 2,
    questions: [
      {
        question:
          "Which skin layer contains hair follicles, nerve endings, and blood vessels?",
        options: ["Epidermis", "Dermis", "Hypodermis", "Stratum corneum"],
        correctIndex: 1,
      },
      {
        question:
          "During which phase of hair growth is waxing most effective for clean root removal?",
        options: ["Catagen", "Telogen", "Anagen", "Exogen"],
        correctIndex: 2,
      },
      {
        question:
          "What is one of the key long-term benefits of consistent waxing every 4–6 weeks?",
        options: [
          "Hair grows back thicker",
          "Hair grows back finer and sparser over time",
          "Skin becomes more oily",
          "Hair follicles become permanent",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Which of the following is a sign of sensitive skin that should prompt extra caution before waxing?",
        options: [
          "Even skin tone",
          "Thick skin",
          "Easily visible capillaries and frequent flushing",
          "Dark hair colour",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What wax type is recommended for clients with sensitive skin?",
        options: ["Soft strip wax", "Hard wax", "Hot strip wax", "Sugar wax"],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleId: 3,
    questions: [
      {
        question:
          "What is the correct temperature range for soft (strip) wax application?",
        options: [
          "70–85°F (21–29°C)",
          "100–110°F (37–43°C)",
          "125–140°F (52–60°C)",
          "150–165°F (65–74°C)",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should you stir the wax before applying it to a client?",
        options: [
          "To make it thicker",
          "To cool it down quickly",
          "To distribute heat evenly and eliminate hot spots",
          "To add fragrance",
        ],
        correctIndex: 2,
      },
      {
        question:
          "Where should soft wax be applied relative to hair growth direction?",
        options: [
          "Against hair growth",
          "Perpendicular to hair growth",
          "In the direction of hair growth",
          "Direction does not matter",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What angle should the strip be pulled for removal to minimise skin trauma?",
        options: [
          "Upward at 90 degrees",
          "Upward at 45 degrees",
          "Parallel to the skin surface",
          "At a 30-degree upward angle",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What distinguishes hard wax from soft strip wax in its removal method?",
        options: [
          "Hard wax requires two strips",
          "Hard wax is removed without a strip after hardening",
          "Hard wax must be left on overnight",
          "Hard wax requires water for removal",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleId: 4,
    questions: [
      {
        question:
          "What is the minimum hair length required for wax to grip the hair shaft effectively?",
        options: [
          "⅛ inch (3mm)",
          "¼ inch (6mm)",
          "½ inch (13mm)",
          "¾ inch (19mm)",
        ],
        correctIndex: 1,
      },
      {
        question: "Why should pre-wax cleanser be applied before waxing?",
        options: [
          "To moisturise the skin",
          "To remove oils, lotions, and debris that reduce wax adhesion",
          "To numb the area",
          "To open pores",
        ],
        correctIndex: 1,
      },
      {
        question:
          "How far in advance should you ask new clients to stop shaving before their first wax?",
        options: ["3–5 days", "1 week", "2–3 weeks", "1 month"],
        correctIndex: 2,
      },
      {
        question:
          "Which medication on a consultation form is an absolute contraindication for waxing?",
        options: [
          "Antihistamines",
          "Vitamin C supplements",
          "Blood pressure medication",
          "Accutane/isotretinoin",
        ],
        correctIndex: 3,
      },
      {
        question:
          "How long does post-wax redness typically last in most clients with normal skin?",
        options: ["5–15 minutes", "1–4 hours", "24–48 hours", "3–5 days"],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleId: 5,
    questions: [
      {
        question:
          "When performing a full leg wax, what is the correct order to work in?",
        options: [
          "Upper leg first, then lower leg",
          "Lower leg first, then upper leg",
          "Alternate randomly between upper and lower",
          "Both legs simultaneously",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What is the single most impactful technique for reducing pain during strip removal?",
        options: [
          "Applying thicker wax",
          "Using longer strips",
          "Holding the skin taut with your free hand near the removal point",
          "Removing the strip slowly",
        ],
        correctIndex: 2,
      },
      {
        question:
          "Why must wax be applied in multiple directions when waxing the underarms?",
        options: [
          "To speed up the service",
          "Because underarm hair grows in multiple directions",
          "To prevent the wax from hardening",
          "Because underarm skin is thicker",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What is a recommended breathing technique to help clients manage discomfort during waxing?",
        options: [
          "Hold breath before removal",
          "Breathe rapidly before removal",
          "Exhale at the moment of removal",
          "Inhale deeply at the moment of removal",
        ],
        correctIndex: 2,
      },
      {
        question:
          "Approximately how long can a full leg wax take for an experienced technician with a consistent system?",
        options: [
          "10–15 minutes",
          "15–20 minutes",
          "30–45 minutes",
          "60–90 minutes",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    moduleId: 6,
    questions: [
      {
        question:
          "Why is hard wax strongly recommended for Brazilian and bikini waxing?",
        options: [
          "It is cheaper to use",
          "It adheres to hair rather than skin, reducing trauma to sensitive tissue",
          "It is faster to apply",
          "It smells better than soft wax",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What type of language should be used throughout an intimate waxing service?",
        options: [
          "Casual, informal language to make clients comfortable",
          "Clinical, anatomical language to maintain professionalism",
          "Humorous language to lighten the mood",
          "No verbal communication during the service",
        ],
        correctIndex: 1,
      },
      {
        question:
          "When should waxing be avoided in the bikini area according to pain management guidelines?",
        options: [
          "In summer months",
          "During the client's menstrual cycle when skin sensitivity is elevated",
          "In the morning",
          "After the client has exercised",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What is the correct professional practice regarding draping during Brazilian services?",
        options: [
          "Remove the drape entirely for the full service",
          "Use the same drape for all clients to save costs",
          "Use a fresh drape for every client and communicate before repositioning",
          "Draping is optional for Brazilian services",
        ],
        correctIndex: 2,
      },
      {
        question:
          "How does hesitation during wax removal affect the client's experience?",
        options: [
          "It reduces pain significantly",
          "It has no effect on pain",
          "A slow or tentative pull significantly increases pain experienced",
          "It allows the wax to adhere better",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    moduleId: 7,
    questions: [
      {
        question:
          "Where should the start of the brow align according to anatomical landmarks?",
        options: [
          "Above the centre of the eye",
          "Vertically with the inner corner of the eye",
          "Directly above the pupil",
          "At the outer corner of the eye",
        ],
        correctIndex: 1,
      },
      {
        question:
          "Clients using which products on the face should NOT receive facial waxing in those areas?",
        options: [
          "SPF moisturisers",
          "Vitamin C serums",
          "Prescription topical retinoids",
          "Hyaluronic acid serums",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What is a normal post-facial wax reaction that typically resolves within 1–2 hours?",
        options: [
          "Blistering",
          "Lifted skin",
          "Redness",
          "Swelling lasting 48 hours",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What tool can help identify fine facial hairs that may be missed in standard lighting?",
        options: [
          "A flashlight",
          "A magnifying lamp",
          "A UV light",
          "A mirror",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What is the minimum recommended waiting period after a chemical peel before facial waxing?",
        options: ["24 hours", "3 days", "1 week", "At least two weeks"],
        correctIndex: 3,
      },
    ],
  },
  {
    moduleId: 8,
    questions: [
      {
        question:
          "How long after waxing should clients avoid hot showers, saunas, and swimming pools?",
        options: ["1–2 hours", "6–12 hours", "24–48 hours", "72 hours"],
        correctIndex: 2,
      },
      {
        question:
          "When should clients begin gentle exfoliation after a wax service?",
        options: [
          "Immediately after the service",
          "12 hours after the service",
          "48 hours after the service",
          "1 week after the service",
        ],
        correctIndex: 2,
      },
      {
        question:
          "Which ingredient is recommended for clients prone to ingrown hairs because it keeps follicle openings clear?",
        options: ["Vitamin E", "Salicylic acid", "Collagen", "Retinol"],
        correctIndex: 1,
      },
      {
        question:
          "Why should clients wear loose, breathable clothing after a bikini or Brazilian wax?",
        options: [
          "To keep the area warm",
          "Friction against sensitised skin can cause irritation and ingrown hairs",
          "To prevent sun damage",
          "To speed up hair regrowth",
        ],
        correctIndex: 1,
      },
      {
        question:
          "When does post-wax redness become abnormal and require attention?",
        options: [
          "When it appears immediately after removal",
          "When it lasts more than 30 minutes",
          "When it persists beyond 24 hours or worsens",
          "When it affects only one side",
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    moduleId: 9,
    questions: [
      {
        question:
          "What is the most likely cause when hair breaks at the surface rather than being removed at the root?",
        options: [
          "Wax applied too thickly",
          "Wax too cool, applied too thin, or removed at the wrong angle",
          "Hair is too long",
          "Client moved during service",
        ],
        correctIndex: 1,
      },
      {
        question:
          "When skin lifting occurs, what should be applied immediately to protect the wound?",
        options: [
          "A serum with active ingredients",
          "Retinol cream",
          "A cold compress followed by a healing balm or petroleum jelly",
          "A hot compress to reduce swelling",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What is the safe corrective option for individual stray hairs on already-sensitised skin?",
        options: [
          "Apply soft wax again",
          "Apply hard wax again",
          "Tweeze the stray hairs",
          "Leave them until the next appointment",
        ],
        correctIndex: 2,
      },
      {
        question: "How should you approach a client complaint professionally?",
        options: [
          "Defend your technique immediately",
          "Offer a refund without listening",
          "Listen fully without interrupting, then acknowledge and offer a clear solution",
          "Redirect the conversation away from the complaint",
        ],
        correctIndex: 2,
      },
      {
        question:
          "What should be applied to the skin before re-waxing an area where wax residue remains?",
        options: [
          "More wax to grip the residue",
          "A wax remover oil to clear all residue first",
          "Water to soften the residue",
          "A strip of fabric",
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleId: 10,
    questions: [
      {
        question: "What three factors should service pricing be based on?",
        options: [
          "Competitor prices only",
          "Your costs, experience level, and target clientele",
          "Geographic location alone",
          "How fast you can complete a service",
        ],
        correctIndex: 1,
      },
      {
        question:
          "What is the most effective single policy to eliminate the majority of no-shows?",
        options: [
          "Calling clients the morning of their appointment",
          "Requiring a card on file or a deposit for all bookings",
          "Sending a text reminder once per appointment",
          "Offering a discount for early arrivals",
        ],
        correctIndex: 1,
      },
      {
        question:
          "When is the best time to rebook a client for their next appointment?",
        options: [
          "Before the service starts",
          "During the service",
          "Before they leave your studio after the appointment",
          "Via email one week later",
        ],
        correctIndex: 2,
      },
      {
        question: "When is it appropriate to end a client session early?",
        options: [
          "When you are running behind schedule",
          "When the client asks too many questions",
          "When a client behaves inappropriately and continues after being addressed",
          "When supplies are running low",
        ],
        correctIndex: 2,
      },
      {
        question:
          "Why should you avoid undercutting your prices to compete at the low end of the market?",
        options: [
          "Low prices attract loyal clients",
          "It devalues your work and attracts price-sensitive, less loyal clients",
          "You will run out of supplies faster",
          "It is illegal in most provinces",
        ],
        correctIndex: 1,
      },
    ],
  },
];
