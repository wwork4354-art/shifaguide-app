import { DesiRemedy } from '../types/health';

export const DESI_IMAGES = {
  hero: '/src/assets/images/hero_apothecary_1797677731953.jpg',
  herbs: '/src/assets/images/desi_herbal_remedies_1797677732460.jpg',
  turmeric: '/src/assets/images/desi_turmeric_honey_1797677732317.jpg',
  pharmacy: '/src/assets/images/angrezi_pharmacy_clean_1797677732716.jpg',
  family: '/src/assets/images/family_care_herbs_1797677733820.jpg',
};

export const DESI_REMEDIES: DesiRemedy[] = [
  {
    id: 'desi-haldi-doodh',
    code: 'D-01',
    title: { ur: 'Haldi Doodh (Kali Mirch ke Sath)', en: 'Warm Turmeric Milk with Black Pepper' },
    subtitle: { ur: 'Khansi, gala kharab aur halka jism dard', en: 'Cough, sore throat, and mild body aches' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'cough_throat',
    image: DESI_IMAGES.turmeric,
    bestFor: { ur: 'Sardi, khansi, badan dard, neend', en: 'Cold, cough, body ache, restful sleep' },
    ingredients: {
      ur: [
        '1 cup taaza doodh (neem garam)',
        '1/4 chhota chamach asli pisi haldi',
        '1 chutki kali mirch (haldi ke asar ko 20 guna barhati hai)',
        '1/2 chhota chamach shahad ya gur (sirf 1 saal se baray logon ke liye)',
      ],
      en: [
        '1 cup milk (warm, not boiling)',
        '1/4 teaspoon pure turmeric powder',
        '1 pinch ground black pepper (improves absorption)',
        '1/2 teaspoon honey or jaggery (only for age 1+)',
      ],
    },
    preparation: {
      ur: [
        'Doodh ko halki aanch par 3 se 4 minute ubalne ke qareeb garam karein.',
        'Haldi aur chutki kali mirch mila kar 2 minute pakayein.',
        'Chhan kar neem garam hone dein. Agar shahad dalna ho to halka thanda hone par milayein.',
      ],
      en: [
        'Warm the milk over low heat for 3–4 minutes until steaming.',
        'Stir in turmeric and a pinch of black pepper; simmer for 2 minutes.',
        'Strain and let cool slightly. Add honey only when comfortably warm.',
      ],
    },
    howToTake: {
      ur: '1 cup aaram se ghoont ghoont piyein. 2 se 6 saal ke bachon ke liye aadha cup kafi hai.',
      en: 'Sip 1 warm cup slowly. Half a cup is sufficient for children aged 2–6 years.',
    },
    whenToTake: {
      ur: 'Raat ko sone se 30 minute pehle — din bhar mein 1 martaba.',
      en: '30 minutes before bedtime — once daily.',
    },
    whatItDoes: {
      ur: 'Haldi mein mojood curcumin gale ki sozish aur halkay jism dard ko aaram deta hai, jabkay garam doodh behtar neend laata hai.',
      en: 'Curcumin in turmeric helps calm mild inflammation and throat irritation, while warm milk promotes gentle recovery and sleep.',
    },
    safetyCaution: {
      ur: '1 saal se chhotay bachon ko shahad hargiz na dalein. Doodh se allergy wale log badam ya oat milk use kar saktay hain.',
      en: 'Never add honey for infants under 1 year old. People with dairy intolerance may use almond or oat milk.',
    },
    avoidIf: {
      ur: 'Pittay ki pathri (gallstones) ya khoon patla karne wali dawaon (blood thinners) ke sath doctor se pooch kar lein.',
      en: 'Consult a doctor if you have gallstones or take prescription blood thinners.',
    },
    prepTime: '6 min',
    keywords: ['haldi', 'turmeric', 'doodh', 'milk', 'khansi', 'cough', 'gala', 'throat', 'dard', 'pain', 'cold', 'sardi'],
  },
  {
    id: 'desi-adrak-shahad',
    code: 'D-02',
    title: { ur: 'Adrak, Shahad aur Lemon Qahwa', en: 'Ginger, Honey & Lemon Infusion' },
    subtitle: { ur: 'Khushk khansi, nazla aur band gala', en: 'Dry cough, cold, and sore throat relief' },
    audiences: ['men', 'women', 'elderly', 'child'],
    category: 'cough_throat',
    image: DESI_IMAGES.herbs,
    bestFor: { ur: 'Khansi, gala chhilna, nazla zukam', en: 'Dry cough, scratchy throat, seasonal cold' },
    ingredients: {
      ur: [
        '1 inch taaza adrak (koota hua ya barik slice)',
        '1.5 cup pani',
        '1 chhota chamach asli shahad',
        '1/2 chamach taaza leemu ka ras',
      ],
      en: [
        '1 inch fresh ginger root (crushed or thinly sliced)',
        '1.5 cups water',
        '1 teaspoon pure raw honey',
        '1/2 teaspoon fresh lemon juice',
      ],
    },
    preparation: {
      ur: [
        'Pani mein adrak daal kar 5 se 7 minute halki aanch par pakayein.',
        'Chhan kar cup mein dalein aur 2 minute halka thanda hone dein.',
        'Ab shahad aur leemu ka ras mila kar piyein.',
      ],
      en: [
        'Simmer sliced ginger in water on low heat for 5–7 minutes.',
        'Strain into a cup and let cool for 2 minutes.',
        'Stir in honey and fresh lemon juice before drinking.',
      ],
    },
    howToTake: {
      ur: 'Neem garam haalat mein chhotay ghoont le kar piyein. Khali pait tez adrak mat piyein agar tezaabiyat ho.',
      en: 'Drink slowly while warm. Avoid on a completely empty stomach if prone to acidity.',
    },
    whenToTake: {
      ur: 'Subah nashtay ke baad aur raat sone se pehle (din mein 2 martaba).',
      en: 'After breakfast and before bedtime (up to twice daily).',
    },
    whatItDoes: {
      ur: 'Adrak gale aur saans ki naali ko naram karta hai; WHO aur doctors ke mutabiq shahad 1 saal se baray bachon ki khansi mein kaafi asardar hai.',
      en: 'Ginger soothes inflamed airways, and clinical studies confirm honey reduces cough frequency safely in adults and children aged 1+.',
    },
    safetyCaution: {
      ur: '1 saal se chhotay bachon (infants) ko shahad dene se botulism ka khatra hota hai — unhein hargiz na dein.',
      en: 'Strictly avoid honey for babies under 12 months due to infant botulism risk.',
    },
    avoidIf: {
      ur: 'Sugar ke mariz shahad ke baghair sirf adrak aur leemu lein. Pait ke ulcer mein adrak kam dalein.',
      en: 'People with diabetes should omit honey. Use mild ginger if you have active stomach ulcers.',
    },
    prepTime: '8 min',
    keywords: ['adrak', 'ginger', 'shahad', 'honey', 'lemon', 'leemu', 'khansi', 'cough', 'nazla', 'flu', 'sore throat'],
  },
  {
    id: 'desi-saunf-ajwain',
    code: 'D-03',
    title: { ur: 'Saunf aur Ajwain ka Neem Garam Pani', en: 'Fennel & Carom Seed Digestive Water' },
    subtitle: { ur: 'Gas, pait phoolna, maror aur badhazmi', en: 'Gas, bloating, cramps, and indigestion' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'stomach',
    image: DESI_IMAGES.herbs,
    bestFor: { ur: 'Gas, bharipan, badhazmi, maror', en: 'Trapped gas, heavy meals, mild cramps' },
    ingredients: {
      ur: [
        '1/2 chhota chamach saunf (fennel seeds)',
        '1/4 chhota chamach ajwain (carom seeds)',
        '1 cup pani',
        '1 chutki kala namak (ikhtiyari — BP ke mariz na dalein)',
      ],
      en: [
        '1/2 teaspoon fennel seeds (saunf)',
        '1/4 teaspoon carom seeds (ajwain)',
        '1 cup water',
        '1 tiny pinch black salt (optional — skip if high BP)',
      ],
    },
    preparation: {
      ur: [
        'Pani mein saunf aur ajwain daal kar 4 minute ubaalein.',
        'Dhakkan rakh kar 2 minute dam par rakhein phir chhan lein.',
      ],
      en: [
        'Boil fennel and carom seeds in water for 4 minutes.',
        'Cover and steep for 2 minutes, then strain into a cup.',
      ],
    },
    howToTake: {
      ur: 'Baray log 1 cup neem garam piyein. 2 se 6 saal ke bachon ko sirf 2–3 chhotay chamach halka saunf ka pani dein (ajwain bohat kam).',
      en: 'Adults take 1 warm cup. For children aged 2–6, give 2–3 teaspoons of mild fennel water only.',
    },
    whenToTake: {
      ur: 'Khaana khanay ke 20–30 minute baad ya gas/bharipan mehsoos hone par.',
      en: '20–30 minutes after heavy meals or when feeling bloated.',
    },
    whatItDoes: {
      ur: 'Saunf aur ajwain ke qudrati oils (thymol aur anethole) pait ki gas ko bahar nikaalte hain aur aanton ke khinchao ko naram karte hain.',
      en: 'Natural aromatic oils (thymol and anethole) relax smooth digestive muscles, releasing trapped gas and easing indigestion.',
    },
    safetyCaution: {
      ur: 'High BP ke mariz kala namak bilkul shamil na karein. Rozana had se ziyada ajwain se jalan ho sakti hai.',
      en: 'Skip black salt if managing high blood pressure. Excessive ajwain can worsen acidity.',
    },
    avoidIf: {
      ur: 'Tez pait dard, lagatar qai (vomiting) ya bukhar ke sath pait dard ho to foran doctor dikhayein.',
      en: 'Seek medical care for severe abdominal pain, persistent vomiting, or pain accompanied by fever.',
    },
    prepTime: '6 min',
    keywords: ['saunf', 'ajwain', 'gas', 'pait', 'stomach', 'bloating', 'badhazmi', 'indigestion', 'acidity', 'maror'],
  },
  {
    id: 'desi-ispaghol',
    code: 'D-04',
    title: { ur: 'Ispaghol ka Chilka (Sahi Tariqa)', en: 'Psyllium Husk (Ispaghol) — Dual Use' },
    subtitle: { ur: 'Qabz aur dast dono ke liye sahi tarika', en: 'Constipation and mild loose motions relief' },
    audiences: ['men', 'women', 'elderly', 'child'],
    category: 'stomach',
    bestFor: { ur: 'Qabz, dast, tezaabiyat, cholesterol', en: 'Constipation, loose stools, mild cholesterol support' },
    ingredients: {
      ur: [
        '1 bara chamach saaf Ispaghol ka chilka (adults)',
        'Qabz ke liye: 1 glass neem garam doodh ya pani',
        'Dast ke liye: 3–4 chamach saadi dahi (bina cheeni)',
      ],
      en: [
        '1 tablespoon pure psyllium husk (adults)',
        'For constipation: 1 full glass warm milk or water',
        'For loose stools: 3–4 tablespoons plain fresh yogurt',
      ],
    },
    preparation: {
      ur: [
        'Qabz ke liye: Ispaghol ko pani ya doodh mein daal kar FORAN pee jayein (rakhne se phool kar ghaara ho jata hai).',
        'Dast ke liye: Dahi mein mila kar chamach se khayein, phir thoda pani piyein.',
      ],
      en: [
        'For constipation: Stir husk into water or warm milk and drink IMMEDIATELY before it thickens.',
        'For loose stools: Mix gently into plain yogurt and eat with a spoon.',
      ],
    },
    howToTake: {
      ur: 'Ispaghol ke baad kam az kam 1 aur glass saaf pani din mein lazmi piyein taakay yeh pait mein jamay nahi.',
      en: 'Always follow with plenty of water throughout the day so the soluble fiber moves smoothly.',
    },
    whenToTake: {
      ur: 'Qabz ke liye: Raat sone se pehle. Kisi bhi Angrezi dawa se 2 ghantay ka fasla rakhein!',
      en: 'For constipation: Before bedtime. Keep at least a 2-hour gap from other medicines!',
    },
    whatItDoes: {
      ur: 'Yeh qudrati soluble fiber hai jo qabz mein stool ko naram karta hai aur dast mein zaid pani jazb kar ke aanton ko sambhalta hai.',
      en: 'Natural soluble fiber softens hard stools in constipation and absorbs excess fluid in mild loose motions.',
    },
    safetyCaution: {
      ur: 'Sookha Ispaghol kabhi na phankein — gale mein phans sakta hai. 6 saal se chhotay bachon ke liye doctor se dose pochein.',
      en: 'Never swallow dry powder — choking hazard. Ask a pediatrician for children under 6 years.',
    },
    avoidIf: {
      ur: 'Khoon walay dast, pait ki rukawat (bowel obstruction), ya nigalne mein mushkil ho to na lein.',
      en: 'Avoid if experiencing bloody stools, bowel blockage, or difficulty swallowing.',
    },
    prepTime: '2 min',
    keywords: ['ispaghol', 'psyllium', 'qabz', 'constipation', 'dast', 'diarrhea', 'loose motion', 'fiber', 'pait'],
  },
  {
    id: 'desi-namak-ghararay',
    code: 'D-05',
    title: { ur: 'Neem Garam Namak Pani ke Ghararay', en: 'Warm Salt Water Gargle' },
    subtitle: { ur: 'Gale ka dard, sozish aur balgham', en: 'Sore throat, tonsil irritation, and mucus' },
    audiences: ['men', 'women', 'elderly', 'child'],
    category: 'cough_throat',
    bestFor: { ur: 'Gala kharab, kharaash, tonsils ki jalan', en: 'Throat pain, scratchiness, mild swelling' },
    ingredients: {
      ur: [
        '1 glass neem garam saaf pani',
        '1/2 chhota chamach namak',
      ],
      en: [
        '1 glass warm clean drinking water',
        '1/2 teaspoon plain table or sea salt',
      ],
    },
    preparation: {
      ur: [
        'Namak ko neem garam pani mein achi tarah ghol lein. Pani itna garam ho ke gala jale nahi.',
      ],
      en: [
        'Dissolve salt completely in comfortably warm water (never hot).',
      ],
    },
    howToTake: {
      ur: 'Ek ghoont le kar sar peechay karein, 15 se 20 second ghararay karein aur phir THOOOK dein (niglein nahi).',
      en: 'Tilt head slightly back, gargle deeply for 15–20 seconds, then spit out (do not swallow).',
    },
    whenToTake: {
      ur: 'Din mein 3 se 4 martaba — khaas taur par subah aur raat sone se pehle.',
      en: '3 to 4 times daily — especially morning and night.',
    },
    whatItDoes: {
      ur: 'Namak ka pani gale ki soojan se zaid nami kheencha hai, balgham patla karta hai aur bacteria ko saaf karne mein madad deta hai.',
      en: 'Osmotic action reduces throat tissue swelling, loosens thick mucus, and helps flush irritants and microbes.',
    },
    safetyCaution: {
      ur: 'Sirf unhi bachon (aam taur par 6+ saal) ko karwayein jo bina niglay pani thookna jaante hon.',
      en: 'Only for children (usually 6+) who reliably know how to gargle and spit without swallowing.',
    },
    avoidIf: {
      ur: 'High BP ke mariz namak wala pani ghalti se bhi na niglein.',
      en: 'Patients with high blood pressure must ensure the water is strictly spat out.',
    },
    prepTime: '2 min',
    keywords: ['gala', 'ghararay', 'gargle', 'salt', 'namak', 'sore throat', 'tonsils', 'balgham'],
  },
  {
    id: 'desi-bhaap',
    code: 'D-06',
    title: { ur: 'Saada Garam Pani ki Bhaap (Steam)', en: 'Warm Water Steam Inhalation' },
    subtitle: { ur: 'Band naak, sinus bhari hona, seenay ki jakran', en: 'Blocked nose, sinus congestion, chest tightness' },
    audiences: ['men', 'women', 'elderly'],
    category: 'fever_cold',
    bestFor: { ur: 'Band naak, sinus dard, nazla', en: 'Nasal blockage, sinus pressure, head cold' },
    ingredients: {
      ur: [
        '1 baray bowl mein ubla hua garam pani',
        '1 saaf cotton toliya (towel)',
        'Optional: 1 chutki ajwain ya 1 qatra eucalyptus (sirf baray log)',
      ],
      en: [
        '1 sturdy bowl of hot steaming water',
        '1 clean cotton towel',
        'Optional: a pinch of carom seeds (adults only)',
      ],
    },
    preparation: {
      ur: [
        'Bowl ko mazboot mez par rakhein aur 1 minute thoda thanda hone dein taakay bhaap tez jale nahi.',
      ],
      en: [
        'Set the bowl on a firm table away from edges; let cool for 1 minute to avoid scalding steam.',
      ],
    },
    howToTake: {
      ur: 'Chehra bowl se kam az kam 10–12 inch door rakhein, aankhein band kar ke 5–8 minute aaram se naak aur munh se saans lein.',
      en: 'Keep face 10–12 inches above the water, eyes closed, breathing slowly for 5–8 minutes.',
    },
    whenToTake: {
      ur: 'Raat sone se pehle ya din mein 1–2 martaba jab naak bohat band ho.',
      en: 'Before sleep or 1–2 times daily during severe congestion.',
    },
    whatItDoes: {
      ur: 'Garam nami naak aur sinus ke andar jama gaarhay balgham ko naram karti hai jis se saans aasani se chalti hai.',
      en: 'Warm moisture loosens thick nasal and sinus mucus, quickly improving airflow and easing sinus pressure.',
    },
    safetyCaution: {
      ur: 'Chhotay bachon ke paas garam pani ka bowl HARGIZ na rakhein (jalne ka bara khatra). Unhein garam bathroom shower ki halka steam dilayein.',
      en: 'NEVER place open hot bowls near young children (severe scald hazard). Use a closed steamy bathroom instead.',
    },
    avoidIf: {
      ur: 'Tez dama (asthma) ke mariz tez essential oils (vicks/eucalyptus) bina doctor se pochay na dalein.',
      en: 'Asthma patients should stick to plain steam and avoid strong essential oils.',
    },
    prepTime: '5 min',
    keywords: ['bhaap', 'steam', 'band naak', 'sinus', 'nazla', 'zukam', 'congestion', 'chest'],
  },
  {
    id: 'desi-pudina-zeera',
    code: 'D-07',
    title: { ur: 'Pudina aur Zeera ka Qahwa', en: 'Fresh Mint & Cumin Stomach Tea' },
    subtitle: { ur: 'Matli, garmi, pait ki jalan aur tez hazma', en: 'Nausea, acidity, heat discomfort, digestion' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'stomach',
    image: DESI_IMAGES.family,
    bestFor: { ur: 'Matli (ji ghabrana), acidity, pait ki bhari soch', en: 'Mild nausea, sour stomach, post-meal heaviness' },
    ingredients: {
      ur: [
        '8 se 10 taaza pudinay ki pattiyan',
        '1/2 chhota chamach safed zeera (roasted halka)',
        '1 cup pani',
        'Chand qatray leemu (agar acidity zyada na ho)',
      ],
      en: [
        '8–10 fresh mint leaves',
        '1/2 teaspoon cumin seeds (lightly crushed)',
        '1 cup water',
        'A few drops of lemon (skip if severe heartburn)',
      ],
    },
    preparation: {
      ur: [
        'Zeera ko pani mein 3 minute ubaalein.',
        'Choolha band kar ke pudinay ki pattiyan daal dein aur 3 minute dhak dein, phir chhan lein.',
      ],
      en: [
        'Simmer cumin seeds in water for 3 minutes.',
        'Turn off heat, add fresh mint leaves, cover for 3 minutes, and strain.',
      ],
    },
    howToTake: {
      ur: 'Halka neem garam ya room temperature par aaram se piyein.',
      en: 'Sip comfortably warm or at room temperature.',
    },
    whenToTake: {
      ur: 'Dopehar ya raat ke khaane ke baad ya matli mehsoos hone par.',
      en: 'After lunch/dinner or when experiencing mild nausea.',
    },
    whatItDoes: {
      ur: 'Pudina aur zeera pait ke hazmay ke enzymes ko active karte hain aur tabiyat ki bhari pan ya matli ko foran halki thandak dete hain.',
      en: 'Mint and cumin stimulate digestive enzymes and gently calm queasiness and sluggish digestion.',
    },
    safetyCaution: {
      ur: 'Jinko bohat shadeed tezaabiyat (GERD) hoti hai unhein tez pudina kabhi kabhar jalan barha sakta hai — halka banayein.',
      en: 'For severe acid reflux (GERD), strong mint may relax the esophageal valve — keep the tea mild.',
    },
    avoidIf: {
      ur: 'Lagatar ultiyan (vomiting) aur paani ki kami ho to isay na rokay rakhein, ORS shuru karein.',
      en: 'If vomiting persists, prioritize Oral Rehydration Salts (ORS) and consult a doctor.',
    },
    prepTime: '6 min',
    keywords: ['pudina', 'mint', 'zeera', 'cumin', 'matli', 'nausea', 'acidity', 'hazma', 'garmi'],
  },
  {
    id: 'desi-badam-khajoor',
    code: 'D-08',
    title: { ur: 'Bheegay Badam aur Khajoor', en: 'Soaked Almonds & Dates Nourishment' },
    subtitle: { ur: 'Qudrati taqat, thakan aur dimaghi tazgi', en: 'Natural energy, fatigue recovery, and bone support' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'energy_sleep',
    image: DESI_IMAGES.family,
    bestFor: { ur: 'Kamzori, thakan, bachon aur bazurgon ki ghiza', en: 'Daily stamina, mild weakness, healthy snack' },
    ingredients: {
      ur: [
        '5 se 7 raat ke bheegay huay badam (chilka utra hua)',
        '2 naram khajoor (beej nikal kar)',
        '1 glass neem garam doodh (ikhtiyari)',
      ],
      en: [
        '5–7 overnight soaked peeled almonds',
        '2 soft pitted dates',
        '1 glass warm milk (optional)',
      ],
    },
    preparation: {
      ur: [
        'Badam raat bhar saaf pani mein bhigo dein aur subah chilka utar dein.',
        'Chhotay bachon ya bazurgon ke liye jinhein chabanay mein mushkil ho, badam aur khajoor doodh mein pees kar shake bana lein.',
      ],
      en: [
        'Soak almonds overnight and peel skins in the morning for easier digestion.',
        'Blend with dates and warm milk for young children or seniors who prefer soft textures.',
      ],
    },
    howToTake: {
      ur: 'Chaba kar ya doodh ke sath subah nashtay mein lein.',
      en: 'Eat slowly or drink blended as part of morning breakfast.',
    },
    whenToTake: {
      ur: 'Subah nashtay ke waqt (behtareen qudrati tawanai).',
      en: 'In the morning with or alongside breakfast.',
    },
    whatItDoes: {
      ur: 'Badam mein Vitamin E, magnesium aur healthy fats hain jabkay khajoor se fori iron, potassium aur natural energy milti hai.',
      en: 'Provides Vitamin E, magnesium, healthy fats, potassium, and steady natural energy without refined sugar.',
    },
    safetyCaution: {
      ur: '4 saal se chhotay bachon ko sabut badam kabhi na dein (gale mein atakne ka khatra) — hamesha pees kar paste banayein.',
      en: 'Never give whole almonds to children under 4 (choking risk) — always blend finely.',
    },
    avoidIf: {
      ur: 'Diabetes (sugar) ke mariz khajoor sirf doctor/dietitian ki ijazat se 1 ya kam lein.',
      en: 'People with diabetes should limit or avoid dates based on blood sugar targets.',
    },
    prepTime: '5 min',
    keywords: ['badam', 'almonds', 'khajoor', 'dates', 'taqat', 'energy', 'weakness', 'kamzori', 'thakan', 'child', 'old'],
  },
  {
    id: 'desi-methi-dana',
    code: 'D-09',
    title: { ur: 'Methi Dana ka Bhiga Pani', en: 'Soaked Fenugreek Seed Water' },
    subtitle: { ur: 'Sugar support, hazma aur subah ka bharipan', en: 'Metabolic support, digestion, and joint comfort' },
    audiences: ['men', 'women', 'elderly'],
    category: 'chronic_care',
    bestFor: { ur: 'Sugar ke marizon ki diet madad, joron ki akran', en: 'Supportive glycemic diet aid, morning stiffness' },
    ingredients: {
      ur: [
        '1 chhota chamach methi dana (fenugreek seeds)',
        '1 glass saaf pani',
      ],
      en: [
        '1 teaspoon fenugreek seeds',
        '1 glass clean drinking water',
      ],
    },
    preparation: {
      ur: [
        'Raat ko methi dana 1 glass pani mein bhigo kar dhak dein.',
        'Subah pani ko halka chhan lein aur chahein to daanay achi tarah chaba kar kha lein.',
      ],
      en: [
        'Soak 1 teaspoon of seeds overnight in a covered glass of water.',
        'Strain in the morning; optionally chew the softened seeds.',
      ],
    },
    howToTake: {
      ur: 'Rozana sirf 1 glass — yeh doctor ki sugar ki dawa ka badal NAHI hai, balkay uske sath ghizai madad hai.',
      en: 'One glass daily. Always use as dietary support alongside — never instead of — prescribed medicines.',
    },
    whenToTake: {
      ur: 'Subah nashtay se 20 minute pehle.',
      en: '20 minutes before breakfast.',
    },
    whatItDoes: {
      ur: 'Methi dana ke soluble fiber khaane ke baad sugar ko tez barhne se roknay aur hazmay ko behtar karne mein madad dete hain.',
      en: 'Soluble mucilage fiber slows carbohydrate absorption, modestly supporting post-meal blood sugar balance.',
    },
    safetyCaution: {
      ur: 'Sugar ki dawa lene walay log apni sugar check rakhein taakay sugar bohat kam (hypoglycemia) na ho.',
      en: 'Monitor blood sugar closely if taking diabetes medications to prevent overly low readings.',
    },
    avoidIf: {
      ur: 'Hamla khawateen (pregnancy) mein methi dana zyada miqdar mein bilkul na lein.',
      en: 'Pregnant women should avoid medicinal quantities of fenugreek seeds.',
    },
    prepTime: 'Overnight',
    keywords: ['methi', 'fenugreek', 'sugar', 'diabetes', 'cholesterol', 'joints', 'joron', 'elderly'],
  },
  {
    id: 'desi-lahsun-malish',
    code: 'D-10',
    title: { ur: 'Garam Lahsun & Sarson/Zaitoon Oil Malish', en: 'Warm Garlic-Infused Oil Massage' },
    subtitle: { ur: 'Bazurgon ke ghutnon, kamar aur joron ka dard', en: 'Joint stiffness, knee ache, and muscle soreness' },
    audiences: ['elderly', 'men', 'women'],
    category: 'pain_joints',
    bestFor: { ur: 'Ghutnay dard, sardi ki akran, pathon ka dard', en: 'Osteoarthritis stiffness, cold-weather aches' },
    ingredients: {
      ur: [
        '3 se 4 khanay ke chamach khalis sarson ya zaitoon ka tel',
        '3 lahsun ke jawai (halkay kuchlay huay)',
        '1 chutki ajwain (ikhtiyari)',
      ],
      en: [
        '3–4 tablespoons pure mustard or olive oil',
        '3 garlic cloves (lightly crushed)',
        '1 pinch carom seeds (optional)',
      ],
    },
    preparation: {
      ur: [
        'Tel ko halki aanch par lahsun ke sath garam karein jab tak lahsun halka sunehri ho jaye (jalay nahi).',
        'Thanda hone par chhan lein aur neem garam istemal karein.',
      ],
      en: [
        'Gently heat oil with crushed garlic until light golden (do not burn).',
        'Strain and allow to cool until pleasantly warm to the touch.',
      ],
    },
    howToTake: {
      ur: 'SIRF BAHAR SE MALISH (External use only): Ghutnay ya kamar par 10 minute halkay haath se malish karein aur halka garam kapra lapet lein.',
      en: 'External massage only: Rub gently onto sore knees or back for 10 minutes and keep warm with a soft cloth.',
    },
    whenToTake: {
      ur: 'Raat sone se pehle ya subah uth kar jab akran mehsoos ho.',
      en: 'Before bedtime or in the morning when stiffness peaks.',
    },
    whatItDoes: {
      ur: 'Neem garam tel ki malish us jagah mein khoon ki rawani barhati hai aur pathon ke khinchao ko foran sukoon deti hai.',
      en: 'Warm oil massage boosts local blood flow, relaxes tight surrounding muscles, and eases daily joint stiffness.',
    },
    safetyCaution: {
      ur: 'Kati phati jild, zakhm ya shadeed sujan/garam jor (acute gout/infection) par malish na karein.',
      en: 'Do not massage over broken skin, acute red/hot swollen joints, or suspected fractures/DVT.',
    },
    avoidIf: {
      ur: 'Agar pindli (calf) mein achanak shadeed sujan aur dard ho to malish na karein — foran doctor dikhayein.',
      en: 'Never massage sudden painful swollen calf muscles (possible clot) — seek urgent care.',
    },
    prepTime: '10 min',
    keywords: ['lahsun', 'garlic', 'sarson', 'oil', 'malish', 'ghutna', 'knee', 'jor', 'joint', 'pain', 'elderly', 'bazurg'],
  },
  {
    id: 'desi-ajwain-gur-women',
    code: 'D-11',
    title: { ur: 'Ajwain aur Gur ka Garam Qahwa (Khawateen)', en: 'Carom & Jaggery Warm Comfort Drink' },
    subtitle: { ur: 'Mahwari (periods) ka dard aur kamzori', en: 'Menstrual cramps and abdominal chill relief' },
    audiences: ['women'],
    category: 'pain_joints',
    bestFor: { ur: 'Periods ke maror, kamar dard, pait ka bharipan', en: 'Period cramps, lower back ache, bloating' },
    ingredients: {
      ur: [
        '1/2 chhota chamach ajwain',
        '1 chhota tukra asli gur (jaggery)',
        '1.5 cup pani',
      ],
      en: [
        '1/2 teaspoon carom seeds (ajwain)',
        '1 small piece natural jaggery (gur)',
        '1.5 cups water',
      ],
    },
    preparation: {
      ur: [
        'Pani mein ajwain aur gur daal kar 5 minute halki aanch par pakayein.',
        'Chhan kar garam cup mein piyein.',
      ],
      en: [
        'Simmer carom seeds and jaggery in water for 5 minutes.',
        'Strain into a mug and sip comfortably warm.',
      ],
    },
    howToTake: {
      ur: '1 cup ghoont ghoont piyein; sath garam pani ki botal (heating pad) pait ke nichlay hissay par rakhna dard tez kam karta hai.',
      en: 'Sip 1 warm cup slowly; pairing with a warm heating pad boosts cramp relief.',
    },
    whenToTake: {
      ur: 'Periods ke pehle 2–3 din, din mein 1 se 2 martaba.',
      en: 'During the first 2–3 days of menstruation, 1–2 times daily.',
    },
    whatItDoes: {
      ur: 'Garam ajwain ka qahwa aanton aur bacha-dani ke muscle spasms ko naram karta hai aur thakan mein aaram deta hai.',
      en: 'Warmth plus soothing carom oils ease uterine muscle tension and reduce associated gas or bloating.',
    },
    safetyCaution: {
      ur: 'Hamal (pregnancy) ke dauran ajwain ka qahwa ya zyada gur doctor ke mashwaray ke baghair na lein.',
      en: 'Avoid concentrated ajwain infusions during pregnancy without medical advice.',
    },
    avoidIf: {
      ur: 'Sugar ke mariz gur bilkul na dalein; bohat zyada bleeding ya chakkar aane par doctor dikhayein.',
      en: 'Omit jaggery if diabetic. Seek medical care for unusually heavy bleeding or faintness.',
    },
    prepTime: '7 min',
    keywords: ['women', 'khawateen', 'period', 'mahwari', 'cramp', 'dard', 'ajwain', 'gur', 'kamar'],
  },
  {
    id: 'desi-men-stamina-milk',
    code: 'D-12',
    title: { ur: 'Anjeer, Khajoor aur Doodh (Mardon ki Taqat)', en: 'Figs, Dates & Cardamom Recovery Milk' },
    subtitle: { ur: 'Jismani thakan, kamzori aur rozmarrah taqat', en: 'Physical fatigue, muscle recovery, and vitality' },
    audiences: ['men', 'elderly'],
    category: 'energy_sleep',
    image: DESI_IMAGES.turmeric,
    bestFor: { ur: 'Hard work ke baad thakan, haddiyan, stamina', en: 'Post-work fatigue, steady daily stamina, protein' },
    ingredients: {
      ur: [
        '2 sookhi anjeer (raat ko bheegi hui)',
        '2 naram khajoor (beej nikal kar)',
        '2 hari elaichi (kooti hui)',
        '1 glass garam doodh',
      ],
      en: [
        '2 dried figs (soaked overnight)',
        '2 soft pitted dates',
        '2 green cardamom pods (crushed)',
        '1 glass warm milk',
      ],
    },
    preparation: {
      ur: [
        'Anjeer ko 3–4 ghantay ya raat bhar pani mein bhigoyein.',
        'Doodh mein elaichi, anjeer aur khajoor daal kar 4 minute halki aanch par ubal kar pees lein ya chaba kar khayein.',
      ],
      en: [
        'Soak figs for 4+ hours or overnight.',
        'Simmer with dates and cardamom in milk for 4 minutes; drink warm and eat the softened fruits.',
      ],
    },
    howToTake: {
      ur: 'Rozana 1 glass — is ke sath rozana 30 minute paidal chalna aur 7 ghantay neend asal asar dikhati hai.',
      en: 'One glass daily alongside balanced meals, regular walking, and adequate sleep.',
    },
    whenToTake: {
      ur: 'Shaam ke baad ya raat sone se 1 ghanta pehle.',
      en: 'Early evening or 1 hour before bedtime.',
    },
    whatItDoes: {
      ur: 'Asli calcium, protein, fiber, potassium aur qudrati iron se jismani kamzori aur din bhar ki thakan door hoti hai.',
      en: 'Whole-food calcium, protein, potassium, fiber, and iron restore daily energy cleanly without unsafe herbal stimulants.',
    },
    safetyCaution: {
      ur: 'Bazar ke gair-tasdeeq shuda "desi majoon" ya steroids walay powders se hamesha bachein — woh gurdon (kidneys) ko nuqsan dete hain.',
      en: 'Avoid unverified commercial herbal powders/stamina pastes that may contain hidden steroids harming kidneys.',
    },
    avoidIf: {
      ur: 'Sugar ke mariz khajoor/anjeer ki miqdar par doctor se mashwara karein.',
      en: 'Individuals with diabetes should adjust dried fruit portions with their physician.',
    },
    prepTime: '10 min',
    keywords: ['men', 'mard', 'taqat', 'stamina', 'anjeer', 'khajoor', 'doodh', 'thakan', 'weakness', 'kamzori'],
  },
  {
    id: 'desi-bachon-khichdi',
    code: 'D-13',
    title: { ur: 'Chawal ka Pani, Kela aur Naram Khichdi', en: 'Rice Water, Ripe Banana & Soft Khichdi' },
    subtitle: { ur: 'Bachon aur baray logon ke halkay dast', en: 'Gentle nourishment during mild loose motions' },
    audiences: ['child', 'elderly', 'men', 'women'],
    category: 'stomach',
    bestFor: { ur: 'Halkay loose motions, kamzor pait', en: 'Mild diarrhea recovery, easy stomach rest' },
    ingredients: {
      ur: [
        '1 muthi saaf chawal aur moong daal (naram khichdi ke liye)',
        '1 paka hua naram kela',
        '1 chutki namak',
        'Sath mein: ORS ka pani lazmi rakhein',
      ],
      en: [
        '1 handful white rice and yellow moong lentils (soft khichdi)',
        '1 ripe mashed banana',
        '1 pinch of salt',
        'Essential pairing: prepared ORS sips',
      ],
    },
    preparation: {
      ur: [
        'Chawal aur moong daal ko zyada pani mein itna pakayein ke bilkul naram (mash) ban jaye.',
        'Upar wala chawal ka naram pani (pech) thoda namak daal kar chammach se pilayein.',
      ],
      en: [
        'Boil white rice and moong lentils in extra water until very soft and spoonable.',
        'Skim warm rice water with a tiny pinch of salt for gentle hydration alongside ORS.',
      ],
    },
    howToTake: {
      ur: 'Thora thora kar ke har 2 ghantay baad khilayein; kela potassium ki kami poori karta hai.',
      en: 'Offer small frequent spoonfuls every 2 hours; ripe banana replenishes lost potassium.',
    },
    whenToTake: {
      ur: 'Dast ke dauran jab tak pait theek na ho jaye.',
      en: 'Throughout mild diarrhea episodes until stools normalize.',
    },
    whatItDoes: {
      ur: 'Yeh aasan hazam ghiza pait par bojh nahi daalti, tawanai barqarar rakhti hai aur lost potassium/fluids wapas laati hai.',
      en: 'Easily digestible starches soothe the gut, provide essential calories, and replenish potassium alongside ORS.',
    },
    safetyCaution: {
      ur: 'Khichdi/kela sirf ghiza hai — pani ki kami (dehydration) rokne ke liye Angrezi section mein diya gaya ORS sab se zaroori hai!',
      en: 'Food alone cannot replace lost electrolytes — always combine with ORS (see Angrezi Medicine section).',
    },
    avoidIf: {
      ur: 'Agar bacha sust ho jaye, peshab band/bohat kam ho, ya dast mein khoon aaye to FORAN hospital le jayein.',
      en: 'Emergency care if child is lethargic, passes little/no urine, has sunken eyes, or bloody stool.',
    },
    prepTime: '20 min',
    keywords: ['child', 'bachay', 'dast', 'diarrhea', 'loose motion', 'khichdi', 'kela', 'banana', 'rice water', 'pait'],
  },
  {
    id: 'desi-aloe-vera',
    code: 'D-14',
    title: { ur: 'Taaza Aloe Vera Gel (Gwarpatha)', en: 'Fresh Aloe Vera Soothing Gel' },
    subtitle: { ur: 'Halka jalna, dhoop ki jalan aur khushk jild', en: 'Minor burns, sunburn, and itchy dry skin' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'skin_hair',
    bestFor: { ur: 'Sunburn, kitchen ka halka jalna, kharish', en: 'First-degree kitchen burns, sunburn, mild rash' },
    ingredients: {
      ur: [
        '1 taaza aloe vera patta',
        'Saaf thanda pani',
      ],
      en: [
        '1 fresh aloe vera leaf',
        'Clean cool running water',
      ],
    },
    preparation: {
      ur: [
        'Pattay ko kaat kar 10 minute khara rakhein taakay peela kadwa pani (latex) nikal jaye.',
        'Sirf andar ka shaffaf safed gel chamach se nikal lein.',
      ],
      en: [
        'Stand cut leaf upright for 10 minutes to drain yellow sap (latex), which irritates skin.',
        'Scoop out only the clear inner gel.',
      ],
    },
    howToTake: {
      ur: 'SIRF JILD PAR LAGAYEIN: Pehle jali hui jagah par 10 minute thanda (barf wala nahi) pani bahayein, phir halka sa aloe vera lagayein.',
      en: 'External use only: Cool minor burn under running tap water for 10 minutes first, then gently apply gel.',
    },
    whenToTake: {
      ur: 'Din mein 2 se 3 martaba saaf jild par.',
      en: '2 to 3 times daily on clean, dry skin.',
    },
    whatItDoes: {
      ur: 'Qudrati thandak aur polysaccharides jild ki jalan kam karte hain aur nami barqarar rakhte hain.',
      en: 'Natural cooling moisture calms redness, eases surface sting, and supports superficial skin healing.',
    },
    safetyCaution: {
      ur: 'Kabhi bhi jalay huay hissay par toothpaste, aata, makkhan ya tel mat lagayein — is se infection aur garmi andar phans jati hai.',
      en: 'Never apply toothpaste, oil, or butter to fresh burns — they trap heat and cause infection.',
    },
    avoidIf: {
      ur: 'Gehray zakhm, chhalay (large blisters) ya chehray/haath ke baray jalne par foran doctor dikhayein.',
      en: 'Seek medical care for deep burns, large blisters, electrical/chemical burns, or facial burns.',
    },
    prepTime: '5 min',
    keywords: ['aloe', 'gwarpatha', 'skin', 'jild', 'burn', 'jalna', 'sunburn', 'rash', 'kharish'],
  },
  {
    id: 'desi-mulathi',
    code: 'D-15',
    title: { ur: 'Mulathi ki Chai (Dry Cough)', en: 'Licorice Root (Mulathi) Throat Tea' },
    subtitle: { ur: 'Gale mein kharash aur lagatar khushk khansi', en: 'Stubborn dry throat tickle and hoarseness' },
    audiences: ['men', 'women'],
    category: 'cough_throat',
    bestFor: { ur: 'Aawaz baithna, khushk khansi', en: 'Hoarse voice, dry nagging cough' },
    ingredients: {
      ur: [
        '1/2 chhota chamach kooti hui mulathi (ya 1 chhota tukra)',
        '1 cup pani',
      ],
      en: [
        '1/2 teaspoon crushed licorice root (or 1 small stick)',
        '1 cup water',
      ],
    },
    preparation: {
      ur: [
        'Mulathi ko pani mein 5 minute ubal kar chhan lein.',
      ],
      en: [
        'Simmer licorice root in water for 5 minutes, then strain.',
      ],
    },
    howToTake: {
      ur: 'Halka neem garam din mein 1 se 2 cup (sirf 4–5 din tak).',
      en: 'Sip 1–2 warm cups daily for short-term relief (maximum 4–5 days).',
    },
    whenToTake: {
      ur: 'Jab gale mein kharash ya khushk khansi zyada tang kare.',
      en: 'Afternoon or evening when dry throat irritation flares.',
    },
    whatItDoes: {
      ur: 'Mulathi gale ki sookhi jhilli (mucosa) par aik naram tah charha deti hai jis se bar bar khansi ka zor kam hota hai.',
      en: 'Demulcent compounds coat irritated throat tissues, soothing voice hoarseness and tickle coughs.',
    },
    safetyCaution: {
      ur: 'AHEM EHTIYAT: Mulathi blood pressure barhati hai! High BP, dil ya gurday ke mariz isay BILKUL NA lein.',
      en: 'IMPORTANT: Licorice raises blood pressure and lowers potassium. Strictly avoid with hypertension, heart, or kidney disease.',
    },
    avoidIf: {
      ur: 'High BP, pregnancy, aur rozana lambe arsay tak istemal se bilkul parhez karein.',
      en: 'Avoid during pregnancy and do not use continuously beyond one week.',
    },
    prepTime: '6 min',
    keywords: ['mulathi', 'licorice', 'gala', 'khushk khansi', 'dry cough', 'voice', 'aawaz'],
  },
  {
    id: 'desi-neend-chamomile',
    code: 'D-16',
    title: { ur: 'Chamomile / Gul-e-Babuna Qahwa', en: 'Chamomile (Gul-e-Babuna) Bedtime Tea' },
    subtitle: { ur: 'Be-chaini aur halka neend na aana', en: 'Mild sleeplessness and evening stress' },
    audiences: ['men', 'women', 'elderly'],
    category: 'energy_sleep',
    image: DESI_IMAGES.family,
    bestFor: { ur: 'Achi neend, demaghi sukoon', en: 'Gentle relaxation, calming bedtime routine' },
    ingredients: {
      ur: [
        '1 chamach sookhay chamomile (babuna) ke phool ya 1 tea bag',
        '1 cup garam pani',
      ],
      en: [
        '1 teaspoon dried chamomile flowers or 1 plain tea bag',
        '1 cup hot water',
      ],
    },
    preparation: {
      ur: [
        'Garam pani mein daal kar 5 minute dhak dein taakay asar pani mein aa jaye, phir chhan lein.',
      ],
      en: [
        'Steep covered in hot water for 5 minutes, then strain.',
      ],
    },
    howToTake: {
      ur: 'Bina caffeine — mobile screen band kar ke aaram se piyein.',
      en: 'Naturally caffeine-free; sip quietly away from bright phone screens.',
    },
    whenToTake: {
      ur: 'Raat ko sone se 40 minute pehle.',
      en: '40 minutes before sleeping.',
    },
    whatItDoes: {
      ur: 'Chamomile mein apigenin hota hai jo asaab (nerves) ko naram kar ke qudrati neend laane mein madad deta hai.',
      en: 'Contains apigenin, a gentle flavonoid that relaxes nervous tension without morning grogginess.',
    },
    safetyCaution: {
      ur: 'Agar phoolon se shadeed allergy (ragweed allergy) ho to pehle ihtiyat karein.',
      en: 'Avoid if allergic to daisies, marigolds, or ragweed.',
    },
    avoidIf: {
      ur: 'Warfarin (khoon patla karne wali dawa) lene walay doctor se pooch kar lein.',
      en: 'Consult a doctor if taking warfarin or strong prescription sedatives.',
    },
    prepTime: '5 min',
    keywords: ['neend', 'sleep', 'insomnia', 'chamomile', 'babuna', 'stress', 'sukoon', 'elderly'],
  },
  {
    id: 'desi-thandi-patti',
    code: 'D-17',
    title: { ur: 'Thandi Patti (Cool Compress) & Pani', en: 'Cool Compress & Hydration Rest' },
    subtitle: { ur: 'Halka sar dard, bukhar ki garmi aur thakan', en: 'Tension headache, fever warmth, heat relief' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'fever_cold',
    bestFor: { ur: 'Bukhar mein aaram, sar dard, garmi ka asar', en: 'Fever comfort, headache relief, heat exhaustion' },
    ingredients: {
      ur: [
        '1 saaf cotton rumaal',
        'Aam taaza pani (barf wala bohat thanda pani nahi)',
        '1 glass saaf peene ka pani',
      ],
      en: [
        '1 clean cotton washcloth',
        'Cool tap water (lukewarm for high fever, never icy)',
        '1 glass drinking water',
      ],
    },
    preparation: {
      ur: [
        'Rumaal ko pani mein bhigo kar nichor lein.',
      ],
      en: [
        'Soak cloth in cool/lukewarm water and wring out excess.',
      ],
    },
    howToTake: {
      ur: 'Mathay, gardan aur baghlon (underarms) par 10–15 minute rakhein. Bar bar badlein. Pehle 1 glass pani lazmi piyein (aksar sar dard pani ki kami se hota hai).',
      en: 'Rest over forehead or back of neck for 10–15 minutes. Drink a full glass of water right away.',
    },
    whenToTake: {
      ur: 'Jab sar mein dard ya jism mein bukhar ki tez garmi ho.',
      en: 'Whenever experiencing mild fever discomfort or tension headache.',
    },
    whatItDoes: {
      ur: 'Pani ki kami door karne se tension headache mein tezi se aaram milta hai aur patti se dimagh aur jism ko foran sukoon milta hai.',
      en: 'Rehydration corrects common headache triggers while cool sponging comfortably lowers skin temperature.',
    },
    safetyCaution: {
      ur: 'Bukhar mein barf wali patti ya sharab/spirit malish bilkul na karein — is se kapkapi barh sakti hai.',
      en: 'Never use ice-cold water or rubbing alcohol on fevers, as shivering can raise core temperature.',
    },
    avoidIf: {
      ur: '103°F se tez bukhar, gardan ka sakht hona ya behoshi mein foran doctor ke paas jayein.',
      en: 'Seek urgent care for fever above 103°F, stiff neck, confusion, or severe sudden headache.',
    },
    prepTime: '2 min',
    keywords: ['bukhar', 'fever', 'patti', 'sar dard', 'headache', 'garmi', 'heat', 'compress'],
  },
  {
    id: 'desi-hair-coconut-methi',
    code: 'D-18',
    title: { ur: 'Nariyal Tel (Coconut Oil) Sar Malish', en: 'Gentle Coconut Oil Scalp Care' },
    subtitle: { ur: 'Khushk sar ki jild aur baalon ki hifazat', en: 'Dry scalp moisture and hair breakage care' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'skin_hair',
    bestFor: { ur: 'Khushki, rokhay baal, sir ka sukoon', en: 'Dry scalp, frizz protection, gentle relaxation' },
    ingredients: {
      ur: [
        '2 khanay ke chamach khalis nariyal ka tel (Extra Virgin)',
      ],
      en: [
        '2 tablespoons pure coconut oil',
      ],
    },
    preparation: {
      ur: [
        'Tel ko haathon par halka raghar kar neem garam kar lein.',
      ],
      en: [
        'Warm slightly between clean palms.',
      ],
    },
    howToTake: {
      ur: 'SIRF BAHAR SE: Haftay mein 1–2 martaba baalon ki jaron mein halka lagayein aur 1–2 ghantay baad halkay shampoo se dho lein.',
      en: 'Apply gently to scalp and hair lengths 1–2 times weekly; wash out with mild shampoo after 1–2 hours.',
    },
    whenToTake: {
      ur: 'Nahanay se 1 ghanta pehle.',
      en: '1 hour before washing hair.',
    },
    whatItDoes: {
      ur: 'Nariyal tel baalon ke andar protein loss kam karta hai aur khushk sar ki jild ko naram banata hai.',
      en: 'Helps reduce protein loss in hair shafts and restores surface moisture to dry scalps.',
    },
    safetyCaution: {
      ur: 'Agar sar mein bohot chikni khushki (seborrheic dermatitis) ho to tel raat bhar mat chhorain — sirf 1 ghanta lagayein.',
      en: 'If prone to oily dandruff flakes, avoid leaving heavy oil overnight.',
    },
    avoidIf: {
      ur: 'Tez baal jharne (alopecia/thyroid/iron kami) mein sirf tel kafi nahi — blood test aur dermatologist zaroori hai.',
      en: 'Sudden excessive hair fall requires checking iron, thyroid, or vitamin D with a doctor.',
    },
    prepTime: '2 min',
    keywords: ['baal', 'hair', 'coconut', 'nariyal', 'tel', 'oil', 'khushki', 'dandruff', 'skin'],
  },
  {
    id: 'desi-laung-toothache',
    code: 'D-19',
    title: { ur: 'Laung (Clove) Daant Dard ka Totka', en: 'Clove (Laung) Temporary Toothache Relief' },
    subtitle: { ur: 'Achanak daant ya masooron ka dard (dentist tak)', en: 'Temporary numbing for sudden tooth pain' },
    audiences: ['men', 'women', 'elderly'],
    category: 'eye_ear_dental',
    bestFor: { ur: 'Daant dard, masooron ki takleef', en: 'Temporary toothache calming before dental visit' },
    ingredients: {
      ur: [
        '1–2 sabut laung (ya 1 qatra patla clove oil)',
        '1 glass neem garam namak pani',
      ],
      en: [
        '1–2 whole cloves (or 1 drop diluted clove oil)',
        '1 glass warm salt water',
      ],
    },
    preparation: {
      ur: [
        'Pehle neem garam namak pani se kulla kar ke daant ke paas ka khana saaf karein.',
        'Laung ko dard walay daant ke paas halka rakhein (chabayein nahi) ya cotton par diluted tel lagayein.',
      ],
      en: [
        'Rinse gently with warm salt water first to clear trapped food.',
        'Hold a whole clove softly against the sore gum/tooth (or dab diluted oil with cotton).',
      ],
    },
    howToTake: {
      ur: 'SIRF MUH KE ANDAR LAGANE KE LIYE (arzi aaram) — chhotay bachon ke liye nahi.',
      en: 'Topical adult relief only — keep away from young children.',
    },
    whenToTake: {
      ur: 'Jab tak dentist ke paas na pohunch sakein.',
      en: 'Temporary comfort until seen by a dentist.',
    },
    whatItDoes: {
      ur: 'Laung mein eugenol hota hai jo daant ke dard walay hissay ko qudrati taur par thoda sun (numb) kar ke arzi aaram deta hai.',
      en: 'Eugenol acts as a mild natural local anesthetic, temporarily dulling sharp toothache.',
    },
    safetyCaution: {
      ur: 'Pure clove oil zyada lagane se masooray jal saktay hain — hamesha coconut/olive oil mein halka mila kar lagayein.',
      en: 'Undiluted clove oil can burn gums — always dilute lightly in carrier oil.',
    },
    avoidIf: {
      ur: 'Gaal ya masooray par sujan, bukhar ya peep (abscess) ho to yeh sirf arzi hai — foran dentist se antibiotic/ilaj karwayein.',
      en: 'Facial swelling, fever, or gum pus requires prompt dental care.',
    },
    prepTime: '3 min',
    keywords: ['daant', 'tooth', 'toothache', 'laung', 'clove', 'masoora', 'gum', 'dental', 'dand'],
  },
  {
    id: 'desi-ear-warm-compress',
    code: 'D-20',
    title: { ur: 'Kaan Dard ke liye Bahar se Garam Sekai', en: 'Warm Outer Ear Compress (No Drops!)' },
    subtitle: { ur: 'Kaan mein halki dard ya sardi ki jakran', en: 'Safe soothing warmth for mild earache' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'eye_ear_dental',
    bestFor: { ur: 'Kaan ki halki dard, hawa lagna', en: 'Outer warmth relief for ear pressure or ache' },
    ingredients: {
      ur: [
        '1 saaf cotton rumaal',
        'Neem garam pani (bohat garam nahi)',
      ],
      en: [
        '1 clean soft washcloth',
        'Comfortably warm water (never hot)',
      ],
    },
    preparation: {
      ur: [
        'Rumaal ko neem garam pani mein bhigo kar achi tarah nichor lein (pani tapkay nahi).',
      ],
      en: [
        'Soak cloth in warm water and wring completely dry so no water drips into the ear.',
      ],
    },
    howToTake: {
      ur: 'SIRF KAAN KE BAHAR 10 minute rakhein. Kaan ke andar tel, lahsun, ya pani HARGIZ mat dalein!',
      en: 'Hold gently against the OUTER ear only for 10 minutes. NEVER pour oil or homemade drops inside the ear.',
    },
    whenToTake: {
      ur: 'Zaroorat par din mein 2–3 martaba.',
      en: '2–3 times daily as needed for comfort.',
    },
    whatItDoes: {
      ur: 'Halki bahri garmi kaan ke bahar ke pathon aur dabao ko naram karti hai — bina parde (eardrum) ko nuqsan pohunchaye.',
      en: 'Gentle external warmth relieves ear muscle tension safely without risking eardrum injury or infection.',
    },
    safetyCaution: {
      ur: 'AHEM: Kaan mein lahsun ka tel ya cotton bud (earbud) dalne se infection aur parda phatnay ka bara khatra hota hai!',
      en: 'CRITICAL: Never insert cotton swabs, hot garlic oil, or unprescribed drops inside an ear canal.',
    },
    avoidIf: {
      ur: 'Agar kaan se peep/pani/khoon nikalay ya bukhar ho to foran ENT / doctor dikhayein.',
      en: 'Seek prompt medical care for ear discharge, fever, hearing loss, or severe pain.',
    },
    prepTime: '2 min',
    keywords: ['kaan', 'kan', 'ear', 'earache', 'pain', 'dard', 'ear pain', 'child'],
  },
  {
    id: 'desi-eye-compress',
    code: 'D-21',
    title: { ur: 'Thaki Aankhon ke liye Saaf Thandi Patti', en: 'Clean Cool Compress for Tired Eyes' },
    subtitle: { ur: 'Mobile/screen thakan, kharish aur halka surkhpan', en: 'Screen strain, mild puffiness, and itchy eyes' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'eye_ear_dental',
    bestFor: { ur: 'Aankhon ki jalan, thakan, puffiness', en: 'Dry screen fatigue, allergy itch calming' },
    ingredients: {
      ur: [
        '2 saaf cotton pads ya saaf rumaal',
        'Saaf thanda peene wala pani (ya chilled ubla pani)',
      ],
      en: [
        '2 clean cotton pads or soft cloth',
        'Clean cool drinking water',
      ],
    },
    preparation: {
      ur: [
        'Haath pehle saboon se dhoyein. Rumaal ko thanday saaf pani mein bhigo kar nichor lein.',
      ],
      en: [
        'Wash hands thoroughly with soap. Dip clean cloth in cool clean water and wring gently.',
      ],
    },
    howToTake: {
      ur: 'Band palkon par 10 minute aaram se rakhein (20-20-20 rule: screen se har 20 min baad 20 second door dekhein).',
      en: 'Rest softly over closed eyelids for 10 minutes. Avoid rubbing itchy eyes.',
    },
    whenToTake: {
      ur: 'Dopehar ya raat ko screen/dhoop ke baad.',
      en: 'Midday or evening after screen work or outdoor dust exposure.',
    },
    whatItDoes: {
      ur: 'Thandi nami aankhon ki sujan aur kharish wali jalan ko foran aaram deti hai bina kisi khatarnak chemical ke.',
      en: 'Cooling moisture calms dilated surface blood vessels and allergy itch safely.',
    },
    safetyCaution: {
      ur: 'Aankh mein leemu, shahad ya gair-tasdeeq shuda arq-e-gulab HARGIZ na dalein — infection/cornea damage ho sakta hai!',
      en: 'Never drop lemon, honey, milk, or unsterile homemade rose water directly into eyes.',
    },
    avoidIf: {
      ur: 'Aankhon mein shadeed dard, dhundli nazar, peep (sticky yellow discharge) ya chot par foran eye specialist dikhayein.',
      en: 'Urgent ophthalmologist visit for eye pain, blurry vision, thick discharge, or trauma.',
    },
    prepTime: '3 min',
    keywords: ['aankh', 'eye', 'eyes', 'jalan', 'screen', 'dry eyes', 'puffiness', 'itchy'],
  },
  {
    id: 'desi-sitz-bath-piles',
    code: 'D-22',
    title: { ur: 'Bawasir (Piles) ke liye Neem Garam Sitz Bath', en: 'Warm Sitz Bath for Hemorrhoids (Bawasir)' },
    subtitle: { ur: 'Piles ki jalan, sujan aur dard mein mehfooz aaram', en: 'Gentle relief for hemorrhoid swelling and soreness' },
    audiences: ['men', 'women', 'elderly'],
    category: 'stomach',
    bestFor: { ur: 'Bawasir ka dard, sujan, delivery ke baad aaram', en: 'Piles discomfort, anal fissure soothing, postpartum' },
    ingredients: {
      ur: [
        'Saaf khula tub (shallow basin)',
        'Neem garam saaf pani (3–4 inch gehra)',
        'Sath mein: Ispaghol + dher saara pani aur sabziyan',
      ],
      en: [
        'Clean shallow sitz tub or basin',
        '3–4 inches of comfortably warm clean water',
        'Daily pair: high-fiber foods + plenty of water',
      ],
    },
    preparation: {
      ur: [
        'Tub ko achi tarah saaf kar ke neem garam pani bharein (hath se check karein, garam na ho).',
      ],
      en: [
        'Fill a clean shallow basin with warm (not hot) water.',
      ],
    },
    howToTake: {
      ur: 'Rozana 10 se 15 minute aaram se is pani mein baithein, phir naram toliye se halka thapthapa kar khushk karein.',
      en: 'Soak gently for 10–15 minutes after bowel movements, then pat dry softly with a clean towel.',
    },
    whenToTake: {
      ur: 'Din mein 2 martaba jab tak jalan/sujan kam na ho.',
      en: '1–2 times daily during flare-ups.',
    },
    whatItDoes: {
      ur: 'Neem garam pani us hissay mein khoon ki rawani behtar kar ke sujan, kharish aur pathon ke khinchao ko foran aaram deta hai.',
      en: 'Warm soaking relaxes tight sphincter muscles and boosts circulation, easing pain and swelling naturally.',
    },
    safetyCaution: {
      ur: 'Toilet par zyada zor (straining) aur lamba baithna band karein; mirch masala aur qabz se bachein.',
      en: 'Avoid straining or sitting long on the toilet; keep stools soft with water and fiber.',
    },
    avoidIf: {
      ur: 'Agar lagatar khoon aaye, shadeed dard ho, ya 40+ umar mein nayi bleeding ho to doctor se check-up zaroori hai.',
      en: 'Persistent rectal bleeding or severe pain always requires physician evaluation.',
    },
    prepTime: '5 min',
    keywords: ['bawasir', 'piles', 'hemorrhoids', 'fissure', 'qabz', 'jalan', 'bleeding'],
  },
  {
    id: 'desi-uti-hydration',
    code: 'D-23',
    title: { ur: 'Peshab ki Jalan mein Pani & Barley Water', en: 'Extra Hydration & Barley Water (Jau ka Pani)' },
    subtitle: { ur: 'Halki peshab ki jalan aur garmi ka qudrati sahara', en: 'Flushing support for mild urinary discomfort' },
    audiences: ['women', 'men', 'elderly'],
    category: 'urinary_infection',
    bestFor: { ur: 'Peshab ki garmi/jalan, dehydration', en: 'Hydration support during heat or mild irritation' },
    ingredients: {
      ur: [
        '2 khanay ke chamach saaf jau (barley)',
        '4 glass pani',
        'Thoda sa leemu ka ras (bina cheeni)',
      ],
      en: [
        '2 tablespoons washed pearl barley (jau)',
        '4 glasses water',
        'Optional: squeeze of fresh lemon',
      ],
    },
    preparation: {
      ur: [
        'Jau ko 4 glass pani mein 15 minute halki aanch par ubal kar chhan lein.',
        'Thanda hone par saara din ghont ghont piyein.',
      ],
      en: [
        'Simmer rinsed barley in 4 glasses of water for 15 minutes; strain and cool.',
      ],
    },
    howToTake: {
      ur: 'Din bhar mein 2–3 liter saaf pani aur jau ka pani piyein; peshab ko kabhi zyada der na rokein.',
      en: 'Drink generously throughout the day and avoid holding urine.',
    },
    whenToTake: {
      ur: 'Din bhar thoda thoda kar ke.',
      en: 'Sip steadily throughout daytime hours.',
    },
    whatItDoes: {
      ur: 'Zyada pani peshab ko patla kar ke masanay (bladder) se jalan aur bacteria bahar nikalne mein madad deta hai.',
      en: 'Higher fluid volume dilutes urine and helps flush the urinary tract naturally.',
    },
    safetyCaution: {
      ur: 'AHEM: Asli UTI (urinary infection) ka mukammal ilaj doctor ki sahi antibiotic se hota hai — jau ka pani sirf madad karta hai.',
      en: 'NOTE: Confirmed bacterial UTIs require prescribed antibiotics — hydration alone will not cure kidney infection.',
    },
    avoidIf: {
      ur: 'Agar bukhar, kamar/pichay ke side mein dard, qai, ya peshab mein khoon ho to FORAN doctor dikhayein.',
      en: 'Seek urgent care for fever, lower back/flank pain, vomiting, or blood in urine.',
    },
    prepTime: '18 min',
    keywords: ['uti', 'peshab', 'urine', 'jalan', 'burning', 'barley', 'jau', 'infection', 'women'],
  },
  {
    id: 'desi-yakhni-recovery',
    code: 'D-24',
    title: { ur: 'Desi Murgh / Sabzi ki Garam Yakhni', en: 'Warm Nourishing Broth (Yakhni / Soup)' },
    subtitle: { ur: 'Bukhar, flu ya bemaari ke baad kamzori mein tawanai', en: 'Post-fever recovery, hydration, and cold comfort' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'fever_cold',
    bestFor: { ur: 'Kamzori, bhook na lagna, nazla/flu', en: 'Weakness after illness, hydration, sore throat' },
    ingredients: {
      ur: [
        'Haddi wala chicken (ya mix sabziyan — gajar, matar)',
        '1 tukra adrak, 2 jawai lahsun, 1 chutki kali mirch',
        '3 cup pani, halka namak',
      ],
      en: [
        'Bone-in chicken (or carrots, peas, spinach for veg)',
        'Small piece ginger, 2 garlic cloves, pinch black pepper',
        '3 cups water, light salt',
      ],
    },
    preparation: {
      ur: [
        'Sab cheezein pani mein halki aanch par 35–40 minute pakayein, phir chhan kar garam piyein.',
      ],
      en: [
        'Simmer gently for 35–40 minutes until aromatic and rich; strain and serve warm.',
      ],
    },
    howToTake: {
      ur: '1 bowl ghoont ghoont piyein (namak halka rakhein agar BP ho).',
      en: 'Sip 1 warm bowl slowly (keep low-sodium for high blood pressure).',
    },
    whenToTake: {
      ur: 'Dopehar ya raat ke khaane ke waqt bukhar ya kamzori ke dauran.',
      en: 'Lunch or dinner during cold, flu, or illness recovery.',
    },
    whatItDoes: {
      ur: 'Aasan hazam protein, namkiyat aur garam bhaap band naak kholti hai aur jism ko jaldi sambhalti hai.',
      en: 'Provides hydrating electrolytes, easy-to-digest protein, and soothing steam for congestion.',
    },
    safetyCaution: {
      ur: 'High BP aur gurday ke mariz namak bilkul kam rakhein.',
      en: 'Keep salt minimal for hypertension or kidney disease.',
    },
    avoidIf: {
      ur: 'Dengue ya tez bukhar mein khoon ke platelets/hydration check rakhna zaroori hai.',
      en: 'Continue medical monitoring during suspected dengue or persistent fever.',
    },
    prepTime: '40 min',
    keywords: ['yakhni', 'soup', 'broth', 'kamzori', 'weakness', 'bukhar', 'flu', 'recovery', 'elderly', 'child'],
  },
  {
    id: 'desi-cut-first-aid',
    code: 'D-25',
    title: { ur: 'Chhoti Chot aur Katne par First Aid', en: 'Safe Home First Aid for Minor Cuts' },
    subtitle: { ur: 'Ghar mein kat jane ya chhil jane par sahi safai', en: 'Proper cleaning to prevent wound infection' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'first_aid',
    bestFor: { ur: 'Chhoti chot, raghar, kitchen cut', en: 'Superficial scrapes, small clean cuts' },
    ingredients: {
      ur: [
        'Saaf behta pani aur halka saboon',
        'Saaf gauze ya sterile bandage/plaster',
        'Antiseptic (jaise Pyodine/Chlorhexidine)',
      ],
      en: [
        'Clean running tap water and mild soap',
        'Sterile gauze or clean adhesive bandage',
        'Mild antiseptic (povidone-iodine or chlorhexidine)',
      ],
    },
    preparation: {
      ur: [
        'Sab se pehle apne haath dhoyein. Zakhm par saaf rumaal se halka dabao daal kar khoon rokein.',
      ],
      en: [
        'Wash your hands first. Apply gentle firm pressure with clean cloth to stop bleeding.',
      ],
    },
    howToTake: {
      ur: 'Zakhm ko 5 minute saaf behtay pani se dhoyein, halka antiseptic lagayein aur saaf patti bandhein. Haldi, mitti, ya gobar HARGIZ mat lagayein!',
      en: 'Rinse under running water for 5 minutes, dab gently dry, apply mild antiseptic and clean bandage. NEVER apply turmeric, soil, or ash to open wounds!',
    },
    whenToTake: {
      ur: 'Chot lagte hi foran aur rozana patti badalte waqt.',
      en: 'Immediately after injury and daily dressing changes.',
    },
    whatItDoes: {
      ur: 'Sahi safai mitti aur bacteria hata kar tetanus aur infection ka khatra bohat kam karti hai.',
      en: 'Proper mechanical rinsing washes away bacteria far more effectively than home powders.',
    },
    safetyCaution: {
      ur: 'Agar zang alood lohe (rusty nail) ya janwar ke kaatne se zakhm ho to TETANUS injection aur Rabies vaccine lazmi lagwayein!',
      en: 'Deep punctures, rusty metal, or animal bites require immediate Tetanus/Rabies medical protection.',
    },
    avoidIf: {
      ur: 'Khoon 10 min dabao se na ruke, zakhm gehra ho (stitches chahiye), ya laali/peep barh jaye to hospital jayein.',
      en: 'Seek emergency care for uncontrolled bleeding, gaping cuts, numbness, or spreading redness.',
    },
    prepTime: '5 min',
    keywords: ['cut', 'chot', 'zakhm', 'wound', 'bleeding', 'first aid', 'tetanus', 'scrape', 'child'],
  },
  {
    id: 'desi-bee-sting-bite',
    code: 'D-26',
    title: { ur: 'Machhar ya Makhi Kaatne par Thandi Sekai', en: 'Cool Compress & Paste for Minor Insect Bites' },
    subtitle: { ur: 'Machhar, chonti ya shehad ki makhi ka halka dard', en: 'Local calming for mosquito or simple bee stings' },
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'first_aid',
    bestFor: { ur: 'Kharish, chhoti sujan, jalan', en: 'Local itching, mild sting swelling' },
    ingredients: {
      ur: [
        'Saaf kapray mein lapeti barf (ice pack)',
        '1 chamach meetha soda (baking soda) + thoda pani (optional)',
      ],
      en: [
        'Ice wrapped in a clean cloth',
        'Optional: pinch of baking soda mixed with water into paste',
      ],
    },
    preparation: {
      ur: [
        'Agar makhi ka dank (stinger) dikhe to chapti cheez (credit card edge) se halka khorach kar nikaalein — noch kar nahi.',
      ],
      en: [
        'If a bee stinger remains, scrape it sideways gently with a flat card — avoid squeezing.',
      ],
    },
    howToTake: {
      ur: 'Saboon pani se dho kar 10 minute kapray mein lapeti barf rakhein (seedha barf jild par nahi).',
      en: 'Wash with soap and water, then apply cloth-wrapped ice for 10 minutes.',
    },
    whenToTake: {
      ur: 'Kaatne ke foran baad.',
      en: 'Immediately after the bite or sting.',
    },
    whatItDoes: {
      ur: 'Thandak sujan aur kharish ko foran rok deti hai aur dard ko sun karti hai.',
      en: 'Cold reduces histamine swelling and dulls sting discomfort quickly.',
    },
    safetyCaution: {
      ur: 'SAANP (snake), bichhu ya kuttay ke kaatne par yeh totka nahi — koi banda (tourniquet) ya cut mat lagayein, FORAN emergency hospital jayein!',
      en: 'For snake, scorpion, or dog bites: go straight to emergency hospital — never cut, suck, or tie tightly.',
    },
    avoidIf: {
      ur: 'Agar chehray/honton par sujan aaye, saans phoolay ya chakkar aayein (severe allergy) to foran 1122/emergency call karein.',
      en: 'Difficulty breathing, lip/face swelling, or dizziness after a sting is life-threatening anaphylaxis!',
    },
    prepTime: '3 min',
    keywords: ['bite', 'sting', 'bee', 'mosquito', 'machhar', 'makhi', 'first aid', 'sujan'],
  },
  {
    id: 'desi-migraine-rest',
    code: 'D-27',
    title: { ur: 'Migraine (Aadha Sar Dard) Dark Room Rest', en: 'Migraine Quiet Dark Room & Hydration Reset' },
    subtitle: { ur: 'Tez roshni, shor aur dhadakne walay sar dard mein aaram', en: 'Calming sensory relief during migraine attacks' },
    audiences: ['men', 'women', 'elderly'],
    category: 'mental_wellness',
    bestFor: { ur: 'Migraine, tez sar dard, matli', en: 'Throbbing headache, light sensitivity' },
    ingredients: {
      ur: [
        'Andhera aur khamosh kamra',
        'Thandi geeli patti (mathay ke liye)',
        '1–2 glass saaf pani',
      ],
      en: [
        'Quiet, darkened room',
        'Cool damp forehead cloth',
        '1–2 glasses fresh water',
      ],
    },
    preparation: {
      ur: [
        'Mobile, TV aur tez lights band karein. Parday gira dein aur mathe par thandi patti rakhein.',
      ],
      en: [
        'Switch off bright screens, draw curtains, and lie flat comfortably.',
      ],
    },
    howToTake: {
      ur: '1–2 glass pani piyein aur 30–60 minute gehri dheemi saans le kar aaram karein.',
      en: 'Drink water, rest eyes with cool cloth, and breathe slowly for 30–60 minutes.',
    },
    whenToTake: {
      ur: 'Migraine ki pehli nishani (halki roshni chubhna ya dard shuru) hotay hi.',
      en: 'At the very first sign of aura, light sensitivity, or throbbing.',
    },
    whatItDoes: {
      ur: 'Dimagh par roshni aur shor ka dabao hatnay se nerves jaldi shant hoti hain aur dawa ka asar bhi tez hota hai.',
      en: 'Lowering sensory triggers helps calm overactive trigeminal pain pathways rapidly.',
    },
    safetyCaution: {
      ur: 'Khaane mein bohat der (fasting), kam neend aur zyada chai/coffee chhorna aksar migraine trigger karta hai.',
      en: 'Track personal triggers such as skipped meals, dehydration, poor sleep, or excess caffeine.',
    },
    avoidIf: {
      ur: 'Achanak zindagi ka sab se tez sar dard (thunderclap), bolnay mein mushkil ya haath-pair sun hon to FORAN hospital jayein.',
      en: 'Seek emergency care for sudden severe headache, speech trouble, weakness, or stiff neck.',
    },
    prepTime: '2 min',
    keywords: ['migraine', 'sar dard', 'headache', 'roshni', 'stress', 'mental'],
  },
  {
    id: 'desi-breathing-stress',
    code: 'D-28',
    title: { ur: 'Ghabrahat & Stress ke liye 4-4-6 Saans Mashq', en: '4-4-6 Calming Breathing Technique' },
    subtitle: { ur: 'Dil ki tez dharkan, be-chaini aur zehni dabao', en: 'Immediate nervous system reset for anxiety & stress' },
    audiences: ['men', 'women', 'elderly', 'child'],
    category: 'mental_wellness',
    bestFor: { ur: 'Tension, ghabrahat, neend se pehle sukoon', en: 'Daily stress, racing thoughts, bedtime calm' },
    ingredients: {
      ur: [
        'Kisi pur-sukoon jagah seedhi kamar kar ke baith jayein',
        '1 glass pani',
      ],
      en: [
        'Quiet seated spot with relaxed shoulders',
        'Optional glass of cool water',
      ],
    },
    preparation: {
      ur: [
        'Kandhay dheelay chhor dein aur aankhein band kar lein.',
      ],
      en: [
        'Drop your shoulders away from ears and soften your jaw.',
      ],
    },
    howToTake: {
      ur: 'Naak se 4 second saans ANDAR lein → 4 second halka rokein → munh se 6 second mein aaram se BAHAR chhor dein. 5 se 8 baar dohrayein.',
      en: 'Inhale slowly through nose for 4s → pause gently for 4s → exhale steadily through mouth for 6s. Repeat 5–8 cycles.',
    },
    whenToTake: {
      ur: 'Jab bhi tension, ghabrahat ya raat ko be-chaini mehsoos ho.',
      en: 'Whenever stressed, overwhelmed, or winding down for sleep.',
    },
    whatItDoes: {
      ur: 'Lamba exhale jism ke parasympathetic (sukoon walay) nizam ko active kar ke stress hormones aur dharkan ko qudrati taur par dheema karta hai.',
      en: 'Extended exhales stimulate the vagus nerve, gently lowering heart rate and cortisol levels within minutes.',
    },
    safetyCaution: {
      ur: 'Agar ghabrahat ke sath seenay mein dabao, baazu dard ya saans bilkul na aaye to yeh stress nahi balkay dil/dama ho sakta hai — emergency jayein.',
      en: 'Chest pressure, arm pain, or true shortness of breath always requires urgent medical rule-out.',
    },
    avoidIf: {
      ur: 'Hafton tak udasi, ghabrahat ya khud ko nuqsan ke khayalat aayein to psychiatrist ya counselor se milna sehat ke liye zaroori hai.',
      en: 'Persistent depression, panic attacks, or hopelessness merit compassionate professional care.',
    },
    prepTime: '3 min',
    keywords: ['stress', 'anxiety', 'ghabrahat', 'tension', 'breathing', 'saans', 'mental', 'peace', 'sukoon'],
  },
];

