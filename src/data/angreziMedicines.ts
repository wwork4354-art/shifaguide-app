import { AngreziMedicine } from '../types/health';

export const ANGREZI_MEDICINES: AngreziMedicine[] = [
  {
    id: 'med-paracetamol',
    code: 'M-01',
    genericName: 'Paracetamol (Acetaminophen)',
    commonBrands: 'Panadol, Calpol, Tylenol, Febrol',
    medicineClass: { ur: 'Bukhar aur Dard ki Dawa (Analgesic / Antipyretic)', en: 'Pain Reliever & Fever Reducer' },
    form: { ur: 'Tablet (500mg) / Syrup (120mg/5ml, 250mg/5ml)', en: 'Tablet / Oral Suspension' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'fever_cold',
    whatItDoes: {
      ur: 'Bukhar ko utarti hai aur sar dard, daant dard, jism dard ya nazla ke dard ko aaram deti hai. Pait ko nuqsan nahi deti.',
      en: 'Lowers fever and relieves mild-to-moderate headache, body ache, toothache, or cold pain gently on the stomach.',
    },
    howToTake: {
      ur: 'Saaf pani ke glass ke sath sabut niglein. Bachon ko hamesha doctor ke bataye huay wazan (weight) ke mutabiq measuring spoon/dropper se syrup dein.',
      en: 'Swallow tablet whole with water. For children, always measure liquid suspension accurately by body weight — never use kitchen spoons.',
    },
    whenToTake: {
      ur: 'Khaane ke baad ya khaali pait dono tarah le saktay hain. Har do khuraakon ke darmiyan kam az kam 4 se 6 ghantay ka fasla lazmi rakhein.',
      en: 'May be taken with or without food. Space doses at least 4 to 6 hours apart when needed.',
    },
    adultDose: {
      ur: 'Aam taur par 500mg–1000mg (1 se 2 goli) har 6 ghantay baad zaroorat par. 24 ghantay mein 4000mg (8 goliyon) se ZIYADA hargiz nahi.',
      en: 'Typically 500mg–1000mg every 6 hours as needed. NEVER exceed 4,000mg in 24 hours.',
    },
    childDose: {
      ur: 'Wazan ke mutabiq (10–15 mg/kg per dose) har 6 ghantay baad. 3 mah se chhotay bachay ko bukhar ho to khud dawa na dein — foran doctor dikhayein.',
      en: 'Weight-based (10–15 mg/kg per dose) every 6 hours. Any fever in babies under 3 months requires immediate doctor evaluation.',
    },
    elderlyDose: {
      ur: 'Kam wazan (<50kg) ya jigar ki kamzori mein doctor se max daily dose kam karwa kar poochein.',
      en: 'Frail or low-body-weight seniors may require reduced maximum daily limits per physician guidance.',
    },
    sideEffects: {
      ur: 'Sahi miqdar mein side effects bohat kam hotay hain. Zyada miqdar se jigar (liver) ko shadeed nuqsan hota hai.',
      en: 'Very well tolerated at proper doses; overdose causes serious liver toxicity.',
    },
    warnings: {
      ur: 'Dengue ya tez bukhar mein bhi doctors pehle Paracetamol tajweez karte hain. 3 din se zyada bukhar rahay to doctor dikhayein.',
      en: 'Preferred fever medicine even when dengue is suspected. See a doctor if fever persists beyond 3 days.',
    },
    neverMixWith: {
      ur: 'Doosri flu/cold dawaiyan (jaise Panadol CF, Arinac waghera) jin mein pehle se Paracetamol ho — warna double dose ho jaye gi!',
      en: 'Any combo cold/flu remedy already containing Paracetamol/Acetaminophen (prevents accidental liver overdose).',
    },
    keywords: ['paracetamol', 'panadol', 'calpol', 'tylenol', 'bukhar', 'fever', 'sar dard', 'headache', 'pain', 'dard'],
  },
  {
    id: 'med-ors',
    code: 'M-02',
    genericName: 'ORS (Oral Rehydration Salts)',
    commonBrands: 'WHO ORS, Pedialyte, Hydralyte, Nimcol',
    medicineClass: { ur: 'Namkiyat aur Pani ki Kami Poori Karne Wala', en: 'WHO Standard Electrolyte Rehydration' },
    form: { ur: 'Sachet Powder / Ready Liquid', en: 'Powder Sachet / Ready Solution' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Dast (diarrhea), qai (vomiting) ya tez garmi mein jism se nikla hua pani, sodium aur potassium tezi se wapas la kar zindagi bachata hai.',
      en: 'Replaces critical water, sodium, potassium, and glucose lost through diarrhea, vomiting, or heat exhaustion.',
    },
    howToTake: {
      ur: 'Poora 1 bara sachet (20.5g) pooray 1 LITER saaf ublaa (thanda kiya hua) pani mein ghol lein. Apne andazay se aadha sachet ya kam pani hargiz na karein!',
      en: 'Dissolve one full standard sachet in EXACTLY 1 liter of clean boiled-and-cooled drinking water. Never mix extra strong or too diluted.',
    },
    whenToTake: {
      ur: 'Har patlay dast ya ulti ke baad thora thora ghoont kar ke lagatar piyein. Taiyar shuda pani 24 ghantay baad phenk dein.',
      en: 'Sip small frequent amounts after every loose stool or vomiting episode. Discard mixed solution after 24 hours.',
    },
    adultDose: {
      ur: 'Har loose motion ke baad 1–2 glass aaram se piyein.',
      en: '1–2 glasses after each loose stool alongside clear fluids.',
    },
    childDose: {
      ur: 'Chhotay bachon ko har 2–3 minute baad chamach se chhota ghoont dein (ek sath dene se ulti aa sakti hai).',
      en: 'Give small frequent spoonfuls every 2–3 minutes so the child keeps it down easily.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein garmi ya dast mein pani ki kami jaldi hoti hai — agar dil ya gurday ka marz ho to doctor se miqdar poochein.',
      en: 'Seniors dehydrate quickly; if managing severe heart failure or kidney disease, check exact volume with a doctor.',
    },
    sideEffects: {
      ur: 'Tezi se peene par halki matli aa sakti hai — is liye ghoont ghoont piyein.',
      en: 'Drinking too rapidly may trigger nausea; slow steady sips are best.',
    },
    warnings: {
      ur: 'Sachet par likha pani ka naap zaroor parhein (kuch chhotay sachets 200ml ya 500ml ke hotay hain!).',
      en: 'Always verify the exact water volume printed on your specific sachet (some mini sachets mix in 200ml or 500ml).',
    },
    neverMixWith: {
      ur: 'ORS ke andar apni taraf se extra cheeni, juice, ya doodh bilkul na milayein.',
      en: 'Do not add extra sugar, soft drinks, juice, or milk directly into prepared ORS.',
    },
    keywords: ['ors', 'nimcol', 'pedialyte', 'dast', 'diarrhea', 'dehydration', 'ulti', 'vomiting', 'garmi', 'heat'],
  },
  {
    id: 'med-ibuprofen',
    code: 'M-03',
    genericName: 'Ibuprofen',
    commonBrands: 'Brufen, Advil, Nurofen',
    medicineClass: { ur: 'Sozish, Dard aur Bukhar ki Dawa (NSAID)', en: 'Anti-Inflammatory Pain & Fever Reliever' },
    form: { ur: 'Tablet (200mg, 400mg) / Syrup (100mg/5ml)', en: 'Tablet / Oral Suspension' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'pain_joints',
    whatItDoes: {
      ur: 'Jism ki sozish, joron ka dard, daant ka dard, moch (sprain), periods ke maror aur tez bukhar ko kam karti hai.',
      en: 'Reduces inflammation, swelling, dental pain, muscle sprains, period cramps, arthritis pain, and fever.',
    },
    howToTake: {
      ur: 'HAMESHA kuch kha kar (khaane ke baad) ya doodh ke sath 1 glass pani se lein. Khaali pait lene se pait mein jalan/ulcer ho sakta hai.',
      en: 'ALWAYS take with or immediately after food/milk with a full glass of water to protect the stomach lining.',
    },
    whenToTake: {
      ur: 'Zaroorat par har 6 se 8 ghantay baad khaane ke baad. Kam se kam arsay ke liye istemal karein.',
      en: 'Every 6 to 8 hours after meals as needed, for the shortest effective duration.',
    },
    adultDose: {
      ur: '200mg se 400mg har 6–8 ghantay baad (aam taur par rozana max 1200mg bina doctor ke).',
      en: '200mg–400mg every 6–8 hours (do not exceed 1,200mg/day without medical supervision).',
    },
    childDose: {
      ur: '6 mah se chhotay bachon ko hargiz na dein. Baray bachon mein sirf doctor ke bataye wazan ke mutabiq.',
      en: 'Never for infants under 6 months or dehydrated children. Use weight-based guidance from a pediatrician.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein gurday aur pait par asar tez hota hai — doctor se poochay baghair lagatar na lein.',
      en: 'Higher risk of kidney strain, BP rise, and stomach bleeding in older adults — use lowest dose carefully.',
    },
    sideEffects: {
      ur: 'Pait mein jalan, tezaabiyat, matli; lagatar istemal se gurdon aur BP par asar.',
      en: 'Heartburn, upset stomach, nausea; prolonged use affects kidneys and blood pressure.',
    },
    warnings: {
      ur: 'KHAAS EHTIYAT: Agar Dengue ka shuba ho (tez bukhar + badan dard + aankhon ke peechay dard) to Brufen BILKUL NA lein — bleeding ka khatra!',
      en: 'CRITICAL WARNING: NEVER take Ibuprofen if dengue is suspected (bleeding risk). Avoid in late pregnancy, kidney disease, or ulcers.',
    },
    neverMixWith: {
      ur: 'Aspirin (Disprin), Diclofenac (Voltaren), ya Ponstan (Mefenamic Acid) ke sath ek waqt mein bilkul na lein.',
      en: 'Other NSAIDs (Aspirin, Diclofenac, Naproxen, Mefenamic Acid) — doubles ulcer and kidney risks.',
    },
    keywords: ['ibuprofen', 'brufen', 'advil', 'dard', 'pain', 'swelling', 'sozish', 'joint', 'toothache', 'period', 'dengue'],
  },
  {
    id: 'med-omeprazole',
    code: 'M-04',
    genericName: 'Omeprazole',
    commonBrands: 'Risek, Losec, Prilosec, Omez',
    medicineClass: { ur: 'Tezaabiyat aur Ulcer ki Dawa (PPI)', en: 'Proton Pump Inhibitor (Acid Reducer)' },
    form: { ur: 'Capsule (20mg, 40mg)', en: 'Delayed-Release Capsule' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Maiday (stomach) mein banne walay zaid tezaab ko kam karti hai; seenay ki jalan (heartburn), acidity aur ulcer ka ilaj karti hai.',
      en: 'Lowers stomach acid production for 24 hours, treating frequent acidity, GERD heartburn, and stomach ulcers.',
    },
    howToTake: {
      ur: 'Capsule ko sabut pani ke sath niglein — isay chabayein ya torrein nahi (warna dawa ka protective coating kharab ho jata hai).',
      en: 'Swallow capsule whole with water. Never crush or chew the delayed-release beads.',
    },
    whenToTake: {
      ur: 'SUBAH KHALI PAIT — nashtay se 30 se 60 minute pehle! Tab hi yeh dawa sahi asar karti hai.',
      en: 'FIRST THING IN THE MORNING on an empty stomach — 30 to 60 minutes before breakfast!',
    },
    adultDose: {
      ur: 'Aam taur par 20mg rozana 1 martaba (short course 1–2 haftay). Lambay arsay ke liye doctor dikhayein.',
      en: 'Typically 20mg once daily before breakfast for short courses (up to 14 days OTC).',
    },
    childDose: {
      ur: 'Bachon ko doctor ki tajweez ke baghair mat dein.',
      en: 'Only as explicitly prescribed by a pediatrician.',
    },
    elderlyDose: {
      ur: 'Mahino ya saalon tak lagatar lene se Vitamin B12 aur magnesium/calcium kam ho sakta hai — doctor se review karwayein.',
      en: 'Long-term unsupervised use can lower Vitamin B12, magnesium, and bone density — review periodically with a doctor.',
    },
    sideEffects: {
      ur: 'Halka sar dard, gas ya qabz/dast.',
      en: 'Occasional mild headache, gas, or mild change in bowel habits.',
    },
    warnings: {
      ur: 'Yeh foran jalan khatam nahi karti (asar mein 1–2 din lagtay hain). Fori jalan ke liye Antacid syrup (Gaviscon) alag hota hai.',
      en: 'Not for instant minute-by-minute relief — full effect builds over 1–3 days. See doctor if trouble swallowing or unexplained weight loss.',
    },
    neverMixWith: {
      ur: 'Clopidogrel (dil ki khoon patli karne wali dawa) lene walay patients Omeprazole bina doctor ke bilkul na lein!',
      en: 'Clopidogrel (blood thinner) — Omeprazole weakens Clopidogrel’s heart protection; ask your doctor for a safer alternative.',
    },
    keywords: ['omeprazole', 'risek', 'acidity', 'tezaabiyat', 'jalan', 'heartburn', 'gerd', 'ulcer', 'maida', 'stomach'],
  },
  {
    id: 'med-cetirizine',
    code: 'M-05',
    genericName: 'Cetirizine',
    commonBrands: 'Zyrtec, Rigix, Cetrine',
    medicineClass: { ur: 'Allergy ki Dawa (Antihistamine)', en: '2nd-Generation Antihistamine' },
    form: { ur: 'Tablet (10mg) / Syrup (5mg/5ml)', en: 'Tablet / Oral Syrup' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'fever_cold',
    whatItDoes: {
      ur: 'Cheenkein (sneezing), behti naak, aankhon ki kharish, gard/dhool ki allergy aur jild par surkh chhaapay (hives) ko aaram deti hai.',
      en: 'Relieves sneezing, runny nose, itchy watery eyes, dust/pollen allergies, and itchy skin hives.',
    },
    howToTake: {
      ur: 'Pani ke sath 1 goli niglein; syrup bachon ke liye measuring spoon se age/weight ke mutabiq.',
      en: 'Swallow 1 tablet with water; use age/weight-appropriate dosing for children’s syrup.',
    },
    whenToTake: {
      ur: 'Din mein 1 martaba — shaam ya raat ko lena behtar hai kyunkay is se halki neend aa sakti hai.',
      en: 'Once daily — preferably in the evening since it can cause mild drowsiness in some people.',
    },
    adultDose: {
      ur: '10mg rozana 1 goli.',
      en: '10mg once daily.',
    },
    childDose: {
      ur: '2 se 5 saal: doctor ke mashwaray se 2.5mg. 6+ saal: 5mg–10mg rozana.',
      en: 'Ages 2–5: typically 2.5mg with pediatric guidance; 6+: 5–10mg once daily.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein chakkar/neend aa sakti hai aur gurdon ki kamzori mein 5mg kafi ho sakti hai.',
      en: 'May cause drowsiness; reduced dose (5mg) recommended if kidney function is reduced.',
    },
    sideEffects: {
      ur: 'Halki ghunoodgi (neend), munh khushk hona.',
      en: 'Mild drowsiness, dry mouth, slight fatigue.',
    },
    warnings: {
      ur: 'Agar neend aa rahi ho to gaari (driving) ya heavy machine na chalayein.',
      en: 'Avoid driving or operating machinery if you feel drowsy.',
    },
    neverMixWith: {
      ur: 'Neend ki goliyan (sedatives) ya sharab (alcohol) ke sath lene se neend bohat gehri ho sakti hai.',
      en: 'Alcohol or strong sedatives/sleep aids.',
    },
    keywords: ['cetirizine', 'zyrtec', 'rigix', 'allergy', 'sneezing', 'cheenkein', 'kharish', 'hives', 'nazla'],
  },
  {
    id: 'med-loratadine',
    code: 'M-06',
    genericName: 'Loratadine',
    commonBrands: 'Claritin, Softin',
    medicineClass: { ur: 'Allergy ki Dawa (Non-Drowsy)', en: 'Non-Drowsy Antihistamine' },
    form: { ur: 'Tablet (10mg) / Syrup (5mg/5ml)', en: 'Tablet / Oral Syrup' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'fever_cold',
    whatItDoes: {
      ur: 'Allergy, cheenkon, naak behne aur jild ki kharish ka ilaj karti hai — bina neend laaye (din ke kaam ke liye behtareen).',
      en: 'Treats seasonal allergies, sneezing, and itchy hives with minimal to no drowsiness for daytime work.',
    },
    howToTake: {
      ur: '1 goli pani ke sath niglein.',
      en: 'Swallow 1 tablet whole with water.',
    },
    whenToTake: {
      ur: 'Subah (din mein 1 martaba), khaane ke sath ya baghair.',
      en: 'Once daily in the morning, with or without food.',
    },
    adultDose: {
      ur: '10mg rozana 1 martaba.',
      en: '10mg once daily.',
    },
    childDose: {
      ur: '2 se 5 saal: 5mg syrup; 6+ saal: 10mg (doctor se verify kar lein).',
      en: 'Ages 2–5: 5mg syrup; 6+: 10mg (confirm with pediatrician).',
    },
    elderlyDose: {
      ur: 'Jigar/gurday ke shadeed mariz har doosray din lein (doctor ki hidayat se).',
      en: 'Those with significant liver/kidney impairment often take every other day per physician advice.',
    },
    sideEffects: {
      ur: 'Kabhi kabhar halka sar dard ya thakan.',
      en: 'Occasionally mild headache or dry mouth.',
    },
    warnings: {
      ur: 'Agar saans lene mein dushwari ya chehray par sujan aaye (anaphylaxis) to allergy ki goli par waqt na zaya karein — emergency jayein!',
      en: 'Never rely on oral antihistamines for sudden breathing trouble or facial swelling — call emergency services.',
    },
    neverMixWith: {
      ur: 'Doosri allergy ki goli (jaise Cetirizine) ke sath ek din mein double na lein.',
      en: 'Duplicate antihistamines on the same day.',
    },
    keywords: ['loratadine', 'softin', 'claritin', 'allergy', 'non drowsy', 'sneezing', 'cheenkein'],
  },
  {
    id: 'med-antacid',
    code: 'M-07',
    genericName: 'Antacid (Aluminium / Magnesium / Alginate)',
    commonBrands: 'Gaviscon, Digene, Mucaine',
    medicineClass: { ur: 'Fori Tezaabiyat aur Jalan Relief', en: 'Fast-Acting Antacid Suspension' },
    form: { ur: 'Liquid Suspension / Chewable Tablet', en: 'Syrup / Chewable Tablet' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Mirch masala khanay ke baad honay wali seenay ki jalan (heartburn) aur tez tezaab ko chand minton mein thanda karti hai.',
      en: 'Neutralizes existing stomach acid within minutes to quickly calm heartburn and sour indigestion.',
    },
    howToTake: {
      ur: 'Bottle ko achi tarah hila kar 1 se 2 chamach (10–20ml) piyein. Agar tablet ho to poori tarah chaba kar khayein.',
      en: 'Shake liquid bottle well before pouring 10–20ml. Chew tablets thoroughly before swallowing.',
    },
    whenToTake: {
      ur: 'Khaana khanay ke 30–60 minute baad aur raat sone se pehle jab jalan mehsoos ho.',
      en: '30–60 minutes after meals and at bedtime when heartburn flares.',
    },
    adultDose: {
      ur: '10ml se 20ml zaroorat par (din mein 4 martaba se zyada na lein).',
      en: '10–20ml after meals as needed (max 4 doses/day).',
    },
    childDose: {
      ur: '12 saal se chhotay bachon ko doctor se pooch kar dein.',
      en: 'Consult a doctor for children under 12 years.',
    },
    elderlyDose: {
      ur: 'Gurday ke mariz aur High BP walay sodium/magnesium free option doctor se pochein.',
      en: 'Check sodium and magnesium content if managing kidney disease or high blood pressure.',
    },
    sideEffects: {
      ur: 'Halki qabz ya loose motion (ingredients ke mutabiq).',
      en: 'Mild chalky taste, occasional constipation or soft stools.',
    },
    warnings: {
      ur: 'Agar seenay ki jalan baayein baazu, jauray ya paseenay ke sath ho to yeh GAS NAHI balkay DIL (heart) ka masla ho sakta hai — FORAN hospital jayein!',
      en: 'Chest pain spreading to arm/jaw with sweating is NOT acidity — seek emergency cardiac care immediately!',
    },
    neverMixWith: {
      ur: 'Antibiotics, Iron, Thyroid (Thyroxine), ya BP ki dawaiyon ke sath ek hi waqt na lein — kam az kam 2 GHANTAY ka fasla rakhein!',
      en: 'Do not take within 2 hours of antibiotics, iron, thyroid pills, or heart medicines (blocks absorption).',
    },
    keywords: ['gaviscon', 'digene', 'mucaine', 'antacid', 'acidity', 'heartburn', 'jalan', 'seena', 'gas'],
  },
  {
    id: 'med-simethicone',
    code: 'M-08',
    genericName: 'Simethicone',
    commonBrands: 'Infacol (Drops), Lefoam, Gas-X',
    medicineClass: { ur: 'Gas ke Bulbule Torne Wali Dawa', en: 'Anti-Gas / Anti-Flatulent' },
    form: { ur: 'Infant Drops / Chewable Tablet', en: 'Oral Drops / Chewable Tablet' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Pait aur aanton mein phanse huay gas ke bubbles ko tor kar aasani se bahar nikaalti hai jis se maror aur phoolna kam hota hai.',
      en: 'Breaks up painful trapped gas bubbles inside the gut so they pass smoothly, easing bloating and infant colic pressure.',
    },
    howToTake: {
      ur: 'Tablets ko achi tarah chaba kar khayein; chhotay bachon (infants) ke drops dropper se dein.',
      en: 'Chew tablets thoroughly. For babies, measure exact drops using the provided dropper.',
    },
    whenToTake: {
      ur: 'Khaane (ya doodh pilane) ke baad aur raat sone se pehle.',
      en: 'After meals (or feeds) and before bedtime.',
    },
    adultDose: {
      ur: '40mg se 80mg zaroorat par (max 500mg/day).',
      en: '40mg–80mg after meals as needed (max 500mg/day).',
    },
    childDose: {
      ur: 'Infant colic mein doctor ke mashwaray se doodh se pehle ya baad makhsoos drops.',
      en: 'Safe for many infants per labeled dropper guide — confirm persistent crying/pain with a pediatrician.',
    },
    elderlyDose: {
      ur: 'Khoon mein jazb nahi hoti is liye bazurgon ke liye aam taur par bohat mehfooz hai.',
      en: 'Not absorbed into the bloodstream; generally very gentle and safe for seniors.',
    },
    sideEffects: {
      ur: 'Koi aam side effect nahi.',
      en: 'Virtually none reported at standard doses.',
    },
    warnings: {
      ur: 'Agar gas ke sath qabz, qai ya tez pait dard ho to doctor ko check karwayein.',
      en: 'Seek medical assessment if bloating accompanies vomiting, fever, or severe persistent pain.',
    },
    neverMixWith: {
      ur: 'Thyroid ki dawa (Levothyroxine) se 4 ghantay ka fasla rakhein.',
      en: 'Separate from thyroid medication (levothyroxine) by at least 4 hours.',
    },
    keywords: ['simethicone', 'infacol', 'gas', 'bloating', 'colic', 'bachay', 'pait phoolna', 'maror'],
  },
  {
    id: 'med-saline-nasal',
    code: 'M-09',
    genericName: 'Normal Saline Nasal Drops / Spray (0.9%)',
    commonBrands: 'Xynosine Saline, Nasoclean Saline, Sterimar',
    medicineClass: { ur: 'Drug-Free Naak Khulnay ke Qatray', en: 'Isotonic Saline Nasal Rinse' },
    form: { ur: 'Nasal Drops / Fine Mist Spray', en: 'Drops / Mist Spray' },
    accessType: 'OTC',
    audiences: ['child', 'men', 'women', 'elderly'],
    category: 'fever_cold',
    whatItDoes: {
      ur: 'Band naak aur jama khushk balgham ko bina kisi chemical ya side effect ke naram kar ke saaf karti hai.',
      en: 'Gently moistens dry nasal passages and loosens mucus safely with zero medicinal chemicals or rebound risk.',
    },
    howToTake: {
      ur: 'Har nathnay (nostril) mein 1–2 qatray ya spray dalein; bachon ki naak kuch seconds baad naram cotton se saaf karein.',
      en: 'Apply 1–2 drops or gentle spray per nostril; softly wipe or suction infant mucus after loosening.',
    },
    whenToTake: {
      ur: 'Doodh pilane se pehle aur raat sone se pehle — din mein jitni baar zaroorat ho.',
      en: 'Before infant feeding and before sleep — safe to use several times daily.',
    },
    adultDose: {
      ur: '2 spray har naak mein zaroorat ke mutabiq.',
      en: '1–2 sprays per nostril as often as needed.',
    },
    childDose: {
      ur: 'Naye paida huay bachon (newborns) ke liye bhi 1–2 qatray sab se mehfooz ilaj hai.',
      en: 'Safest first-line congestion relief even for newborns and infants.',
    },
    elderlyDose: {
      ur: 'Dry air aur sinus khushki mein behtareen; BP par koi asar nahi.',
      en: 'Ideal for seniors with dry nasal passages; zero blood pressure effect.',
    },
    sideEffects: {
      ur: 'Halki si gudgudi ya cheenk.',
      en: 'Occasional brief tickle or sneeze.',
    },
    warnings: {
      ur: 'Decongestant sprays (jaise Oxymetazoline) aur SAADA Saline mein farq yaad rakhein — decongestant spray 3–5 din se zyada na lagayein!',
      en: 'Ensure bottle says pure 0.9% Saline (isotonic). Medicated decongestant sprays must NOT be used over 3–5 days.',
    },
    neverMixWith: {
      ur: 'Ek hi dropper bottle doosray logon ke sath share na karein.',
      en: 'Never share nasal dropper tips between family members.',
    },
    keywords: ['saline', 'nasal', 'drops', 'spray', 'band naak', 'child', 'newborn', 'sinus', 'nazla'],
  },
  {
    id: 'med-zinc-child',
    code: 'M-10',
    genericName: 'Zinc Sulfate (Pediatric Diarrhea)',
    commonBrands: 'Zincat, Zincat OD',
    medicineClass: { ur: 'WHO Recommended Dast Recovery Supplement', en: 'Pediatric Diarrhea Recovery Mineral' },
    form: { ur: 'Oral Syrup / Dispersible Tablet', en: 'Syrup / Dispersible Tablet' },
    accessType: 'OTC',
    audiences: ['child'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Bachon ke dast ki muddat aur shiddat ko kam karta hai aur aglay 2–3 mah tak dobara dast se bachata hai (WHO standard).',
      en: 'Shortens diarrhea duration and severity in children and strengthens intestinal lining for months afterward.',
    },
    howToTake: {
      ur: 'ORS ke sath chalayein. Tablet ko chamach saaf pani ya maa ke doodh mein ghol kar pilayein.',
      en: 'Use alongside ORS. Dissolve dispersible tablet in a spoon of clean water or breast milk.',
    },
    whenToTake: {
      ur: 'Rozana 1 martaba POORAY 10 se 14 din tak — chahe dast 2 din mein ruk jayein phir bhi course mukammal karein.',
      en: 'Once daily for a FULL 10 to 14 days — finish the course even after loose motions stop.',
    },
    adultDose: {
      ur: 'Bara logon ko sirf doctor ki kami tashkhees (deficiency) par.',
      en: 'Adults should take zinc only if clinically advised.',
    },
    childDose: {
      ur: '6 mah se kam: 10mg rozana. 6 mah se 5 saal: 20mg rozana (doctor/pharmacist se bottle strength lazmi verify karein).',
      en: 'Under 6 months: 10mg elemental zinc/day. Ages 6m–5y: 20mg/day (verify syrup strength with pharmacist/doctor).',
    },
    elderlyDose: {
      ur: 'Sirf deficiency test par.',
      en: 'Only upon confirmed deficiency.',
    },
    sideEffects: {
      ur: 'Khaali pait lene par kabhi kabhar halki matli/ulti.',
      en: 'Mild metallic taste or occasional nausea on an empty stomach.',
    },
    warnings: {
      ur: 'Sath mein ORS dena LAZMI hai — Zinc akela pani ki kami poori nahi karta.',
      en: 'Zinc works together with ORS and continued feeding — it does not replace fluids.',
    },
    neverMixWith: {
      ur: 'Iron ya Calcium ke sath ek hi waqt dene se asar kam hota hai.',
      en: 'Separate from iron or calcium supplements by 2 hours.',
    },
    keywords: ['zinc', 'zincat', 'bachay', 'child', 'dast', 'diarrhea', 'loose motion'],
  },
  {
    id: 'med-loperamide',
    code: 'M-11',
    genericName: 'Loperamide',
    commonBrands: 'Imodium',
    medicineClass: { ur: 'Dast Rokne Wali Dawa (Adults)', en: 'Anti-Motility Diarrhea Medicine' },
    form: { ur: 'Capsule (2mg)', en: 'Capsule' },
    accessType: 'OTC',
    audiences: ['men', 'women'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Aanton ki tez harkat ko dheema kar ke safar ya achanak pani jaise dast ko arzi taur par rokti hai.',
      en: 'Slows overactive bowel movement to control sudden watery diarrhea in healthy adults.',
    },
    howToTake: {
      ur: 'Pani ke sath niglein — sath mein ORS peena lazmi jaari rakhein.',
      en: 'Swallow with water while continuing adequate oral rehydration fluids.',
    },
    whenToTake: {
      ur: 'Pehle 2 capsules (4mg) aik sath, phir har loose motion ke baad 1 capsule (24 ghantay mein 8 capsules / 16mg se zyada nahi).',
      en: 'Start with 4mg, then 2mg after each loose stool (max 8–16mg per package instructions in 24 hrs).',
    },
    adultDose: {
      ur: 'Sirf adults ke liye aur zyada se zyada 48 ghantay tak.',
      en: 'Adults only; discontinue and see a doctor if diarrhea continues past 48 hours.',
    },
    childDose: {
      ur: 'CHHOTAY BACHON KO HARGIZ NA DEIN (12 saal se kam umar mein bina doctor ke khatarnak hai!).',
      en: 'STRICTLY NOT for infants or young children without explicit specialist supervision.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein qabz aur dehydration ka khatra hota hai — ihtiyat se.',
      en: 'Use cautiously in older adults to prevent severe constipation or masked infection.',
    },
    sideEffects: {
      ur: 'Qabz, pait mein bharipan, chakkar.',
      en: 'Constipation, bloating, mild dizziness.',
    },
    warnings: {
      ur: 'Agar dast ke sath BUKHAR ho ya stool mein KHOON/peep (mucus) ho to Imodium BILKUL NA lein — warna bacteria andar phans jayein ge!',
      en: 'NEVER take if you have fever, severe abdominal pain, or bloody/mucus stools (traps harmful infection inside).',
    },
    neverMixWith: {
      ur: 'Had se zyada miqdar dil ki dharkan (heart rhythm) ko khatarnak asar daalti hai.',
      en: 'Never exceed labeled dosage (serious cardiac arrhythmia risk in overdose).',
    },
    keywords: ['loperamide', 'imodium', 'dast', 'diarrhea', 'loose motion', 'safar'],
  },
  {
    id: 'med-mefenamic',
    code: 'M-12',
    genericName: 'Mefenamic Acid',
    commonBrands: 'Ponstan, Ponstan Forte',
    medicineClass: { ur: 'Periods Dard aur Sozish ki Dawa (NSAID)', en: 'Anti-Inflammatory Cramp & Pain Reliever' },
    form: { ur: 'Tablet (250mg, 500mg)', en: 'Tablet' },
    accessType: 'OTC',
    audiences: ['women', 'men'],
    category: 'pain_joints',
    whatItDoes: {
      ur: 'Khawateen ke periods (mahwari) ke shadeed maror, heavy flow aur daant/badan ke dard mein bohat asardar hai.',
      en: 'Specifically targets prostaglandins that cause menstrual cramps, helping reduce both pain and heavy period flow.',
    },
    howToTake: {
      ur: 'HAMESHA khaana khanay ke dauran ya foran baad 1 glass pani se lein.',
      en: 'ALWAYS take with or immediately after a meal with water.',
    },
    whenToTake: {
      ur: 'Periods ke pehle 2–3 din, har 8 ghantay baad zaroorat par (khaane ke baad).',
      en: 'Every 8 hours during the first 2–3 days of pain, after food.',
    },
    adultDose: {
      ur: 'Aam taur par 500mg (ya 250mg) din mein 3 martaba — 5–7 din se zyada lagatar nahi.',
      en: 'Typically 250mg–500mg up to 3 times daily with meals for short-term relief.',
    },
    childDose: {
      ur: '14 saal se kam bachon mein aam taur par nahi di jati.',
      en: 'Not generally recommended under 14 years without pediatric advice.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein pait aur gurdon ke liye sakht hai — Paracetamol behtar mutabadil hai.',
      en: 'Avoid routine use in seniors due to higher GI bleeding and kidney risks.',
    },
    sideEffects: {
      ur: 'Pait mein jalan, tezaabiyat, kabhi kabhar loose motion.',
      en: 'Stomach upset, heartburn, occasional loose stools.',
    },
    warnings: {
      ur: 'Dengue ke bukhar, stomach ulcer, asthma flare, gurday ki bemari ya late pregnancy mein BILKUL NA lein.',
      en: 'Strictly avoid in suspected dengue, stomach ulcers, kidney disease, or third-trimester pregnancy.',
    },
    neverMixWith: {
      ur: 'Brufen (Ibuprofen), Disprin (Aspirin), ya Voltaren ke sath ek waqt na lein.',
      en: 'Other NSAIDs (Ibuprofen, Aspirin, Diclofenac, Naproxen).',
    },
    keywords: ['ponstan', 'mefenamic', 'women', 'khawateen', 'period', 'mahwari', 'cramp', 'dard', 'toothache'],
  },
  {
    id: 'med-calcium-d3',
    code: 'M-13',
    genericName: 'Calcium + Vitamin D3',
    commonBrands: 'Cac-1000 Plus, Shelcal, Caltrate',
    medicineClass: { ur: 'Haddiyon ki Mazbooti Supplement', en: 'Bone Health Mineral & Vitamin' },
    form: { ur: 'Effervescent / Chewable / Film Tablet', en: 'Tablet / Effervescent' },
    accessType: 'OTC',
    audiences: ['women', 'elderly', 'men'],
    category: 'pain_joints',
    whatItDoes: {
      ur: 'Haddiyon aur daanton ko mazboot banati hai; khawateen (40+ / pregnancy) aur bazurgon mein haddiyon ki kamzori (osteoporosis) se bachati hai.',
      en: 'Supports bone mineral density, muscle function, and teeth — crucial for older adults, postmenopausal women, and Vitamin D deficiency.',
    },
    howToTake: {
      ur: 'Calcium Carbonate hamesha khaane ke sath ya foran baad lein taakay sahi jazb ho.',
      en: 'Take calcium carbonate with or right after a meal for optimal absorption.',
    },
    whenToTake: {
      ur: 'Din mein 1 martaba nashtay ya dopehar ke khaane ke baad. (Agar Iron ki goli le rahay hon to dono mein 2 ghantay ka fasla lazmi rakhein).',
      en: 'Once daily with breakfast or lunch (at least 2 hours apart from iron tablets).',
    },
    adultDose: {
      ur: 'Aam taur par 500mg–600mg Calcium + 400–800 IU Vit D3 daily (lab test ke mutabiq doctor dose tay karta hai).',
      en: 'Typically 500mg–600mg elemental calcium with Vitamin D3 daily; personalize with lab Vitamin D levels.',
    },
    childDose: {
      ur: 'Bachon mein doctor ki tashkhees ke mutabiq syrup.',
      en: 'Only per pediatrician-recommended dose.',
    },
    elderlyDose: {
      ur: 'Sath mein rozana 15 min subah ki dhoop aur halka walk behtareen madad karta hai.',
      en: 'Pair with safe sunlight and light weight-bearing walks for bone strength.',
    },
    sideEffects: {
      ur: 'Kabhi kabhar halki qabz ya gas — pani zyada piyein.',
      en: 'Occasional mild constipation or bloating; drink enough water.',
    },
    warnings: {
      ur: 'Jin logon ko gurday ki pathri (kidney stones) ki tareekh ho woh doctor se pooch kar lein. Effervescent tablets (Cac-1000) mein namak (sodium) ho sakta hai — High BP walay check karein.',
      en: 'Check with a doctor if you have kidney stones. Note sodium content in fizzy effervescent tablets if managing high BP.',
    },
    neverMixWith: {
      ur: 'Iron, Thyroid (Thyroxine) ya kuch antibiotics ke sath ek hi waqt mat niglein — 2 se 4 ghantay alag rakhein.',
      en: 'Iron supplements, thyroid medication (levothyroxine), and tetracycline/fluoroquinolone antibiotics.',
    },
    keywords: ['calcium', 'vitamin d', 'cac 1000', 'haddi', 'bone', 'women', 'elderly', 'bazurg', 'jor'],
  },
  {
    id: 'med-iron',
    code: 'M-14',
    genericName: 'Iron (Ferrous Sulfate / Fumarate)',
    commonBrands: 'Fefol, Iberet, Sangobion',
    medicineClass: { ur: 'Khoon ki Kami (Anemia) ki Dawa', en: 'Iron Deficiency Supplement' },
    form: { ur: 'Tablet / Capsule / Syrup', en: 'Tablet / Liquid' },
    accessType: 'OTC',
    audiences: ['women', 'elderly', 'men'],
    category: 'energy_sleep',
    whatItDoes: {
      ur: 'Tashkhees shuda khoon ki kami (iron deficiency anemia), thakan, saans phoolna aur chakkar ka ilaj karti hai.',
      en: 'Rebuilds hemoglobin and iron stores in confirmed iron-deficiency anemia, relieving fatigue and breathlessness.',
    },
    howToTake: {
      ur: 'Behtareen jazb honay ke liye Vitamin C (jaise leemu pani ya malta) ke sath lein. Agar pait kharab ho to halkay khaane ke baad lein.',
      en: 'Best absorbed with Vitamin C (lemon/orange water). If it upsets your stomach, take with a light non-dairy snack.',
    },
    whenToTake: {
      ur: 'Subah ya dopehar — CHAI (tea), coffee, aur DOODH se kam az kam 2 GHANTAY door rakhein!',
      en: 'Daily or alternate days — strictly 2 hours away from CHAI/tea, coffee, milk, or calcium!',
    },
    adultDose: {
      ur: 'Pehle CBC / Ferritin blood test karwa kar doctor se dose tay karwayein — bina kami ke iron lena nuqsan deta hai.',
      en: 'Confirm low iron/ferritin with a blood test first; excess unprescribed iron can harm the liver.',
    },
    childDose: {
      ur: 'BACHON KI POHONCH SE DOOR RAKHEIN! Iron ki goliyan bachon ke liye overdose hone par jaan-lewa ho sakti hain.',
      en: 'KEEP STRICTLY OUT OF CHILDREN’S REACH — accidental pediatric iron overdose is a medical emergency.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein khoon ki kami ki asal wajah (pait/aant) doctor se zaroor check karwayein.',
      en: 'Always investigate underlying cause of new anemia in older adults with a physician.',
    },
    sideEffects: {
      ur: 'Stool (pakhana) ka rang kaala/dark green hona bilkul normal hai; halki qabz ya matli.',
      en: 'Dark green/black stool is harmless and expected; mild constipation or nausea may occur.',
    },
    warnings: {
      ur: 'Thalassemia minor walon ko andhadhund iron nahi dena chahiye — hamesha doctor se blood report dikhayein.',
      en: 'Do not self-supplement with iron if you have Thalassemia trait without specialist confirmation.',
    },
    neverMixWith: {
      ur: 'Chai, doodh, calcium pills, ya antacids ke sath ek waqt na lein — iron ka asar khatam ho jata hai.',
      en: 'Tea/chai, coffee, dairy, calcium tablets, and antacids.',
    },
    keywords: ['iron', 'fefol', 'iberet', 'khoon ki kami', 'anemia', 'women', 'khawateen', 'thakan', 'kamzori'],
  },
  {
    id: 'med-folic-acid',
    code: 'M-15',
    genericName: 'Folic Acid (Vitamin B9)',
    commonBrands: 'Folic Acid 5mg / 400mcg, Folate',
    medicineClass: { ur: 'Hamal aur Khoon Support Vitamin', en: 'Essential Prenatal & Red Blood Cell Vitamin' },
    form: { ur: 'Tablet (400mcg / 5mg)', en: 'Oral Tablet' },
    accessType: 'OTC',
    audiences: ['women'],
    category: 'energy_sleep',
    whatItDoes: {
      ur: 'Hamal (pregnancy) se pehle aur dauran paida honay walay bachay ke dimagh aur reerh ki haddi (neural tube) ki hifazat karti hai aur khoon banati hai.',
      en: 'Prevents neural tube birth defects during early pregnancy and supports healthy red blood cell production.',
    },
    howToTake: {
      ur: '1 chhoti goli pani ke sath niglein.',
      en: 'Swallow tablet whole with water.',
    },
    whenToTake: {
      ur: 'Rozana subah ek hi waqt — khaane ke sath ya baghair.',
      en: 'Once daily at the same time, with or without food.',
    },
    adultDose: {
      ur: 'Aam taur par 400mcg daily (kuch high-risk cases mein doctor 5mg likhta hai).',
      en: 'Standard prenatal prevention is 400mcg daily; higher doses (5mg) only when doctor prescribes.',
    },
    childDose: {
      ur: 'Sirf doctor ki hidayat par.',
      en: 'Only as prescribed by a pediatrician.',
    },
    elderlyDose: {
      ur: 'Vitamin B12 test ke sath doctor ki tajweez se.',
      en: 'Check Vitamin B12 alongside folate if treating anemia in seniors.',
    },
    sideEffects: {
      ur: 'Aam taur par koi side effect nahi.',
      en: 'Generally free of noticeable side effects.',
    },
    warnings: {
      ur: 'Agar Vitamin B12 ki kami ho to sirf high-dose folic acid lene se B12 ki kami chhup sakti hai.',
      en: 'Do not use high-dose (5mg) indefinitely without checking Vitamin B12 status.',
    },
    neverMixWith: {
      ur: 'Koi khas interaction nahi — phir bhi pregnancy mein koi bhi dawa gynecologist se share karein.',
      en: 'Confirm all prenatal vitamins with your gynecologist.',
    },
    keywords: ['folic acid', 'pregnancy', 'hamal', 'women', 'khawateen', 'vitamin b9', 'anemia'],
  },
  {
    id: 'med-cough-syrup-note',
    code: 'M-16',
    genericName: 'Dextromethorphan (Dry) / Guaifenesin (Wet)',
    commonBrands: 'Dry: Benylin DM · Wet: Robitussin / Pulmonol type',
    medicineClass: { ur: 'Khansi ka Syrup (Sahi Intikhab Zaroori)', en: 'Targeted Cough Suppressant vs Expectorant' },
    form: { ur: 'Oral Syrup', en: 'Liquid Syrup' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'cough_throat',
    whatItDoes: {
      ur: 'Dextromethorphan (DM) sirf KHUSHK khansi ko rokta hai. Guaifenesin BALGHAM wali khansi mein balgham patla kar ke bahar nikalta hai.',
      en: 'Dextromethorphan calms dry hacking coughs; Guaifenesin thins wet mucus so you can clear chest phlegm effectively.',
    },
    howToTake: {
      ur: 'Measuring cup se sahi naap lein. Balgham wali khansi (Guaifenesin) ke sath dher saara pani piyein.',
      en: 'Measure strictly with the dosing cup. Drink plenty of water when taking Guaifenesin.',
    },
    whenToTake: {
      ur: 'Label ke mutabiq har 6–8 ghantay baad zaroorat par (khaaskr raat ko sone se pehle).',
      en: 'Every 6–8 hours as directed on bottle label when cough disrupts rest.',
    },
    adultDose: {
      ur: 'Sirf apni khansi ki qism dekh kar lein — balgham wali khansi mein rokne wala syrup (DM) na lein!',
      en: 'Match syrup strictly to cough type: do NOT suppress productive wet coughs with dry-cough blockers.',
    },
    childDose: {
      ur: '4 se 6 saal se chhotay bachon ko khansi ke OTC syrups HARGIZ na dein (unhein shahad — 1+ saal — aur saline drops dein).',
      en: 'Pediatric guidelines advise AGAINST OTC cough/cold syrups in children under 4–6 years (use saline drops and honey if 1+).',
    },
    elderlyDose: {
      ur: 'High BP aur dil ke mariz "PE / Pseudoephedrine / D" walay syrups se parhez karein!',
      en: 'Seniors with high BP or heart issues must avoid syrups marked "D", "PE", or containing decongestants.',
    },
    sideEffects: {
      ur: 'Halki neend ya chakkar (DM se), halki matli.',
      en: 'Mild drowsiness or dizziness (with suppressants); mild stomach upset.',
    },
    warnings: {
      ur: 'Agar khansi 2 haftay se zyada ho, khoon aaye, ya saans phoolay to TB/Asthma/Pneumonia check karwanay ke liye FORAN doctor dikhayein.',
      en: 'See a doctor immediately for cough lasting >2 weeks, coughing up blood, fever, or shortness of breath.',
    },
    neverMixWith: {
      ur: 'Antidepressants (SSRIs/MAOIs) lene walay patients Dextromethorphan bina doctor ke bilkul na lein.',
      en: 'Prescription antidepressants (risk of serotonin reaction with Dextromethorphan).',
    },
    keywords: ['khansi', 'cough', 'syrup', 'balgham', 'dry cough', 'dextromethorphan', 'guaifenesin', 'benylin'],
  },
  {
    id: 'med-amlodipine',
    code: 'M-17',
    genericName: 'Amlodipine (Doctor ki Parchi Zaroori)',
    commonBrands: 'Norvasc, Sofvasc, Amlokind',
    medicineClass: { ur: 'High Blood Pressure ki Dawa (Rx Only)', en: 'Prescription Calcium Channel Blocker' },
    form: { ur: 'Tablet (5mg, 10mg)', en: 'Oral Tablet' },
    accessType: 'Rx',
    audiences: ['elderly', 'men', 'women'],
    category: 'chronic_care',
    whatItDoes: {
      ur: 'Khoon ki naaliyon ko khula aur naram kar ke High Blood Pressure ko control karti hai jis se falij (stroke) aur heart attack ka khatra kam hota hai.',
      en: 'Relaxes blood vessels to lower high blood pressure steadily over 24 hours, reducing stroke and heart attack risk.',
    },
    howToTake: {
      ur: 'SIRF doctor ki tajweez se 1 goli rozana pani ke sath niglein. Sir dard ya aaram mehsoos hone par dawa KHUD band na karein!',
      en: 'Prescription only. Swallow 1 tablet with water daily. NEVER stop abruptly just because BP feels normal.',
    },
    whenToTake: {
      ur: 'Rozana ek hi muqarrar waqt par (subah ya shaam — khaane ke sath ya baghair).',
      en: 'Same time every day, with or without meals.',
    },
    adultDose: {
      ur: 'Doctor aam taur par 5mg rozana se shuru kar ke BP check kar ke adjust karta hai.',
      en: 'Strictly doctor-titrated (typically initiated at 2.5mg–5mg once daily).',
    },
    childDose: {
      ur: 'Sirf specialist doctor ki nigrani mein.',
      en: 'Specialist supervision only.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein aam taur par 2.5mg se shuru kiya jata hai aur pairon ki halki sujan check rakhi jati hai.',
      en: 'Often started at a lower 2.5mg dose; monitor ankles for mild swelling.',
    },
    sideEffects: {
      ur: 'Taknon/pairon par halki sujan, halka sar dard ya chehray par garmi.',
      en: 'Mild ankle swelling, slight headache, or warm flushing.',
    },
    warnings: {
      ur: 'BP "khamosh qatil" hai — desi totke (jaise lahsun/neem) BP ki dawa ki jagah nahi le saktay. Regular BP chart banayein.',
      en: 'High BP is often silent — home remedies cannot replace prescribed BP medicine. Track home readings regularly.',
    },
    neverMixWith: {
      ur: 'Grapefruit (chakotra) ka juice zyada peene se dawa ka asar bohat tez barh sakta hai.',
      en: 'Large amounts of grapefruit juice; check interactions with simvastatin or other heart drugs.',
    },
    keywords: ['amlodipine', 'norvasc', 'sofvasc', 'bp', 'blood pressure', 'high bp', 'elderly', 'bazurg', 'heart'],
  },
  {
    id: 'med-metformin',
    code: 'M-18',
    genericName: 'Metformin (Doctor ki Parchi Zaroori)',
    commonBrands: 'Glucophage, Neodipar',
    medicineClass: { ur: 'Type 2 Sugar ki Buniyadi Dawa (Rx Only)', en: 'Prescription Blood Sugar Control' },
    form: { ur: 'Tablet / XR Extended-Release (500mg, 850mg, 1000mg)', en: 'Tablet / Extended-Release' },
    accessType: 'Rx',
    audiences: ['elderly', 'men', 'women'],
    category: 'chronic_care',
    whatItDoes: {
      ur: 'Type 2 diabetes mein khoon ki sugar (glucose) ko mehfooz tarike se control karti hai aur jism ko insulin istemal karne mein madad deti hai.',
      en: 'First-line Type 2 diabetes medicine that reduces excess glucose release from the liver and improves insulin sensitivity.',
    },
    howToTake: {
      ur: 'HAMESHA khaane ke sath ya foran baad niglein taakay pait kharab, gas ya matli na ho.',
      en: 'ALWAYS take with or immediately after meals to minimize stomach upset or loose stools.',
    },
    whenToTake: {
      ur: 'Doctor ki hidayat ke mutabiq din mein 1 ya 2 martaba khaane ke sath (XR goli aksar raat ke khaane ke sath).',
      en: 'Once or twice daily strictly with meals as prescribed (Extended-Release usually with dinner).',
    },
    adultDose: {
      ur: 'Doctor HbA1c aur gurday ki report (creatinine/eGFR) dekh kar dose tay karta hai.',
      en: 'Strictly individualized by physician based on HbA1c and kidney function (eGFR).',
    },
    childDose: {
      ur: 'Sirf specialist doctor ki nigrani mein.',
      en: 'Specialist supervision only.',
    },
    elderlyDose: {
      ur: 'Har 6–12 mah baad gurdon (kidney) aur Vitamin B12 ka test karwana zaroori hai.',
      en: 'Routine kidney function and Vitamin B12 monitoring is essential in older patients.',
    },
    sideEffects: {
      ur: 'Shuru ke dino mein halki matli, gas ya pait kharab (khaane ke sath lene se kam ho jata hai).',
      en: 'Initial metallic taste, mild nausea, or loose stools (usually eases when taken with food).',
    },
    warnings: {
      ur: 'Shadeed dast/qai se pani ki kami ya CT scan (contrast dye) se pehle doctor ko batana zaroori hai.',
      en: 'Pause and call doctor during severe dehydrating illness or before iodinated contrast imaging.',
    },
    neverMixWith: {
      ur: 'Andhadhund "desi sugar powder" bina doctor ko bataye sath na lein (sugar achanak dangerously kam ho sakti hai).',
      en: 'Unverified herbal sugar powders or excessive alcohol (risk of low sugar or lactic acidosis).',
    },
    keywords: ['metformin', 'glucophage', 'sugar', 'diabetes', 'elderly', 'bazurg', 'chronic'],
  },
  {
    id: 'med-clotrimazole',
    code: 'M-19',
    genericName: 'Clotrimazole 1% Cream (Anti-Fungal)',
    commonBrands: 'Canesten, Clozole, Fungin',
    medicineClass: { ur: 'Fungal Infection / Daad-Khaaj Cream', en: 'Topical Antifungal Cream' },
    form: { ur: 'Cream (1%)', en: 'Topical Cream' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'skin_hair',
    whatItDoes: {
      ur: 'Daad (ringworm), jild ki fungal kharish, pasinay ki jagah (groin/underarms) ki surkh fungal infection aur paon ki kharish (athlete’s foot) khatam karti hai.',
      en: 'Kills skin fungi causing ringworm (daad), jock itch, underarm fungal rash, and athlete’s foot.',
    },
    howToTake: {
      ur: 'Mutasira jagah ko pehle saboon pani se dho kar BILKUL KHUSHK karein, phir patli tah (thin layer) cream ki lagayein aur haath dho lein.',
      en: 'Wash and thoroughly DRY the skin area first, apply a thin layer, and wash hands afterward.',
    },
    whenToTake: {
      ur: 'Subah aur raat (din mein 2 martaba) — nishaan khatam hone ke baad bhi 7 din aur lagayein taakay fungus dobara na aaye!',
      en: 'Twice daily — continue for 7 extra days AFTER the rash fades so fungus does not return!',
    },
    adultDose: {
      ur: 'Halki patli tah rozana 2 martaba (aam taur par 2 se 4 haftay).',
      en: 'Thin layer twice daily for 2–4 weeks depending on site.',
    },
    childDose: {
      ur: 'Diaper rash fungal ho to doctor se tasdeeq ke baad patli tah.',
      en: 'Safe for fungal diaper rash when confirmed by a pediatrician.',
    },
    elderlyDose: {
      ur: 'Naram jild walay bazurgon aur sugar ke marizon mein paon ki ungliyon ke beech khushk rakhna zaroori hai.',
      en: 'Keep skin folds and spaces between toes dry, especially in diabetes.',
    },
    sideEffects: {
      ur: 'Kabhi kabhar halki surkhi ya jalan.',
      en: 'Rare mild stinging or redness.',
    },
    warnings: {
      ur: 'AHEM: Bazar ki mix steroid creams (Betnovate waghera) daad/fungus par HARGIZ na lagayein — woh infection ko 10 guna phaila deti hain!',
      en: 'WARNING: NEVER use plain steroid creams on fungal ringworm — they worsen and mask spreading fungus!',
    },
    neverMixWith: {
      ur: 'Steroid creams aur toliya/kapray kisi doosray se share na karein.',
      en: 'Avoid sharing towels or wearing damp tight clothing.',
    },
    keywords: ['clotrimazole', 'canesten', 'fungal', 'daad', 'ringworm', 'kharish', 'skin', 'jild', 'rash'],
  },
  {
    id: 'med-hydrocortisone',
    code: 'M-20',
    genericName: 'Hydrocortisone 1% Cream (Mild)',
    commonBrands: 'Hydrocortisone 1%, Cortaid, Hydrozole (plain)',
    medicineClass: { ur: 'Halki Eczema aur Keeray Kaatne ki Cream', en: 'Mild Topical Corticosteroid' },
    form: { ur: 'Cream / Ointment (1%)', en: 'Topical Cream' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'skin_hair',
    whatItDoes: {
      ur: 'Halki eczema, allergy rash, saboon/detergent ki kharish aur machhar/makhi ke kaatne ki sujan ko aaram deti hai.',
      en: 'Calms mild allergic rashes, eczema patches, and itchy insect bite inflammation.',
    },
    howToTake: {
      ur: 'Sirf mutasira jagah par bohat patli tah lagayein. Malish na karein.',
      en: 'Apply a very thin film ONLY on the affected itchy patch.',
    },
    whenToTake: {
      ur: 'Din mein 1 se 2 martaba — sirf 5 se 7 din tak.',
      en: '1–2 times daily for short-term use (up to 7 days).',
    },
    adultDose: {
      ur: 'Short course (max 1 hafta) bina doctor ke.',
      en: 'Short-term OTC use only (max 7 days without medical review).',
    },
    childDose: {
      ur: '10 saal se chhotay bachon aur chehray par doctor se poochay baghair na lagayein.',
      en: 'Consult a doctor before using on children under 10 or on delicate facial skin.',
    },
    elderlyDose: {
      ur: 'Bazurgon ki patli jild par lambe arsay tak steroid lagane se jild mazeed patli ho jati hai.',
      en: 'Avoid prolonged use on thin elderly skin.',
    },
    sideEffects: {
      ur: 'Lambe arsay lagane se jild patli hona ya rang badalna.',
      en: 'Skin thinning or irritation if overused.',
    },
    warnings: {
      ur: 'Fungal infection (daad/ringworm), zakhm, peep walay danon ya aankh ke paas BILKUL na lagayein!',
      en: 'NEVER apply to ringworm/fungus, open wounds, acne, or near eyes.',
    },
    neverMixWith: {
      ur: 'Chehray par gorepan (whitening) ke liye steroid creams bilkul istemal na karein.',
      en: 'Never use steroids as daily cosmetic face creams.',
    },
    keywords: ['hydrocortisone', 'eczema', 'rash', 'bite', 'itch', 'kharish', 'skin', 'allergy'],
  },
  {
    id: 'med-povidone-iodine',
    code: 'M-21',
    genericName: 'Povidone-Iodine Antiseptic Solution',
    commonBrands: 'Pyodine, Betadine',
    medicineClass: { ur: 'Zakhm aur Chot Saaf Karne Wala Antiseptic', en: 'Topical Wound Antiseptic' },
    form: { ur: 'Liquid Solution / Ointment', en: 'Solution / Ointment' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'first_aid',
    whatItDoes: {
      ur: 'Chhoti chot, katne ya chhilne walay zakhm par bacteria aur germs ko maarta hai taakay infection (peep) na banay.',
      en: 'Kills bacteria on superficial cuts, scrapes, and minor wounds to help prevent skin infection.',
    },
    howToTake: {
      ur: 'Pehle zakhm ko saaf behtay pani se dhoyein, phir sterile cotton se halka Pyodine lagayein aur saaf patti bandhein.',
      en: 'Clean wound with running tap water first, pat dry, apply thin antiseptic, and cover cleanly.',
    },
    whenToTake: {
      ur: 'Chot lagte waqt aur rozana patti badalte waqt.',
      en: 'Upon injury and during clean dressing changes.',
    },
    adultDose: {
      ur: 'SIRF BAHAR SE (External use only) — zakhm par patli tah.',
      en: 'External topical use only.',
    },
    childDose: {
      ur: 'Naye paida huay bachon mein bari jagah par doctor se pooch kar lagayein.',
      en: 'Use sparingly on small scrapes; consult doctor for infants.',
    },
    elderlyDose: {
      ur: 'Sugar ke marizon ke pairon ke kisi bhi zakhm par khud ghar ilaj na karein — foran doctor dikhayein!',
      en: 'People with diabetes should seek prompt medical care for any foot wound.',
    },
    sideEffects: {
      ur: 'Halki jalan, jild par bhoora (brown) daag.',
      en: 'Mild brief sting and temporary brown tint.',
    },
    warnings: {
      ur: 'Iodine se allergy ya thyroid ki makhsoos bemari mein doctor se pochein. Aankhon aur gehray zakhm ke andar mat dalein.',
      en: 'Avoid if iodine-allergic, in severe thyroid conditions, or inside deep puncture wounds/eyes.',
    },
    neverMixWith: {
      ur: 'Alcohol ya Hydrogen Peroxide ke sath ek hi waqt zakhm par mat dalein.',
      en: 'Avoid combining simultaneously with harsh alcohol/peroxide inside healing wounds.',
    },
    keywords: ['pyodine', 'betadine', 'povidone', 'iodine', 'cut', 'chot', 'zakhm', 'wound', 'first aid'],
  },
  {
    id: 'med-artificial-tears',
    code: 'M-22',
    genericName: 'Lubricating Artificial Tears (Carboxymethylcellulose)',
    commonBrands: 'Refresh Tears, Tears Naturale, Systane',
    medicineClass: { ur: 'Khushk aur Thaki Aankhon ke Drops', en: 'Preservative-Light Lubricating Eye Drops' },
    form: { ur: 'Sterile Eye Drops', en: 'Ophthalmic Drops' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'eye_ear_dental',
    whatItDoes: {
      ur: 'Mobile/laptop, dhoop, gard ya umar ki wajah se honay wali khushk aankhon (dry eyes) ko qudrati nami aur thandak deti hai.',
      en: 'Restores clean tear film moisture for dry, gritty, burning eyes from screens, dust, AC, or aging.',
    },
    howToTake: {
      ur: 'Haath dho kar neechay wali palak kheench kar 1–2 qatray dalein. Bottle ki nok (tip) aankh se touch na hone dein!',
      en: 'Wash hands, pull lower lid softly, instill 1–2 drops without touching the dropper tip to the eye.',
    },
    whenToTake: {
      ur: 'Zaroorat par din mein 2 se 4 martaba.',
      en: '2 to 4 times daily as needed for dryness.',
    },
    adultDose: {
      ur: '1–2 qatray har aankh mein.',
      en: '1–2 drops per eye as needed.',
    },
    childDose: {
      ur: 'Bachon mein doctor se confirm kar ke dalein.',
      en: 'Confirm persistent eye irritation with a pediatrician/ophthalmologist.',
    },
    elderlyDose: {
      ur: 'Bazurgon mein dry eyes bohat aam hai — preservative-free option bohat behtar rehta hai.',
      en: 'Preservative-free vials are ideal for frequent daily senior use.',
    },
    sideEffects: {
      ur: 'Chand second ke liye halka dhundla nazar aana.',
      en: 'Brief temporary blur for a few seconds after instilling.',
    },
    warnings: {
      ur: 'Bottle khulne ke 30 din baad phenk dein! Steroid eye drops bina eye specialist ke HARGIZ na dalein (ankh ka pressure barh jata hai).',
      en: 'Discard open bottles after 30 days. NEVER self-medicate with steroid eye drops!',
    },
    neverMixWith: {
      ur: 'Doosri eye drops ke darmiyan kam az kam 5 minute ka fasla rakhein.',
      en: 'Wait 5 minutes between different eye drops.',
    },
    keywords: ['eye', 'aankh', 'drops', 'refresh', 'dry eyes', 'jalan', 'screen', 'systane'],
  },
  {
    id: 'med-lactulose',
    code: 'M-23',
    genericName: 'Lactulose Syrup',
    commonBrands: 'Duphalac, Lilac, Lactulose',
    medicineClass: { ur: 'Qabz ki Naram Dawa (Osmotic Laxative)', en: 'Gentle Osmotic Laxative' },
    form: { ur: 'Oral Syrup (3.35g/5ml)', en: 'Liquid Syrup' },
    accessType: 'OTC',
    audiences: ['elderly', 'women', 'men', 'child'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Aanton mein pani jama kar ke sakht pakhane (stool) ko naram karti hai. Aadat nahi dalti aur pregnancy/bazurgon mein bhi mehfooz hai.',
      en: 'Draws gentle water into the bowel to soften stools reliably without habit-forming stimulants.',
    },
    howToTake: {
      ur: 'Measuring cup se naap kar piyein; chahein to pani ya juice mein mila kar le saktay hain. Din bhar pani zyada piyein.',
      en: 'Take measured dose plain or mixed with water/juice; drink extra water daily.',
    },
    whenToTake: {
      ur: 'Aam taur par subah nashtay ke waqt (asar aane mein 24–48 ghantay lag saktay hain).',
      en: 'Once daily usually with breakfast; expect gentle relief in 24–48 hours.',
    },
    adultDose: {
      ur: 'Aam taur par 15ml–30ml rozana shuru mein (doctor zaroorat par adjust karta hai).',
      en: 'Typically 15ml–30ml daily initially, adjusted to soft comfortable stools.',
    },
    childDose: {
      ur: 'Bachon mein sirf doctor ke bataye age/weight naap ke mutabiq.',
      en: 'Strictly per pediatrician age-based dosing.',
    },
    elderlyDose: {
      ur: 'Bazurgon ki lambay arsay ki qabz mein sab se bharosay mand aur naram dawa hai.',
      en: 'Preferred gentle option for chronic constipation in older adults.',
    },
    sideEffects: {
      ur: 'Shuru ke dino mein halki gas ya pait mein gur-gur (dosage kam karne se theek ho jata hai).',
      en: 'Initial mild gas or bloating that usually settles.',
    },
    warnings: {
      ur: 'Agar pait mein shadeed dard, ulti ya qabz ke sath bilkul gas na nikal rahi ho to doctor dikhayein.',
      en: 'Seek medical care for severe abdominal pain, vomiting, or suspected bowel blockage.',
    },
    neverMixWith: {
      ur: 'Antacids ke sath ek hi waqt dene se asar kam ho sakta hai.',
      en: 'Separate slightly from antacids if possible.',
    },
    keywords: ['lactulose', 'duphalac', 'lilac', 'qabz', 'constipation', 'elderly', 'bawasir', 'piles', 'pregnancy'],
  },
  {
    id: 'med-diclofenac-gel',
    code: 'M-24',
    genericName: 'Diclofenac 1% Topical Gel',
    commonBrands: 'Voltral Emulgel, Voltaren Gel',
    medicineClass: { ur: 'Jor aur Pathon ke Dard ka Gel (Bahar se)', en: 'Topical Anti-Inflammatory Pain Gel' },
    form: { ur: 'External Gel (1%)', en: 'Topical Gel' },
    accessType: 'OTC',
    audiences: ['men', 'women', 'elderly'],
    category: 'pain_joints',
    whatItDoes: {
      ur: 'Ghutnay, kamar, kandhay, moch (sprain) aur pathon ke dard ko jild ke zariye aaram deti hai — goliyon ke muqablay pait ke liye kahin mehfooz hai!',
      en: 'Relieves localized knee, back, shoulder, and sprain pain through the skin with much lower stomach risk than oral pills.',
    },
    howToTake: {
      ur: 'SIRF SABUT JILD PAR (khulay zakhm par nahi) 2–4g gel halkay haath se lagayein aur baad mein haath dho lein.',
      en: 'Rub gently into intact painful joints/muscles only; wash hands right after.',
    },
    whenToTake: {
      ur: 'Din mein 3 se 4 martaba zaroorat ke mutabiq.',
      en: '3 to 4 times daily as needed.',
    },
    adultDose: {
      ur: '2–4g per joint area (1–2 haftay tak).',
      en: '2–4g per affected joint area for short-term relief.',
    },
    childDose: {
      ur: '12 saal se kam bachon mein doctor ke baghair nahi.',
      en: 'Consult a doctor for children under 12.',
    },
    elderlyDose: {
      ur: 'Bazurgon ke ghutnay dard mein Brufen/Voltaren goli ki bajaye gel kahin behtar aur safe hai.',
      en: 'Often preferred over oral NSAIDs for knee osteoarthritis in older adults.',
    },
    sideEffects: {
      ur: 'Halki khushki ya surkhi laganay wali jagah par.',
      en: 'Occasional mild local dryness or itching.',
    },
    warnings: {
      ur: 'Kati phati jild, zakhm, ya aankhon par mat lagayein. Agar Brufen/NSAID se allergy ho to doctor se poochein.',
      en: 'Do not apply to broken skin, rashes, or cover tightly with heating pads.',
    },
    neverMixWith: {
      ur: 'Sath mein oral Voltaren/Brufen pills lene se pehle doctor se mashwara karein.',
      en: 'Check with doctor before combining with oral NSAID tablets.',
    },
    keywords: ['voltral', 'voltaren', 'diclofenac', 'gel', 'knee', 'ghutna', 'kamar', 'back pain', 'sprain', 'moch', 'joint'],
  },
  {
    id: 'med-vitamin-b12',
    code: 'M-25',
    genericName: 'Vitamin B12 (Methylcobalamin / Cyanocobalamin)',
    commonBrands: 'Methycobal, Neurobion (B-complex)',
    medicineClass: { ur: 'Asaab aur Jism ki Taqat ka Vitamin', en: 'Essential Nerve & Red Blood Cell Vitamin' },
    form: { ur: 'Tablet (500mcg) / Sublingual', en: 'Oral Tablet' },
    accessType: 'OTC',
    audiences: ['elderly', 'women', 'men'],
    category: 'energy_sleep',
    whatItDoes: {
      ur: 'Haathon-pairon ka sun hona, jhanjhanahat (tingling), lagatar thakan aur yaad-dasht ki kamzori mein madad deti hai (agar B12 ki kami ho).',
      en: 'Restores nerve health and energy in confirmed B12 deficiency, common in seniors, vegetarians, and long-term Metformin or Omeprazole users.',
    },
    howToTake: {
      ur: 'Pani ke sath niglein (ya sublingual zaban ke neechay rakhein agar pack par likha ho).',
      en: 'Swallow with water (or dissolve under tongue if labeled sublingual).',
    },
    whenToTake: {
      ur: 'Rozana subah nashtay ke baad.',
      en: 'Once daily in the morning.',
    },
    adultDose: {
      ur: 'Blood test (Serum B12) ke mutabiq doctor 500mcg–1000mcg rozana tajweez karta hai.',
      en: 'Confirm deficiency via blood test for accurate oral vs injection duration.',
    },
    childDose: {
      ur: 'Sirf doctor ki tajweez par.',
      en: 'Only when clinically indicated by a pediatrician.',
    },
    elderlyDose: {
      ur: 'Metformin ya Risek/Omeprazole lambe arsay lene walay bazurgon ko B12 check karwana chahiye.',
      en: 'Highly valuable to check annually in seniors and Metformin/PPI users.',
    },
    sideEffects: {
      ur: 'Aam taur par koi nuqsan ya side effect nahi.',
      en: 'Water-soluble and very safe at recommended doses.',
    },
    warnings: {
      ur: 'Agar achanak ek taraf ka haath/pair ya chehra sun ho jaye to yeh vitamin ki kami nahi balkay FALIJ (stroke) ho sakta hai — foran hospital jayein!',
      en: 'Sudden one-sided numbness/weakness is a medical emergency (stroke) — never treat with vitamins.',
    },
    neverMixWith: {
      ur: 'Zaid dosage bina test ke lene ka koi fayda nahi.',
      en: 'No major interaction; review alongside other prescriptions.',
    },
    keywords: ['vitamin b12', 'methycobal', 'neurobion', 'sun', 'tingling', 'nerve', 'weakness', 'kamzori', 'elderly'],
  },
  {
    id: 'med-salbutamol-inhaler',
    code: 'M-26',
    genericName: 'Salbutamol Inhaler (Doctor ki Parchi Zaroori)',
    commonBrands: 'Ventolin, Asthalin',
    medicineClass: { ur: 'Dama (Asthma) Rescue Inhaler (Rx Only)', en: 'Prescription Fast-Acting Bronchodilator' },
    form: { ur: 'Metered-Dose Inhaler (100mcg/puff)', en: 'Inhaler / Spacer' },
    accessType: 'Rx',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'chronic_care',
    whatItDoes: {
      ur: 'Dama (asthma) ya saans ki naali band hone (wheezing/seeti ki aawaz) mein 5 minute ke andar saans ki naali khol kar zindagi bachata hai.',
      en: 'Rapidly opens tightened airways during asthma flare-ups, wheezing, or shortness of breath within minutes.',
    },
    howToTake: {
      ur: 'Inhaler hilayein, poori saans bahar chhor kar 1 puff lete hi 10 second saans rokein (bachon aur bazurgon ke liye SPACER lagana sab se behtar hai!).',
      en: 'Shake well, exhale fully, press once while inhaling deeply, hold 10 seconds (use a Spacer device for kids & elders!).',
    },
    whenToTake: {
      ur: 'Sirf saans phoolnay ya doctor ke bataye huay waqt par. (Agar rozana istemal barh jaye to controller inhaler ke liye doctor dikhayein!).',
      en: 'For acute relief as prescribed. Needing it >2 times/week signals poorly controlled asthma — see your doctor.',
    },
    adultDose: {
      ur: 'Doctor ke Asthma Action Plan ke mutabiq (aam taur par 1–2 puffs).',
      en: 'Per written physician Asthma Action Plan (usually 1–2 puffs).',
    },
    childDose: {
      ur: 'Spacer aur mask ke sath doctor ki hidayat ke mutabiq.',
      en: 'Always deliver with a child spacer + mask per pediatrician plan.',
    },
    elderlyDose: {
      ur: 'Dil ki tez dharkan ya haath kaampna (tremor) mehsoos ho sakta hai — doctor se technique check karwayein.',
      en: 'May briefly raise heart rate or cause mild hand shake.',
    },
    sideEffects: {
      ur: 'Haathon mein halki kapkapi, dil ki dharkan tez hona.',
      en: 'Temporary jitteriness, mild tremor, faster heartbeat.',
    },
    warnings: {
      ur: 'Agar puff ke baad bhi saans na khule, hont neelay par jayein, ya jumla (sentence) poora bolna mushkil ho to FORAN emergency jayein!',
      en: 'Emergency hospital care if unable to speak full sentences, bluish lips, or no relief after rescue puffs.',
    },
    neverMixWith: {
      ur: 'Beta-blocker BP dawaiyan bina pulmonologist se poochay asthma patients ko nahi leni chahiye.',
      en: 'Avoid non-selective beta-blockers unless cleared by your doctor.',
    },
    keywords: ['salbutamol', 'ventolin', 'asthalin', 'asthma', 'dama', 'inhaler', 'saans', 'wheezing', 'breath'],
  },
  {
    id: 'med-amoxicillin',
    code: 'M-27',
    genericName: 'Amoxicillin (Doctor ki Parchi Zaroori — Antibiotic)',
    commonBrands: 'Amoxil, Augmentin (Amox + Clav)',
    medicineClass: { ur: 'Bacterial Infection ki Antibiotic (Rx Only)', en: 'Prescription Penicillin Antibiotic' },
    form: { ur: 'Capsule / Tablet / Suspension', en: 'Oral Capsule / Syrup' },
    accessType: 'Rx',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'urinary_infection',
    whatItDoes: {
      ur: 'SIRF bacteria se honay walay infections (maslan: bacterial tonsils/strep throat, daant ka abscess, kaan ka infection, pneumonia) ka ilaj karti hai. Aam nazla/zukam/viral bukhar par ZERO asar hai!',
      en: 'Treats confirmed bacterial infections (strep throat, ear/dental/chest infections). Does NOT cure viral colds, flu, or most coughs.',
    },
    howToTake: {
      ur: 'SIRF doctor ke likhne par lein. Poora course (5–7–10 din) MUKAMMAL karein — 2 din baad tabiyat theek honay par beech mein band NA karein!',
      en: 'Prescription only. Complete the FULL prescribed course even if you feel better after 2 days.',
    },
    whenToTake: {
      ur: 'Har 8 ghantay ya 12 ghantay baad barabar waqfay se (khaane ke sath lene se pait kharab kam hota hai).',
      en: 'Evenly spaced every 8 or 12 hours (with food helps stomach comfort).',
    },
    adultDose: {
      ur: 'Doctor infection ki qism dekh kar 250mg–500mg tay karta hai.',
      en: 'Strictly doctor-prescribed strength and duration.',
    },
    childDose: {
      ur: 'Wazan ke mutabiq (mg/kg) — bacha hua purana syrup kabhi khud na pilayein!',
      en: 'Strictly weight-based by pediatrician; discard leftover reconstituted liquid after course.',
    },
    elderlyDose: {
      ur: 'Gurdon (kidneys) ki kamzori mein doctor dose adjust karta hai.',
      en: 'Renal dose adjustment may be required in seniors.',
    },
    sideEffects: {
      ur: 'Halkay loose motion, matli ya fungal rash.',
      en: 'Mild diarrhea, nausea, occasional yeast rash.',
    },
    warnings: {
      ur: 'AHEM: Agar PENICILLIN se allergy ho (surkh daanay, sujan, saans band hona) to HARGIZ na lein! Fuzool antibiotic lene se jism mein resistance ban jati hai.',
      en: 'CRITICAL: Never take if allergic to Penicillin. Unnecessary antibiotics breed dangerous resistant superbugs.',
    },
    neverMixWith: {
      ur: 'Ghar mein bachi hui purani antibiotics dobara apni marzi se shuru na karein.',
      en: 'Never take leftover antibiotics without a fresh diagnosis.',
    },
    keywords: ['amoxicillin', 'amoxil', 'augmentin', 'antibiotic', 'infection', 'tonsils', 'kaan', 'daant', 'ear'],
  },
  {
    id: 'med-ondansetron',
    code: 'M-28',
    genericName: 'Ondansetron (Doctor ki Parchi Zaroori)',
    commonBrands: 'Zofran, Onset, Zophren',
    medicineClass: { ur: 'Shadeed Ulti / Matli Rokne ki Dawa (Rx Only)', en: 'Prescription Anti-Nausea Medicine' },
    form: { ur: 'Tablet / Melt-in-mouth / Syrup', en: 'Tablet / ODT / Syrup' },
    accessType: 'Rx',
    audiences: ['men', 'women', 'child', 'elderly'],
    category: 'stomach',
    whatItDoes: {
      ur: 'Jab lagatar ultiyan (vomiting) ki wajah se patient ORS ya pani bhi na pee sakay to ulti rok kar hydration mumkin banati hai.',
      en: 'Controls severe persistent vomiting and nausea so patients can keep down oral fluids and ORS safely.',
    },
    howToTake: {
      ur: 'SIRF doctor ki tajweez se lein; melt-in-mouth tablet zaban par rakh kar ghulne dein.',
      en: 'Prescription only. Place orally disintegrating tablet gently on tongue to dissolve.',
    },
    whenToTake: {
      ur: 'Doctor ke bataye waqfay se — aam taur par ulti ruknay ke 20–30 min baad chhota chhota ghoont ORS shuru karein.',
      en: 'Wait 20–30 minutes after dose before offering tiny sips of ORS.',
    },
    adultDose: {
      ur: 'Doctor ki hidayat par aam taur par 4mg–8mg.',
      en: 'Strictly doctor-prescribed dose (commonly 4mg–8mg).',
    },
    childDose: {
      ur: 'Pediatrician wazan ke mutabiq 1–2 single doses tajweez karta hai.',
      en: 'Pediatric weight-based prescription only.',
    },
    elderlyDose: {
      ur: 'Dil ki dharkan (QT interval) ke marizon mein doctor ehtiyat se likhta hai.',
      en: 'Use with physician review in cardiac rhythm conditions or low potassium/magnesium.',
    },
    sideEffects: {
      ur: 'Halka sar dard ya qabz.',
      en: 'Mild headache or occasional constipation.',
    },
    warnings: {
      ur: 'Agar ulti ke sath shadeed pait dard, peela-hara/khooni ulta ya behoshi ho to sirf dawa se mat rokein — emergency jayein!',
      en: 'Seek urgent evaluation for green/bloody vomit, severe abdominal pain, or dehydration.',
    },
    neverMixWith: {
      ur: 'Kuch heart rhythm ya antidepressant medicines ke sath interaction check karwayein.',
      en: 'Check QT-prolonging drug interactions with your doctor.',
    },
    keywords: ['ondansetron', 'onset', 'zofran', 'ulti', 'vomiting', 'matli', 'nausea', 'child', 'stomach'],
  },
];

