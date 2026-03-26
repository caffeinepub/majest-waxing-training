export interface ModuleTopic {
  title: string;
  content: string[];
}

export interface Module {
  id: number;
  title: string;
  shortDescription: string;
  topics: ModuleTopic[];
}

export const modules: Module[] = [
  {
    id: 1,
    title: "Professional Standards, Sanitation & Legal Awareness",
    shortDescription:
      "Master hygiene protocols, PPE use, client consent, contraindications, and maintaining a safe workspace.",
    topics: [
      {
        title: "Proper Hand Hygiene and PPE Use",
        content: [
          "Thorough handwashing with antibacterial soap for at least 20 seconds before and after each client is non-negotiable. This fundamental practice is your first line of defence against the spread of pathogens in a professional treatment environment.",
          "Use disposable gloves for all waxing services, changing between clients without exception. PPE includes gloves, aprons, and eye protection where splash risk exists. Your protective equipment is as much about client safety as it is about your own.",
          "Nail length should be kept short to avoid puncturing gloves or harboring bacteria beneath the fingertips. Long nails create micro-tears in gloves that are invisible to the naked eye, compromising the protective barrier entirely.",
        ],
      },
      {
        title: "Preventing Cross-Contamination",
        content: [
          "Never double-dip your applicator into the wax pot. This single rule prevents the transfer of bacteria, dead skin cells, and bodily fluids from one client to the next through the shared wax supply. Use a fresh applicator for every stroke without exception.",
          "Dispose of used wax strips, applicators, and gloves in a sealed waste bin immediately after use. Items that have contacted the client's skin should never be set aside on the treatment table or reused in any form.",
          "Sanitize all reusable tools with EPA-registered disinfectant and store clean tools in covered, labelled containers. A contaminated tool that appears clean is just as dangerous as one visibly soiled — disinfection is always required between clients.",
        ],
      },
      {
        title: "Client Consent & Consultation Forms",
        content: [
          "Every client must sign a consent form prior to their first service and whenever there are changes to health status. These forms document that the client has been informed of the procedure, potential risks, and aftercare requirements.",
          "Consultation forms should cover medical history, current medications, skin conditions, and allergies. A thorough intake form allows you to identify contraindications before they become adverse events, protecting both your client and your business.",
          "These forms are legal protection for you and ensure informed consent. Keep all forms on file for a minimum of 3 years. In the event of a complaint or legal dispute, your records are your defence.",
        ],
      },
      {
        title: "Understanding Contraindications",
        content: [
          "Contraindications are conditions that make waxing unsafe or inadvisable. Being able to identify them quickly and communicate clearly with clients is one of the most critical professional skills you will develop.",
          "Absolute contraindications include active skin infections, open wounds, sunburn, use of Accutane/isotretinoin (current or within 6 months), and blood thinners. These conditions make waxing dangerous and it must not be performed under any circumstances.",
          "Relative contraindications require extra caution rather than automatic refusal: diabetes, varicose veins, and recent chemical peels all fall into this category. Always ask, assess, and document before proceeding — and when in doubt, request a doctor's clearance note.",
        ],
      },
      {
        title: "Maintaining a Clean, Safe Workspace",
        content: [
          "Disinfect your waxing bed or table with hospital-grade disinfectant between every client. This includes the headrest, arm supports, and any surface the client or technician may have touched during the service.",
          "Use fresh protective paper or liner per client — never reuse it. Wax warmers should be cleaned weekly to prevent product buildup and bacterial growth around the heating element and edges of the pot.",
          "Store all products off the floor, properly labelled, and away from direct sunlight. Your workspace is a direct reflection of your professionalism. A clean, organised environment builds client trust and demonstrates your commitment to their safety.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Skin & Hair Science",
    shortDescription:
      "Understand skin layers, the hair growth cycle, causes of breakage, and how to identify sensitive skin types.",
    topics: [
      {
        title: "Skin Layers and Functions",
        content: [
          "The skin has three primary layers. The epidermis is the outermost layer, forming a protective barrier against environmental damage, pathogens, and water loss. It is the layer directly affected by waxing and is responsible for the redness and sensitivity experienced immediately post-service.",
          "The dermis lies beneath the epidermis and contains hair follicles, sebaceous glands, nerve endings, and blood vessels. When waxing is performed correctly, the hair is removed at the follicle level within the dermis. Understanding the dermis helps explain client sensations and post-wax skin responses.",
          "The hypodermis is the deepest layer, storing fat and regulating body temperature. Understanding these three layers helps you avoid damage during waxing, explain reactions to clients accurately, and tailor your technique to each client's skin condition.",
        ],
      },
      {
        title: "Hair Growth Cycle (Anagen, Catagen, Telogen)",
        content: [
          "The Anagen phase is the active growth phase. During this stage, the hair is anchored most deeply in the follicle, making it the optimal time for waxing. Hair in the anagen phase is removed cleanly from the root, resulting in smooth skin and the longest-lasting results.",
          "Catagen is the transitional phase where the follicle begins to shrink and the hair separates from its blood supply. Hairs in this phase are weakly anchored and more prone to breakage rather than clean root removal.",
          "Telogen is the resting and shedding phase — the hair sits closer to the skin surface and may be shed naturally. Only anagen hairs are fully removed by waxing, which is why not all hairs are removed in a single session. Consistent waxing every 4–6 weeks leads to finer, sparser regrowth over time as the follicle weakens.",
        ],
      },
      {
        title: "Causes of Hair Breakage",
        content: [
          "Hair breaks rather than being removed at the root when wax is applied too thick, pulled at the wrong angle, or removed when the wax has cooled too much. Understanding the mechanics of breakage is essential to refining your technique.",
          "Short hair that hasn't reached the ¼ inch minimum, previously damaged hair, and incorrect technique all contribute to breakage. When the wax cannot grip the full hair shaft, it snaps the hair at surface level rather than extracting it from the follicle.",
          "Breakage leads to faster regrowth, a higher incidence of ingrown hairs, and client dissatisfaction. If you notice excessive breakage during a service, stop and reassess your wax temperature, application thickness, and removal angle before continuing.",
        ],
      },
      {
        title: "Identifying Sensitive Skin Types",
        content: [
          "Sensitive skin is often thin, fair, and reactive to products or environmental changes. Signs include easily visible capillaries, frequent flushing, redness that takes longer than usual to subside, and a history of conditions like rosacea or eczema.",
          "During consultation, ask clients directly about their skin's reactivity. Clients may not volunteer this information unless prompted, and the consequences of waxing over highly sensitised skin without adjusting technique can include prolonged irritation or skin lifting.",
          "With sensitive clients, use hard wax, which grips the hair rather than the skin, resulting in a gentler removal. Perform a patch test 24 hours prior to a full service. Avoid double-waxing any area, work in smaller sections, and apply a calming post-wax product immediately after removal.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Wax Types & Product Knowledge",
    shortDescription:
      "Learn the differences between soft and hard wax, temperature control, proper strip usage, and common mistakes.",
    topics: [
      {
        title: "Differences Between Soft & Hard Wax",
        content: [
          "Soft wax, also known as strip wax, is applied in a thin layer and removed with a muslin or paper strip. It adheres to both hair and skin, making it efficient for large surface areas like the legs, back, and arms where hair is generally finer and skin is less sensitive.",
          "Hard wax is applied in a thicker layer, allowed to harden to a pliable consistency, and removed without a strip. It grips the hair rather than the skin, making it significantly gentler on sensitive areas. Hard wax is the preferred choice for the bikini area, underarms, and face.",
          "Knowing which wax to use where is a mark of a skilled technician. Using soft wax on sensitive areas can cause skin lifting and unnecessary discomfort. Using hard wax on large areas is inefficient. Match your product to the area and the client's skin type every time.",
        ],
      },
      {
        title: "Temperature Control Safety",
        content: [
          "Wax temperature is one of the most important safety variables in your service. Always test wax on your own inner wrist before applying it to a client — it should feel warm and comfortable, never hot or burning. If it is uncomfortable on your wrist, it is too hot for a client.",
          "Soft wax is used at 100–110°F (37–43°C). Hard wax is used at 125–140°F (52–60°C). These ranges provide optimal viscosity for application while remaining safe for skin contact. Below these ranges, the wax sets too quickly; above them, burn risk increases significantly.",
          "Always stir your wax to distribute heat evenly and eliminate hot spots that can develop near the heating element. Never leave a wax warmer unattended on high heat, and reduce the temperature setting to a maintenance level between appointments.",
        ],
      },
      {
        title: "Proper Strip Usage",
        content: [
          "Apply soft wax in the direction of hair growth using long, smooth strokes at a consistent thickness. Too thick and the wax will break during removal; too thin and it won't grip the hair effectively. Consistency of application comes with practice.",
          "Lay the strip on firmly over the wax, pressing it down with two to three strokes to ensure full adhesion. Leave a small tab at the end of the strip — this is your grip point for removal. Never leave the strip sitting for too long or it will adhere to the skin rather than just the hair.",
          "Hold the skin taut with your free hand near the removal point, then pull the strip back against hair growth in one swift, confident motion — keeping it parallel to the skin, not pulling upward. Never apply strip wax to the same area twice, as repeat application can lift and damage the skin.",
        ],
      },
      {
        title: "Common Mistakes and Corrections",
        content: [
          "Applying wax too thickly causes it to break or crumble during removal, leaving residue on the skin and hair in the follicle. Applying too thinly means the wax doesn't bond with the hair sufficiently. Both result in incomplete removal and client frustration.",
          "Pulling at the wrong angle is one of the most common causes of bruising, skin trauma, and incomplete removal. The strip must be pulled back parallel to the skin surface — lifting it upward at even a slight angle increases the trauma to the skin significantly.",
          "Allowing wax to cool too much before removal makes it brittle and the removal process painful. Always work in small sections and maintain your wax at the correct temperature throughout the service. Re-test on your wrist if you're ever uncertain.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Client Preparation & Consultation",
    shortDescription:
      "Review medical history, skin prep techniques, the ¼ inch rule, and setting clear client expectations.",
    topics: [
      {
        title: "Medical History Review",
        content: [
          "Before touching any client, review their consultation form thoroughly. Key items to confirm: Accutane use (absolutely contraindicated), blood thinners, diabetes, varicose veins, recent chemical peels or laser treatments, and any diagnosed skin conditions.",
          "Do not rely on clients to volunteer this information spontaneously — ask directly and specifically. Some clients may not realise their medication or skin condition is relevant to a waxing service. Your questions protect them.",
          "If uncertain about a condition or medication, require a doctor's clearance note before proceeding. It may feel uncomfortable to ask, but it is always preferable to a preventable adverse event. Document your decisions and reasoning in the client's file.",
        ],
      },
      {
        title: "Skin Prep Techniques",
        content: [
          "Cleanse the area to be waxed with a dedicated pre-wax cleanser to remove oils, lotions, sweat, and environmental debris. These create a barrier between the wax and the hair, reducing the wax's grip and effectiveness. A clean surface ensures the best possible adhesion.",
          "For clients with naturally oily skin, apply a light dusting of baby powder or pre-wax powder to absorb excess moisture. This step is particularly important in summer months or warm treatment rooms where the skin is more likely to perspire.",
          "Never apply wax over moisturiser, sunscreen, or body oil. These products create an invisible film that prevents the wax from bonding with the hair properly, resulting in increased breakage and a frustrating service for both you and your client.",
        ],
      },
      {
        title: "Proper Hair Length — The ¼ Inch Rule",
        content: [
          "Hair must be at least ¼ inch (approximately 6mm) long for wax to grip the hair shaft effectively. At this length, the wax can surround the hair and pull it cleanly from the follicle. Shorter hair provides insufficient surface area for the wax to bond.",
          "Hair that is too long — over ¾ inch — can cause excessive discomfort during removal and makes it harder to achieve a clean result. If a client arrives with overgrown hair, trim it to the appropriate length with small scissors before beginning the service.",
          "Educate every new client to stop shaving 2–3 weeks before their first waxing appointment. Many clients are conditioned to shave regularly and need clear guidance on the transition to waxing. Provide this instruction at the time of booking to prevent rescheduling.",
        ],
      },
      {
        title: "Managing Client Expectations",
        content: [
          "First-time waxing clients need honest, compassionate preparation. Explain that the first session is typically the most uncomfortable because the hair root is fully established and has not been previously weakened by regular waxing. Prepare them for sensation without alarming them.",
          "With regular waxing every 4–6 weeks, hair grows back finer, sparser, and with a softer texture over time as the follicle is repeatedly disrupted. This is one of the key long-term benefits you can offer clients as a reason to stay consistent with their appointments.",
          "Some redness and sensitivity immediately post-wax is completely normal and typically subsides within 1–4 hours for most skin types. Set these expectations clearly so clients return for their next appointment rather than feeling surprised or alarmed by a normal physiological response.",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Full Body Waxing",
    shortDescription:
      "Techniques for legs, arms, and underarms, including pressure, positioning, speed, and client comfort.",
    topics: [
      {
        title: "Techniques for Legs, Arms, Underarms",
        content: [
          "For leg waxing, work in systematic sections — always begin with the lower leg before moving to the upper leg. This methodical approach ensures no area is missed and keeps both you and the client organised throughout the service. Apply soft wax in the direction of hair growth and remove against it.",
          "For arm waxing, support the limb to prevent the client from tensing, which tightens the skin and makes removal more painful. Work in short, manageable sections from the wrist toward the shoulder, maintaining consistent wax temperature throughout.",
          "Underarm hair is unique in that it grows in multiple directions — typically in a circular or fan pattern. Apply wax in two to three different directions to capture all hairs, as a single-direction application will miss a significant percentage of the growth. Ask the client to raise their arm and stretch it above their head to expose the skin fully.",
        ],
      },
      {
        title: "Pressure & Positioning",
        content: [
          "Using your free hand to hold the skin taut near the removal point is one of the single most impactful techniques you can develop. Taut skin creates a stable surface for wax adhesion and dramatically reduces the pain of removal by preventing the skin from being pulled during strip removal.",
          "Position yourself so that you can remove the strip parallel to the skin in a single, fluid motion. Your body angle and the height of the treatment table both affect your mechanics. Adjust the table height to allow you to work ergonomically without bending or stretching awkwardly.",
          "For full leg waxing, have the client lie flat with legs fully extended. For arms, a seated position with the arm resting on the table may be more comfortable and practical for both technician and client depending on the area being treated.",
        ],
      },
      {
        title: "Speed and Efficiency Tips",
        content: [
          "Work systematically and never jump around the body — complete one section entirely before moving to the next. Disorganised movement between areas wastes time, increases the risk of missing patches, and makes it harder to track what has been completed.",
          "Prepare multiple strips in advance during a service so you are not stopping to cut strips between applications. Keep all supplies within arm's reach before the client arrives so your movement between the warmer, supplies, and table is minimal.",
          "An experienced technician who has developed a consistent system can complete a full leg wax in 30–45 minutes. Efficiency comes from technique refinement, not rushing — a systematic approach naturally becomes faster as it becomes habitual.",
        ],
      },
      {
        title: "Client Comfort Techniques",
        content: [
          "Communicate throughout every service — warn the client clearly before each removal. A simple 'ready in three, two, one' gives the client an opportunity to brace and reduces the startle response that makes the experience feel more painful than it physically is.",
          "Breathing techniques are a simple and effective pain management tool. Encourage the client to take a deep breath in and exhale at the moment of removal. The exhale naturally relaxes the body and reduces the perceived intensity of the sensation.",
          "Apply a cool compress to particularly tender spots immediately after removal. Play calming music in the treatment room. Maintain a warm, professional, reassuring presence throughout — your demeanor significantly influences the client's perception of the entire experience.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Bikini & Brazilian Waxing",
    shortDescription:
      "Draping techniques, sectioning, pain management, and professional communication for intimate waxing services.",
    topics: [
      {
        title: "Draping Techniques",
        content: [
          "Proper draping is both a professional standard and a legal requirement. It protects client modesty, creates clear physical boundaries during the service, and demonstrates your professionalism and respect for the client's dignity. Use a fresh drape for every client without exception.",
          "For a standard bikini wax, fold the drape to expose only the specific area being treated — the client should never feel unnecessarily exposed. For a Brazilian service, the client positioning changes throughout the appointment, and the drape must be adjusted accordingly at each stage.",
          "Communicate clearly before repositioning the drape. Tell the client what you need them to do before you adjust the draping, and confirm they are comfortable at each stage. Clients who feel respected and secure are more relaxed, which makes the service both easier to perform and more comfortable for them.",
        ],
      },
      {
        title: "Sectioning Hair Removal",
        content: [
          "Divide the bikini and Brazilian area into clearly defined, manageable sections: the outer bikini line, inner thigh, pubic mound, labia (for Brazilian services), and the perianal area (for full Brazilian). Working one section at a time maintains precision and reduces the risk of missing areas.",
          "Hard wax is strongly recommended for all areas of the bikini and Brazilian service. It adheres to the hair rather than the skin, significantly reducing the risk of skin lifting in these sensitive areas. Apply wax in small pieces — this gives you precise control and results in less discomfort compared to large wax applications.",
          "Work each section methodically, ensuring the skin is held taut at all times. In areas with loose or irregular skin, you may need to use both hands — one to hold the skin and one to remove the wax — or request the client to assist by gently holding skin in place.",
        ],
      },
      {
        title: "Pain Management Strategies",
        content: [
          "The bikini and Brazilian areas are among the most sensitive on the body due to the concentration of nerve endings and the relative thinness of the skin. Acknowledging this with clients before the service builds trust and allows them to prepare mentally.",
          "Hard wax is your most important pain management tool in this area — it adheres to the hair rather than the skin and is far gentler on sensitive tissue. If your studio offers a pre-wax numbing spray, apply it according to the manufacturer's instructions before beginning the service.",
          "Keep the client's skin taut at all times and remove quickly and confidently. Hesitation during removal — a slow or tentative pull — significantly increases the pain experienced. Avoid waxing during the client's menstrual cycle, when skin sensitivity is measurably elevated.",
        ],
      },
      {
        title: "Professional Communication",
        content: [
          "Use clinical, anatomical language throughout the service. Anatomical terms normalise the service and reinforce your professional credibility. Casual or informal language can blur professional boundaries and make clients feel uncomfortable.",
          "Explain each step before you perform it. Ask for feedback and check in regularly — some clients are reluctant to speak up if something is uncomfortable. Creating an environment where feedback is welcomed helps you refine your technique and builds long-term client relationships.",
          "Never make a client feel uncomfortable about their body, their hair growth, or their appearance. Maintain a calm, neutral, confident demeanor throughout the appointment. Your composure sets the tone — clients mirror the energy you bring to the treatment room.",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Facial Waxing",
    shortDescription:
      "Brow, lip, and chin techniques, identifying fragile skin, safe waxing zones, and avoiding irritation.",
    topics: [
      {
        title: "Brows, Lip, Chin Techniques",
        content: [
          "For brow waxing, begin by mapping the ideal shape using anatomical landmarks. The start of the brow should align vertically with the inner corner of the eye. The arch should sit above the outer edge of the iris. The tail should extend at a 45-degree angle from the outer corner of the eye. Map this with a brow pencil before applying any wax.",
          "Apply hard wax in small, precise pieces around the mapped brow shape. Work slowly and methodically — the face is highly visible and precision is paramount. Remove wax in the direction opposite to hair growth, holding the surrounding skin very taut to prevent bruising on the delicate orbital area.",
          "For the upper lip, apply wax in two sections — left of centre and right of centre — to maintain control and ensure even removal. For the chin, work in small sections following the natural hair growth direction, which is typically downward. Use a magnifying lamp to identify fine hairs that may be missed in standard lighting.",
        ],
      },
      {
        title: "Identifying Fragile Skin",
        content: [
          "Facial skin is significantly thinner and more vascular than body skin, making it more prone to adverse reactions. Before any facial waxing service, assess the skin closely for visible capillaries, extreme dryness or flaking, recent exfoliation, or current use of retinoids or AHAs.",
          "All of these factors increase the risk of skin lifting — the removal of a layer of skin along with the wax. Clients using prescription topical retinoids on the face should not receive facial waxing in those treated areas. A patch test behind the ear at least 24 hours prior is essential for all new facial waxing clients.",
          "Also ask about recent professional treatments: microdermabrasion, chemical peels, and laser treatments all temporarily compromise the skin barrier and increase lifting risk. A conservative waiting period of at least two weeks after these treatments is recommended before performing facial waxing.",
        ],
      },
      {
        title: "Safe Waxing Zones",
        content: [
          "Safe zones for facial waxing include the brows, upper lip, chin, cheeks, and sideburns. These areas have hair growth patterns that respond well to waxing and skin that, when assessed and prepared correctly, tolerates wax removal effectively.",
          "Avoid waxing over active acne, raised moles, skin tags, broken capillaries, or areas with obvious redness or irritation. These areas are fragile and unpredictable — waxing can cause bleeding, infection, or significant trauma that may result in permanent scarring.",
          "Never wax inside the nostrils or directly over the eyelids. Know your professional scope and limits — some conditions and concerns require referral to a dermatologist or medical professional. Referring clients appropriately builds trust and demonstrates your expertise.",
        ],
      },
      {
        title: "Avoiding Irritation",
        content: [
          "Apply a soothing serum or pure aloe vera gel immediately after facial waxing to calm the skin and reduce post-wax redness. The face is highly visible, and clients will be in public shortly after their appointment — minimising post-service redness is both a quality standard and a client confidence issue.",
          "Advise clients to avoid applying makeup, exposing the skin to heat or direct sun, and using active skincare ingredients for at least 24 hours following facial waxing. The skin's barrier is temporarily compromised immediately after waxing, and these exposures increase the risk of irritation and infection.",
          "Redness that resolves within 1–2 hours is a normal response. Raised welts, lifted skin, or blistering are not normal and require immediate intervention: apply a cold compress and a healing balm, document the incident thoroughly, and review both your technique and the temperature of the wax used.",
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Post-Wax Care",
    shortDescription:
      "Aftercare instructions, preventing ingrown hairs, managing redness and irritation, and product recommendations.",
    topics: [
      {
        title: "Aftercare Instructions",
        content: [
          "Immediately following the service, apply a post-wax soothing oil or lotion to remove any remaining wax residue and calm the skin. This step should be part of every service — it is both a professional finish and the beginning of the client's aftercare process.",
          "Advise clients to avoid hot showers, baths, saunas, steam rooms, and swimming pools for 24–48 hours following their wax. Heat opens the pores and increases sensitivity, creating a higher risk of irritation, folliculitis, and bacteria entering freshly opened follicles.",
          "No tight clothing immediately following bikini or Brazilian waxing — friction against sensitised skin can cause irritation and ingrown hairs. Advise clients to wear loose, breathable, natural-fibre clothing to their appointment and for the remainder of the day.",
        ],
      },
      {
        title: "Preventing Ingrown Hairs",
        content: [
          "Ingrown hairs occur when the hair curls back into the follicle rather than growing outward through the skin surface. They are among the most common post-wax complaints and are largely preventable with proper aftercare education and client compliance.",
          "Advise clients to begin gentle exfoliation 48 hours after their wax service — not before, as the skin is too sensitive in the immediate post-wax period. Continue exfoliating 2–3 times per week using a loofah, exfoliating mitt, or a gentle body scrub. This keeps dead skin cells from blocking the follicle opening.",
          "Daily moisturising keeps the skin supple and hair growth unobstructed. Recommend products containing salicylic acid for clients prone to ingrowns — this beta-hydroxy acid keeps follicle openings clear by gently dissolving the dead skin cells that accumulate inside the pore.",
        ],
      },
      {
        title: "Managing Redness & Irritation",
        content: [
          "Some redness immediately following waxing is completely expected and is a sign that the follicles have been stimulated. For most clients with normal skin, this resolves within 1–4 hours. Clients with sensitive skin may experience redness for up to 24 hours.",
          "Apply a calming post-wax product containing aloe vera, chamomile extract, or tea tree oil to the treated area. These ingredients have clinically recognised anti-inflammatory and soothing properties that help the skin recover more quickly. Avoid products with heavy fragrances, alcohol, or synthetic preservatives in the immediate post-wax period.",
          "For more significant irritation, a cold compress applied for 5–10 minutes provides immediate relief. Advise clients to avoid scratching the treated area, as this can introduce bacteria and worsen inflammation. If redness persists beyond 24 hours or worsens, the client should seek advice from a healthcare provider.",
        ],
      },
      {
        title: "Product Recommendations",
        content: [
          "Retailing post-wax care products to your clients is both a professional service and a revenue opportunity. Clients who use the right products at home achieve better results, which means they return more consistently and refer others more enthusiastically.",
          "Recommend three core products: an ingrown hair serum containing salicylic acid or glycolic acid to keep follicles clear; a gentle daily exfoliator appropriate for the skin type; and a soothing, fragrance-free daily moisturiser. Provide specific usage instructions for each product.",
          "Avoid recommending products with heavy fragrances or alcohol content for the immediate post-wax period — these can cause irritation to freshly waxed skin. Build a retail selection that you have personally tested and believe in, as your authentic recommendation is your most powerful selling tool.",
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Troubleshooting",
    shortDescription:
      "Fix hair breakage, handle skin lifting, manage client complaints, and apply corrective waxing techniques.",
    topics: [
      {
        title: "Fixing Hair Breakage",
        content: [
          "Hair breakage — where the hair snaps at the surface rather than being removed at the root — is typically caused by wax that is too cool, applied too thinly, or removed at the wrong angle. When you notice breakage occurring, stop and diagnose the cause before continuing.",
          "Check your wax temperature first — if it has dropped below the optimal range, the wax will have lost its flexibility and gripping ability. Stir the wax, allow it to return to the correct temperature, and re-test on your wrist. Then reassess your application thickness and removal angle.",
          "Ensure you are pulling the strip or hard wax parallel to the skin — not upward. Even a slight upward angle dramatically reduces the effectiveness of root removal. Consistency of technique is the key to eliminating breakage: assess each potential variable systematically rather than guessing.",
        ],
      },
      {
        title: "Handling Lifting Skin",
        content: [
          "Skin lifting — where a layer of skin is removed with the wax — is a serious adverse event that requires immediate, careful management. It can be caused by waxing over areas treated with retinoids or AHAs, double-waxing the same area, using wax that is too hot, or waxing contraindicated skin.",
          "Immediately apply a cold compress to the affected area, followed by a healing balm or petroleum jelly to protect the wound. Do not apply any products containing active ingredients — the skin barrier is broken and anything applied will penetrate more deeply than intended, risking further irritation.",
          "Document the incident thoroughly in the client's file, including the area affected, the wax type and temperature used, and all products applied before and after the service. Advise the client to keep the area clean and moist and to seek medical attention if the site does not begin to heal within 48 hours.",
        ],
      },
      {
        title: "Managing Client Complaints",
        content: [
          "Listen to the client's complaint fully without interrupting. Allow them to express their concern completely before responding. Your ability to remain calm and professional in the face of criticism is one of the most important skills in client retention.",
          "Acknowledge their concern genuinely and without defensiveness. Even if you believe your technique was correct, the client's experience is real and valid. Assess what occurred, determine whether compensation or a corrective treatment is appropriate, and offer a clear solution.",
          "Document all complaints in detail — the date, nature of the complaint, your response, and the resolution. Recurring complaints about the same issue are a signal that a technique, product, or communication problem needs to be addressed. Treat each complaint as professional development data.",
        ],
      },
      {
        title: "Corrective Waxing Techniques",
        content: [
          "When patches of hair remain following a wax, assess the skin before reapplying any wax. If the area is visibly red, stressed, or already showing signs of sensitivity, do not wax again that day. For individual stray hairs, tweezing is a safer corrective option than re-waxing sensitised skin.",
          "Review your sectioning and application technique to understand why the area was missed in the first place. Often, patches occur because sections were applied with overlapping edges that prevented complete adhesion, or because the wax was removed before it had sufficiently gripped the hair.",
          "Sometimes wax residue left on the skin after removal prevents subsequent applications from gripping cleanly. Use a wax remover oil to clear all residue from the skin before attempting to re-wax any area. A clean surface is always the foundation of effective waxing.",
        ],
      },
    ],
  },
  {
    id: 10,
    title: "Business & Client Management",
    shortDescription:
      "Pricing services, setting professional boundaries, handling no-shows, and building long-term client retention.",
    topics: [
      {
        title: "Pricing Your Services",
        content: [
          "Begin by researching your local market thoroughly — visit competitor websites, call for price quotes, and identify where you want to position your business in the local landscape. Your price reflects your perceived value, not just your cost of goods.",
          "Price based on three factors: your costs (supplies, rent, utilities, insurance, and time), your experience level and qualifications, and your target clientele. Do not undercut your pricing to compete at the low end of the market — this devalues your work and attracts price-sensitive clients who are the least likely to be loyal.",
          "As you gain experience, build a reputation, and earn client reviews and referrals, raise your prices accordingly. Your time and skill become more valuable as your expertise deepens. Offer clear, itemised service menus with transparent pricing and no surprise add-on charges.",
        ],
      },
      {
        title: "Setting Boundaries",
        content: [
          "Maintain professional boundaries in every client interaction. This includes keeping conversation topics appropriate, not sharing personal information beyond what is professionally necessary, and maintaining a consistent formal-yet-warm tone with all clients regardless of how long you have known them.",
          "If a client behaves inappropriately — making personal comments, crossing physical boundaries, or creating an environment that makes you uncomfortable — you have the right to address it calmly and firmly. If the behaviour continues after being addressed, you have the right to end the session.",
          "Have a clear cancellation and late arrival policy in writing, prominently displayed in your booking system and studio. Enforce it consistently with every client, without exception. Inconsistency teaches clients that your policies are negotiable, which creates ongoing boundary challenges.",
        ],
      },
      {
        title: "Handling No-Shows",
        content: [
          "Require a card on file or a deposit for all bookings. This single policy will eliminate the majority of no-shows and last-minute cancellations. Clients with nothing at stake have little incentive to honour an appointment they no longer want.",
          "Send automated appointment reminder messages 48 hours and again 24 hours before each appointment. Many no-shows are genuine forgetfulness — reminders resolve this without any awkward follow-up conversation. Most booking systems support automated reminders at no additional cost.",
          "Charge your stated no-show fee without exception. Waiving the fee for one client, even if their reason is sympathetic, teaches all clients that the policy is flexible. After three no-shows, implement a prepay-only booking policy for that client permanently.",
        ],
      },
      {
        title: "Client Retention Strategies",
        content: [
          "The foundation of a thriving waxing business is client retention, not constant new client acquisition. A retained client generates consistent revenue, requires less marketing spend, and refers others through genuine word-of-mouth. Focus on the experience and relationship, not just the service.",
          "Rebook clients before they leave the appointment — ask 'Would you like to schedule your next visit now?' while they are in your studio and the experience is fresh. Clients who book before leaving are far more likely to return than those who intend to book later online.",
          "Send a personalised follow-up message 2–3 days post-service to check in on their skin's response. Offer a referral incentive and a loyalty programme. Maintain an active, authentic social media presence with before-and-after content (always with written client consent) — this builds social proof and attracts new clients who have already been warmed by your community.",
        ],
      },
    ],
  },
];
