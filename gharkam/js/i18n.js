// =========================================================
// SpeedyHome Multi-Language Engine (English / Marathi / Hindi)
// =========================================================
(function () {
    'use strict';

    const STORAGE_KEY = 'speedy_lang';
    const SUPPORTED = ['en', 'mr', 'hi'];

    const DICT = {
  "SpeedyHome - Trusted On-Demand Home & Repair Services in Pune | Home Services Pune": [
    "SpeedyHome - Trusted On-Demand Home & Repair Services in Pune | Home Services Pune",
    "SpeedyHome - पुण्यातील विश्वासू घरगुती आणि दुरुस्ती सेवा | होम सर्व्हिसेस पुणे",
    "SpeedyHome - पुणे में विश्वसनीय होम और रिपेयर सेवाएं | होम सर्विसेज पुणे"
  ],
  "SpeedyHome - Secure Login & Signup": [
    "SpeedyHome - Secure Login & Signup",
    "SpeedyHome - सुरक्षित लॉगिन आणि साइनअप",
    "SpeedyHome - सुरक्षित लॉगिन और साइनअप"
  ],
  "SpeedyHome - Customer Booking": [
    "SpeedyHome - Customer Booking",
    "SpeedyHome - ग्राहक बुकिंग",
    "SpeedyHome - ग्राहक बुकिंग"
  ],
  "SpeedyHome - Worker Portal": [
    "SpeedyHome - Worker Portal",
    "SpeedyHome - कामगार पोर्टल",
    "SpeedyHome - वर्कर पोर्टल"
  ],
  "Services & Pricing": [
    "Services & Pricing",
    "सेवा आणि दर",
    "सेवाएं और दर"
  ],
  "How It Works": [
    "How It Works",
    "हे कसे चालते",
    "यह कैसे काम करता है"
  ],
  "Security & Trust": [
    "Security & Trust",
    "सुरक्षा आणि विश्वास",
    "सुरक्षा और भरोसा"
  ],
  "About Us": [
    "About Us",
    "आमच्याबद्दल",
    "हमारे बारे में"
  ],
  "About us": [
    "About us",
    "आमच्याबद्दल",
    "हमारे बारे में"
  ],
  "Contact": [
    "Contact",
    "संपर्क",
    "संपर्क"
  ],
  "Contact Us": [
    "Contact Us",
    "संपर्क साधा",
    "संपर्क करें"
  ],
  "Worker": [
    "Worker",
    "कामगार",
    "वर्कर"
  ],
  "Login": [
    "Login",
    "लॉगिन",
    "लॉगिन"
  ],
  "Book Service": [
    "Book Service",
    "सेवा बुक करा",
    "सेवा बुक करें"
  ],
  "Book Now": [
    "Book Now",
    "आता बुक करा",
    "अभी बुक करें"
  ],
  "Book Shifting": [
    "Book Shifting",
    "शिफ्टिंग बुक करा",
    "शिफ्टिंग बुक करें"
  ],
  "Book Your First Service Now": [
    "Book Your First Service Now",
    "तुमची पहिली सेवा आत्ताच बुक करा",
    "अपनी पहली सेवा अभी बुक करें"
  ],
  "Pune Verified Home Services": [
    "Pune Verified Home Services",
    "पुणे व्हेरिफाईड होम सर्व्हिसेस",
    "पुणे वेरिफाइड होम सर्विसेज"
  ],
  "PUNE VERIFIED HOME SERVICES": [
    "PUNE VERIFIED HOME SERVICES",
    "पुणे व्हेरिफाईड होम सर्व्हिसेस",
    "पुणे वेरिफाइड होम सर्विसेज"
  ],
  "⏱️ पुण्यात पहिल्यांदाच: नो फिक्स रेट, नो मनमानी बिल! फक्त ₹३ प्रति मिनिट! (२० मिनिटांचे काम = फक्त ₹६० बिल!)": [
    "⏱️ First Time in Pune: No Fixed Rate, No Arbitrary Bills! Only ₹3 per minute! (20 min work = ₹60 bill!)",
    "⏱️ पुण्यात पहिल्यांदाच: नो फिक्स रेट, नो मनमानी बिल! फक्त ₹३ प्रति मिनिट! (२० मिनिटांचे काम = फक्त ₹६० बिल!)",
    "⏱️ पुणे में पहली बार: कोई फिक्स रेट नहीं, कोई मनमाना बिल नहीं! सिर्फ ₹3 प्रति मिनट! (20 मिनट का काम = सिर्फ ₹60 बिल!)"
  ],
  "दर पहा (Pricing) →": [
    "View Pricing →",
    "दर पहा (Pricing) →",
    "दरें देखें →"
  ],
  "⏱️ पुण्यात पहिल्यांदाच: Pay-Per-Minute ऑन-डिमांड होम सर्व्हिसेस": [
    "⏱️ First Time in Pune: Pay-Per-Minute On-Demand Home Services",
    "⏱️ पुण्यात पहिल्यांदाच: Pay-Per-Minute ऑन-डिमांड होम सर्व्हिसेस",
    "⏱️ पुणे में पहली बार: Pay-Per-Minute ऑन-डिमांड होम सर्विसेज"
  ],
  "पुण्यात पहिल्यांदाच: Pay-Per-Minute ऑन-डिमांड होम सर्व्हिसेस": [
    "First Time in Pune: Pay-Per-Minute On-Demand Home Services",
    "पुण्यात पहिल्यांदाच: Pay-Per-Minute ऑन-डिमांड होम सर्व्हिसेस",
    "पुणे में पहली बार: Pay-Per-Minute ऑन-डिमांड होम सर्विसेज"
  ],
  "पुण्यात पहिल्यांदाच: नो फिक्स रेट, नो मनमानी बिल!": [
    "First Time in Pune: No Fixed Rate, No Arbitrary Bills!",
    "पुण्यात पहिल्यांदाच: नो फिक्स रेट, नो मनमानी बिल!",
    "पुणे में पहली बार: कोई फिक्स रेट नहीं, कोई मनमाना बिल नहीं!"
  ],
  "फक्त ₹३ प्रति मिनिट!": [
    "Only ₹3 Per Minute!",
    "फक्त ₹३ प्रति मिनिट!",
    "सिर्फ ₹3 प्रति मिनट!"
  ],
  "फक्त ₹३ प्रति मिनिट": [
    "Only ₹3 Per Minute",
    "फक्त ₹३ प्रति मिनिट",
    "सिर्फ ₹3 प्रति मिनट"
  ],
  "(२० मिनिटांचे काम = फक्त ₹६० बिल! जेवढा वेळ काम, फक्त तेवढेच पैसे).": [
    "(20 minutes of work = Only ₹60 bill! Pay only for the exact time worked).",
    "(२० मिनिटांचे काम = फक्त ₹६० बिल! जेवढा वेळ काम, फक्त तेवढेच पैसे).",
    "(20 मिनट का काम = सिर्फ ₹60 बिल! जितना समय काम, सिर्फ उतने ही पैसे)।"
  ],
  "इलेक्ट्रिशियन, प्लंबर, क्लिनर किंवा कोणतीही दुरुस्ती — QR कोड स्कॅन करून लाईव्ह टाईमर चालू आणि १००% दुकान पावतीसह खरे बिल!": [
    "Electrician, Plumber, Cleaner or any repair — Live timer starts on QR scan with 100% genuine shop receipt billing!",
    "इलेक्ट्रिशियन, प्लंबर, क्लिनर किंवा कोणतीही दुरुस्ती — QR कोड स्कॅन करून लाईव्ह टाईमर चालू आणि १००% दुकान पावतीसह खरे बिल!",
    "इलेक्ट्रीशियन, प्लंबर, क्लीनर या कोई भी रिपेयर — QR कोड स्कैन से लाइव टाइमर शुरू और 100% असली दुकान रसीद के साथ बिल!"
  ],
  "₹३/मिनिटाने आत्ताच बुक करा": [
    "Book Now at ₹3/min",
    "₹३/मिनिटाने आत्ताच बुक करा",
    "₹3/मिनट पर अभी बुक करें"
  ],
  "सर्व दर पहा": [
    "View All Rates",
    "सर्व दर पहा",
    "सभी दरें देखें"
  ],
  "WhatsApp वर बुक करा": [
    "Book on WhatsApp",
    "WhatsApp वर बुक करा",
    "WhatsApp पर बुक करें"
  ],
  "📲 QR लाईव्ह टाईमर": [
    "📲 QR Live Timer",
    "📲 QR लाईव्ह टाईमर",
    "📲 QR लाइव टाइमर"
  ],
  "🧾 ०% साहित्यावर कमिशन": [
    "🧾 0% Commission on Materials",
    "🧾 ०% साहित्यावर कमिशन",
    "🧾 0% सामग्री कमीशन"
  ],
  "🛡️ ७ दिवस हमी": [
    "🛡️ 7-Day Warranty",
    "🛡️ ७ दिवस हमी",
    "🛡️ 7 दिन की गारंटी"
  ],
  "⏱️ पारदर्शक ₹३/मिनिट लाईव्ह दर सूची": [
    "⏱️ Transparent ₹3/min Live Rate Card",
    "⏱️ पारदर्शक ₹३/मिनिट लाईव्ह दर सूची",
    "⏱️ पारदर्शी ₹3/मिनट लाइव रेट लिस्ट"
  ],
  "पुणेकरांसाठी पारदर्शक सेवा व दर (Services & Pricing)": [
    "Transparent Services & Pricing for Pune",
    "पुणेकरांसाठी पारदर्शक सेवा व दर (Services & Pricing)",
    "पुणे के लिए पारदर्शी सेवाएं और दरें"
  ],
  "नो फिक्स रेट, नो मनमानी आकार! फक्त प्रत्यक्ष कामाचा वेळ आणि लागलेल्या साहित्याची दुकान पावती.": [
    "No fixed rates, no arbitrary charges! Only pay for actual work time plus genuine shop receipt for materials.",
    "नो फिक्स रेट, नो मनमानी आकार! फक्त प्रत्यक्ष कामाचा वेळ आणि लागलेल्या साहित्याची दुकान पावती.",
    "कोई फिक्स रेट नहीं, कोई मनमाना शुल्क नहीं! केवल वास्तविक कार्य समय और सामग्री की दुकान रसीद का भुगतान करें।"
  ],
  "⏱️ ₹३ / मिनिट": [
    "⏱️ ₹3 / min",
    "⏱️ ₹३ / मिनिट",
    "⏱️ ₹3 / मिनट"
  ],
  "जेवढा वेळ काम, तेवढेच पैसे": [
    "Pay Only for Time Worked",
    "जेवढा वेळ काम, तेवढेच पैसे",
    "जितना समय काम, उतने ही पैसे"
  ],
  "दोघांच्या स्क्रीनवर अचूक टाइमर": [
    "Accurate Timer on Both Screens",
    "दोघांच्या स्क्रीनवर अचूक टाइमर",
    "दोनों स्क्रीन पर सटीक टाइमर"
  ],
  "दुकान पावतीसह १००% खरे बिल": [
    "100% Genuine Bill with Shop Receipt",
    "दुकान पावतीसह १००% खरे बिल",
    "दुकान की रसीद के साथ 100% असली बिल"
  ],
  "मोफत दुरुस्ती गॅरंटी (Pune Verified)": [
    "Free Revisit Guarantee (Pune Verified)",
    "मोफत दुरुस्ती गॅरंटी (Pune Verified)",
    "मुफ्त दोबारा जांच गारंटी (पुणे वेरिफाइड)"
  ],
  "Starting At": [
    "Starting At",
    "सुरुवातीचा दर",
    "शुरुआती दर"
  ],
  "On-Demand": [
    "On-Demand",
    "ऑन-डिमांड",
    "ऑन-डिमांड"
  ],
  "Repair": [
    "Repair",
    "दुरुस्ती",
    "रिपेयर"
  ],
  "Most Popular": [
    "Most Popular",
    "सर्वात लोकप्रिय",
    "सबसे लोकप्रिय"
  ],
  "Essential": [
    "Essential",
    "आवश्यक सेवा",
    "आवश्यक सेवा"
  ],
  "Home Decor": [
    "Home Decor",
    "घर सजावट",
    "होम डेकोर"
  ],
  "Woodwork": [
    "Woodwork",
    "लाकडी काम",
    "लकड़ी का काम"
  ],
  "Emergency": [
    "Emergency",
    "तातडीची सेवा",
    "आपातकालीन"
  ],
  "Protection": [
    "Protection",
    "सुरक्षा",
    "सुरक्षा"
  ],
  "Eco Friendly": [
    "Eco Friendly",
    "पर्यावरणपूरक",
    "इको फ्रेंडली"
  ],
  "पासून": [
    "Starting from",
    "पासून",
    "से शुरू"
  ],
  "/ मिनिट": [
    "/ minute",
    "/ मिनिट",
    "/ मिनट"
  ],
  "पॅकेज किंवा ₹३/मि.": [
    "Package or ₹3/min",
    "पॅकेज किंवा ₹३/मि.",
    "पैकेज या ₹3/मिनट"
  ],
  "Switchboard repair, fan & light installation, MCB replacement, and short circuit inspection.": [
    "Switchboard repair, fan & light installation, MCB replacement, and short circuit inspection.",
    "स्विचबोर्ड दुरुस्ती, फॅन व लाईट फिटिंग, MCB बदलणे आणि शॉर्ट सर्किट तपासणी.",
    "स्विचबोर्ड रिपेयर, पंखा और लाइट फिटिंग, MCB बदलना और शॉर्ट सर्किट जांच।"
  ],
  "Certified skilled electricians": [
    "Certified skilled electricians",
    "प्रमाणित कुशल इलेक्ट्रिशियन",
    "प्रमाणित कुशल इलेक्ट्रीशियन"
  ],
  "Emergency immediate service": [
    "Emergency immediate service",
    "तातडीची त्वरित सेवा",
    "आपातकालीन त्वरित सेवा"
  ],
  "Tap leakage repair, pipe unclogging, basin & sink fitting, water tank maintenance.": [
    "Tap leakage repair, pipe unclogging, basin & sink fitting, water tank maintenance.",
    "नळ गळती दुरुस्ती, पाईप ब्लॉकेज काढणे, बेसिन व सिंक फिटिंग, पाण्याच्या टाकीची स्वच्छता.",
    "नल लीकेज रिपेयर, पाइप ब्लॉकेज खोलना, बेसिन व सिंक फिटिंग, पानी टंकी रखरखाव।"
  ],
  "Experienced local plumbers": [
    "Experienced local plumbers",
    "अनुभवी स्थानिक प्लंबर",
    "अनुभवी स्थानीय प्लंबर"
  ],
  "Prompt water leakage resolution": [
    "Prompt water leakage resolution",
    "पाणी गळतीवर त्वरित उपाय",
    "पानी लीकेज का तुरंत समाधान"
  ],
  "Bathroom cleaning, kitchen deep scrubbing, floor sanitization, and full dusting.": [
    "Bathroom cleaning, kitchen deep scrubbing, floor sanitization, and full dusting.",
    "बाथरूम स्वच्छता, किचन डीप क्लिनिंग, फरशी सॅनिटायझेशन आणि संपूर्ण धूळ सफाई.",
    "बाथरूम सफाई, किचन डीप क्लीनिंग, फर्श सैनिटाइजेशन और पूरी डस्टिंग।"
  ],
  "High-grade eco-friendly cleaning agents": [
    "High-grade eco-friendly cleaning agents",
    "उच्च दर्जाची पर्यावरणपूरक क्लिनिंग उत्पादने",
    "उच्च गुणवत्ता वाले इको-फ्रेंडली क्लीनिंग उत्पाद"
  ],
  "Trained & background-verified staff": [
    "Trained & background-verified staff",
    "प्रशिक्षित व पार्श्वभूमी तपासलेले कर्मचारी",
    "प्रशिक्षित और वेरिफाइड स्टाफ"
  ],
  "TV wall mounting, mixer/grinder, microwave, and washing machine repair.": [
    "TV wall mounting, mixer/grinder, microwave, and washing machine repair.",
    "टीव्ही वॉल माउंटिंग, मिक्सर/ग्राइंडर, मायक्रोवेव्ह आणि वॉशिंग मशीन दुरुस्ती.",
    "टीवी वॉल माउंटिंग, मिक्सर/ग्राइंडर, माइक्रोवेव और वॉशिंग मशीन रिपेयर।"
  ],
  "Repairs for all major brands": [
    "Repairs for all major brands",
    "सर्व प्रमुख ब्रँडची दुरुस्ती",
    "सभी प्रमुख ब्रांड की रिपेयर"
  ],
  "Genuine spare parts guidance": [
    "Genuine spare parts guidance",
    "अस्सल स्पेअर पार्ट्स मार्गदर्शन",
    "असली स्पेयर पार्ट्स मार्गदर्शन"
  ],
  "Interior & exterior wall painting, waterproofing, putty and primer finishing.": [
    "Interior & exterior wall painting, waterproofing, putty and primer finishing.",
    "आतील व बाहेरील भिंतींचे पेंटिंग, वॉटरप्रूफिंग, पुट्टी आणि प्रायमर फिनिशिंग.",
    "अंदर और बाहर की दीवारों की पेंटिंग, वॉटरप्रूफिंग, पुट्टी और प्राइमर फिनिशिंग।"
  ],
  "Premium branded paints": [
    "Premium branded paints",
    "प्रीमियम ब्रँडेड पेंट्स",
    "प्रीमियम ब्रांडेड पेंट्स"
  ],
  "Free site visit & quotation": [
    "Free site visit & quotation",
    "मोफत साईट व्हिजिट आणि कोटेशन",
    "मुफ्त साइट विजिट और कोटेशन"
  ],
  "Door repair, wardrobe & cabinet fix, lock & hinge fitting, modular furniture assembly.": [
    "Door repair, wardrobe & cabinet fix, lock & hinge fitting, modular furniture assembly.",
    "दरवाजा दुरुस्ती, कपाट व कॅबिनेट दुरुस्ती, लॉक व बिजागरी फिटिंग, मॉड्युलर फर्निचर असेंब्ली.",
    "दरवाजा रिपेयर, अलमारी और कैबिनेट मरम्मत, लॉक और कब्जा फिटिंग, मॉड्यूलर फर्नीचर असेंबली।"
  ],
  "Skilled local craftsmen": [
    "Skilled local craftsmen",
    "कुशल स्थानिक कारागीर",
    "कुशल स्थानीय कारीगर"
  ],
  "Sturdy & durable workmanship": [
    "Sturdy & durable workmanship",
    "मजबूत आणि टिकाऊ काम",
    "मजबूत और टिकाऊ काम"
  ],
  "Jammed lock repair, emergency lockout access, new latch & lock installation.": [
    "Jammed lock repair, emergency lockout access, new latch & lock installation.",
    "अडकलेले कुलूप दुरुस्ती, आपत्कालीन लॉक उघडणे, नवीन कडी व कुलूप बसवणे.",
    "जाम ताला रिपेयर, आपातकालीन लॉक खोलना, नई कुंडी और ताला लगाना।"
  ],
  "Available within 30 minutes": [
    "Available within 30 minutes",
    "३० मिनिटांत उपलब्ध",
    "30 मिनट में उपलब्ध"
  ],
  "Non-destructive unlocking": [
    "Non-destructive unlocking",
    "नुकसान न करता कुलूप उघडणे",
    "बिना नुकसान ताला खोलना"
  ],
  "Cockroach herbal gel treatment, termite prevention spray, bed bug & mosquito control.": [
    "Cockroach herbal gel treatment, termite prevention spray, bed bug & mosquito control.",
    "झुरळांसाठी हर्बल जेल ट्रीटमेंट, वाळवी प्रतिबंधक फवारणी, ढेकूण व डास नियंत्रण.",
    "कॉकरोच हर्बल जेल ट्रीटमेंट, दीमक रोकथाम स्प्रे, खटमल और मच्छर नियंत्रण।"
  ],
  "Odorless and safe treatments": [
    "Odorless and safe treatments",
    "गंधविरहित आणि सुरक्षित उपचार",
    "गंधहीन और सुरक्षित उपचार"
  ],
  "100% effective results": [
    "100% effective results",
    "१००% प्रभावी परिणाम",
    "100% प्रभावी परिणाम"
  ],
  "Balcony & terrace garden maintenance, plant pruning, soil fertilization, pot re-potting.": [
    "Balcony & terrace garden maintenance, plant pruning, soil fertilization, pot re-potting.",
    "बाल्कनी व टेरेस गार्डन देखभाल, झाडांची छाटणी, खत घालणे आणि कुंड्या बदलणे.",
    "बालकनी व टेरेस गार्डन देखभाल, पौधों की छंटाई, खाद डालना और गमले बदलना।"
  ],
  "Organic fertilizers used": [
    "Organic fertilizers used",
    "सेंद्रिय खतांचा वापर",
    "जैविक खाद का उपयोग"
  ],
  "Expert local gardeners": [
    "Expert local gardeners",
    "तज्ञ स्थानिक माळी",
    "विशेषज्ञ स्थानीय माली"
  ],
  "Safe intra-city house shifting in Pune, careful packing of furniture and household goods with dependable transport.": [
    "Safe intra-city house shifting in Pune, careful packing of furniture and household goods with dependable transport.",
    "पुण्यात शहरांतर्गत सुरक्षित घर शिफ्टिंग, फर्निचर व घरगुती सामानाची काळजीपूर्वक पॅकिंग आणि विश्वासार्ह वाहतूक.",
    "पुणे शहर के भीतर सुरक्षित होम शिफ्टिंग, फर्नीचर और घरेलू सामान की सावधानीपूर्वक पैकिंग और भरोसेमंद ट्रांसपोर्ट।"
  ],
  "Bubble wrap & 3-layer protective packing": [
    "Bubble wrap & 3-layer protective packing",
    "बबल रॅप व ३-लेयर सुरक्षित पॅकिंग",
    "बबल रैप और 3-लेयर सुरक्षित पैकिंग"
  ],
  "Experienced loading & transport team": [
    "Experienced loading & transport team",
    "अनुभवी लोडिंग आणि वाहतूक टीम",
    "अनुभवी लोडिंग और ट्रांसपोर्ट टीम"
  ],
  "Guaranteed on-time completion": [
    "Guaranteed on-time completion",
    "वेळेवर काम पूर्ण करण्याची खात्री",
    "समय पर काम पूरा होने की गारंटी"
  ],
  "Simple 3-Step Process": [
    "Simple 3-Step Process",
    "सोपी ३-पायऱ्यांची प्रक्रिया",
    "आसान 3-चरणीय प्रक्रिया"
  ],
  "How SpeedyHome Works": [
    "How SpeedyHome Works",
    "SpeedyHome कसे काम करते",
    "SpeedyHome कैसे काम करता है"
  ],
  "Book a skilled professional for your home service needs in just 2 minutes.": [
    "Book a skilled professional for your home service needs in just 2 minutes.",
    "फक्त २ मिनिटांत तुमच्या घरगुती कामासाठी कुशल कारागीर बुक करा.",
    "सिर्फ 2 मिनट में अपनी घरेलू सेवा के लिए कुशल कारीगर बुक करें।"
  ],
  "१. सेवा निवडा आणि कारागीर बोलवा": [
    "1. Select Service & Request Worker",
    "१. सेवा निवडा आणि कारागीर बोलवा",
    "1. सेवा चुनें और कारीगर बुलाएं"
  ],
  "इलेक्ट्रिशियन, प्लंबर किंवा कोणतीही सेवा निवडा. १५ ते २० मिनिटांत व्हेरिफाय स्थानिक कारागीर तुमच्या घरी हजर होतो.": [
    "Choose Electrician, Plumber or any service. Verified local worker arrives at your doorstep in 15-20 mins.",
    "इलेक्ट्रिशियन, प्लंबर किंवा कोणतीही सेवा निवडा. १५ ते २० मिनिटांत व्हेरिफाय स्थानिक कारागीर तुमच्या घरी हजर होतो.",
    "इलेक्ट्रीशियन, प्लंबर या कोई भी सेवा चुनें। 15-20 मिनट में वेरिफाइड स्थानीय कारीगर आपके घर पहुंचता है।"
  ],
  "२. QR स्कॅन करा - लाईव्ह टाइमर चालू": [
    "2. Scan QR - Live Timer Starts",
    "२. QR स्कॅन करा - लाईव्ह टाइमर चालू",
    "2. QR स्कैन करें - लाइव टाइमर शुरू"
  ],
  "कारागीर आल्यावर तुमच्या फोनवरील QR कोड स्कॅन करतो आणि ₹३/मिनिटाचा लाईव्ह टाइमर स्क्रीनवर सुरू होतो.": [
    "When the worker arrives, they scan the QR code on your phone and the ₹3/min live timer starts on screen.",
    "कारागीर आल्यावर तुमच्या फोनवरील QR कोड स्कॅन करतो आणि ₹३/मिनिटाचा लाईव्ह टाइमर स्क्रीनवर सुरू होतो.",
    "कारीगर आने पर आपके फोन का QR कोड स्कैन करता है और स्क्रीन पर ₹3/मिनट का लाइव टाइमर शुरू हो जाता है।"
  ],
  "३. वेळेनुसार व दुकान पावतीसह बिल द्या": [
    "3. Pay by Time & Shop Receipt",
    "३. वेळेनुसार व दुकान पावतीसह बिल द्या",
    "3. समय और दुकान रसीद के अनुसार भुगतान करें"
  ],
  "काम पूर्ण होताच वेळेनुसार मजुरी आणि साहित्याची खरी दुकान पावती तपासून UPI, रोख किंवा Razorpay ने पेमेंट करा.": [
    "Upon completion, verify time-based labor and genuine shop receipt, then pay via UPI, Cash or Razorpay.",
    "काम पूर्ण होताच वेळेनुसार मजुरी आणि साहित्याची खरी दुकान पावती तपासून UPI, रोख किंवा Razorpay ने पेमेंट करा.",
    "काम पूरा होने पर समय के अनुसार मजदूरी और असली दुकान रसीद जांचकर UPI, नकद या Razorpay से भुगतान करें।"
  ],
  "Safe Online Payments - Secured by Razorpay": [
    "Safe Online Payments - Secured by Razorpay",
    "सुरक्षित ऑनलाईन पेमेंट्स - Razorpay द्वारे संरक्षित",
    "सुरक्षित ऑनलाइन भुगतान - Razorpay द्वारा सुरक्षित"
  ],
  "All online transactions on SpeedyHome are secured via Razorpay payment gateway, fully compliant with Reserve Bank of India (RBI) guidelines.": [
    "All online transactions on SpeedyHome are secured via Razorpay payment gateway, fully compliant with Reserve Bank of India (RBI) guidelines.",
    "SpeedyHome वरील सर्व ऑनलाईन व्यवहार RBI नियमांचे पालन करणाऱ्या Razorpay पेमेंट गेटवेद्वारे सुरक्षित आहेत.",
    "SpeedyHome पर सभी ऑनलाइन लेनदेन RBI दिशानिर्देशों के अनुरूप Razorpay पेमेंट गेटवे द्वारा सुरक्षित हैं।"
  ],
  "UPI Payments": [
    "UPI Payments",
    "UPI पेमेंट्स",
    "UPI भुगतान"
  ],
  "Instant 1-click payments via Google Pay, PhonePe, Paytm, and BHIM.": [
    "Instant 1-click payments via Google Pay, PhonePe, Paytm, and BHIM.",
    "Google Pay, PhonePe, Paytm आणि BHIM द्वारे त्वरित १-क्लिक पेमेंट.",
    "Google Pay, PhonePe, Paytm और BHIM के माध्यम से तुरंत 1-क्लिक भुगतान।"
  ],
  "Cards & NetBanking": [
    "Cards & NetBanking",
    "कार्ड्स आणि नेटबँकिंग",
    "कार्ड और नेटबैंकिंग"
  ],
  "RuPay, Visa, MasterCard, and NetBanking across all major Indian banks.": [
    "RuPay, Visa, MasterCard, and NetBanking across all major Indian banks.",
    "सर्व प्रमुख भारतीय बँकांचे RuPay, Visa, MasterCard आणि नेटबँकिंग.",
    "सभी प्रमुख भारतीय बैंकों के RuPay, Visa, MasterCard और नेटबैंकिंग।"
  ],
  "Cash on Delivery (COD)": [
    "Cash on Delivery (COD)",
    "रोख पेमेंट (COD)",
    "कैश ऑन डिलीवरी (COD)"
  ],
  "Convenient option to pay cash directly to the professional after service completion.": [
    "Convenient option to pay cash directly to the professional after service completion.",
    "काम पूर्ण झाल्यावर थेट कारागिराला रोख पैसे देण्याची सोयीस्कर सुविधा.",
    "काम पूरा होने के बाद सीधे कारीगर को नकद भुगतान करने की सुविधा।"
  ],
  "100% Refund Guarantee": [
    "100% Refund Guarantee",
    "१००% रिफंड हमी",
    "100% रिफंड गारंटी"
  ],
  "Direct refund to your bank account within 5 to 7 business days in case of issues.": [
    "Direct refund to your bank account within 5 to 7 business days in case of issues.",
    "अडचण आल्यास ५ ते ७ कामकाजाच्या दिवसांत थेट बँक खात्यात रिफंड.",
    "समस्या होने पर 5 से 7 कार्यदिवसों में सीधे आपके बैंक खाते में रिफंड।"
  ],
  "256-bit SSL Encrypted": [
    "256-bit SSL Encrypted",
    "२५६-बिट SSL एन्क्रिप्टेड",
    "256-बिट SSL एन्क्रिप्टेड"
  ],
  "PCI-DSS Level 1 Compliant": [
    "PCI-DSS Level 1 Compliant",
    "PCI-DSS लेव्हल १ प्रमाणित",
    "PCI-DSS लेवल 1 प्रमाणित"
  ],
  "RBI Regulated Aggregator": [
    "RBI Regulated Aggregator",
    "RBI मान्यताप्राप्त सेवा",
    "RBI विनियमित एग्रीगेटर"
  ],
  "Verified Merchant Platform": [
    "Verified Merchant Platform",
    "व्हेरिफाईड मर्चंट प्लॅटफॉर्म",
    "वेरिफाइड मर्चेंट प्लेटफॉर्म"
  ],
  "✓ Verified Merchant Platform": [
    "✓ Verified Merchant Platform",
    "✓ व्हेरिफाईड मर्चंट प्लॅटफॉर्म",
    "✓ वेरिफाइड मर्चेंट प्लेटफॉर्म"
  ],
  "Mobile Ready": [
    "Mobile Ready",
    "मोबाईल रेडी",
    "मोबाइल रेडी"
  ],
  "Use the SpeedyHome App on Mobile!": [
    "Use the SpeedyHome App on Mobile!",
    "मोबाईलवर SpeedyHome ॲप वापरा!",
    "मोबाइल पर SpeedyHome ऐप इस्तेमाल करें!"
  ],
  "Install directly from your browser without large app downloads or get the Android APK.": [
    "Install directly from your browser without large app downloads or get the Android APK.",
    "मोठे ॲप डाउनलोड न करता थेट ब्राऊझरमधून इन्स्टॉल करा किंवा Android APK मिळवा.",
    "बड़े ऐप डाउनलोड किए बिना सीधे ब्राउज़र से इंस्टॉल करें या Android APK प्राप्त करें।"
  ],
  "Open Web App": [
    "Open Web App",
    "वेब ॲप उघडा",
    "वेब ऐप खोलें"
  ],
  "Download Android APK": [
    "Download Android APK",
    "Android APK डाउनलोड करा",
    "Android APK डाउनलोड करें"
  ],
  "Trusted platform providing home maintenance and repair services across Pune. 100% local and verified professionals.": [
    "Trusted platform providing home maintenance and repair services across Pune. 100% local and verified professionals.",
    "पुणेभरात घरगुती देखभाल आणि दुरुस्ती सेवा देणारे विश्वासार्ह व्यासपीठ. १००% स्थानिक आणि पडताळलेले कारागीर.",
    "पुणे भर में होम मेंटेनेंस और रिपेयर सेवाएं देने वाला विश्वसनीय प्लेटफॉर्म। 100% स्थानीय और वेरिफाइड प्रोफेशनल्स।"
  ],
  "Key Services": [
    "Key Services",
    "प्रमुख सेवा",
    "प्रमुख सेवाएं"
  ],
  "Legal & Policies": [
    "Legal & Policies",
    "कायदेशीर व धोरणे",
    "कानूनी और नीतियां"
  ],
  "Service Delivery Policy": [
    "Service Delivery Policy",
    "सेवा वितरण धोरण",
    "सेवा वितरण नीति"
  ],
  "Refund & Cancellation": [
    "Refund & Cancellation",
    "परतावा आणि रद्दीकरण",
    "रिफंड और रद्दीकरण"
  ],
  "Registered Office": [
    "Registered Office",
    "नोंदणीकृत कार्यालय",
    "पंजीकृत कार्यालय"
  ],
  "Admin Portal": [
    "Admin Portal",
    "ॲडमिन पोर्टल",
    "एडमिन पोर्टल"
  ],
  "Owner Admin Login": [
    "Owner Admin Login",
    "मालक ॲडमिन लॉगिन",
    "ओनर एडमिन लॉगिन"
  ],
  "Working Hours: 8:00 AM to 8:00 PM (Mon-Sun)": [
    "Working Hours: 8:00 AM to 8:00 PM (Mon-Sun)",
    "कामकाजाची वेळ: सकाळी ८ ते रात्री ८ (सोम-रवि)",
    "कार्य समय: सुबह 8 से रात 8 बजे (सोम-रवि)"
  ],
  "© 2026 SpeedyHome. All rights reserved. 100% Secure Online Transactions processed via Razorpay Payment Gateway.": [
    "© 2026 SpeedyHome. All rights reserved. 100% Secure Online Transactions processed via Razorpay Payment Gateway.",
    "© २०२६ SpeedyHome. सर्व हक्क राखीव. Razorpay पेमेंट गेटवेद्वारे १००% सुरक्षित ऑनलाईन व्यवहार.",
    "© 2026 SpeedyHome. सर्वाधिकार सुरक्षित। Razorpay पेमेंट गेटवे के माध्यम से 100% सुरक्षित ऑनलाइन लेनदेन।"
  ],
  "Electrician Services (₹३/मि.)": [
    "Electrician Services (₹3/min)",
    "इलेक्ट्रिशियन सेवा (₹३/मि.)",
    "इलेक्ट्रीशियन सेवाएं (₹3/मिनट)"
  ],
  "Plumbing Services (₹३/मि.)": [
    "Plumbing Services (₹3/min)",
    "प्लंबिंग सेवा (₹३/मि.)",
    "प्लंबिंग सेवाएं (₹3/मिनट)"
  ],
  "Appliance Repair (₹३/मि.)": [
    "Appliance Repair (₹3/min)",
    "उपकरण दुरुस्ती (₹३/मि.)",
    "उपकरण रिपेयर (₹3/मिनट)"
  ],
  "Carpentry & Furniture (₹३/मि.)": [
    "Carpentry & Furniture (₹3/min)",
    "सुतारकाम व फर्निचर (₹३/मि.)",
    "कारपेंटरी और फर्नीचर (₹3/मिनट)"
  ],
  "Electrician Services": [
    "Electrician Services",
    "इलेक्ट्रिशियन सेवा",
    "इलेक्ट्रीशियन सेवाएं"
  ],
  "Plumbing Services": [
    "Plumbing Services",
    "प्लंबिंग सेवा",
    "प्लंबिंग सेवाएं"
  ],
  "Deep Home Cleaning": [
    "Deep Home Cleaning",
    "संपूर्ण घर सफाई",
    "डीप होम क्लीनिंग"
  ],
  "Home Painting Services": [
    "Home Painting Services",
    "घर पेंटिंग सेवा",
    "होम पेंटिंग सेवाएं"
  ],
  "Carpentry & Furniture": [
    "Carpentry & Furniture",
    "सुतारकाम व फर्निचर",
    "कारपेंटरी और फर्नीचर"
  ],
  "Locksmith Services": [
    "Locksmith Services",
    "कुलूप दुरुस्ती सेवा",
    "ताला रिपेयर सेवाएं"
  ],
  "Pest Control Services": [
    "Pest Control Services",
    "पेस्ट कंट्रोल सेवा",
    "पेस्ट कंट्रोल सेवाएं"
  ],
  "Gardening & Plant Care": [
    "Gardening & Plant Care",
    "बागकाम व झाडांची निगा",
    "बागवानी और पौधों की देखभाल"
  ],
  "Packers & Movers (Moving & Shifting Services)": [
    "Packers & Movers (Moving & Shifting Services)",
    "पॅकर्स अँड मूव्हर्स (सामान वाहतूक सेवा)",
    "पैकर्स एंड मूवर्स (सामान शिफ्टिंग सेवाएं)"
  ],
  "Pune City Services": [
    "Pune City Services",
    "पुणे शहर सेवा",
    "पुणे शहर सेवाएं"
  ],
  "Install App": [
    "Install App",
    "ॲप इन्स्टॉल करा",
    "ऐप इंस्टॉल करें"
  ],
  "AI Care": [
    "AI Care",
    "AI मदत",
    "AI केयर"
  ],
  "Customer": [
    "Customer",
    "ग्राहक",
    "ग्राहक"
  ],
  "Customer Signup": [
    "Customer Signup",
    "ग्राहक नोंदणी",
    "ग्राहक साइनअप"
  ],
  "Customer Sign In": [
    "Customer Sign In",
    "ग्राहक लॉगिन",
    "ग्राहक साइन इन"
  ],
  "Worker Signup": [
    "Worker Signup",
    "कामगार नोंदणी",
    "वर्कर साइनअप"
  ],
  "Worker Sign In": [
    "Worker Sign In",
    "कामगार लॉगिन",
    "वर्कर साइन इन"
  ],
  "Create account using Email OTP & Password": [
    "Create account using Email OTP & Password",
    "ईमेल OTP आणि पासवर्ड वापरून खाते तयार करा",
    "ईमेल OTP और पासवर्ड से खाता बनाएं"
  ],
  "Create account with Photo, Aadhaar KYC, OTP & Password": [
    "Create account with Photo, Aadhaar KYC, OTP & Password",
    "फोटो, आधार KYC, OTP आणि पासवर्डसह खाते तयार करा",
    "फोटो, आधार KYC, OTP और पासवर्ड के साथ खाता बनाएं"
  ],
  "Enter your registered mobile number and password to sign in": [
    "Enter your registered mobile number and password to sign in",
    "लॉगिन करण्यासाठी तुमचा नोंदणीकृत मोबाईल नंबर आणि पासवर्ड टाका",
    "साइन इन करने के लिए अपना पंजीकृत मोबाइल नंबर और पासवर्ड डालें"
  ],
  "Basic Details": [
    "Basic Details",
    "मूलभूत माहिती",
    "बुनियादी जानकारी"
  ],
  "KYC Verification": [
    "KYC Verification",
    "KYC पडताळणी",
    "KYC सत्यापन"
  ],
  "Full Name:": [
    "Full Name:",
    "पूर्ण नाव:",
    "पूरा नाम:"
  ],
  "Enter full name": [
    "Enter full name",
    "पूर्ण नाव टाका",
    "पूरा नाम दर्ज करें"
  ],
  "Mobile Number:": [
    "Mobile Number:",
    "मोबाईल नंबर:",
    "मोबाइल नंबर:"
  ],
  "10-digit mobile number": [
    "10-digit mobile number",
    "१०-अंकी मोबाईल नंबर",
    "10 अंकों का मोबाइल नंबर"
  ],
  "Email ID:": [
    "Email ID:",
    "ईमेल आयडी:",
    "ईमेल आईडी:"
  ],
  "e.g. name@gmail.com": [
    "e.g. name@gmail.com",
    "उदा. name@gmail.com",
    "जैसे name@gmail.com"
  ],
  "Password:": [
    "Password:",
    "पासवर्ड:",
    "पासवर्ड:"
  ],
  "Enter password (min 6 characters)": [
    "Enter password (min 6 characters)",
    "पासवर्ड टाका (किमान ६ अक्षरे)",
    "पासवर्ड दर्ज करें (न्यूनतम 6 अक्षर)"
  ],
  "Work Expertise (Service):": [
    "Work Expertise (Service):",
    "कामाचा प्रकार (सेवा):",
    "कार्य विशेषज्ञता (सेवा):"
  ],
  "Forgot Password?": [
    "Forgot Password?",
    "पासवर्ड विसरलात?",
    "पासवर्ड भूल गए?"
  ],
  "Back to Basic Details": [
    "Back to Basic Details",
    "मूलभूत माहितीवर परत जा",
    "बुनियादी विवरण पर वापस जाएं"
  ],
  "Step 2 of 2": [
    "Step 2 of 2",
    "पायरी २ पैकी २",
    "चरण 2 का 2"
  ],
  "Step 1 of 2: Basic Details & Expertise": [
    "Step 1 of 2: Basic Details & Expertise",
    "पायरी १ पैकी २: मूलभूत माहिती व कौशल्य",
    "चरण 1 का 2: बुनियादी विवरण और विशेषज्ञता"
  ],
  "Step 2 of 2: KYC & Document Verification": [
    "Step 2 of 2: KYC & Document Verification",
    "पायरी २ पैकी २: KYC व कागदपत्र पडताळणी",
    "चरण 2 का 2: KYC और दस्तावेज़ सत्यापन"
  ],
  "Worker Photo / Live Selfie": [
    "Worker Photo / Live Selfie",
    "कामगाराचा फोटो / लाईव्ह सेल्फी",
    "वर्कर फोटो / लाइव सेल्फी"
  ],
  "Selfie Added": [
    "Selfie Added",
    "सेल्फी जोडली",
    "सेल्फी जोड़ी गई"
  ],
  "Take a live selfie or upload a photo to create your account. This photo will be displayed on your Worker Dashboard.": [
    "Take a live selfie or upload a photo to create your account. This photo will be displayed on your Worker Dashboard.",
    "खाते तयार करण्यासाठी लाईव्ह सेल्फी घ्या किंवा फोटो अपलोड करा. हा फोटो तुमच्या कामगार डॅशबोर्डवर दिसेल.",
    "खाता बनाने के लिए लाइव सेल्फी लें या फोटो अपलोड करें। यह फोटो आपके वर्कर डैशबोर्ड पर दिखेगी।"
  ],
  "Take Selfie": [
    "Take Selfie",
    "सेल्फी घ्या",
    "सेल्फी लें"
  ],
  "Gallery": [
    "Gallery",
    "गॅलरी",
    "गैलरी"
  ],
  "Take a live selfie using camera or choose a photo from gallery.": [
    "Take a live selfie using camera or choose a photo from gallery.",
    "कॅमेऱ्याने लाईव्ह सेल्फी घ्या किंवा गॅलरीतून फोटो निवडा.",
    "कैमरे से लाइव सेल्फी लें या गैलरी से फोटो चुनें।"
  ],
  "Aadhaar Card Photo": [
    "Aadhaar Card Photo",
    "आधार कार्ड फोटो",
    "आधार कार्ड फोटो"
  ],
  "Aadhaar Added": [
    "Aadhaar Added",
    "आधार जोडले",
    "आधार जोड़ा गया"
  ],
  "A clear photo of your Aadhaar card is required for safety and KYC verification. Work can begin after verification.": [
    "A clear photo of your Aadhaar card is required for safety and KYC verification. Work can begin after verification.",
    "सुरक्षेसाठी आणि KYC पडताळणीसाठी तुमच्या आधार कार्डचा स्पष्ट फोटो आवश्यक आहे. पडताळणीनंतर काम सुरू करता येईल.",
    "सुरक्षा और KYC सत्यापन के लिए आपके आधार कार्ड की स्पष्ट फोटो आवश्यक है। सत्यापन के बाद काम शुरू हो सकेगा।"
  ],
  "Take Photo": [
    "Take Photo",
    "फोटो काढा",
    "फोटो लें"
  ],
  "Upload a clear photo of the front of your Aadhaar card.": [
    "Upload a clear photo of the front of your Aadhaar card.",
    "तुमच्या आधार कार्डच्या पुढील बाजूचा स्पष्ट फोटो अपलोड करा.",
    "अपने आधार कार्ड के आगे के हिस्से की स्पष्ट फोटो अपलोड करें।"
  ],
  "Next: Upload Documents": [
    "Next: Upload Documents",
    "पुढे: कागदपत्रे अपलोड करा",
    "आगे: दस्तावेज़ अपलोड करें"
  ],
  "Send OTP & Verify": [
    "Send OTP & Verify",
    "OTP पाठवा आणि व्हेरिफाय करा",
    "OTP भेजें और सत्यापित करें"
  ],
  "Send OTP & Register": [
    "Send OTP & Register",
    "OTP पाठवा आणि नोंदणी करा",
    "OTP भेजें और रजिस्टर करें"
  ],
  "Sign In": [
    "Sign In",
    "लॉगिन करा (Sign In)",
    "साइन इन करें"
  ],
  "Sign Up": [
    "Sign Up",
    "नोंदणी करा (Sign Up)",
    "साइन अप करें"
  ],
  "Already have an account?": [
    "Already have an account?",
    "आधीपासून खाते आहे का?",
    "क्या आपके पास पहले से खाता है?"
  ],
  "Don't have an account?": [
    "Don't have an account?",
    "खाते नाहीये का?",
    "क्या आपका खाता नहीं है?"
  ],
  "Let's verify your number": [
    "Let's verify your number",
    "चला तुमचा नंबर पडताळूया",
    "आइए आपका नंबर सत्यापित करें"
  ],
  "We've sent a 4-digit code to your email. It will auto-verify once entered.": [
    "We've sent a 4-digit code to your email. It will auto-verify once entered.",
    "आम्ही तुमच्या ईमेलवर ४-अंकी कोड पाठवला आहे. तो टाकल्यावर आपोआप पडताळला जाईल.",
    "हमने आपके ईमेल पर 4 अंकों का कोड भेजा है। दर्ज करते ही यह स्वतः सत्यापित हो जाएगा।"
  ],
  "Verifying securely...": [
    "Verifying securely...",
    "सुरक्षित पडताळणी सुरू आहे...",
    "सुरक्षित सत्यापन हो रहा है..."
  ],
  "Verify & Signup": [
    "Verify & Signup",
    "पडताळा आणि नोंदणी पूर्ण करा",
    "सत्यापित करें और साइनअप करें"
  ],
  "🔄 Resend OTP": [
    "🔄 Resend OTP",
    "🔄 OTP पुन्हा पाठवा",
    "🔄 OTP पुनः भेजें"
  ],
  "Secure verification": [
    "Secure verification",
    "सुरक्षित पडताळणी",
    "सुरक्षित सत्यापन"
  ],
  "Verified successfully!": [
    "Verified successfully!",
    "यशस्वीरित्या पडताळले!",
    "सफलतापूर्वक सत्यापित!"
  ],
  "Your account is ready": [
    "Your account is ready",
    "तुमचे खाते तयार आहे",
    "आपका खाता तैयार है"
  ],
  "New Password:": [
    "New Password:",
    "नवीन पासवर्ड:",
    "नया पासवर्ड:"
  ],
  "Enter new password (min 6 characters)": [
    "Enter new password (min 6 characters)",
    "नवीन पासवर्ड टाका (किमान ६ अक्षरे)",
    "नया पासवर्ड दर्ज करें (न्यूनतम 6 अक्षर)"
  ],
  "Confirm New Password:": [
    "Confirm New Password:",
    "नवीन पासवर्डची खात्री करा:",
    "नया पासवर्ड पुष्टि करें:"
  ],
  "Re-enter new password": [
    "Re-enter new password",
    "नवीन पासवर्ड पुन्हा टाका",
    "नया पासवर्ड फिर से दर्ज करें"
  ],
  "Update Password": [
    "Update Password",
    "पासवर्ड अपडेट करा",
    "पासवर्ड अपडेट करें"
  ],
  "Reset Password": [
    "Reset Password",
    "पासवर्ड रीसेट करा",
    "पासवर्ड रीसेट करें"
  ],
  "Terms & Conditions": [
    "Terms & Conditions",
    "अटी व शर्ती",
    "नियम और शर्तें"
  ],
  "SpeedyHome Services": [
    "SpeedyHome Services",
    "SpeedyHome सेवा",
    "SpeedyHome सेवाएं"
  ],
  "Welcome to SpeedyHome Services. Please accept our Terms of Service & Privacy Policy to proceed.": [
    "Welcome to SpeedyHome Services. Please accept our Terms of Service & Privacy Policy to proceed.",
    "SpeedyHome सेवांमध्ये स्वागत आहे. पुढे जाण्यासाठी कृपया आमच्या अटी व गोपनीयता धोरणाला संमती द्या.",
    "SpeedyHome सेवाओं में आपका स्वागत है। आगे बढ़ने के लिए कृपया हमारी सेवा की शर्तों और गोपनीयता नीति को स्वीकार करें।"
  ],
  "Verified Pune service partners & transparent pricing": [
    "Verified Pune service partners & transparent pricing",
    "पुण्यातील पडताळलेले सेवा भागीदार व पारदर्शक दर",
    "पुणे के वेरिफाइड सेवा भागीदार और पारदर्शी मूल्य"
  ],
  "Safe bookings & customer data privacy compliance": [
    "Safe bookings & customer data privacy compliance",
    "सुरक्षित बुकिंग व ग्राहक डेटा गोपनीयता संरक्षण",
    "सुरक्षित बुकिंग और ग्राहक डेटा गोपनीयता सुरक्षा"
  ],
  "By clicking \"I Agree & Continue\", you agree to our": [
    "By clicking \"I Agree & Continue\", you agree to our",
    "\"मी सहमत आहे व पुढे जा\" वर क्लिक करून तुम्ही आमच्या अटी मान्य करता:",
    "\"मैं सहमत हूँ और आगे बढ़ें\" पर क्लिक करके आप हमारी शर्तों से सहमत होते हैं:"
  ],
  "Terms of services": [
    "Terms of services",
    "सेवा अटी",
    "सेवा की शर्तें"
  ],
  "and": [
    "and",
    "आणि",
    "और"
  ],
  "Privacy Policy": [
    "Privacy Policy",
    "गोपनीयता धोरण",
    "गोपनीयता नीति"
  ],
  "Privacy policy": [
    "Privacy policy",
    "गोपनीयता धोरण",
    "गोपनीयता नीति"
  ],
  "I Agree & Continue": [
    "I Agree & Continue",
    "मी सहमत आहे व पुढे जा",
    "मैं सहमत हूँ और आगे बढ़ें"
  ],
  "Take Live Selfie": [
    "Take Live Selfie",
    "लाईव्ह सेल्फी घ्या",
    "लाइव सेल्फी लें"
  ],
  "Position your face inside the frame": [
    "Position your face inside the frame",
    "तुमचा चेहरा फ्रेममध्ये ठेवा",
    "अपना चेहरा फ्रेम के अंदर रखें"
  ],
  "Face Guide": [
    "Face Guide",
    "चेहरा मार्गदर्शक",
    "चेहरा गाइड"
  ],
  "Starting camera...": [
    "Starting camera...",
    "कॅमेरा सुरू होत आहे...",
    "कैमरा शुरू हो रहा है..."
  ],
  "Camera Not Accessible": [
    "Camera Not Accessible",
    "कॅमेरा उपलब्ध नाही",
    "कैमरा उपलब्ध नहीं है"
  ],
  "Please grant camera permission or use the file upload option.": [
    "Please grant camera permission or use the file upload option.",
    "कृपया कॅमेरा परवानगी द्या किंवा फाईल अपलोड पर्याय वापरा.",
    "कृपया कैमरा अनुमति दें या फ़ाइल अपलोड विकल्प का उपयोग करें।"
  ],
  "Select Photo from Device": [
    "Select Photo from Device",
    "डिव्हाइसवरून फोटो निवडा",
    "डिवाइस से फोटो चुनें"
  ],
  "Capture Photo": [
    "Capture Photo",
    "फोटो काढा",
    "फोटो खींचें"
  ],
  "Cancel": [
    "Cancel",
    "रद्द करा",
    "रद्द करें"
  ],
  "Edit Profile": [
    "Edit Profile",
    "प्रोफाइल बदला",
    "प्रोफ़ाइल बदलें"
  ],
  "Edit profile": [
    "Edit profile",
    "प्रोफाइल बदला",
    "प्रोफ़ाइल बदलें"
  ],
  "Your Orders": [
    "Your Orders",
    "तुमच्या ऑर्डर्स",
    "आपके ऑर्डर"
  ],
  "वॉलेट: ₹": [
    "Wallet: ₹",
    "वॉलेट: ₹",
    "वॉलेट: ₹"
  ],
  "लॉगआउट": [
    "Logout",
    "लॉगआउट",
    "लॉगआउट"
  ],
  "लॉगआउट (Sign Out)": [
    "Logout (Sign Out)",
    "लॉगआउट (Sign Out)",
    "लॉगआउट (साइन आउट)"
  ],
  "Sign out (लॉग आउट)": [
    "Sign Out",
    "लॉग आउट (Sign Out)",
    "साइन आउट (लॉग आउट)"
  ],
  "Sign Out": [
    "Sign Out",
    "लॉग आउट",
    "साइन आउट"
  ],
  "📍 Pune Verified": [
    "📍 Pune Verified",
    "📍 पुणे व्हेरिफाईड",
    "📍 पुणे वेरिफाइड"
  ],
  "ॲप बंद असतानाही ऑर्डर अपडेट्स मिळवा:": [
    "Get order updates even when the app is closed:",
    "ॲप बंद असतानाही ऑर्डर अपडेट्स मिळवा:",
    "ऐप बंद होने पर भी ऑर्डर अपडेट प्राप्त करें:"
  ],
  "कामगार स्वीकारल्याचे व निघाल्याचे नोटिफिकेशन थेट मोबाईलवर मिळवण्यासाठी सुरू करा.": [
    "Enable to receive instant notifications on your phone when a worker accepts and is on the way.",
    "कामगार स्वीकारल्याचे व निघाल्याचे नोटिफिकेशन थेट मोबाईलवर मिळवण्यासाठी सुरू करा.",
    "जब वर्कर ऑर्डर स्वीकारे और रास्ते में हो, तो मोबाइल पर तुरंत नोटिफिकेशन पाने के लिए चालू करें।"
  ],
  "सुरू करा (Enable)": [
    "Enable",
    "सुरू करा (Enable)",
    "चालू करें (Enable)"
  ],
  "टेस्ट": [
    "Test",
    "टेस्ट",
    "टेस्ट"
  ],
  "Book Your Appointment": [
    "Book Your Appointment",
    "तुमची अपॉइंटमेंट बुक करा",
    "अपनी अपॉइंटमेंट बुक करें"
  ],
  "पुण्यातील विश्वासू कारागीरांसाठी फॉर्म भरा किंवा सोसायटी पास निवडा.": [
    "Fill the form for trusted Pune professionals or select a Society Pass.",
    "पुण्यातील विश्वासू कारागीरांसाठी फॉर्म भरा किंवा सोसायटी पास निवडा.",
    "पुणे के विश्वसनीय कारीगरों के लिए फॉर्म भरें या सोसाइटी पास चुनें।"
  ],
  "🏢 सोसायटी पास (Bulk Pass)": [
    "🏢 Society Pass (Bulk Pass)",
    "🏢 सोसायटी पास (Bulk Pass)",
    "🏢 सोसाइटी पास (बल्क पास)"
  ],
  "SELECT SERVICE": [
    "SELECT SERVICE",
    "सेवा निवडा (SELECT SERVICE)",
    "सेवा चुनें (SELECT SERVICE)"
  ],
  "FULL NAME": [
    "FULL NAME",
    "पूर्ण नाव (FULL NAME)",
    "पूरा नाम (FULL NAME)"
  ],
  "Your full name": [
    "Your full name",
    "तुमचे पूर्ण नाव",
    "आपका पूरा नाम"
  ],
  "MOBILE NUMBER": [
    "MOBILE NUMBER",
    "मोबाईल नंबर (MOBILE NUMBER)",
    "मोबाइल नंबर (MOBILE NUMBER)"
  ],
  "mobile number": [
    "10-digit mobile number",
    "१० अंकी मोबाईल नंबर",
    "10 अंकों का मोबाइल नंबर"
  ],
  "10-digit mobile": [
    "10-digit mobile",
    "१० अंकी मोबाईल",
    "10 अंकों का मोबाइल"
  ],
  "SELECT AREA (PUNE)": [
    "SELECT AREA (PUNE)",
    "परिसर निवडा (पुणे)",
    "क्षेत्र चुनें (पुणे)"
  ],
  "FULL ADDRESS (घर किंवा कामाचा पत्ता)": [
    "FULL ADDRESS (Home or Work Address)",
    "पूर्ण पत्ता (घर किंवा कामाचा पत्ता)",
    "पूरा पता (घर या काम का पता)"
  ],
  "अचूक लोकेशन मिळवा (GPS)": [
    "Get Exact Location (GPS)",
    "अचूक लोकेशन मिळवा (GPS)",
    "सटीक लोकेशन प्राप्त करें (GPS)"
  ],
  "House number, flat, society, landmark, street...": [
    "House number, flat, society, landmark, street...",
    "घर क्र., फ्लॅट, सोसायटी, जवळची खूण, रस्ता...",
    "मकान नं., फ्लैट, सोसाइटी, लैंडमार्क, गली..."
  ],
  "House number, flat, society, street or landmark...": [
    "House number, flat, society, street or landmark...",
    "घर क्र., फ्लॅट, सोसायटी, रस्ता किंवा खूण...",
    "मकान नं., फ्लैट, सोसाइटी, सड़क या लैंडमार्क..."
  ],
  "पत्ता सेव्ह आहे (Saved)": [
    "Address Saved",
    "पत्ता सेव्ह आहे (Saved)",
    "पता सेव है (Saved)"
  ],
  "पत्ता सेव्ह केला (Auto-saved)": [
    "Address Auto-saved",
    "पत्ता सेव्ह केला (Auto-saved)",
    "पता स्वतः सेव किया गया"
  ],
  "मॅपवर जागा निश्चित केली": [
    "Location pinned on map",
    "मॅपवर जागा निश्चित केली",
    "मैप पर स्थान पिन किया गया"
  ],
  "पत्ता व अचूक GPS सेव्ह झाले": [
    "Address & exact GPS saved",
    "पत्ता व अचूक GPS सेव्ह झाले",
    "पता और सटीक GPS सेव हो गया"
  ],
  "घराची अचूक जागा मॅपवर निश्चित केली!": [
    "Exact home location pinned on map!",
    "घराची अचूक जागा मॅपवर निश्चित केली!",
    "घर की सटीक लोकेशन मैप पर पिन की गई!"
  ],
  "Edit": [
    "Edit",
    "बदला",
    "बदलें"
  ],
  "✏ Edit": [
    "✏ Edit",
    "✏ बदला",
    "✏ बदलें"
  ],
  "अचूक GPS जोडले": [
    "Exact GPS Attached",
    "अचूक GPS जोडले",
    "सटीक GPS जोड़ा गया"
  ],
  "मॅपवर पहा": [
    "View on Map",
    "मॅपवर पहा",
    "मैप पर देखें"
  ],
  "घराची अचूक जागा (मॅपवर पिन हलवा):": [
    "Exact Home Location (Adjust pin on map):",
    "घराची अचूक जागा (मॅपवर पिन हलवा):",
    "घर की सटीक लोकेशन (मैप पर पिन हिलाएं):"
  ],
  "चालू GPS घ्या": [
    "Detect Current GPS",
    "चालू GPS घ्या",
    "वर्तमान GPS लें"
  ],
  "मॅपवर कुठेही टॅप करा किंवा लाल पिन ड्रॅग करा": [
    "Tap anywhere on map or drag the red pin",
    "मॅपवर कुठेही टॅप करा किंवा लाल पिन ड्रॅग करा",
    "मैप पर कहीं भी टैप करें या लाल पिन ड्रैग करें"
  ],
  "GPS शोधत आहे...": [
    "Detecting GPS...",
    "GPS शोधत आहे...",
    "GPS खोज रहे हैं..."
  ],
  "GPS अचूक शोधत आहे...": [
    "Detecting exact GPS...",
    "GPS अचूक शोधत आहे...",
    "सटीक GPS खोज रहे हैं..."
  ],
  "सॅटेलाइट GPS सिग्नल शोधत आहे...": [
    "Searching satellite GPS signal...",
    "सॅटेलाइट GPS सिग्नल शोधत आहे...",
    "सैटेलाइट GPS सिग्नल खोज रहे हैं..."
  ],
  "सॅटेलाइट GPS शोधत आहे...": [
    "Searching satellite GPS...",
    "सॅटेलाइट GPS शोधत आहे...",
    "सैटेलाइट GPS खोज रहे हैं..."
  ],
  "✓ GPS स्थान मिळाले": [
    "✓ GPS Location Found",
    "✓ GPS स्थान मिळाले",
    "✓ GPS लोकेशन मिल गई"
  ],
  "GPS स्थान घ्या": [
    "Get GPS Location",
    "GPS स्थान घ्या",
    "GPS लोकेशन लें"
  ],
  "GPS लॉक": [
    "GPS Locked",
    "GPS लॉक",
    "GPS लॉक"
  ],
  "अचूक GPS": [
    "Exact GPS",
    "अचूक GPS",
    "सटीक GPS"
  ],
  "वेळेनुसार बिलिंग (PAY-PER-MINUTE)": [
    "PAY-PER-MINUTE BILLING",
    "वेळेनुसार बिलिंग (PAY-PER-MINUTE)",
    "समय के अनुसार बिलिंग (PAY-PER-MINUTE)"
  ],
  "थेट कामाच्या वेळेनुसार बिलिंग (Live Timer)": [
    "Live Work Time Billing (Live Timer)",
    "थेट कामाच्या वेळेनुसार बिलिंग (Live Timer)",
    "लाइव काम के समय के अनुसार बिलिंग (Live Timer)"
  ],
  "₹३ / मिनिट": [
    "₹3 / min",
    "₹३ / मिनिट",
    "₹3 / मिनट"
  ],
  "₹३/मिनिट": [
    "₹3/min",
    "₹३/मिनिट",
    "₹3/मिनट"
  ],
  "जेवढा वेळ कामगार काम करेल, फक्त तितकेच पैसे द्या (₹१८० / तास). कामगार आल्यावर QR स्कॅन झाल्यावरच वेळ मोजली जाईल.": [
    "Pay only for the exact time the worker works (₹180/hr). Timer starts only after the worker scans the QR upon arrival.",
    "जेवढा वेळ कामगार काम करेल, फक्त तितकेच पैसे द्या (₹१८० / तास). कामगार आल्यावर QR स्कॅन झाल्यावरच वेळ मोजली जाईल.",
    "कारीगर जितने समय काम करेगा, केवल उतने ही पैसे दें (₹180/घंटा)। कारीगर आने पर QR स्कैन करने के बाद ही समय गिना जाएगा।"
  ],
  "किमान चार्ज (Base Fare):": [
    "Base Fare:",
    "किमान चार्ज (Base Fare):",
    "न्यूनतम शुल्क (Base Fare):"
  ],
  "(पहिली २० मिनिटे)": [
    "(First 20 mins)",
    "(पहिली २० मिनिटे)",
    "(पहले 20 मिनट)"
  ],
  "त्यानंतर:": [
    "After that:",
    "त्यानंतर:",
    "उसके बाद:"
  ],
  "DATE": [
    "DATE",
    "तारीख (DATE)",
    "तारीख (DATE)"
  ],
  "TIME": [
    "TIME",
    "वेळ (TIME)",
    "समय (TIME)"
  ],
  "PHOTO (OPTIONAL)": [
    "PHOTO (OPTIONAL)",
    "फोटो (ऐच्छिक)",
    "फोटो (वैकल्पिक)"
  ],
  "VOICE NOTE (OPTIONAL)": [
    "VOICE NOTE (OPTIONAL)",
    "व्हॉइस नोट (ऐच्छिक)",
    "वॉइस नोट (वैकल्पिक)"
  ],
  "Attached": [
    "Attached",
    "जोडले",
    "संलग्न"
  ],
  "Explain your work by voice": [
    "Explain your work by voice",
    "तुमचे काम आवाजात समजावून सांगा",
    "अपने काम को आवाज से समझाएं"
  ],
  "Record a clear voice message (up to 30 seconds)": [
    "Record a clear voice message (up to 30 seconds)",
    "स्पष्ट व्हॉइस मेसेज रेकॉर्ड करा (३० सेकंदांपर्यंत)",
    "एक स्पष्ट वॉइस मैसेज रिकॉर्ड करें (30 सेकंड तक)"
  ],
  "🎙️ Record Voice": [
    "🎙️ Record Voice",
    "🎙️ आवाज रेकॉर्ड करा",
    "🎙️ आवाज रिकॉर्ड करें"
  ],
  "Recording Voice Note...": [
    "Recording Voice Note...",
    "व्हॉइस नोट रेकॉर्ड होत आहे...",
    "वॉइस नोट रिकॉर्ड हो रहा है..."
  ],
  "Speak clearly. Recording will auto-stop at 30 seconds.": [
    "Speak clearly. Recording will auto-stop at 30 seconds.",
    "स्पष्ट बोला. ३० सेकंदांनी रेकॉर्डिंग आपोआप थांबेल.",
    "साफ बोलें। 30 सेकंड पर रिकॉर्डिंग अपने आप रुक जाएगी।"
  ],
  "Stop & Save": [
    "Stop & Save",
    "थांबवा आणि सेव्ह करा",
    "रोकें और सेव करें"
  ],
  "Voice Note Attached": [
    "Voice Note Attached",
    "व्हॉइस नोट जोडली",
    "वॉइस नोट संलग्न"
  ],
  "Delete / Re-record": [
    "Delete / Re-record",
    "हटवा / पुन्हा रेकॉर्ड करा",
    "हटाएं / फिर से रिकॉर्ड करें"
  ],
  "Audio preview is verified and will be delivered to the assigned worker.": [
    "Audio preview is verified and will be delivered to the assigned worker.",
    "ऑडिओ प्रिव्ह्यू तपासला असून तो नेमलेल्या कामगारापर्यंत पोहोचवला जाईल.",
    "ऑडियो प्रीव्यू सत्यापित है और इसे नियुक्त वर्कर को भेजा जाएगा।"
  ],
  "बुकिंग प्रकार निवडा (Choose Booking Type)": [
    "Choose Booking Type",
    "बुकिंग प्रकार निवडा (Choose Booking Type)",
    "बुकिंग प्रकार चुनें"
  ],
  "📅 Normal Booking": [
    "📅 Normal Booking",
    "📅 नियमित बुकिंग (Normal)",
    "📅 सामान्य बुकिंग (Normal)"
  ],
  "नियमित": [
    "Regular",
    "नियमित",
    "नियमित"
  ],
  "📅 नियमित": [
    "📅 Regular",
    "📅 नियमित",
    "📅 नियमित"
  ],
  "ठरलेल्या तारीख व वेळेवर सेवा (कोणतेही ॲडव्हान्स नाही)": [
    "Service at scheduled date & time (No advance)",
    "ठरलेल्या तारीख व वेळेवर सेवा (कोणतेही ॲडव्हान्स नाही)",
    "निर्धारित तारीख व समय पर सेवा (कोई एडवांस नहीं)"
  ],
  "🚨 Emergency Booking": [
    "🚨 Emergency Booking",
    "🚨 तातडीची बुकिंग (Emergency)",
    "🚨 आपातकालीन बुकिंग (Emergency)"
  ],
  "१०-MIN SOS": [
    "10-MIN SOS",
    "१०-MIN SOS",
    "10-MIN SOS"
  ],
  "🚨 १०-Min SOS": [
    "🚨 10-Min SOS",
    "🚨 १०-Min SOS",
    "🚨 10-Min SOS"
  ],
  "१० मिनिटांत तातडीची मदत. ₹५० ॲडव्हान्स आवश्यक.": [
    "Urgent help in 10 mins. ₹50 advance required.",
    "१० मिनिटांत तातडीची मदत. ₹५० ॲडव्हान्स आवश्यक.",
    "10 मिनट में तुरंत सहायता। ₹50 एडवांस आवश्यक।"
  ],
  "१०-मिनिट इमर्जन्सी SOS मोड सक्रिय!": [
    "10-Minute Emergency SOS Mode Active!",
    "१०-मिनिट इमर्जन्सी SOS मोड सक्रिय!",
    "10-मिनट इमरजेंसी SOS मोड सक्रिय!"
  ],
  "₹५० ॲडव्हान्स": [
    "₹50 Advance",
    "₹५० ॲडव्हान्स",
    "₹50 एडवांस"
  ],
  "बुकिंग कन्फर्म करण्यासाठी ₹५० ॲडव्हान्स (स्पीडीहोम फी) भरावे लागेल. पेमेंट होताच १-२ किमी मधील जवळच्या कारागिराला तात्काळ सायरन वाजवून पाठवले जाईल.": [
    "To confirm booking, a ₹50 advance (SpeedyHome fee) is required. On payment, the nearest worker within 1-2 km will be alerted with a siren and dispatched immediately.",
    "बुकिंग कन्फर्म करण्यासाठी ₹५० ॲडव्हान्स (स्पीडीहोम फी) भरावे लागेल. पेमेंट होताच १-२ किमी मधील जवळच्या कारागिराला तात्काळ सायरन वाजवून पाठवले जाईल.",
    "बुकिंग कन्फर्म करने के लिए ₹50 एडवांस (SpeedyHome शुल्क) देना होगा। भुगतान होते ही 1-2 किमी के भीतर नजदीकी कारीगर को तुरंत सायरन बजाकर भेजा जाएगा।"
  ],
  "शिल्लक उपलब्ध)": [
    "balance available)",
    "शिल्लक उपलब्ध)",
    "बैलेंस उपलब्ध)"
  ],
  "शिल्लक)": [
    "balance)",
    "शिल्लक)",
    "बैलेंस)"
  ],
  "या बुकिंगमध्ये तुमचे वॉलेट बॅलन्स बिलातून वजा केले जाईल.": [
    "Your wallet balance will be deducted from the bill in this booking.",
    "या बुकिंगमध्ये तुमचे वॉलेट बॅलन्स बिलातून वजा केले जाईल.",
    "इस बुकिंग में आपका वॉलेट बैलेंस बिल से काट लिया जाएगा।"
  ],
  "100% Satisfaction Guarantee": [
    "100% Satisfaction Guarantee",
    "१००% समाधानाची हमी",
    "100% संतुष्टि गारंटी"
  ],
  "7-Day Guarantee": [
    "7-Day Guarantee",
    "७ दिवसांची हमी",
    "7 दिन की गारंटी"
  ],
  "Free revisit within 7 days if any issue arises in our workmanship.": [
    "Free revisit within 7 days if any issue arises in our workmanship.",
    "कामात कोणतीही अडचण आल्यास ७ दिवसांत मोफत पुनर्भेट.",
    "काम में कोई भी समस्या आने पर 7 दिनों के भीतर मुफ्त दोबारा विजिट।"
  ],
  "Free revisit within 7 days if any issue arises in our workmanship!": [
    "Free revisit within 7 days if any issue arises in our workmanship!",
    "कामात कोणतीही अडचण आल्यास ७ दिवसांत मोफत पुनर्भेट!",
    "काम में कोई भी समस्या आने पर 7 दिनों के भीतर मुफ्त दोबारा विजिट!"
  ],
  "Payment Method": [
    "Payment Method",
    "पेमेंट पद्धत (Payment Method)",
    "भुगतान का तरीका (Payment Method)"
  ],
  "Fast & Secure": [
    "Fast & Secure",
    "जलद आणि सुरक्षित",
    "तेज और सुरक्षित"
  ],
  "Pay Online": [
    "Pay Online",
    "ऑनलाईन भरा (Pay Online)",
    "ऑनलाइन भुगतान करें"
  ],
  "(Instant UPI / QR / NetBanking)": [
    "(Instant UPI / QR / NetBanking)",
    "(त्वरित UPI / QR / नेटबँकिंग)",
    "(तुरंत UPI / QR / नेटबैंकिंग)"
  ],
  "UPI (GPay / PhonePe / Paytm), Cards & NetBanking": [
    "UPI (GPay / PhonePe / Paytm), Cards & NetBanking",
    "UPI (GPay / PhonePe / Paytm), कार्ड्स आणि नेटबँकिंग",
    "UPI (GPay / PhonePe / Paytm), कार्ड और नेटबैंकिंग"
  ],
  "available)": [
    "available)",
    "उपलब्ध)",
    "उपलब्ध)"
  ],
  "Pay After Service": [
    "Pay After Service",
    "कामानंतर पैसे द्या (Pay After Service)",
    "काम के बाद भुगतान करें"
  ],
  "(Cash / Direct UPI to Worker)": [
    "(Cash / Direct UPI to Worker)",
    "(रोख / थेट कामगाराला UPI)",
    "(नकद / सीधे वर्कर को UPI)"
  ],
  "Pay directly once the job is completed to your satisfaction.": [
    "Pay directly once the job is completed to your satisfaction.",
    "काम तुमच्या समाधानानुसार पूर्ण झाल्यावर थेट पेमेंट करा.",
    "आपकी संतुष्टि के अनुसार काम पूरा होने पर सीधे भुगतान करें।"
  ],
  "Bill Summary": [
    "Bill Summary",
    "बिल तपशील (Bill Summary)",
    "बिल सारांश (Bill Summary)"
  ],
  "(per-minute rate note)": [
    "(per-minute rate note)",
    "(प्रति-मिनिट दर नोंद)",
    "(प्रति-मिनट दर विवरण)"
  ],
  "Base Visiting / Booking Charge": [
    "Base Visiting / Booking Charge",
    "किमान व्हिजिट / बुकिंग शुल्क",
    "बेस विजिटिंग / बुकिंग शुल्क"
  ],
  "Wallet Discount": [
    "Wallet Discount",
    "वॉलेट सवलत",
    "वॉलेट छूट"
  ],
  "Estimated Total to Pay:": [
    "Estimated Total to Pay:",
    "अंदाजे देय रक्कम:",
    "अनुमानित कुल देय राशि:"
  ],
  "Book Appointment Now": [
    "Book Appointment Now",
    "आत्ताच अपॉइंटमेंट बुक करा",
    "अभी अपॉइंटमेंट बुक करें"
  ],
  "Book Appointment Now (फक्त ₹३/मि.)": [
    "Book Appointment Now (Only ₹3/min)",
    "आत्ताच अपॉइंटमेंट बुक करा (फक्त ₹३/मि.)",
    "अभी अपॉइंटमेंट बुक करें (सिर्फ ₹3/मिनट)"
  ],
  "Booking in progress...": [
    "Booking in progress...",
    "बुकिंग सुरू आहे...",
    "बुकिंग प्रक्रिया जारी है..."
  ],
  "Live Booking Status": [
    "Live Booking Status",
    "लाईव्ह बुकिंग स्थिती",
    "लाइव बुकिंग स्थिति"
  ],
  "📦 Live Booking Status": [
    "📦 Live Booking Status",
    "📦 लाईव्ह बुकिंग स्थिती",
    "📦 लाइव बुकिंग स्थिति"
  ],
  "नवीन बुकिंग / Close": [
    "New Booking / Close",
    "नवीन बुकिंग / बंद करा",
    "नई बुकिंग / बंद करें"
  ],
  "Finding Worker": [
    "Finding Worker",
    "कामगार शोधत आहोत",
    "कारीगर ढूंढ रहे हैं"
  ],
  "Finding Worker...": [
    "Finding Worker...",
    "कामगार शोधत आहोत...",
    "कारीगर ढूंढ रहे हैं..."
  ],
  "Worker Accepted": [
    "Worker Accepted",
    "कामगाराने स्वीकारले",
    "कारीगर ने स्वीकार किया"
  ],
  "Worker On The Way": [
    "Worker On The Way",
    "कामगार निघाला आहे",
    "कारीगर रास्ते में है"
  ],
  "Worker is on the way...": [
    "Worker is on the way...",
    "कामगार वाटेत आहे...",
    "कारीगर आ रहा है..."
  ],
  "कामगार पोहोचला (Start QR)": [
    "Worker Arrived (Start QR)",
    "कामगार पोहोचला (Start QR)",
    "कारीगर पहुंच गया (Start QR)"
  ],
  "📍 कामगार पत्त्यावर पोहोचला आहे!": [
    "📍 Worker has arrived at your address!",
    "📍 कामगार पत्त्यावर पोहोचला आहे!",
    "📍 कारीगर आपके पते पर पहुंच गया है!"
  ],
  "📍 कामगार पत्त्यावर पोहोचला!": [
    "📍 Worker Arrived!",
    "📍 कामगार पत्त्यावर पोहोचला!",
    "📍 कारीगर पहुंच गया!"
  ],
  "Service:": [
    "Service:",
    "सेवा:",
    "सेवा:"
  ],
  "Budget:": [
    "Budget:",
    "बजेट:",
    "बजट:"
  ],
  "Assigned Worker:": [
    "Assigned Worker:",
    "नेमलेला कामगार:",
    "नियुक्त कारीगर:"
  ],
  "Assigned Worker": [
    "Assigned Worker",
    "नेमलेला कामगार",
    "नियुक्त कारीगर"
  ],
  "Worker Rating:": [
    "Worker Rating:",
    "कामगार रेटिंग:",
    "कारीगर रेटिंग:"
  ],
  "Worker Rating": [
    "Worker Rating",
    "कामगार रेटिंग",
    "कारीगर रेटिंग"
  ],
  "Address:": [
    "Address:",
    "पत्ता:",
    "पता:"
  ],
  "Not Booked Yet": [
    "Not Booked Yet",
    "अद्याप बुक केलेले नाही",
    "अभी तक बुक नहीं हुआ"
  ],
  "Loading...": [
    "Loading...",
    "लोड होत आहे...",
    "लोड हो रहा है..."
  ],
  "Family Safety Card": [
    "Family Safety Card",
    "कुटुंब सुरक्षा कार्ड",
    "फैमिली सेफ्टी कार्ड"
  ],
  "Identity & Police Verified": [
    "Identity & Police Verified",
    "ओळख व पोलीस पडताळणी पूर्ण",
    "पहचान और पुलिस सत्यापित"
  ],
  "Verified Partner": [
    "Verified Partner",
    "पडताळलेला भागीदार",
    "सत्यापित भागीदार"
  ],
  "Home Service": [
    "Home Service",
    "घरगुती सेवा",
    "घरेलू सेवा"
  ],
  "4.9 Verified": [
    "4.9 Verified",
    "४.९ पडताळलेले",
    "4.9 सत्यापित"
  ],
  "Aadhaar Verified": [
    "Aadhaar Verified",
    "आधार पडताळलेले",
    "आधार सत्यापित"
  ],
  "👨‍👩‍👧 Share Safety Details on WhatsApp": [
    "👨‍👩‍👧 Share Safety Details on WhatsApp",
    "👨‍👩‍👧 सुरक्षितता तपशील WhatsApp वर शेअर करा",
    "👨‍👩‍👧 सुरक्षा विवरण WhatsApp पर शेयर करें"
  ],
  "Instantly share worker photo, verified credentials & live tracking with family.": [
    "Instantly share worker photo, verified credentials & live tracking with family.",
    "कामगाराचा फोटो, पडताळणी माहिती व लाईव्ह लोकेशन कुटुंबासोबत तात्काळ शेअर करा.",
    "कारीगर की फोटो, सत्यापित जानकारी और लाइव ट्रैकिंग परिवार के साथ तुरंत शेयर करें।"
  ],
  "🛵 LIVE DELIVERY TRACKING": [
    "🛵 LIVE DELIVERY TRACKING",
    "🛵 लाईव्ह ट्रॅकिंग",
    "🛵 लाइव डिलीवरी ट्रैकिंग"
  ],
  "Distance": [
    "Distance",
    "अंतर",
    "दूरी"
  ],
  "Calculating...": [
    "Calculating...",
    "मोजत आहोत...",
    "गणना हो रही है..."
  ],
  "Estimated Time (ETA)": [
    "Estimated Time (ETA)",
    "अंदाजे वेळ (ETA)",
    "अनुमानित समय (ETA)"
  ],
  "Worker Live GPS Connected": [
    "Worker Live GPS Connected",
    "कामगार लाईव्ह GPS जोडले",
    "कारीगर लाइव GPS जुड़ा है"
  ],
  "View on Google Maps": [
    "View on Google Maps",
    "Google Maps वर पहा",
    "Google Maps पर देखें"
  ],
  "काम पूर्ण करण्यासाठी OTP (Completion OTP)": [
    "Completion OTP",
    "काम पूर्ण करण्यासाठी OTP",
    "काम पूरा करने का OTP"
  ],
  "काम पूर्ण करण्यासाठी OTP": [
    "Completion OTP",
    "काम पूर्ण करण्यासाठी OTP",
    "काम पूरा करने का OTP"
  ],
  "काम पूर्ण झाल्यावरच हा OTP कारागिराला द्या:": [
    "Share this OTP with the worker ONLY after work is completed:",
    "काम पूर्ण झाल्यावरच हा OTP कारागिराला द्या:",
    "काम पूरा होने के बाद ही यह OTP कारीगर को दें:"
  ],
  "काम पूर्ण झाल्यावरच कारागिराला द्या": [
    "Share with worker only after completion",
    "काम पूर्ण झाल्यावरच कारागिराला द्या",
    "काम पूरा होने पर ही कारीगर को दें"
  ],
  "काम संपल्यावरच व्हेरिफाय करा": [
    "Verify only when work finishes",
    "काम संपल्यावरच व्हेरिफाय करा",
    "काम खत्म होने पर ही सत्यापित करें"
  ],
  "Call Worker": [
    "Call Worker",
    "कामगाराला कॉल करा",
    "कारीगर को कॉल करें"
  ],
  "Secure Calling": [
    "Secure Calling",
    "सुरक्षित कॉलिंग",
    "सुरक्षित कॉलिंग"
  ],
  "Call": [
    "Call",
    "कॉल",
    "कॉल"
  ],
  "Chat": [
    "Chat",
    "चॅट",
    "चैट"
  ],
  "Chat with Worker": [
    "Chat with Worker",
    "कामगाराशी चॅट करा",
    "कारीगर से चैट करें"
  ],
  "Chat directly with the assigned worker via Live Chat.": [
    "Chat directly with the assigned worker via Live Chat.",
    "नेमलेल्या कामगाराशी थेट लाईव्ह चॅटद्वारे बोला.",
    "नियुक्त कारीगर से सीधे लाइव चैट पर बात करें।"
  ],
  "Loading messages...": [
    "Loading messages...",
    "मेसेजेस लोड होत आहेत...",
    "संदेश लोड हो रहे हैं..."
  ],
  "Type a message to worker...": [
    "Type a message to worker...",
    "कामगाराला मेसेज लिहा...",
    "कारीगर को संदेश लिखें..."
  ],
  "Type a message...": [
    "Type a message...",
    "मेसेज लिहा...",
    "संदेश लिखें..."
  ],
  "Send": [
    "Send",
    "पाठवा",
    "भेजें"
  ],
  "QR स्कॅनवर चालू": [
    "Starts on QR Scan",
    "QR स्कॅनवर चालू",
    "QR स्कैन पर शुरू"
  ],
  "Start QR": [
    "Start QR",
    "स्टार्ट QR",
    "स्टार्ट QR"
  ],
  "काम सुरू करण्यासाठी खालील QR कोड कामगाराला स्कॅन करू द्या:": [
    "Let the worker scan this QR code to start work:",
    "काम सुरू करण्यासाठी खालील QR कोड कामगाराला स्कॅन करू द्या:",
    "काम शुरू करने के लिए कारीगर को यह QR कोड स्कैन करने दें:"
  ],
  "किंवा कामगाराला हा ४-अंकी स्टार्ट पिन सांगा:": [
    "Or tell the worker this 4-digit Start PIN:",
    "किंवा कामगाराला हा ४-अंकी स्टार्ट पिन सांगा:",
    "या कारीगर को यह 4 अंकों का स्टार्ट पिन बताएं:"
  ],
  "स्कॅन होताच टायमर सुरू होईल आणि मिनिटांचे बिलिंग (₹३/मि.) चालू होईल.": [
    "Timer & per-minute billing (₹3/min) starts immediately upon scan.",
    "स्कॅन होताच टायमर सुरू होईल आणि मिनिटांचे बिलिंग (₹३/मि.) चालू होईल.",
    "स्कैन होते ही टाइमर शुरू होगा और प्रति-मिनट बिलिंग (₹3/मिनट) चालू हो जाएगी।"
  ],
  "🟢 काम चालू आहे (Live Work)": [
    "🟢 Work In Progress (Live)",
    "🟢 काम चालू आहे (Live Work)",
    "🟢 काम जारी है (Live Work)"
  ],
  "🟢 काम चालू आहे": [
    "🟢 Work In Progress",
    "🟢 काम चालू आहे",
    "🟢 काम जारी है"
  ],
  "⏸️ काम पॉज आहे (सामान खरेदी)": [
    "⏸️ Work Paused (Buying Materials)",
    "⏸️ काम पॉज आहे (सामान खरेदी)",
    "⏸️ काम रुका है (सामान खरीदारी)"
  ],
  "⏸️ काम पॉज आहे": [
    "⏸️ Work Paused",
    "⏸️ काम पॉज आहे",
    "⏸️ काम रुका है"
  ],
  "सामान आणण्यासाठी काम पॉज आहे": [
    "Work paused for material pickup",
    "सामान आणण्यासाठी काम पॉज आहे",
    "सामान लाने के लिए काम रुका है"
  ],
  "सामान आणण्यासाठी काम पॉज आहे (या वेळेचे पैसे पडणार नाहीत)": [
    "Work paused for material pickup (you won't be charged for this time)",
    "सामान आणण्यासाठी काम पॉज आहे (या वेळेचे पैसे पडणार नाहीत)",
    "सामान लाने के लिए काम रुका है (इस समय का कोई शुल्क नहीं लगेगा)"
  ],
  "कामाची वेळ (TIME ELAPSED)": [
    "TIME ELAPSED",
    "कामाची वेळ (TIME ELAPSED)",
    "काम का समय (TIME ELAPSED)"
  ],
  "चालू बिल (Live Bill)": [
    "Live Bill",
    "चालू बिल (Live Bill)",
    "लाइव बिल"
  ],
  "🛍️ साहित्य/मटेरियल खर्च:": [
    "🛍️ Material Cost:",
    "🛍️ साहित्य/मटेरियल खर्च:",
    "🛍️ सामग्री खर्च:"
  ],
  "वस्तू:": [
    "Items:",
    "वस्तू:",
    "सामान:"
  ],
  "🧾 पावती पहा (Receipt)": [
    "🧾 View Receipt",
    "🧾 पावती पहा (Receipt)",
    "🧾 रसीद देखें"
  ],
  "🧾 पावती पहा": [
    "🧾 View Receipt",
    "🧾 पावती पहा",
    "🧾 रसीद देखें"
  ],
  "भरावयाची एकूण रक्कम:": [
    "Total Amount to Pay:",
    "भरावयाची एकूण रक्कम:",
    "कुल देय राशि:"
  ],
  "बिलातून वॉलेट पैसे वजा केले जातील.": [
    "Wallet balance will be deducted from the bill.",
    "बिलातून वॉलेट पैसे वजा केले जातील.",
    "बिल से वॉलेट राशि काट ली जाएगी।"
  ],
  "ऑर्डर क्रमांक:": [
    "Order ID:",
    "ऑर्डर क्रमांक:",
    "ऑर्डर आईडी:"
  ],
  "Order ID:": [
    "Order ID:",
    "ऑर्डर क्रमांक:",
    "ऑर्डर आईडी:"
  ],
  "ऑर्डर रद्द करा (Cancel Order)": [
    "Cancel Order",
    "ऑर्डर रद्द करा (Cancel Order)",
    "ऑर्डर रद्द करें"
  ],
  "कारागीर प्रवासात (On The Way) असल्यामुळे आता ऑर्डर रद्द करता येणार नाही.": [
    "Order cannot be cancelled now as the worker is already On The Way.",
    "कारागीर प्रवासात (On The Way) असल्यामुळे आता ऑर्डर रद्द करता येणार नाही.",
    "कारीगर रास्ते में (On The Way) होने के कारण अब ऑर्डर रद्द नहीं किया जा सकता।"
  ],
  "Work Completed": [
    "Work Completed",
    "काम पूर्ण झाले",
    "काम पूरा हो गया"
  ],
  "Order Completed": [
    "Order Completed",
    "ऑर्डर पूर्ण झाली",
    "ऑर्डर पूरा हुआ"
  ],
  "Order Completed Successfully": [
    "Order Completed Successfully",
    "ऑर्डर यशस्वीरित्या पूर्ण झाली",
    "ऑर्डर सफलतापूर्वक पूरा हुआ"
  ],
  "Work has been successfully completed.": [
    "Work has been successfully completed.",
    "काम यशस्वीरित्या पूर्ण झाले आहे.",
    "काम सफलतापूर्वक पूरा हो गया है।"
  ],
  "Service completed successfully. Please leave a rating for the worker.": [
    "Service completed successfully. Please leave a rating for the worker.",
    "सेवा यशस्वीरित्या पूर्ण झाली. कृपया कामगाराला रेटिंग द्या.",
    "सेवा सफलतापूर्वक पूरी हुई। कृपया कारीगर को रेटिंग दें।"
  ],
  "Rate Your Worker": [
    "Rate Your Worker",
    "कामगाराला रेटिंग द्या",
    "कारीगर को रेटिंग दें"
  ],
  "Write a short review (optional)...": [
    "Write a short review (optional)...",
    "थोड्या शब्दांत अनुभव लिहा (ऐच्छिक)...",
    "संक्षिप्त समीक्षा लिखें (वैकल्पिक)..."
  ],
  "Submit Rating & Finish": [
    "Submit Rating & Finish",
    "रेटिंग सबमिट करा आणि पूर्ण करा",
    "रेटिंग सबमिट करें और समाप्त करें"
  ],
  "नवीन काम बुक करा (Book Another Service)": [
    "Book Another Service",
    "नवीन काम बुक करा (Book Another Service)",
    "नई सेवा बुक करें"
  ],
  "🤖 २४x७ AI Customer Care (काहीही विचारा & बोला)": [
    "🤖 24x7 AI Customer Care (Ask Anything)",
    "🤖 २४x७ AI Customer Care (काहीही विचारा & बोला)",
    "🤖 24x7 AI कस्टमर केयर (कुछ भी पूछें)"
  ],
  "🤖 AI मदतनीस (काहीही विचारा)": [
    "🤖 AI Assistant (Ask Anything)",
    "🤖 AI मदतनीस (काहीही विचारा)",
    "🤖 AI सहायक (कुछ भी पूछें)"
  ],
  "Customer Care Support": [
    "Customer Care Support",
    "ग्राहक सेवा मदत केंद्र",
    "ग्राहक सेवा सहायता"
  ],
  "SpeedyHome Customer Support": [
    "SpeedyHome Customer Support",
    "SpeedyHome ग्राहक सपोर्ट",
    "SpeedyHome ग्राहक सहायता"
  ],
  "SpeedyHome AI Support": [
    "SpeedyHome AI Support",
    "SpeedyHome AI सपोर्ट",
    "SpeedyHome AI सहायता"
  ],
  "Customer Support & Booking Assistant": [
    "Customer Support & Booking Assistant",
    "ग्राहक सपोर्ट व बुकिंग सहाय्यक",
    "ग्राहक सहायता और बुकिंग सहायक"
  ],
  "कोणतीही मदत हवी असल्यास थेट कॉल करा किंवा आमच्या AI सहाय्यकाशी बोला.": [
    "Call directly or chat with our AI assistant for any help.",
    "कोणतीही मदत हवी असल्यास थेट कॉल करा किंवा आमच्या AI सहाय्यकाशी बोला.",
    "किसी भी सहायता के लिए सीधे कॉल करें या हमारे AI सहायक से बात करें।"
  ],
  "Call Support": [
    "Call Support",
    "सपोर्ट कॉल करा",
    "सपोर्ट को कॉल करें"
  ],
  "Call Support (7875160724)": [
    "Call Support (7875160724)",
    "सपोर्ट कॉल करा (7875160724)",
    "सपोर्ट को कॉल करें (7875160724)"
  ],
  "Chat on WhatsApp": [
    "Chat on WhatsApp",
    "WhatsApp वर चॅट करा",
    "WhatsApp पर चैट करें"
  ],
  "Your Past & Active Orders": [
    "Your Past & Active Orders",
    "तुमच्या जुन्या व चालू ऑर्डर्स",
    "आपके पुराने और सक्रिय ऑर्डर"
  ],
  "Active & past bookings history": [
    "Active & past bookings history",
    "चालू व जुन्या बुकिंगचा इतिहास",
    "सक्रिय और पिछली बुकिंग का इतिहास"
  ],
  "Active & past bookings history with live tracking": [
    "Active & past bookings history with live tracking",
    "लाईव्ह ट्रॅकिंगसह चालू व जुन्या बुकिंग",
    "लाइव ट्रैकिंग के साथ सक्रिय और पिछली बुकिंग"
  ],
  "Loading your bookings...": [
    "Loading your bookings...",
    "तुमच्या बुकिंग लोड होत आहेत...",
    "आपकी बुकिंग लोड हो रही हैं..."
  ],
  "ऑर्डर्स शोधत आहोत...": [
    "Searching orders...",
    "ऑर्डर्स शोधत आहोत...",
    "ऑर्डर खोज रहे हैं..."
  ],
  "Search": [
    "Search",
    "शोधा",
    "खोजें"
  ],
  "Searching...": [
    "Searching...",
    "शोधत आहोत...",
    "खोज रहे हैं..."
  ],
  "No transactions found.": [
    "No transactions found.",
    "कोणतेही व्यवहार आढळले नाहीत.",
    "कोई लेनदेन नहीं मिला।"
  ],
  "Close": [
    "Close",
    "बंद करा",
    "बंद करें"
  ],
  "झाले (Close)": [
    "Done (Close)",
    "झाले (Close)",
    "पूर्ण (बंद करें)"
  ],
  "रद्द करा (Close)": [
    "Cancel (Close)",
    "रद्द करा (Close)",
    "रद्द करें (बंद करें)"
  ],
  "रद्द करा (Cancel)": [
    "Cancel",
    "रद्द करा (Cancel)",
    "रद्द करें"
  ],
  "रद्द करा": [
    "Cancel",
    "रद्द करा",
    "रद्द करें"
  ],
  "Save Profile": [
    "Save Profile",
    "प्रोफाइल सेव्ह करा",
    "प्रोफ़ाइल सेव करें"
  ],
  "सुरक्षेसाठी प्रोफाईलमध्ये कोणताही बदल (नाव, मोबाईल, पत्ता किंवा ईमेल) सेव्ह करताना तुमच्या नोंदणीकृत ईमेलवर OTP पाठवला जाईल.": [
    "For security, an OTP will be sent to your registered email when saving changes to your profile.",
    "सुरक्षेसाठी प्रोफाईलमध्ये कोणताही बदल (नाव, मोबाईल, पत्ता किंवा ईमेल) सेव्ह करताना तुमच्या नोंदणीकृत ईमेलवर OTP पाठवला जाईल.",
    "सुरक्षा के लिए, प्रोफ़ाइल में कोई भी बदलाव सेव करते समय आपके पंजीकृत ईमेल पर OTP भेजा जाएगा।"
  ],
  "An OTP has been sent to your registered email address.": [
    "An OTP has been sent to your registered email address.",
    "तुमच्या नोंदणीकृत ईमेलवर OTP पाठवला आहे.",
    "आपके पंजीकृत ईमेल पर OTP भेजा गया है।"
  ],
  "Verify OTP & Save Changes": [
    "Verify OTP & Save Changes",
    "OTP तपासा आणि बदल सेव्ह करा",
    "OTP सत्यापित करें और बदलाव सेव करें"
  ],
  "Enter 6-digit OTP": [
    "Enter 6-digit OTP",
    "६-अंकी OTP टाका",
    "6 अंकों का OTP दर्ज करें"
  ],
  "SpeedyHome Wallet & VIP Rewards": [
    "SpeedyHome Wallet & VIP Rewards",
    "SpeedyHome वॉलेट व VIP बक्षिसे",
    "SpeedyHome वॉलेट और VIP रिवॉर्ड्स"
  ],
  "Your wallet balance and cashback history": [
    "Your wallet balance and cashback history",
    "तुमची वॉलेट शिल्लक व कॅशबॅक इतिहास",
    "आपका वॉलेट बैलेंस और कैशबैक इतिहास"
  ],
  "Available Wallet Balance": [
    "Available Wallet Balance",
    "उपलब्ध वॉलेट शिल्लक",
    "उपलब्ध वॉलेट बैलेंस"
  ],
  "Auto-applied on your next booking": [
    "Auto-applied on your next booking",
    "तुमच्या पुढील बुकिंगवर आपोआप लागू होईल",
    "आपकी अगली बुकिंग पर अपने आप लागू होगा"
  ],
  "👑 VIP Milestone (3 Orders)": [
    "👑 VIP Milestone (3 Orders)",
    "👑 VIP टप्पा (३ ऑर्डर्स)",
    "👑 VIP माइलस्टोन (3 ऑर्डर)"
  ],
  "Eligibility: Minimum ₹5,000 total bill across your first 2 orders. 10% cashback is credited to your wallet upon completing the 3rd order.": [
    "Eligibility: Minimum ₹5,000 total bill across your first 2 orders. 10% cashback is credited to your wallet upon completing the 3rd order.",
    "पात्रता: पहिल्या २ ऑर्डर्सचे एकूण बिल किमान ₹५,००० असल्यास तिसऱ्या ऑर्डरनंतर १०% कॅशबॅक वॉलेटमध्ये जमा होतो.",
    "पात्रता: पहले 2 ऑर्डर का कुल बिल न्यूनतम ₹5,000 होने पर तीसरे ऑर्डर के बाद 10% कैशबैक वॉलेट में जमा होता है।"
  ],
  "Recent Transactions": [
    "Recent Transactions",
    "अलीकडील व्यवहार",
    "हाल के लेनदेन"
  ],
  "साहित्याची दुकान पावती (Shop Receipt)": [
    "Material Shop Receipt",
    "साहित्याची दुकान पावती (Shop Receipt)",
    "सामग्री की दुकान रसीद (Shop Receipt)"
  ],
  "सोसायटी मेंटेनन्स पार्टनरशिप पास": [
    "Society Maintenance Partnership Pass",
    "सोसायटी मेंटेनन्स पार्टनरशिप पास",
    "सोसाइटी मेंटेनेंस पार्टनरशिप पास"
  ],
  "🏢 SpeedyHome Society AMC Portal": [
    "🏢 SpeedyHome Society AMC Portal",
    "🏢 SpeedyHome सोसायटी AMC पोर्टल",
    "🏢 SpeedyHome सोसाइटी AMC पोर्टल"
  ],
  "बाणेर, खराडी, वाकड, कोथरूड, हिंजवडी इ. सोसायट्यांसाठी नियमित मेंटेनन्स योजना.": [
    "Regular maintenance plans for societies in Baner, Kharadi, Wakad, Kothrud, Hinjawadi, etc.",
    "बाणेर, खराडी, वाकड, कोथरूड, हिंजवडी इ. सोसायट्यांसाठी नियमित मेंटेनन्स योजना.",
    "बानेर, खराडी, वाकड़, कोथरूड, हिंजवडी आदि की सोसाइटियों के लिए नियमित मेंटेनेंस योजना।"
  ],
  "सिल्व्हर पास": [
    "Silver Pass",
    "सिल्व्हर पास",
    "सिल्वर पास"
  ],
  "२० ते ५० फ्लॅट्स": [
    "20 to 50 Flats",
    "२० ते ५० फ्लॅट्स",
    "20 से 50 फ्लैट"
  ],
  "✓ महिना १ मोफत तपासणी": [
    "✓ 1 Free Monthly Checkup",
    "✓ महिना १ मोफत तपासणी",
    "✓ महीने में 1 मुफ्त जांच"
  ],
  "✓ प्लंबिंग, लाईट, मोटर चेक": [
    "✓ Plumbing, Light, Motor Check",
    "✓ प्लंबिंग, लाईट, मोटर चेक",
    "✓ प्लंबिंग, लाइट, मोटर जांच"
  ],
  "✓ सभासदांना २०% सूट": [
    "✓ 20% Discount for Members",
    "✓ सभासदांना २०% सूट",
    "✓ सदस्यों को 20% छूट"
  ],
  "गोल्ड पास": [
    "Gold Pass",
    "गोल्ड पास",
    "गोल्ड पास"
  ],
  "सर्वात लोकप्रिय": [
    "Most Popular",
    "सर्वात लोकप्रिय",
    "सबसे लोकप्रिय"
  ],
  "५० ते १२० फ्लॅट्स": [
    "50 to 120 Flats",
    "५० ते १२० फ्लॅट्स",
    "50 से 120 फ्लैट"
  ],
  "✓ दर आठवड्याला १ व्हिजिट": [
    "✓ 1 Weekly Visit",
    "✓ दर आठवड्याला १ व्हिजिट",
    "✓ हर हफ्ते 1 विजिट"
  ],
  "✓ १५ मिनिटांत इमर्जन्सी मदत": [
    "✓ 15-Min Emergency Support",
    "✓ १५ मिनिटांत इमर्जन्सी मदत",
    "✓ 15 मिनट में आपातकालीन मदद"
  ],
  "✓ सभासदांना २५% सूट": [
    "✓ 25% Discount for Members",
    "✓ सभासदांना २५% सूट",
    "✓ सदस्यों को 25% छूट"
  ],
  "प्लॅटिनम पास": [
    "Platinum Pass",
    "प्लॅटिनम पास",
    "प्लैटिनम पास"
  ],
  "कस्टम दर": [
    "Custom Rate",
    "कस्टम दर",
    "कस्टम दर"
  ],
  "१२०+ फ्लॅट्स / टाउनशिप": [
    "120+ Flats / Township",
    "१२०+ फ्लॅट्स / टाउनशिप",
    "120+ फ्लैट / टाउनशिप"
  ],
  "✓ ऑन-साइट परमनंट कारागीर": [
    "✓ Dedicated On-Site Technician",
    "✓ ऑन-साइट परमनंट कारागीर",
    "✓ ऑन-साइट स्थायी कारीगर"
  ],
  "✓ फुल सोसायटी मेंटेनन्स": [
    "✓ Full Society Maintenance",
    "✓ फुल सोसायटी मेंटेनन्स",
    "✓ पूर्ण सोसाइटी मेंटेनेंस"
  ],
  "✓ प्रायोरिटी सपोर्ट": [
    "✓ Priority Support",
    "✓ प्रायोरिटी सपोर्ट",
    "✓ प्राथमिकता सहायता"
  ],
  "सोसायटी माहिती व अर्ज": [
    "Society Details & Application",
    "सोसायटी माहिती व अर्ज",
    "सोसाइटी जानकारी और आवेदन"
  ],
  "सोसायटीचे नाव *": [
    "Society Name *",
    "सोसायटीचे नाव *",
    "सोसाइटी का नाम *"
  ],
  "पुण्यातील परिसर *": [
    "Pune Area *",
    "पुण्यातील परिसर *",
    "पुणे क्षेत्र *"
  ],
  "एकूण फ्लॅट्स संख्या *": [
    "Total Flats *",
    "एकूण फ्लॅट्स संख्या *",
    "कुल फ्लैट्स की संख्या *"
  ],
  "चेअरमन / सेक्रेटरी नाव *": [
    "Chairman / Secretary Name *",
    "चेअरमन / सेक्रेटरी नाव *",
    "चेयरमैन / सेक्रेटरी का नाम *"
  ],
  "मोबाईल नंबर *": [
    "Mobile Number *",
    "मोबाईल नंबर *",
    "मोबाइल नंबर *"
  ],
  "निवडलेला प्लॅन": [
    "Selected Plan",
    "निवडलेला प्लॅन",
    "चयनित प्लान"
  ],
  "सोसायटी पाससाठी अर्ज करा (Submit Application)": [
    "Submit Society Pass Application",
    "सोसायटी पाससाठी अर्ज करा (Submit Application)",
    "सोसाइटी पास के लिए आवेदन करें"
  ],
  "उदा. रोहन कृतिका, कोथरूड": [
    "e.g. Rohan Kritika, Kothrud",
    "उदा. रोहन कृतिका, कोथरूड",
    "जैसे रोहन कृतिका, कोथरूड"
  ],
  "उदा. 48": [
    "e.g. 48",
    "उदा. 48",
    "जैसे 48"
  ],
  "उदा. श्री. सचिन पाटील": [
    "e.g. Mr. Sachin Patil",
    "उदा. श्री. सचिन पाटील",
    "जैसे श्री सचिन पाटिल"
  ],
  "गोल्ड पास (५० ते १२० फ्लॅट्स - ₹८,९९९/महिना) [शिफारस]": [
    "Gold Pass (50-120 Flats - ₹8,999/mo) [Recommended]",
    "गोल्ड पास (५० ते १२० फ्लॅट्स - ₹८,९९९/महिना) [शिफारस]",
    "गोल्ड पास (50-120 फ्लैट - ₹8,999/माह) [अनुशंसित]"
  ],
  "सिल्व्हर पास (२० ते ५० फ्लॅट्स - ₹४,९९९/महिना)": [
    "Silver Pass (20-50 Flats - ₹4,999/mo)",
    "सिल्व्हर पास (२० ते ५० फ्लॅट्स - ₹४,९९९/महिना)",
    "सिल्वर पास (20-50 फ्लैट - ₹4,999/माह)"
  ],
  "प्लॅटिनम कस्टम पास (१२०+ फ्लॅट्स / टाउनशिप)": [
    "Platinum Custom Pass (120+ Flats / Township)",
    "प्लॅटिनम कस्टम पास (१२०+ फ्लॅट्स / टाउनशिप)",
    "प्लैटिनम कस्टम पास (120+ फ्लैट / टाउनशिप)"
  ],
  "🚫 नवीन बुकिंग तात्पुरते थांबवले आहे": [
    "🚫 New Booking Temporarily Paused",
    "🚫 नवीन बुकिंग तात्पुरते थांबवले आहे",
    "🚫 नई बुकिंग अस्थायी रूप से रोकी गई है"
  ],
  "मागील कामाचे बिल प्रलंबित आहे": [
    "Previous Service Bill Pending",
    "मागील कामाचे बिल प्रलंबित आहे",
    "पिछले काम का बिल बकाया है"
  ],
  "कामगारांची तक्रार / कारण:": [
    "Worker Note / Reason:",
    "कामगाराची तक्रार / कारण:",
    "कारीगर की शिकायत / कारण:"
  ],
  "कामगाराची तक्रार / कारण:": [
    "Worker Note / Reason:",
    "कामगाराची तक्रार / कारण:",
    "कारीगर की शिकायत / कारण:"
  ],
  "कामगाराचे हक्काचे पैसे सुरक्षित ठेवण्यासाठी, मागील बिल भरल्याशिवाय नवीन सर्व्हिस बुक करता येत नाही.": [
    "To protect workers' hard-earned wages, a new service cannot be booked until the pending bill is cleared.",
    "कामगारांचे हक्काचे पैसे सुरक्षित ठेवण्यासाठी, मागील बिल भरल्याशिवाय नवीन सर्व्हिस बुक करता येत नाही.",
    "कारीगरों की मेहनत की कमाई की सुरक्षा के लिए, पिछला बिल चुकाए बिना नई सेवा बुक नहीं की जा सकती।"
  ],
  "थकीत बिल त्वरित भरा (UPI / GPay / PhonePe)": [
    "Pay Pending Bill Now (UPI / GPay / PhonePe)",
    "थकीत बिल त्वरित भरा (UPI / GPay / PhonePe)",
    "बकाया बिल अभी चुकाएं (UPI / GPay / PhonePe)"
  ],
  "Razorpay द्वारे 100% सुरक्षित पेमेंट. पैसे भरताच खाते तात्काळ अनलॉक होईल.": [
    "100% secure payment via Razorpay. Account unlocks immediately upon payment.",
    "Razorpay द्वारे 100% सुरक्षित पेमेंट. पैसे भरताच खाते तात्काळ अनलॉक होईल.",
    "Razorpay के माध्यम से 100% सुरक्षित भुगतान। भुगतान होते ही खाता तुरंत अनलॉक हो जाएगा।"
  ],
  "© 2026 SpeedyHome Home Services | Pune City • Secured by Razorpay": [
    "© 2026 SpeedyHome Home Services | Pune City • Secured by Razorpay",
    "© २०२६ SpeedyHome होम सर्व्हिसेस | पुणे शहर • Razorpay द्वारे सुरक्षित",
    "© 2026 SpeedyHome होम सर्विसेज | पुणे शहर • Razorpay द्वारा सुरक्षित"
  ],
  "Pending": [
    "Pending",
    "प्रलंबित (Pending)",
    "लंबित (Pending)"
  ],
  "On The Way": [
    "On The Way",
    "वाटेत आहे (On The Way)",
    "रास्ते में है (On The Way)"
  ],
  "Completed": [
    "Completed",
    "पूर्ण झाले (Completed)",
    "पूरा हुआ (Completed)"
  ],
  "Cancelled": [
    "Cancelled",
    "रद्द झाले (Cancelled)",
    "रद्द किया गया (Cancelled)"
  ],
  "Payment Due": [
    "Payment Due",
    "पेमेंट बाकी",
    "भुगतान बकाया"
  ],
  "Order Cancelled": [
    "Order Cancelled",
    "ऑर्डर रद्द झाली",
    "ऑर्डर रद्द हो गया"
  ],
  "Order Was Cancelled": [
    "Order Was Cancelled",
    "ऑर्डर रद्द करण्यात आली होती",
    "ऑर्डर रद्द कर दिया गया था"
  ],
  "Order Requested": [
    "Order Requested",
    "ऑर्डर विनंती पाठवली",
    "ऑर्डर अनुरोध भेजा गया"
  ],
  "The worker will accept the order.": [
    "The worker will accept the order.",
    "कामगार ऑर्डर स्वीकारेल.",
    "कारीगर ऑर्डर स्वीकार करेगा।"
  ],
  "Location waiting...": [
    "Location waiting...",
    "लोकेशनची प्रतीक्षा...",
    "लोकेशन की प्रतीक्षा..."
  ],
  "Worker location मिळत आहे...": [
    "Fetching worker location...",
    "कामगाराचे लोकेशन मिळत आहे...",
    "कारीगर की लोकेशन मिल रही है..."
  ],
  "New Worker (No ratings yet)": [
    "New Worker (No ratings yet)",
    "नवीन कामगार (अद्याप रेटिंग नाही)",
    "नया कारीगर (अभी कोई रेटिंग नहीं)"
  ],
  "Not assigned yet": [
    "Not assigned yet",
    "अद्याप नेमलेले नाही",
    "अभी नियुक्त नहीं किया गया"
  ],
  "कामगार (Worker)": [
    "Worker",
    "कामगार (Worker)",
    "कारीगर (Worker)"
  ],
  "तुमचे घर (Home)": [
    "Your Home",
    "तुमचे घर (Home)",
    "आपका घर (Home)"
  ],
  "अद्याप कोणताही मेसेज नाही.": [
    "No messages yet.",
    "अद्याप कोणताही मेसेज नाही.",
    "अभी तक कोई संदेश नहीं है।"
  ],
  "Sign In Required": [
    "Sign In Required",
    "लॉगिन आवश्यक आहे",
    "साइन इन आवश्यक है"
  ],
  "Please sign in with your mobile number to view your active and past bookings history.": [
    "Please sign in with your mobile number to view your active and past bookings history.",
    "तुमच्या चालू व जुन्या बुकिंग पाहण्यासाठी कृपया तुमच्या मोबाईल नंबरने लॉगिन करा.",
    "अपनी सक्रिय और पिछली बुकिंग देखने के लिए कृपया अपने मोबाइल नंबर से साइन इन करें।"
  ],
  "सुरक्षेसाठी कृपया आधी लॉगिन करा. तुम्ही फक्त तुमच्याच लॉगिन नंबरची ऑर्डर हिस्टरी पाहू शकता.": [
    "For security, please sign in first. You can only view order history for your logged-in number.",
    "सुरक्षेसाठी कृपया आधी लॉगिन करा. तुम्ही फक्त तुमच्याच लॉगिन नंबरची ऑर्डर हिस्टरी पाहू शकता.",
    "सुरक्षा के लिए कृपया पहले साइन इन करें। आप केवल अपने लॉगिन किए गए नंबर का ऑर्डर इतिहास देख सकते हैं।"
  ],
  "You can book a new service appointment anytime.": [
    "You can book a new service appointment anytime.",
    "तुम्ही कधीही नवीन सेवा बुक करू शकता.",
    "आप कभी भी नई सेवा बुक कर सकते हैं।"
  ],
  "Book New Service": [
    "Book New Service",
    "नवीन सेवा बुक करा",
    "नई सेवा बुक करें"
  ],
  "Date & Time:": [
    "Date & Time:",
    "तारीख व वेळ:",
    "तारीख और समय:"
  ],
  "Date:": [
    "Date:",
    "तारीख:",
    "तारीख:"
  ],
  "Location:": [
    "Location:",
    "ठिकाण:",
    "स्थान:"
  ],
  "Start OTP PIN:": [
    "Start OTP PIN:",
    "स्टार्ट OTP पिन:",
    "स्टार्ट OTP पिन:"
  ],
  "Live Tracking": [
    "Live Tracking",
    "लाईव्ह ट्रॅकिंग",
    "लाइव ट्रैकिंग"
  ],
  "Rate Worker": [
    "Rate Worker",
    "कामगाराला रेटिंग द्या",
    "कारीगर को रेटिंग दें"
  ],
  "View Details": [
    "View Details",
    "तपशील पहा",
    "विवरण देखें"
  ],
  "⚠️ पेमेंट बाकी / वाद": [
    "⚠️ Payment Due / Dispute",
    "⚠️ पेमेंट बाकी / वाद",
    "⚠️ भुगतान बकाया / विवाद"
  ],
  "पेमेंट वाद (Payment Dispute / Unpaid)": [
    "Payment Dispute / Unpaid",
    "पेमेंट वाद (Payment Dispute / Unpaid)",
    "भुगतान विवाद (अवैतनिक)"
  ],
  "थकीत बिल भरल्याशिवाय नवीन सर्व्हिस बुक करता येणार नाही.": [
    "New service cannot be booked until pending bill is paid.",
    "थकीत बिल भरल्याशिवाय नवीन सर्व्हिस बुक करता येणार नाही.",
    "बकाया बिल चुकाए बिना नई सेवा बुक नहीं की जा सकती।"
  ],
  "₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा": [
    "Pay ₹50 & Book 10-Min Emergency",
    "₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा",
    "₹50 दें और 10-मिनट इमरजेंसी बुक करें"
  ],
  "₹५० भरा आणि १०-मिनिट सायरन वाजवा": [
    "Pay ₹50 & Ring 10-Min Siren",
    "₹५० भरा आणि १०-मिनिट सायरन वाजवा",
    "₹50 दें और 10-मिनट सायरन बजाएं"
  ],
  "₹५० पेमेंट गेटवे उघडत आहे...": [
    "Opening ₹50 payment gateway...",
    "₹५० पेमेंट गेटवे उघडत आहे...",
    "₹50 पेमेंट गेटवे खुल रहा है..."
  ],
  "⚡ Instant Service Booking (5-10 min)": [
    "⚡ Instant Service Booking (5-10 min)",
    "⚡ तात्काळ सेवा बुकिंग (५-१० मि.)",
    "⚡ तुरंत सेवा बुकिंग (5-10 मिनट)"
  ],
  "📅 Scheduled Service Booking": [
    "📅 Scheduled Service Booking",
    "📅 नियोजित वेळेवर सेवा बुकिंग",
    "📅 निर्धारित समय पर सेवा बुकिंग"
  ],
  "Worker Dashboard": [
    "Worker Dashboard",
    "कामगार डॅशबोर्ड",
    "वर्कर डैशबोर्ड"
  ],
  "डिजिटल ओळखपत्र (ID)": [
    "Digital ID Card",
    "डिजिटल ओळखपत्र (ID)",
    "डिजिटल पहचान पत्र (ID)"
  ],
  "Duty OFF": [
    "Duty OFF",
    "ड्युटी बंद (OFF)",
    "ड्यूटी बंद (OFF)"
  ],
  "Duty ON": [
    "Duty ON",
    "ड्युटी चालू (ON)",
    "ड्यूटी चालू (ON)"
  ],
  "🔴 Duty OFF (Click ON)": [
    "🔴 Duty OFF (Click ON)",
    "🔴 ड्युटी बंद (चालू करण्यासाठी दाबा)",
    "🔴 ड्यूटी बंद (चालू करने के लिए दबाएं)"
  ],
  "🟢 Duty ON (Receive Jobs)": [
    "🟢 Duty ON (Receive Jobs)",
    "🟢 ड्युटी चालू (कामे मिळतील)",
    "🟢 ड्यूटी चालू (काम मिलेंगे)"
  ],
  "ॲप बंद असतानाही कामाचे अलर्ट्स मिळवा:": [
    "Get job alerts even when the app is closed:",
    "ॲप बंद असतानाही कामाचे अलर्ट्स मिळवा:",
    "ऐप बंद होने पर भी काम के अलर्ट पाएं:"
  ],
  "फोन लॉक असताना थेट रिंग वाजवून नवीन कामाचे नोटिफिकेशन येण्यासाठी सुरू करा.": [
    "Enable to receive ringing job notifications even when your phone is locked.",
    "फोन लॉक असताना थेट रिंग वाजवून नवीन कामाचे नोटिफिकेशन येण्यासाठी सुरू करा.",
    "फोन लॉक होने पर भी सीधे रिंग बजने वाले नए काम के नोटिफिकेशन पाने के लिए चालू करें।"
  ],
  "🚨 New Job Available!": [
    "🚨 New Job Available!",
    "🚨 नवीन काम उपलब्ध आहे!",
    "🚨 नया काम उपलब्ध है!"
  ],
  "Accept within 30s...": [
    "Accept within 30s...",
    "३० सेकंदात स्वीकारा...",
    "30 सेकंड में स्वीकार करें..."
  ],
  "Mute": [
    "Mute",
    "म्यूट करा",
    "म्यूट करें"
  ],
  "Accept": [
    "Accept",
    "स्वीकारा",
    "स्वीकार करें"
  ],
  "SpeedyHome Worker Panel": [
    "SpeedyHome Worker Panel",
    "SpeedyHome कामगार पॅनेल",
    "SpeedyHome वर्कर पैनल"
  ],
  "Worker:": [
    "Worker:",
    "कामगार:",
    "कारीगर:"
  ],
  "Change": [
    "Change",
    "बदला",
    "बदलें"
  ],
  "Change Name": [
    "Change Name",
    "नाव बदला",
    "नाम बदलें"
  ],
  "नाव बदला": [
    "Change Name",
    "नाव बदला",
    "नाम बदलें"
  ],
  "Change Photo": [
    "Change Photo",
    "फोटो बदला",
    "फोटो बदलें"
  ],
  "Update Photo": [
    "Update Photo",
    "फोटो अपडेट करा",
    "फोटो अपडेट करें"
  ],
  "Photo": [
    "Photo",
    "फोटो",
    "फोटो"
  ],
  "Reviews)": [
    "Reviews)",
    "अभिप्राय)",
    "समीक्षाएं)"
  ],
  "(0 Reviews)": [
    "(0 Reviews)",
    "(० अभिप्राय)",
    "(0 समीक्षाएं)"
  ],
  "SERVICE CREDITS": [
    "SERVICE CREDITS",
    "सेवा क्रेडिट्स",
    "सर्विस क्रेडिट्स"
  ],
  "Buy Credits": [
    "Buy Credits",
    "क्रेडिट्स खरेदी करा",
    "क्रेडिट्स खरीदें"
  ],
  "Today's Earnings & Weekly Report": [
    "Today's Earnings & Weekly Report",
    "आजची कमाई व साप्ताहिक अहवाल",
    "आज की कमाई और साप्ताहिक रिपोर्ट"
  ],
  "Select Working Area:": [
    "Select Working Area:",
    "कामाचा परिसर निवडा:",
    "कार्य क्षेत्र चुनें:"
  ],
  "💡 ड्युटी चालू (Duty ON) ठेवण्यासाठी वॉलेटमध्ये किमान ₹१० शिल्लक आवश्यक (८% प्रति काम वजावट)": [
    "💡 Minimum ₹10 wallet balance required to keep Duty ON (8% fee per job)",
    "💡 ड्युटी चालू (Duty ON) ठेवण्यासाठी वॉलेटमध्ये किमान ₹१० शिल्लक आवश्यक (८% प्रति काम वजावट)",
    "💡 ड्यूटी चालू (Duty ON) रखने के लिए वॉलेट में कम से कम ₹10 बैलेंस आवश्यक (8% प्रति काम शुल्क)"
  ],
  "💡 ड्युटी चालू ठेवण्यासाठी किमान ₹१० वॉलेट शिल्लक आवश्यक (८% कमिशन)": [
    "💡 Minimum ₹10 wallet balance required for Duty ON (8% commission)",
    "💡 ड्युटी चालू ठेवण्यासाठी किमान ₹१० वॉलेट शिल्लक आवश्यक (८% कमिशन)",
    "💡 ड्यूटी चालू रखने के लिए कम से कम ₹10 वॉलेट बैलेंस आवश्यक (8% कमीशन)"
  ],
  "१०-मिनिट तातडीची इमर्जन्सी ऑर्डर!": [
    "10-Minute Urgent Emergency Order!",
    "१०-मिनिट तातडीची इमर्जन्सी ऑर्डर!",
    "10-मिनट की जरूरी इमरजेंसी ऑर्डर!"
  ],
  "🎁 You get an emergency order and get ₹30 extra!": [
    "🎁 You get an emergency order and get ₹30 extra!",
    "🎁 तातडीची ऑर्डर मिळाल्यास तुम्हाला ₹३० एक्स्ट्रा मिळतील!",
    "🎁 इमरजेंसी ऑर्डर मिलने पर आपको ₹30 अतिरिक्त मिलेंगे!"
  ],
  "समस्या:": [
    "Problem:",
    "समस्या:",
    "समस्या:"
  ],
  "पत्ता:": [
    "Address:",
    "पत्ता:",
    "पता:"
  ],
  "ग्राहक:": [
    "Customer:",
    "ग्राहक:",
    "ग्राहक:"
  ],
  "त्वरित स्वीकारा (+₹३० एक्स्ट्रा बोनस)": [
    "Accept Immediately (+₹30 Extra Bonus)",
    "त्वरित स्वीकारा (+₹३० एक्स्ट्रा बोनस)",
    "तुरंत स्वीकार करें (+₹30 अतिरिक्त बोनस)"
  ],
  "Available Jobs": [
    "Available Jobs",
    "उपलब्ध कामे",
    "उपलब्ध काम"
  ],
  "My Active Task": [
    "My Active Task",
    "माझे चालू काम",
    "मेरा सक्रिय कार्य"
  ],
  "You have not accepted any jobs yet.": [
    "You have not accepted any jobs yet.",
    "तुम्ही अद्याप कोणतेही काम स्वीकारलेले नाही.",
    "आपने अभी तक कोई काम स्वीकार नहीं किया है।"
  ],
  "Worker Support Helpline": [
    "Worker Support Helpline",
    "कामगार मदत केंद्र (Helpline)",
    "वर्कर सहायता हेल्पलाइन"
  ],
  "Contact our support team if you have any questions or issues.": [
    "Contact our support team if you have any questions or issues.",
    "कोणतीही शंका किंवा अडचण असल्यास आमच्या सपोर्ट टीमशी संपर्क साधा.",
    "किसी भी प्रश्न या समस्या के लिए हमारी सहायता टीम से संपर्क करें।"
  ],
  "🤖 कामगार AI मदतनीस (काहीही विचारा & बोला)": [
    "🤖 Worker AI Assistant (Ask Anything)",
    "🤖 कामगार AI मदतनीस (काहीही विचारा & बोला)",
    "🤖 वर्कर AI सहायक (कुछ भी पूछें)"
  ],
  "WhatsApp": [
    "WhatsApp",
    "WhatsApp",
    "WhatsApp"
  ],
  "सध्या एकही काम उपलब्ध नाही...": [
    "No jobs available right now...",
    "सध्या एकही काम उपलब्ध नाही...",
    "अभी कोई काम उपलब्ध नहीं है..."
  ],
  "तुम्ही सध्या Duty OFF वर आहात": [
    "You are currently on Duty OFF",
    "तुम्ही सध्या Duty OFF वर आहात",
    "आप अभी ड्यूटी बंद (Duty OFF) पर हैं"
  ],
  "नवीन कामे स्वीकारण्यासाठी Duty ON ठेवा.": [
    "Keep Duty ON to accept new jobs.",
    "नवीन कामे स्वीकारण्यासाठी Duty ON ठेवा.",
    "नए काम स्वीकारने के लिए ड्यूटी चालू (Duty ON) रखें।"
  ],
  "नवीन काम स्वीकारा": [
    "Accept New Job",
    "नवीन काम स्वीकारा",
    "नया काम स्वीकार करें"
  ],
  "🤝 Accept Order": [
    "🤝 Accept Order",
    "🤝 काम स्वीकारा (Accept)",
    "🤝 ऑर्डर स्वीकार करें"
  ],
  "❌ Skip": [
    "❌ Skip",
    "❌ सोडून द्या (Skip)",
    "❌ छोड़ें (Skip)"
  ],
  "नकाशावर पत्ता पहा": [
    "View Address on Map",
    "नकाशावर पत्ता पहा",
    "मैप पर पता देखें"
  ],
  "तारीख:": [
    "Date:",
    "तारीख:",
    "तारीख:"
  ],
  "वेळ:": [
    "Time:",
    "वेळ:",
    "समय:"
  ],
  "कॉलिंग सुविधा (Masked Call) On The Way केल्यानंतर सुरू होईल.": [
    "Masked calling will activate after marking On The Way.",
    "कॉलिंग सुविधा (Masked Call) On The Way केल्यानंतर सुरू होईल.",
    "मास्क्ड कॉलिंग सुविधा On The Way करने के बाद शुरू होगी।"
  ],
  "कॉलिंग सुविधा On The Way केल्यानंतर सुरू होईल.": [
    "Calling activates after marking On The Way.",
    "कॉलिंग सुविधा On The Way केल्यानंतर सुरू होईल.",
    "कॉलिंग सुविधा On The Way करने के बाद शुरू होगी।"
  ],
  "🛠️ Active Task In-Progress": [
    "🛠️ Active Task In-Progress",
    "🛠️ चालू काम (Active Task)",
    "🛠️ सक्रिय कार्य प्रगति पर"
  ],
  "⚡ ॲडमिन इमर्जन्सी डिस्पॅच": [
    "⚡ Admin Emergency Dispatch",
    "⚡ ॲडमिन इमर्जन्सी डिस्पॅच",
    "⚡ एडमिन इमरजेंसी डिस्पैच"
  ],
  "सेवा:": [
    "Service:",
    "सेवा:",
    "सेवा:"
  ],
  "ग्राहक संपर्क:": [
    "Customer Contact:",
    "ग्राहक संपर्क:",
    "ग्राहक संपर्क:"
  ],
  "सुरक्षित संपर्क": [
    "Secure Contact",
    "सुरक्षित संपर्क",
    "सुरक्षित संपर्क"
  ],
  "ग्राहकाला थेट कॉल करा": [
    "Call Customer Directly",
    "ग्राहकाला थेट कॉल करा",
    "ग्राहक को सीधे कॉल करें"
  ],
  "Mark On The Way within 15 minutes": [
    "Mark On The Way within 15 minutes",
    "१५ मिनिटांच्या आत On The Way करा",
    "15 मिनट के भीतर On The Way मार्क करें"
  ],
  "Ready to start": [
    "Ready to start",
    "सुरू करण्यासाठी तयार",
    "शुरू करने के लिए तैयार"
  ],
  "थेट रस्ता (Live Route)": [
    "Live Route",
    "थेट रस्ता (Live Route)",
    "लाइव रूट"
  ],
  "ग्राहकाचे अंतर": [
    "Customer Distance",
    "ग्राहकाचे अंतर",
    "ग्राहक की दूरी"
  ],
  "अंदाजे वेळ": [
    "Estimated Time",
    "अंदाजे वेळ",
    "अनुमानित समय"
  ],
  "On The Way केल्यावर live GPS सुरू होईल": [
    "Live GPS starts once On The Way is marked",
    "On The Way केल्यावर live GPS सुरू होईल",
    "On The Way मार्क करने पर लाइव GPS शुरू होगा"
  ],
  "Live • On The Way": [
    "Live • On The Way",
    "लाईव्ह • वाटेत आहे",
    "लाइव • रास्ते में"
  ],
  "Live GPS sharing सुरू आहे...": [
    "Live GPS sharing active...",
    "लाईव्ह GPS शेअरिंग सुरू आहे...",
    "लाइव GPS शेयरिंग चालू है..."
  ],
  "काम चालू आहे • On Site": [
    "Work In Progress • On Site",
    "काम चालू आहे • साईटवर",
    "काम जारी है • साइट पर"
  ],
  "दारावर पोहोचले • स्टार्ट पिन व्हेरिफाइड": [
    "Reached Doorstep • Start PIN Verified",
    "दारावर पोहोचले • स्टार्ट पिन व्हेरिफाइड",
    "दरवाजे पर पहुंचे • स्टार्ट पिन सत्यापित"
  ],
  "📍 Map": [
    "📍 Map",
    "📍 नकाशा",
    "📍 मैप"
  ],
  "💬 Chat": [
    "💬 Chat",
    "💬 चॅट",
    "💬 चैट"
  ],
  "🚗 On The Way (ग्राहकाकडे निघा)": [
    "🚗 On The Way",
    "🚗 On The Way (ग्राहकाकडे निघा)",
    "🚗 रास्ते में (ग्राहक के पास निकलें)"
  ],
  "📍 Reached at Location (लोकेशनवर पोहोचलो)": [
    "📍 Reached at Location",
    "📍 लोकेशनवर पोहोचलो",
    "📍 लोकेशन पर पहुंच गए"
  ],
  "ग्राहकाचा QR स्कॅन करा / Start PIN टाका": [
    "Scan Customer QR / Enter Start PIN",
    "ग्राहकाचा QR स्कॅन करा / Start PIN टाका",
    "ग्राहक का QR स्कैन करें / Start PIN दर्ज करें"
  ],
  "₹३ / मिनिट दर (Base ₹६०)": [
    "₹3/min rate (Base ₹60)",
    "₹३ / मिनिट दर (Base ₹६०)",
    "₹3/मिनट दर (बेस ₹60)"
  ],
  "वेळ (Duration):": [
    "Duration:",
    "वेळ (Duration):",
    "अवधि (Duration):"
  ],
  "चालू बिल (Live Fare):": [
    "Live Fare:",
    "चालू बिल (Live Fare):",
    "लाइव किराया (Live Fare):"
  ],
  "Pause (सामान)": [
    "Pause (Materials)",
    "पॉज (सामान)",
    "पॉज (सामान)"
  ],
  "Resume Work": [
    "Resume Work",
    "काम पुन्हा सुरू करा",
    "काम फिर से शुरू करें"
  ],
  "Complete Work": [
    "Complete Work",
    "काम पूर्ण करा",
    "काम पूरा करें"
  ],
  "✓ Complete Work (काम पूर्ण झाले)": [
    "✓ Complete Work",
    "✓ काम पूर्ण झाले",
    "✓ काम पूरा हुआ"
  ],
  "सध्या कोणतेही चालू काम नाही.": [
    "No active task right now.",
    "सध्या कोणतेही चालू काम नाही.",
    "अभी कोई सक्रिय कार्य नहीं है।"
  ],
  "✓ आधार व्हेरिफाइड पार्टनर": [
    "✓ Aadhaar Verified Partner",
    "✓ आधार व्हेरिफाइड पार्टनर",
    "✓ आधार सत्यापित पार्टनर"
  ],
  "⏳ आधार पडताळणी प्रलंबित": [
    "⏳ Aadhaar Verification Pending",
    "⏳ आधार पडताळणी प्रलंबित",
    "⏳ आधार सत्यापन लंबित"
  ],
  "⏳ आधार पडताळणी प्रलंबित आहे (Pending)": [
    "⏳ Aadhaar Verification Pending",
    "⏳ आधार पडताळणी प्रलंबित आहे (Pending)",
    "⏳ आधार सत्यापन लंबित है"
  ],
  "✕ आधार नाकारले (Rejected)": [
    "✕ Aadhaar Rejected",
    "✕ आधार नाकारले (Rejected)",
    "✕ आधार अस्वीकृत (Rejected)"
  ],
  "आधार कार्ड पडताळणी प्रलंबित आहे": [
    "Aadhaar Verification Pending",
    "आधार कार्ड पडताळणी प्रलंबित आहे",
    "आधार कार्ड सत्यापन लंबित है"
  ],
  "आधार कार्ड पडताळणी प्रलंबित (KYC Under Review)": [
    "Aadhaar KYC Under Review",
    "आधार कार्ड पडताळणी प्रलंबित (KYC Under Review)",
    "आधार KYC समीक्षाधीन है"
  ],
  "आधार कार्ड पडताळणी नाकारली (KYC Rejected)": [
    "Aadhaar KYC Rejected",
    "आधार कार्ड पडताळणी नाकारली (KYC Rejected)",
    "आधार KYC अस्वीकृत"
  ],
  "महिला व कौटुंबिक सुरक्षिततेसाठी ॲडमिन मंजुरीनंतरच कामे उपलब्ध होतील.": [
    "For family safety, jobs will become available after Admin approval.",
    "महिला व कौटुंबिक सुरक्षिततेसाठी ॲडमिन मंजुरीनंतरच कामे उपलब्ध होतील.",
    "परिवार की सुरक्षा के लिए, एडमिन की मंजूरी के बाद ही काम उपलब्ध होंगे।"
  ],
  "तुम्ही (You)": [
    "You",
    "तुम्ही (You)",
    "आप (You)"
  ],
  "अद्याप कोणताही अभिप्राय आलेला नाही.": [
    "No reviews received yet.",
    "अद्याप कोणताही अभिप्राय आलेला नाही.",
    "अभी तक कोई समीक्षा प्राप्त नहीं हुई है।"
  ],
  "कोणतीही नवीन सूचना नाही.": [
    "No new notifications.",
    "कोणतीही नवीन सूचना नाही.",
    "कोई नई सूचना नहीं है।"
  ],
  "कोणतेही पूर्ण झालेले काम आढळले नाही.": [
    "No completed jobs found.",
    "कोणतेही पूर्ण झालेले काम आढळले नाही.",
    "कोई पूरा हुआ काम नहीं मिला।"
  ],
  "ग्राहक पैसे देत नाही? (Report Non-Payment)": [
    "Customer Not Paying? (Report Non-Payment)",
    "ग्राहक पैसे देत नाही? (Report Non-Payment)",
    "ग्राहक पैसे नहीं दे रहा? (रिपोर्ट करें)"
  ],
  "काम पूर्ण & अंतिम बिल": [
    "Job Complete & Final Bill",
    "काम पूर्ण & अंतिम बिल",
    "काम पूरा और अंतिम बिल"
  ],
  "वेळेनुसार एकूण बिल खालीलप्रमाणे झाले आहे:": [
    "Time-based total bill summary:",
    "वेळेनुसार एकूण बिल खालीलप्रमाणे झाले आहे:",
    "समय के अनुसार कुल बिल इस प्रकार है:"
  ],
  "⏱️ प्रत्यक्ष कामाचा वेळ:": [
    "⏱️ Actual Work Time:",
    "⏱️ प्रत्यक्ष कामाचा वेळ:",
    "⏱️ वास्तविक कार्य समय:"
  ],
  "⏸️ सामान खरेदी पॉज वेळ:": [
    "⏸️ Material Pause Time:",
    "⏸️ सामान खरेदी पॉज वेळ:",
    "⏸️ सामान खरीद पॉज समय:"
  ],
  "⏱️ मजुरी बिल (Labor Fare @ ₹३/मि.):": [
    "⏱️ Labor Fare (@ ₹3/min):",
    "⏱️ मजुरी बिल (Labor Fare @ ₹३/मि.):",
    "⏱️ मजदूरी बिल (@ ₹3/मिनट):"
  ],
  "साहित्य वापरले आहे का?": [
    "Any Materials Used?",
    "साहित्य वापरले आहे का?",
    "क्या कोई सामग्री उपयोग हुई है?"
  ],
  "साहित्याचे नाव / तपशील:": [
    "Material Name / Details:",
    "साहित्याचे नाव / तपशील:",
    "सामग्री का नाम / विवरण:"
  ],
  "दुकानाचे एकूण बिल (₹ Material Cost):": [
    "Shop Bill Amount (₹ Material Cost):",
    "दुकानाचे एकूण बिल (₹ Material Cost):",
    "दुकान का कुल बिल (₹ सामग्री लागत):"
  ],
  "दुकान पावतीचा फोटो (Shop Receipt):": [
    "Shop Receipt Photo:",
    "दुकानाच्या पावतीचा फोटो (Shop Receipt):",
    "दुकान रसीद की फोटो (Shop Receipt):"
  ],
  "💰 एकूण अंतिम देय बिल:": [
    "💰 Total Final Payable Bill:",
    "💰 एकूण अंतिम देय बिल:",
    "💰 कुल अंतिम देय बिल:"
  ],
  "ग्राहकाच्या स्क्रीनवरील ४-अंकी OTP टाका:": [
    "Enter 4-digit OTP shown on customer's screen:",
    "ग्राहकाच्या स्क्रीनवरील ४-अंकी OTP टाका:",
    "ग्राहक की स्क्रीन पर दिख रहा 4 अंकों का OTP दर्ज करें:"
  ],
  "व्हेरिफाय करा": [
    "Verify",
    "व्हेरिफाय करा",
    "सत्यापित करें"
  ],
  "OTP पुन्हा पाठवा (Resend OTP)": [
    "Resend OTP",
    "OTP पुन्हा पाठवा (Resend OTP)",
    "OTP पुनः भेजें"
  ],
  "आधार KYC व्हेरिफिकेशन": [
    "Aadhaar KYC Verification",
    "आधार KYC व्हेरिफिकेशन",
    "आधार KYC सत्यापन"
  ],
  "आधार कार्ड पुन्हा अपलोड करा": [
    "Re-upload Aadhaar Card",
    "आधार कार्ड पुन्हा अपलोड करा",
    "आधार कार्ड फिर से अपलोड करें"
  ],
  "ॲडमिन पडताळणीसाठी सबमिट करा": [
    "Submit for Admin Verification",
    "ॲडमिन पडताळणीसाठी सबमिट करा",
    "एडमिन सत्यापन के लिए सबमिट करें"
  ],
  "सेवेचा प्रकार बदला (Service)": [
    "Change Service Category",
    "सेवेचा प्रकार बदला (Service)",
    "सेवा श्रेणी बदलें"
  ],
  "Change Your Service": [
    "Change Your Service",
    "तुमची सेवा बदला",
    "अपनी सेवा बदलें"
  ],
  "Update Service": [
    "Update Service",
    "सेवा अपडेट करा",
    "सेवा अपडेट करें"
  ],
  "Update Worker Photo": [
    "Update Worker Photo",
    "कामगार फोटो अपडेट करा",
    "वर्कर फोटो अपडेट करें"
  ],
  "Take Selfie using Camera": [
    "Take Selfie using Camera",
    "कॅमेऱ्याने सेल्फी घ्या",
    "कैमरे से सेल्फी लें"
  ],
  "Select Photo from Gallery": [
    "Select Photo from Gallery",
    "गॅलरीतून फोटो निवडा",
    "गैलरी से फोटो चुनें"
  ],
  "Recharge Credits (Add Credits)": [
    "Recharge Credits (Add Credits)",
    "क्रेडिट्स रिचार्ज करा",
    "क्रेडिट्स रिचार्ज करें"
  ],
  "Current Balance:": [
    "Current Balance:",
    "सध्याची शिल्लक:",
    "वर्तमान बैलेंस:"
  ],
  "Quick Select": [
    "Quick Select",
    "झटपट निवडा",
    "त्वरित चुनें"
  ],
  "झटपट रिचार्ज निवडा:": [
    "Quick Recharge:",
    "झटपट रिचार्ज निवडा:",
    "त्वरित रिचार्ज चुनें:"
  ],
  "Enter Amount (Min ₹10):": [
    "Enter Amount (Min ₹10):",
    "रक्कम टाका (किमान ₹१०):",
    "राशि दर्ज करें (न्यूनतम ₹10):"
  ],
  "Pay with Razorpay": [
    "Pay with Razorpay",
    "Razorpay ने पेमेंट करा",
    "Razorpay से भुगतान करें"
  ],
  "UPI • Google Pay • Cards • Razorpay": [
    "UPI • Google Pay • Cards • Razorpay",
    "UPI • Google Pay • कार्ड्स • Razorpay",
    "UPI • Google Pay • कार्ड • Razorpay"
  ],
  "ग्राहकाचा QR स्कॅन करा": [
    "Scan Customer QR Code",
    "ग्राहकाचा QR स्कॅन करा",
    "ग्राहक का QR कोड स्कैन करें"
  ],
  "कॅमेरा चालत नसेल तर ४-अंकी Start PIN टाका:": [
    "If camera isn't working, enter 4-digit Start PIN:",
    "कॅमेरा चालत नसेल तर ४-अंकी Start PIN टाका:",
    "यदि कैमरा काम नहीं कर रहा है, तो 4 अंकों का Start PIN डालें:"
  ],
  "सुरू करा": [
    "Start",
    "सुरू करा",
    "शुरू करें"
  ],
  "अधिकृत सेवा भागीदार (OFFICIAL PARTNER)": [
    "OFFICIAL PARTNER",
    "अधिकृत सेवा भागीदार (OFFICIAL PARTNER)",
    "आधिकारिक सेवा भागीदार (OFFICIAL PARTNER)"
  ],
  "पोलीस पडताळणी": [
    "Police Verified",
    "पोलीस पडताळणी",
    "पुलिस सत्यापित"
  ],
  "आधार पडताळणी": [
    "Aadhaar Verified",
    "आधार पडताळणी",
    "आधार सत्यापित"
  ],
  "✓ रेकॉर्ड क्लिअर": [
    "✓ Clear Record",
    "✓ रेकॉर्ड क्लिअर",
    "✓ रिकॉर्ड स्पष्ट"
  ],
  "✓ १००% व्हेरिफाइड": [
    "✓ 100% Verified",
    "✓ १००% व्हेरिफाइड",
    "✓ 100% सत्यापित"
  ],
  "✓ पूर्ण झाले": [
    "✓ Completed",
    "✓ पूर्ण झाले",
    "✓ पूरा हुआ"
  ],
  "⚠️ पेमेंट वाद (तक्रार दाखल)": [
    "⚠️ Payment Dispute (Reported)",
    "⚠️ पेमेंट वाद (तक्रार दाखल)",
    "⚠️ भुगतान विवाद (शिकायत दर्ज)"
  ],
  "सोसायटी सिक्युरिटीने स्कॅन करावा": [
    "To be scanned by Society Security",
    "सोसायटी सिक्युरिटीने स्कॅन करावा",
    "सोसाइटी सिक्योरिटी द्वारा स्कैन किया जाना है"
  ],
  "कॅमेऱ्याने स्कॅन करताच अधिकृत पडताळणी दिसेल": [
    "Official verification appears immediately on camera scan",
    "कॅमेऱ्याने स्कॅन करताच अधिकृत पडताळणी दिसेल",
    "कैमरे से स्कैन करते ही आधिकारिक सत्यापन दिखेगा"
  ],
  "चालू अपॉइंटमेंट गेट पास:": [
    "Active Appointment Gate Pass:",
    "चालू अपॉइंटमेंट गेट पास:",
    "सक्रिय अपॉइंटमेंट गेट पास:"
  ],
  "You will receive new job requests": [
    "You will receive new job requests",
    "तुम्हाला नवीन कामाच्या विनंत्या मिळतील",
    "आपको नए काम के अनुरोध मिलेंगे"
  ],
  "Turn ON duty to receive new job requests": [
    "Turn ON duty to receive new job requests",
    "नवीन कामे मिळवण्यासाठी ड्युटी चालू (ON) करा",
    "नए काम के अनुरोध पाने के लिए ड्यूटी चालू करें"
  ],
  "Today's Earnings": [
    "Today's Earnings",
    "आजची कमाई",
    "आज की कमाई"
  ],
  "Total Earnings": [
    "Total Earnings",
    "एकूण कमाई",
    "कुल कमाई"
  ],
  "Jobs Completed": [
    "Jobs Completed",
    "पूर्ण झालेली कामे",
    "पूरे हुए काम"
  ],
  "Total Jobs": [
    "Total Jobs",
    "एकूण कामे",
    "कुल काम"
  ],
  "Avg. Rating": [
    "Avg. Rating",
    "सरासरी रेटिंग",
    "औसत रेटिंग"
  ],
  "Wallet Balance": [
    "Wallet Balance",
    "वॉलेट शिल्लक",
    "वॉलेट बैलेंस"
  ],
  "Available Orders": [
    "Available Orders",
    "उपलब्ध ऑर्डर्स",
    "उपलब्ध ऑर्डर"
  ],
  "Job Requests": [
    "Job Requests",
    "कामाच्या विनंत्या",
    "काम के अनुरोध"
  ],
  "My Jobs": [
    "My Jobs",
    "माझी कामे",
    "मेरे काम"
  ],
  "माझी कामे (My Jobs)": [
    "My Jobs",
    "माझी कामे (My Jobs)",
    "मेरे काम (My Jobs)"
  ],
  "My Ratings": [
    "My Ratings",
    "माझे रेटिंग्स",
    "मेरी रेटिंग"
  ],
  "माझे रेटिंग्स व अभिप्राय (Reviews)": [
    "My Ratings & Reviews",
    "माझे रेटिंग्स व अभिप्राय (Reviews)",
    "मेरी रेटिंग और समीक्षाएं"
  ],
  "Payments": [
    "Payments",
    "पेमेंट्स",
    "भुगतान"
  ],
  "पेमेंट्स आणि वॉलेट (Payments)": [
    "Payments & Wallet",
    "पेमेंट्स आणि वॉलेट (Payments)",
    "भुगतान और वॉलेट"
  ],
  "Notifications": [
    "Notifications",
    "सूचना",
    "सूचनाएं"
  ],
  "सूचना केंद्र (Notifications)": [
    "Notification Center",
    "सूचना केंद्र (Notifications)",
    "सूचना केंद्र"
  ],
  "Working Area": [
    "Working Area",
    "कामाचा परिसर",
    "कार्य क्षेत्र"
  ],
  "Online": [
    "Online",
    "ऑनलाईन",
    "ऑनलाइन"
  ],
  "Offline": [
    "Offline",
    "ऑफलाईन",
    "ऑफलाइन"
  ],
  "Go Offline": [
    "Go Offline",
    "ऑफलाईन जा",
    "ऑफलाइन जाएं"
  ],
  "Home": [
    "Home",
    "होम",
    "होम"
  ],
  "Profile": [
    "Profile",
    "प्रोफाइल",
    "प्रोफ़ाइल"
  ],
  "Support": [
    "Support",
    "सपोर्ट",
    "सहायता"
  ],
  "Bookings": [
    "Bookings",
    "बुकिंग",
    "बुकिंग"
  ],
  "Money": [
    "Money",
    "पैसे (Money)",
    "पैसे (Money)"
  ],
  "All": [
    "All",
    "सर्व",
    "सभी"
  ],
  "Other Services": [
    "Other Services",
    "इतर सेवा",
    "अन्य सेवाएं"
  ],
  "All Services (Instant Booking)": [
    "All Services (Instant Booking)",
    "सर्व सेवा (त्वरित बुकिंग)",
    "सभी सेवाएं (त्वरित बुकिंग)"
  ],
  "Get Instant Service": [
    "Get Instant Service",
    "त्वरित सेवा मिळवा",
    "तुरंत सेवा पाएं"
  ],
  "Schedule for Later": [
    "Schedule for Later",
    "नंतरसाठी वेळ ठरवा",
    "बाद के लिए शेड्यूल करें"
  ],
  "Get 3 Visits for ₹99 only": [
    "Get 3 Visits for ₹99 only",
    "फक्त ₹९९ मध्ये ३ व्हिजिट्स मिळवा",
    "सिर्फ ₹99 में 3 विजिट पाएं"
  ],
  "My Bookings": [
    "My Bookings",
    "माझ्या बुकिंग",
    "मेरी बुकिंग"
  ],
  "Passbook": [
    "Passbook",
    "पासबुक",
    "पासबुक"
  ],
  "Saved addresses": [
    "Saved addresses",
    "सेव्ह केलेले पत्ते",
    "सेव किए गए पते"
  ],
  "Refer & earn (₹100)": [
    "Refer & earn (₹100)",
    "रेफर करा आणि ₹१०० कमवा",
    "रेफर करें और ₹100 कमाएं"
  ],
  "Help & Support": [
    "Help & Support",
    "मदत व सपोर्ट",
    "सहायता और समर्थन"
  ],
  "Saved Address (घर किंवा कामाचा पत्ता)": [
    "Saved Address (Home or Work)",
    "सेव्ह केलेला पत्ता (घर किंवा काम)",
    "सेव किया गया पता (घर या काम)"
  ],
  "पूर्ण पत्ता (घर, सोसायटी, रस्ता) *": [
    "Full Address (House, Society, Street) *",
    "पूर्ण पत्ता (घर, सोसायटी, रस्ता) *",
    "पूरा पता (घर, सोसाइटी, गली) *"
  ],
  "परिसर (Pune Area) *": [
    "Area (Pune) *",
    "परिसर (पुणे) *",
    "क्षेत्र (पुणे) *"
  ],
  "सेवा (Service) *": [
    "Service *",
    "सेवा (Service) *",
    "सेवा (Service) *"
  ],
  "तारीख (Date) *": [
    "Date *",
    "तारीख (Date) *",
    "तारीख (Date) *"
  ],
  "वेळ (Time) *": [
    "Time *",
    "वेळ (Time) *",
    "समय (Time) *"
  ],
  "दर (Rate)": [
    "Rate",
    "दर (Rate)",
    "दर (Rate)"
  ],
  "दर (Pricing Rate)": [
    "Pricing Rate",
    "दर (Pricing Rate)",
    "दर (Pricing Rate)"
  ],
  "अतिरिक्त माहिती (ऐच्छिक / Optional)": [
    "Additional Info (Optional)",
    "अतिरिक्त माहिती (ऐच्छिक)",
    "अतिरिक्त जानकारी (वैकल्पिक)"
  ],
  "फोटो जोडा": [
    "Add Photo",
    "फोटो जोडा",
    "फोटो जोड़ें"
  ],
  "व्हॉइस रेकॉर्ड": [
    "Record Voice",
    "व्हॉइस रेकॉर्ड",
    "वॉइस रिकॉर्ड"
  ],
  "व्हॉइस जोडला": [
    "Voice Added",
    "व्हॉइस जोडला",
    "वॉइस जोड़ा गया"
  ],
  "हटवा": [
    "Remove",
    "हटवा",
    "हटाएं"
  ],
  "रीसेट": [
    "Reset",
    "रीसेट",
    "रीसेट"
  ],
  "सेव्ह करा (Save Address)": [
    "Save Address",
    "पत्ता सेव्ह करा",
    "पता सेव करें"
  ],
  "पत्ता सेव्ह ठेवा": [
    "Keep Address Saved",
    "पत्ता सेव्ह ठेवा",
    "पता सेव रखें"
  ],
  "नकाशावर अचूक पिन तपासा (पर्यायी)": [
    "Verify exact pin on map (optional)",
    "नकाशावर अचूक पिन तपासा (पर्यायी)",
    "मैप पर सटीक पिन जांचें (वैकल्पिक)"
  ],
  "नकाशा हलवून पिन अचूक ठिकाणी ठेवा": [
    "Move map to place pin accurately",
    "नकाशा हलवून पिन अचूक ठिकाणी ठेवा",
    "पिन को सही जगह रखने के लिए मैप हिलाएं"
  ],
  "स्पीडीहोम कमिशन स्लॅब नियम:": [
    "SpeedyHome Commission Slab Rules:",
    "स्पीडीहोम कमिशन स्लॅब नियम:",
    "SpeedyHome कमीशन स्लैब नियम:"
  ],
  "छोट्या दुरुस्ती कामांवर (₹१,००० पर्यंत):": [
    "Small Repair Jobs (up to ₹1,000):",
    "छोट्या दुरुस्ती कामांवर (₹१,००० पर्यंत):",
    "छोटे रिपेयर काम (₹1,000 तक):"
  ],
  "मोठ्या कामांवर (₹१,००० ते ₹३,०००):": [
    "Medium Jobs (₹1,000 to ₹3,000):",
    "मोठ्या कामांवर (₹१,००० ते ₹३,०००):",
    "बड़े काम (₹1,000 से ₹3,000):"
  ],
  "आणि (₹३,०००+):": [
    "And (₹3,000+):",
    "आणि (₹३,०००+):",
    "और (₹3,000+):"
  ],
  "साहित्याच्या बिलावर (Material Cost):": [
    "On Material Cost:",
    "साहित्याच्या बिलावर (Material Cost):",
    "सामग्री लागत पर (Material Cost):"
  ],
  "०% कमिशन": [
    "0% Commission",
    "०% कमिशन",
    "0% कमीशन"
  ],
  "फक्त मजुरी": [
    "Labor Only",
    "फक्त मजुरी",
    "केवल मजदूरी"
  ],
  "कमिशन.": [
    "commission.",
    "कमिशन.",
    "कमीशन।"
  ],
  "प्लॅटफॉर्म कमिशन.": [
    "platform commission.",
    "प्लॅटफॉर्म कमिशन.",
    "प्लेटफ़ॉर्म कमीशन।"
  ],
  "फक्त": [
    "Only",
    "फक्त",
    "सिर्फ"
  ],
  "एकूण": [
    "Total",
    "एकूण",
    "कुल"
  ],
  "समजले (OK)": [
    "Got it (OK)",
    "समजले (OK)",
    "समझ गया (OK)"
  ],
  "पावती फोटो जोडला (ग्राहकाला दिसेल)": [
    "Receipt photo attached (visible to customer)",
    "पावती फोटो जोडला (ग्राहकाला दिसेल)",
    "रसीद फोटो जोड़ा गया (ग्राहक को दिखेगा)"
  ],
  "✓ पावती फोटो जोडला (ग्राहकाला दिसेल)": [
    "✓ Receipt photo attached (visible to customer)",
    "✓ पावती फोटो जोडला (ग्राहकाला दिसेल)",
    "✓ रसीद फोटो जोड़ा गया (ग्राहक को दिखेगा)"
  ],
  "पाठवत आहे...": [
    "Sending...",
    "पाठवत आहे...",
    "भेज रहे हैं..."
  ],
  "Copied!": [
    "Copied!",
    "कॉपी केले!",
    "कॉपी किया गया!"
  ],
  "Refresh": [
    "Refresh",
    "रीफ्रेश करा",
    "रीफ्रेश करें"
  ],
  "Refresh Orders": [
    "Refresh Orders",
    "ऑर्डर्स रीफ्रेश करा",
    "ऑर्डर रीफ्रेश करें"
  ],
  "तुम्हाला नक्की साइन आउट (Logout) करायचे आहे का?": [
    "Are you sure you want to Sign Out?",
    "तुम्हाला नक्की साइन आउट (Logout) करायचे आहे का?",
    "क्या आप वाकई साइन आउट (Logout) करना चाहते हैं?"
  ],
  "तुम्हाला नक्की लॉगआउट (Logout) करायचे आहे का?": [
    "Are you sure you want to Logout?",
    "तुम्हाला नक्की लॉगआउट (Logout) करायचे आहे का?",
    "क्या आप वाकई लॉगआउट (Logout) करना चाहते हैं?"
  ],
  "\"कामाचे बिल भरलेले नाही\"": [
    "\"Service bill unpaid\"",
    "\"कामाचे बिल भरलेले नाही\"",
    "\"काम का बिल बकाया है\""
  ],
  "(बेस फेअर ₹६०, पहिली २० मि.)": [
    "(Base Fare ₹60, first 20 min)",
    "(बेस फेअर ₹६०, पहिली २० मि.)",
    "(बेस किराया ₹60, पहले 20 मिनट)"
  ],
  "(बेस ₹६० / पहिली २० मि.)": [
    "(Base ₹60 / first 20 min)",
    "(बेस ₹६० / पहिली २० मि.)",
    "(बेस ₹60 / पहले 20 मिनट)"
  ],
  "(१००% पैसे कामगाराचे).": [
    "(100% goes to worker).",
    "(१००% पैसे कामगाराचे).",
    "(100% पैसे कारीगर के)।"
  ],
  "* Base charge covers verified doorstep arrival. Work is billed transparently at per-minute rate.": [
    "* Base charge covers verified doorstep arrival. Work is billed transparently at per-minute rate.",
    "* किमान शुल्कामध्ये पडताळलेल्या कारागिराचे घरपोच येणे समाविष्ट आहे. कामाचे बिल पारदर्शकपणे प्रति मिनिट दराने आकारले जाते.",
    "* बेस चार्ज में वेरिफाइड कारीगर का घर आना शामिल है। काम का बिल पारदर्शी प्रति-मिनट दर से लिया जाता है।"
  ],
  "+ Book a New Service": [
    "+ Book a New Service",
    "+ नवीन सेवा बुक करा",
    "+ नई सेवा बुक करें"
  ],
  "+ रिचार्ज करा": [
    "+ Recharge",
    "+ रिचार्ज करा",
    "+ रिचार्ज करें"
  ],
  "+ साहित्य (Material)": [
    "+ Material",
    "+ साहित्य (Material)",
    "+ सामग्री (Material)"
  ],
  "-- मि.": [
    "-- min",
    "-- मि.",
    "-- मिनट"
  ],
  "/महिना": [
    "/month",
    "/महिना",
    "/माह"
  ],
  "0 मि.": [
    "0 min",
    "० मि.",
    "0 मिनट"
  ],
  "100% Safe & Secure Payments": [
    "100% Safe & Secure Payments",
    "१००% सुरक्षित पेमेंट्स",
    "100% सुरक्षित भुगतान"
  ],
  "100% Transparent Billing": [
    "100% Transparent Billing",
    "१००% पारदर्शक बिलिंग",
    "100% पारदर्शी बिलिंग"
  ],
  "100% security verified": [
    "100% security verified",
    "१००% सुरक्षा पडताळलेली",
    "100% सुरक्षा सत्यापित"
  ],
  "16+ home services": [
    "16+ home services",
    "१६+ घरगुती सेवा",
    "16+ घरेलू सेवाएं"
  ],
  "5-10 min": [
    "5-10 min",
    "५-१० मि.",
    "5-10 मिनट"
  ],
  "8:00 AM to 9:00 PM • Pune City": [
    "8:00 AM to 9:00 PM • Pune City",
    "सकाळी ८:०० ते रात्री ९:०० • पुणे शहर",
    "सुबह 8:00 से रात 9:00 • पुणे शहर"
  ],
  "AI Support": [
    "AI Support",
    "AI मदत",
    "AI सहायता"
  ],
  "AI Support & Care": [
    "AI Support & Care",
    "AI मदत व सेवा",
    "AI सहायता और केयर"
  ],
  "Accurate fault diagnosis": [
    "Accurate fault diagnosis",
    "अचूक बिघाड निदान",
    "सटीक खराबी की जांच"
  ],
  "Add": [
    "Add",
    "जोडा",
    "जोड़ें"
  ],
  "All Time ⌵": [
    "All Time ⌵",
    "संपूर्ण कालावधी ⌵",
    "सभी समय ⌵"
  ],
  "Available Balance": [
    "Available Balance",
    "उपलब्ध शिल्लक",
    "उपलब्ध बैलेंस"
  ],
  "Back to Home": [
    "Back to Home",
    "होमवर परत जा",
    "होम पर वापस जाएं"
  ],
  "Budget": [
    "Budget",
    "बजेट",
    "बजट"
  ],
  "Camera permission was denied. Please allow camera access in browser settings or choose a photo from device.": [
    "Camera permission was denied. Please allow camera access in browser settings or choose a photo from device.",
    "कॅमेरा परवानगी नाकारली आहे. कृपया ब्राऊझर सेटिंग्जमध्ये कॅमेरा परवानगी द्या किंवा डिव्हाइसवरून फोटो निवडा.",
    "कैमरा अनुमति अस्वीकार की गई थी। कृपया ब्राउज़र सेटिंग्स में कैमरा एक्सेस दें या डिवाइस से फोटो चुनें।"
  ],
  "Click outside to close": [
    "Click outside to close",
    "बंद करण्यासाठी बाहेर क्लिक करा",
    "बंद करने के लिए बाहर क्लिक करें"
  ],
  "Click to seek": [
    "Click to seek",
    "पुढे/मागे करण्यासाठी क्लिक करा",
    "सीक करने के लिए क्लिक करें"
  ],
  "Click to take live selfie": [
    "Click to take live selfie",
    "लाईव्ह सेल्फी काढण्यासाठी क्लिक करा",
    "लाइव सेल्फी लेने के लिए क्लिक करें"
  ],
  "Client": [
    "Client",
    "ग्राहक",
    "ग्राहक"
  ],
  "Close AI Care": [
    "Close AI Care",
    "AI मदत बंद करा",
    "AI केयर बंद करें"
  ],
  "Close Camera": [
    "Close Camera",
    "कॅमेरा बंद करा",
    "कैमरा बंद करें"
  ],
  "Close status & book another service": [
    "Close status & book another service",
    "स्थिती बंद करा व दुसरी सेवा बुक करा",
    "स्थिति बंद करें और दूसरी सेवा बुक करें"
  ],
  "Contact Assigned Worker": [
    "Contact Assigned Worker",
    "नेमलेल्या कामगाराशी संपर्क साधा",
    "नियुक्त कारीगर से संपर्क करें"
  ],
  "Contact Us / Details": [
    "Contact Us / Details",
    "संपर्क तपशील",
    "संपर्क विवरण"
  ],
  "Contact us for any help regarding Pune home services.": [
    "Contact us for any help regarding Pune home services.",
    "पुणे घरगुती सेवांबाबत मदतीसाठी संपर्क साधा.",
    "पुणे की घरेलू सेवाओं के बारे में किसी भी सहायता के लिए हमसे संपर्क करें।"
  ],
  "Copy ID": [
    "Copy ID",
    "आयडी कॉपी करा",
    "आईडी कॉपी करें"
  ],
  "Customer Chat (": [
    "Customer Chat (",
    "ग्राहक चॅट (",
    "ग्राहक चैट ("
  ],
  "Customers": [
    "Customers",
    "ग्राहक",
    "ग्राहक"
  ],
  "Deep Scrub & Clean": [
    "Deep Scrub & Clean",
    "डीप स्क्रब व सफाई",
    "डीप स्क्रब और सफाई"
  ],
  "Delete voice note": [
    "Delete voice note",
    "व्हॉइस नोट हटवा",
    "वॉइस नोट हटाएं"
  ],
  "Direct camera access is not supported by your browser. Please select a photo from your device.": [
    "Direct camera access is not supported by your browser. Please select a photo from your device.",
    "तुमचा ब्राऊझर थेट कॅमेरा सपोर्ट करत नाही. कृपया डिव्हाइसवरून फोटो निवडा.",
    "आपका ब्राउज़र सीधे कैमरा एक्सेस का समर्थन नहीं करता। कृपया अपने डिवाइस से फोटो चुनें।"
  ],
  "Doorstep & Society Gate Pass": [
    "Doorstep & Society Gate Pass",
    "दारापर्यंत व सोसायटी गेट पास",
    "दरवाजे और सोसाइटी का गेट पास"
  ],
  "Email": [
    "Email",
    "ईमेल",
    "ईमेल"
  ],
  "Families in Pune": [
    "Families in Pune",
    "पुण्यातील कुटुंबे",
    "पुणे के परिवार"
  ],
  "Fast Doorstep Service": [
    "Fast Doorstep Service",
    "जलद घरपोच सेवा",
    "तेज़ डोरस्टेप सेवा"
  ],
  "Full Name": [
    "Full Name",
    "पूर्ण नाव",
    "पूरा नाम"
  ],
  "GPS शोधले": [
    "GPS Found",
    "GPS शोधले",
    "GPS मिला"
  ],
  "Gharachi Kaam, Vishwasachi Saath": [
    "Trusted Home Services Partner",
    "घरची कामे, विश्वासाची साथ",
    "घर के काम, भरोसे का साथ"
  ],
  "ID:": [
    "ID:",
    "आयडी:",
    "आईडी:"
  ],
  "Instant Booking": [
    "Instant Booking",
    "त्वरित बुकिंग",
    "तुरंत बुकिंग"
  ],
  "Instant Doorstep Visit (5-10 min)": [
    "Instant Doorstep Visit (5-10 min)",
    "५-१० मिनिटांत त्वरित घरी भेट",
    "5-10 मिनट में तुरंत घर विजिट"
  ],
  "Jobs": [
    "Jobs",
    "कामे",
    "काम"
  ],
  "Jobs)": [
    "Jobs)",
    "कामे)",
    "काम)"
  ],
  "KYC Pending": [
    "KYC Pending",
    "KYC प्रलंबित",
    "KYC लंबित"
  ],
  "Kamachi request successfully pathvali aahe.": [
    "Your service request has been sent successfully.",
    "कामाची विनंती यशस्वीरीत्या पाठवली आहे.",
    "आपके काम का अनुरोध सफलतापूर्वक भेज दिया गया है।"
  ],
  "Lawn & Plant Care": [
    "Lawn & Plant Care",
    "लॉन व झाडांची निगा",
    "लॉन और पौधों की देखभाल"
  ],
  "Live chat is available once an order is accepted.": [
    "Live chat is available once an order is accepted.",
    "ऑर्डर स्वीकारल्यानंतर लाईव्ह चॅट सुरू होईल.",
    "ऑर्डर स्वीकार होने के बाद लाइव चैट उपलब्ध होगी।"
  ],
  "Live moving location tracking is ready.": [
    "Live moving location tracking is ready.",
    "लाईव्ह लोकेशन ट्रॅकिंग तयार आहे.",
    "लाइव लोकेशन ट्रैकिंग तैयार है।"
  ],
  "Locks & Padlocks": [
    "Locks & Padlocks",
    "कुलूप व कड्या",
    "ताले और कुंडी"
  ],
  "Lush & beautiful garden setup": [
    "Lush & beautiful garden setup",
    "सुंदर व हिरवेगार गार्डन सेटअप",
    "हरा-भरा और सुंदर गार्डन सेटअप"
  ],
  "Min ₹10": [
    "Min ₹10",
    "किमान ₹१०",
    "न्यूनतम ₹10"
  ],
  "Mobile Number": [
    "Mobile Number",
    "मोबाईल नंबर",
    "मोबाइल नंबर"
  ],
  "Modular furniture assembly": [
    "Modular furniture assembly",
    "मॉड्युलर फर्निचर असेंब्ली",
    "मॉड्यूलर फर्नीचर असेंबली"
  ],
  "Money (₹": [
    "Money (₹",
    "पैसे (₹",
    "पैसे (₹"
  ],
  "Monthly ⌵": [
    "Monthly ⌵",
    "मासिक ⌵",
    "मासिक ⌵"
  ],
  "No camera found on this device. Please upload a photo from your gallery.": [
    "No camera found on this device. Please upload a photo from your gallery.",
    "या डिव्हाइसवर कॅमेरा सापडला नाही. कृपया गॅलरीतून फोटो अपलोड करा.",
    "इस डिवाइस पर कोई कैमरा नहीं मिला। कृपया गैलरी से फोटो अपलोड करें।"
  ],
  "Once updated, the photo will immediately appear on your dashboard and for customers.": [
    "Once updated, the photo will immediately appear on your dashboard and for customers.",
    "अपडेट केल्यानंतर हा फोटो तात्काळ तुमच्या डॅशबोर्डवर आणि ग्राहकांना दिसेल.",
    "अपडेट होते ही यह फोटो तुरंत आपके डैशबोर्ड और ग्राहकों को दिखाई देगी।"
  ],
  "One professional,": [
    "One professional,",
    "एक कारागीर,",
    "एक कारीगर,"
  ],
  "Open Full Screen": [
    "Open Full Screen",
    "फुल स्क्रीनमध्ये उघडा",
    "फुल स्क्रीन में खोलें"
  ],
  "Packers & Movers": [
    "Packers & Movers",
    "पॅकर्स व मूव्हर्स",
    "पैकर्स और मूवर्स"
  ],
  "Pass": [
    "Pass",
    "पास",
    "पास"
  ],
  "Pick your preferred slot": [
    "Pick your preferred slot",
    "तुमची सोयीची वेळ निवडा",
    "अपना पसंदीदा समय चुनें"
  ],
  "Pipes & Fixtures": [
    "Pipes & Fixtures",
    "पाईप व फिटिंग्ज",
    "पाइप और फिटिंग"
  ],
  "Play / Pause Voice Note": [
    "Play / Pause Voice Note",
    "व्हॉइस नोट चालवा / थांबवा",
    "वॉइस नोट चलाएं / रोकें"
  ],
  "Police & Aadhaar Verified": [
    "Police & Aadhaar Verified",
    "पोलीस व आधार पडताळलेले",
    "पुलिस और आधार सत्यापित"
  ],
  "Precision finishing & neat cleanup": [
    "Precision finishing & neat cleanup",
    "अचूक फिनिशिंग व स्वच्छ काम",
    "सटीक फिनिशिंग और साफ-सफाई"
  ],
  "Pune": [
    "Pune",
    "पुणे",
    "पुणे"
  ],
  "Rated Reviews": [
    "Rated Reviews",
    "नोंदवलेले अभिप्राय",
    "रेटेड समीक्षाएं"
  ],
  "Refund Policy": [
    "Refund Policy",
    "रिफंड धोरण",
    "रिफंड नीति"
  ],
  "Rejected": [
    "Rejected",
    "नाकारले",
    "अस्वीकृत"
  ],
  "Remove Aadhaar": [
    "Remove Aadhaar",
    "आधार हटवा",
    "आधार हटाएं"
  ],
  "Remove photo": [
    "Remove photo",
    "फोटो हटवा",
    "फोटो हटाएं"
  ],
  "Repair & Fix": [
    "Repair & Fix",
    "दुरुस्ती व फिटिंग",
    "रिपेयर और फिक्स"
  ],
  "Revisit Guarantee": [
    "Revisit Guarantee",
    "पुनर्भेट हमी",
    "दोबारा विजिट गारंटी"
  ],
  "Safe for children & pets": [
    "Safe for children & pets",
    "लहान मुले व पाळीव प्राण्यांसाठी सुरक्षित",
    "बच्चों और पालतू जानवरों के लिए सुरक्षित"
  ],
  "Safe tools and equipment": [
    "Safe tools and equipment",
    "सुरक्षित साधने व उपकरणे",
    "सुरक्षित औजार और उपकरण"
  ],
  "Secure Verification": [
    "Secure Verification",
    "सुरक्षित पडताळणी",
    "सुरक्षित सत्यापन"
  ],
  "Select or enter credit amount to accept new jobs:": [
    "Select or enter credit amount to accept new jobs:",
    "नवीन कामे स्वीकारण्यासाठी क्रेडिट रक्कम निवडा किंवा टाका:",
    "नए काम स्वीकारने के लिए क्रेडिट राशि चुनें या दर्ज करें:"
  ],
  "Service": [
    "Service",
    "सेवा",
    "सेवा"
  ],
  "Service & Gas": [
    "Service & Gas",
    "सर्व्हिस व गॅस",
    "सर्विस और गैस"
  ],
  "Service Delivery": [
    "Service Delivery",
    "सेवा वितरण",
    "सेवा वितरण"
  ],
  "Setup & Mounting": [
    "Setup & Mounting",
    "सेटअप व माउंटिंग",
    "सेटअप और माउंटिंग"
  ],
  "Shivajinagar / Swargate, Pune, Maharashtra - 411005, India": [
    "Shivajinagar / Swargate, Pune, Maharashtra - 411005, India",
    "शिवाजीनगर / स्वारगेट, पुणे, महाराष्ट्र - ४११००५, भारत",
    "शिवाजीनगर / स्वारगेट, पुणे, महाराष्ट्र - 411005, भारत"
  ],
  "Slot": [
    "Slot",
    "वेळ स्लॉट",
    "स्लॉट"
  ],
  "Switch Camera": [
    "Switch Camera",
    "कॅमेरा बदला",
    "कैमरा बदलें"
  ],
  "Take photo or select Aadhaar card": [
    "Take photo or select Aadhaar card",
    "फोटो काढा किंवा आधार कार्ड निवडा",
    "फोटो लें या आधार कार्ड चुनें"
  ],
  "Termite & Cockroach": [
    "Termite & Cockroach",
    "वाळवी व झुरळ",
    "दीमक और कॉकरोच"
  ],
  "This Week": [
    "This Week",
    "हा आठवडा",
    "यह सप्ताह"
  ],
  "This order is completed or cancelled. Live tracking is closed.": [
    "This order is completed or cancelled. Live tracking is closed.",
    "ही ऑर्डर पूर्ण किंवा रद्द झाली आहे. लाईव्ह ट्रॅकिंग बंद केले आहे.",
    "यह ऑर्डर पूरा या रद्द हो गया है। लाइव ट्रैकिंग बंद है।"
  ],
  "Tiles & Brickwork": [
    "Tiles & Brickwork",
    "टाईल्स व बांधकाम",
    "टाइल्स और ईंट का काम"
  ],
  "Timely doorstep delivery guarantee": [
    "Timely doorstep delivery guarantee",
    "वेळेवर घरपोच सेवेची हमी",
    "समय पर घर सेवा की गारंटी"
  ],
  "Transparent parts & labor rates": [
    "Transparent parts & labor rates",
    "साहित्य व मजुरीचे पारदर्शक दर",
    "सामान और मजदूरी की पारदर्शी दरें"
  ],
  "Unable to open camera. Please grant camera permission or select a photo from your gallery.": [
    "Unable to open camera. Please grant camera permission or select a photo from your gallery.",
    "कॅमेरा उघडता आला नाही. कृपया कॅमेरा परवानगी द्या किंवा गॅलरीतून फोटो निवडा.",
    "कैमरा खुल नहीं पा रहा है। कृपया कैमरा अनुमति दें या गैलरी से फोटो चुनें।"
  ],
  "Upload from Device / Gallery": [
    "Upload from Device / Gallery",
    "डिव्हाइस / गॅलरीतून अपलोड करा",
    "डिवाइस / गैलरी से अपलोड करें"
  ],
  "Use Wallet Balance (": [
    "Use Wallet Balance (",
    "वॉलेट शिल्लक वापरा (",
    "वॉलेट बैलेंस उपयोग करें ("
  ],
  "User": [
    "User",
    "वापरकर्ता",
    "उपयोगकर्ता"
  ],
  "VIP Milestone (3 Orders)": [
    "VIP Milestone (3 Orders)",
    "VIP टप्पा (३ ऑर्डर्स)",
    "VIP माइलस्टोन (3 ऑर्डर)"
  ],
  "View": [
    "View",
    "पहा",
    "देखें"
  ],
  "Wall & Home": [
    "Wall & Home",
    "भिंती व घर",
    "दीवार और घर"
  ],
  "Wallet Balance & VIP Loyalty Rewards": [
    "Wallet Balance & VIP Loyalty Rewards",
    "वॉलेट शिल्लक व VIP बक्षिसे",
    "वॉलेट बैलेंस और VIP रिवॉर्ड्स"
  ],
  "Weekly ⌵": [
    "Weekly ⌵",
    "साप्ताहिक ⌵",
    "साप्ताहिक ⌵"
  ],
  "Windows & Sliding": [
    "Windows & Sliding",
    "खिडक्या व स्लायडिंग",
    "खिड़कियां और स्लाइडिंग"
  ],
  "Wiring & Switches": [
    "Wiring & Switches",
    "वायरिंग व स्विचेस",
    "वायरिंग और स्विच"
  ],
  "Woodwork & Repairs": [
    "Woodwork & Repairs",
    "लाकडी काम व दुरुस्ती",
    "लकड़ी का काम और रिपेयर"
  ],
  "Workers can recharge any amount of their choice (min ₹10).": [
    "Workers can recharge any amount of their choice (min ₹10).",
    "कामगार त्यांच्या सोयीनुसार कोणतीही रक्कम (किमान ₹१०) रिचार्ज करू शकतात.",
    "कारीगर अपनी पसंद की कोई भी राशि (न्यूनतम ₹10) रिचार्ज कर सकते हैं।"
  ],
  "You are": [
    "You are",
    "तुम्ही आहात",
    "आप हैं"
  ],
  "अद्याप कोणत्याही ग्राहकाने रेटिंग दिलेली नाही.": [
    "No customer has rated yet.",
    "अद्याप कोणत्याही ग्राहकाने रेटिंग दिलेली नाही.",
    "अभी तक किसी ग्राहक ने रेटिंग नहीं दी है।"
  ],
  "अर्ज पाठवताना त्रुटी आली:": [
    "Error submitting application:",
    "अर्ज पाठवताना त्रुटी आली:",
    "आवेदन भेजने में त्रुटि आई:"
  ],
  "आधार कार्ड सबमिट केल्यावर ॲडमिन कडून तात्काळ पडताळणी केली जाईल.": [
    "After submitting Aadhaar, Admin will verify it promptly.",
    "आधार कार्ड सबमिट केल्यावर ॲडमिन कडून तात्काळ पडताळणी केली जाईल.",
    "आधार कार्ड सबमिट करने के बाद एडमिन द्वारा तुरंत सत्यापन किया जाएगा।"
  ],
  "आधार कार्डचा स्पष्ट फोटो निवडा": [
    "Select a clear photo of Aadhaar card",
    "आधार कार्डचा स्पष्ट फोटो निवडा",
    "आधार कार्ड की स्पष्ट फोटो चुनें"
  ],
  "आधार पडताळणी नाकारली गेली आहे": [
    "Aadhaar verification was rejected",
    "आधार पडताळणी नाकारली गेली आहे",
    "आधार सत्यापन अस्वीकार किया गया है"
  ],
  "आधार पडताळणी प्रलंबित आहे": [
    "Aadhaar verification is pending",
    "आधार पडताळणी प्रलंबित आहे",
    "आधार सत्यापन लंबित है"
  ],
  "आधार पडताळणी प्रलंबित आहे (Pending)": [
    "Aadhaar Verification Pending",
    "आधार पडताळणी प्रलंबित आहे (Pending)",
    "आधार सत्यापन लंबित है (Pending)"
  ],
  "उत्कृष्ट कामामुळे ग्राहकांचा विश्वास वाढतो आणि नवीन कामे जास्त मिळतात.": [
    "Great workmanship builds customer trust and brings more jobs.",
    "उत्कृष्ट कामामुळे ग्राहकांचा विश्वास वाढतो आणि नवीन कामे जास्त मिळतात.",
    "उत्कृष्ट काम से ग्राहकों का भरोसा बढ़ता है और नए काम ज्यादा मिलते हैं।"
  ],
  "उदा. 180": [
    "e.g. 180",
    "उदा. 180",
    "जैसे 180"
  ],
  "उदा. 4821": [
    "e.g. 4821",
    "उदा. 4821",
    "जैसे 4821"
  ],
  "उदा. २ अँकर स्विच + ३ मीटर वायर": [
    "e.g. 2 Anchor switches + 3m wire",
    "उदा. २ अँकर स्विच + ३ मीटर वायर",
    "जैसे 2 एंकर स्विच + 3 मीटर तार"
  ],
  "ऑर्डर वाद किंवा पेमेंट अडचण असल्यास त्वरित संपर्क साधा.": [
    "Contact immediately in case of order dispute or payment issue.",
    "ऑर्डर वाद किंवा पेमेंट अडचण असल्यास त्वरित संपर्क साधा.",
    "ऑर्डर विवाद या भुगतान समस्या होने पर तुरंत संपर्क करें।"
  ],
  "काम सुरू करण्यासाठी ग्राहकाच्या फोनवरील QR कोड कॅमेऱ्यासमोर धरा.": [
    "Hold customer’s QR code in front of camera to start work.",
    "काम सुरू करण्यासाठी ग्राहकाच्या फोनवरील QR कोड कॅमेऱ्यासमोर धरा.",
    "काम शुरू करने के लिए ग्राहक के फोन का QR कोड कैमरे के सामने रखें।"
  ],
  "कामगार प्रोफाइल (Profile)": [
    "Worker Profile",
    "कामगार प्रोफाइल (Profile)",
    "वर्कर प्रोफ़ाइल (Profile)"
  ],
  "कामाचे सविस्तर वर्णन ऐकण्यासाठी प्ले करा": [
    "Play to listen to detailed work description",
    "कामाचे सविस्तर वर्णन ऐकण्यासाठी प्ले करा",
    "काम का विस्तृत विवरण सुनने के लिए प्ले करें"
  ],
  "कारण:": [
    "Reason:",
    "कारण:",
    "कारण:"
  ],
  "कृपया खालील ४-अंकी Start PIN टाका.": [
    "Please enter the 4-digit Start PIN below.",
    "कृपया खालील ४-अंकी Start PIN टाका.",
    "कृपया नीचे 4 अंकों का Start PIN दर्ज करें।"
  ],
  "कृपया ग्राहकाकडून ४-अंकी OTP घेऊन येथे टाका.": [
    "Please get 4-digit OTP from customer and enter here.",
    "कृपया ग्राहकाकडून ४-अंकी OTP घेऊन येथे टाका.",
    "कृपया ग्राहक से 4 अंकों का OTP लेकर यहाँ दर्ज करें।"
  ],
  "कृपया ग्राहकाच्या स्क्रीनवरील ४-अंकी PIN टाका.": [
    "Please enter the 4-digit PIN from customer screen.",
    "कृपया ग्राहकाच्या स्क्रीनवरील ४-अंकी PIN टाका.",
    "कृपया ग्राहक की स्क्रीन पर दिख रहा 4 अंकों का PIN दर्ज करें।"
  ],
  "कॅमेरा": [
    "Camera",
    "कॅमेरा",
    "कैमरा"
  ],
  "कॅमेरा परमिशन उपलब्ध नाही.": [
    "Camera permission not available.",
    "कॅमेरा परवानगी उपलब्ध नाही.",
    "कैमरा अनुमति उपलब्ध नहीं है।"
  ],
  "कोणत्याही अडचणीत मदत मिळवा": [
    "Get help for any issue",
    "कोणत्याही अडचणीत मदत मिळवा",
    "किसी भी समस्या में मदद पाएं"
  ],
  "क्रेडिट्स शिल्लक व व्यवहार तपशील": [
    "Credits Balance & Transaction History",
    "क्रेडिट्स शिल्लक व व्यवहार तपशील",
    "क्रेडिट्स बैलेंस और लेनदेन विवरण"
  ],
  "ग्राहकांचा विश्वास": [
    "Customer Trust",
    "ग्राहकांचा विश्वास",
    "ग्राहक विश्वास"
  ],
  "ग्राहकांनी दिलेले रेटिंग आणि प्रतिक्रिया": [
    "Customer ratings and reviews",
    "ग्राहकांनी दिलेले रेटिंग आणि प्रतिक्रिया",
    "ग्राहकों द्वारा दी गई रेटिंग और समीक्षाएं"
  ],
  "ग्राहकाचा व्हॉइस मेसेज (Customer Voice Note)": [
    "Customer Voice Note",
    "ग्राहकाचा व्हॉइस मेसेज (Customer Voice Note)",
    "ग्राहक का वॉइस नोट"
  ],
  "घर नं., विंग, सोसायटी, जवळची खूण": [
    "House no., wing, society, landmark",
    "घर नं., विंग, सोसायटी, जवळची खूण",
    "मकान नं., विंग, सोसाइटी, लैंडमार्क"
  ],
  "घर नं., विंग, सोसायटी, जवळची खूण (Landmark)": [
    "House no., wing, society, landmark",
    "घर नं., विंग, सोसायटी, जवळची खूण (Landmark)",
    "मकान नं., विंग, सोसाइटी, लैंडमार्क"
  ],
  "चालू आणि पूर्ण झालेल्या कामांची यादी": [
    "List of active and completed jobs",
    "चालू आणि पूर्ण झालेल्या कामांची यादी",
    "सक्रिय और पूरे हुए कामों की सूची"
  ],
  "चालू कामे (Active)": [
    "Active Jobs",
    "चालू कामे (Active)",
    "सक्रिय काम (Active)"
  ],
  "टेस्ट नोटिफिकेशन पाठवा": [
    "Send test notification",
    "टेस्ट नोटिफिकेशन पाठवा",
    "टेस्ट नोटिफिकेशन भेजें"
  ],
  "तात्काळ": [
    "Instant",
    "तात्काळ",
    "तुरंत"
  ],
  "तुमचा पत्ता निवडा": [
    "Select Your Address",
    "तुमचा पत्ता निवडा",
    "अपना पता चुनें"
  ],
  "तुमची माहिती व सुरक्षा सेटिंग्ज": [
    "Your Info & Security Settings",
    "तुमची माहिती व सुरक्षा सेटिंग्ज",
    "आपकी जानकारी और सुरक्षा सेटिंग्स"
  ],
  "तुमचे नाव": [
    "Your Name",
    "तुमचे नाव",
    "आपका नाम"
  ],
  "तुमचे नाव बदला": [
    "Change Your Name",
    "तुमचे नाव बदला",
    "अपना नाम बदलें"
  ],
  "थेट ॲडमिनला फोन लावा (Call 7875160724)": [
    "Call Admin Directly (7875160724)",
    "थेट ॲडमिनला फोन लावा (Call 7875160724)",
    "सीधे एडमिन को कॉल करें (7875160724)"
  ],
  "नवा ४-अंकी OTP ग्राहकाच्या ईमेलवर व स्क्रीनवर पाठवला आहे!": [
    "New 4-digit OTP sent to customer email & screen!",
    "नवा ४-अंकी OTP ग्राहकाच्या ईमेलवर व स्क्रीनवर पाठवला आहे!",
    "नया 4 अंकों का OTP ग्राहक के ईमेल और स्क्रीन पर भेजा गया है!"
  ],
  "नवीन अलर्ट्स आणि संदेश": [
    "New alerts and messages",
    "नवीन अलर्ट्स आणि संदेश",
    "नए अलर्ट और संदेश"
  ],
  "नवीन कामे स्वीकारण्यासाठी क्रेडिट्स लागतात.": [
    "Credits are required to accept new jobs.",
    "नवीन कामे स्वीकारण्यासाठी क्रेडिट्स लागतात.",
    "नए काम स्वीकारने के लिए क्रेडिट्स आवश्यक हैं।"
  ],
  "नुकतेच आलेले अभिप्राय:": [
    "Recent Reviews:",
    "नुकतेच आलेले अभिप्राय:",
    "हाल की समीक्षाएं:"
  ],
  "नो ॲडव्हान्स": [
    "No Advance",
    "नो ॲडव्हान्स",
    "कोई एडवांस नहीं"
  ],
  "नोंद:": [
    "Note:",
    "नोंद:",
    "नोट:"
  ],
  "परिसर (Area)": [
    "Area",
    "परिसर (Area)",
    "क्षेत्र (Area)"
  ],
  "पूर्ण झालेली कामे (Completed)": [
    "Completed Jobs",
    "पूर्ण झालेली कामे (Completed)",
    "पूरे हुए काम (Completed)"
  ],
  "पूर्ण झालेल्या कामांचा इतिहास लोड होत आहे...": [
    "Loading completed jobs history...",
    "पूर्ण झालेल्या कामांचा इतिहास लोड होत आहे...",
    "पूरे हुए कामों का इतिहास लोड हो रहा है..."
  ],
  "पूर्ण नाव *": [
    "Full Name *",
    "पूर्ण नाव *",
    "पूरा नाम *"
  ],
  "पूर्ण पत्ता": [
    "Full Address",
    "पूर्ण पत्ता",
    "पूरा पता"
  ],
  "पेमेंट होताच १-२ किमी मधील जवळच्या कारागिराला तात्काळ सायरन वाजवून पाठवले जाईल.": [
    "Once paid, nearest worker within 1-2 km will be alerted with siren and dispatched immediately.",
    "पेमेंट होताच १-२ किमी मधील जवळच्या कारागिराला तात्काळ सायरन वाजवून पाठवले जाईल.",
    "भुगतान होते ही 1-2 किमी के भीतर नजदीकी कारीगर को तुरंत सायरन बजाकर भेजा जाएगा।"
  ],
  "प्रोफाइल फोटो बदला": [
    "Change Profile Photo",
    "प्रोफाइल फोटो बदला",
    "प्रोफ़ाइल फोटो बदलें"
  ],
  "फक्त ₹३/मि.": [
    "Only ₹3/min",
    "फक्त ₹३/मि.",
    "सिर्फ ₹3/मिनट"
  ],
  "महिला व कौटुंबिक सुरक्षिततेसाठी स्पीडीहोमच्या नियमानुसार ॲडमिनने आधार कार्ड मंजूर (Approve) केल्यावरच तुम्हाला Duty ON करता येईल आणि कामाच्या नोटिफिकेशन्स मिळतील.": [
    "For family safety, you can turn Duty ON and receive jobs only after Admin approves your Aadhaar card.",
    "महिला व कौटुंबिक सुरक्षिततेसाठी स्पीडीहोमच्या नियमानुसार ॲडमिनने आधार कार्ड मंजूर (Approve) केल्यावरच तुम्हाला Duty ON करता येईल आणि कामाच्या नोटिफिकेशन्स मिळतील.",
    "परिवार की सुरक्षा के लिए, एडमिन द्वारा आधार कार्ड स्वीकृत (Approve) होने के बाद ही आप ड्यूटी ON कर पाएंगे और काम के नोटिफिकेशन मिलेंगे।"
  ],
  "महिला व कौटुंबिक सुरक्षिततेसाठी स्पीडीहोमच्या नियमानुसार ॲडमिनने आधार कार्ड मंजूर (Approve) केल्यावरच तुम्हाला काम सुरू करता येईल.": [
    "For family safety, you can start work only after Admin approves your Aadhaar card.",
    "महिला व कौटुंबिक सुरक्षिततेसाठी स्पीडीहोमच्या नियमानुसार ॲडमिनने आधार कार्ड मंजूर (Approve) केल्यावरच तुम्हाला काम सुरू करता येईल.",
    "परिवार की सुरक्षा के लिए, एडमिन द्वारा आधार कार्ड स्वीकृत होने के बाद ही आप काम शुरू कर सकेंगे।"
  ],
  "लॉगआऊट (Logout)": [
    "Logout",
    "लॉगआऊट (Logout)",
    "लॉगआउट (Logout)"
  ],
  "व्हॉट्सॲपवर चॅट करा (WhatsApp)": [
    "Chat on WhatsApp",
    "व्हॉट्सॲपवर चॅट करा (WhatsApp)",
    "WhatsApp पर चैट करें"
  ],
  "शिल्लक क्रेडिट्स (Wallet)": [
    "Credits Balance (Wallet)",
    "शिल्लक क्रेडिट्स (Wallet)",
    "शेष क्रेडिट्स (Wallet)"
  ],
  "सकाळी ८:०० ते रात्री १०:०० (सर्व दिवस उपलब्ध)": [
    "8:00 AM to 10:00 PM (All Days)",
    "सकाळी ८:०० ते रात्री १०:०० (सर्व दिवस उपलब्ध)",
    "सुबह 8:00 से रात 10:00 (सभी दिन उपलब्ध)"
  ],
  "सर्व ऑर्डर्स पहा": [
    "View All Orders",
    "सर्व ऑर्डर्स पहा",
    "सभी ऑर्डर देखें"
  ],
  "सर्व्हिस:": [
    "Service:",
    "सर्व्हिस:",
    "सर्विस:"
  ],
  "सेवा बुकिंग": [
    "Service Booking",
    "सेवा बुकिंग",
    "सेवा बुकिंग"
  ],
  "स्पीडीहोम कामगार सपोर्ट (Support)": [
    "SpeedyHome Worker Support",
    "स्पीडीहोम कामगार सपोर्ट (Support)",
    "SpeedyHome वर्कर सपोर्ट"
  ],
  "हेल्पलाइन कॉल": [
    "Call Helpline",
    "हेल्पलाइन कॉल",
    "हेल्पलाइन कॉल"
  ],
  "१ मिनिटात बुकिंग करा • ५-१० मिनिटांत कारागीर घरी": [
    "Book in 1 min • Worker at door in 5-10 mins",
    "१ मिनिटात बुकिंग करा • ५-१० मिनिटांत कारागीर घरी",
    "1 मिनट में बुक करें • 5-10 मिनट में कारीगर घर पर"
  ],
  "१०-मिनिट इमर्जन्सी SOS:": [
    "10-Minute Emergency SOS:",
    "१०-मिनिट इमर्जन्सी SOS:",
    "10-मिनट इमरजेंसी SOS:"
  ],
  "⏱️ Pay-Per-Minute": [
    "⏱️ Pay-Per-Minute",
    "⏱️ प्रति-मिनिट बिलिंग",
    "⏱️ प्रति-मिनट बिलिंग"
  ],
  "✕ स्थिती लपवा (Hide)": [
    "✕ Hide Status",
    "✕ स्थिती लपवा (Hide)",
    "✕ स्थिति छिपाएं (Hide)"
  ],
  "❌ चुकीचा OTP! ग्राहकाच्या ईमेल किंवा स्क्रीनवरील योग्य OTP टाका.": [
    "❌ Incorrect OTP! Enter the valid OTP from customer email/screen.",
    "❌ चुकीचा OTP! ग्राहकाच्या ईमेल किंवा स्क्रीनवरील योग्य OTP टाका.",
    "❌ गलत OTP! ग्राहक के ईमेल या स्क्रीन से सही OTP दर्ज करें।"
  ],
  "❌ चुकीचा QR किंवा Start PIN! कृपया ग्राहकाचा अचूक QR कोड स्कॅन करा किंवा ४-अंकी PIN टाका.": [
    "❌ Invalid QR or Start PIN! Please scan the customer’s exact QR code or enter 4-digit PIN.",
    "❌ चुकीचा QR किंवा Start PIN! कृपया ग्राहकाचा अचूक QR कोड स्कॅन करा किंवा ४-अंकी PIN टाका.",
    "❌ अमान्य QR या Start PIN! कृपया ग्राहक का सही QR कोड स्कैन करें या 4 अंकों का PIN दर्ज करें।"
  ],
  "⭐ 3 Lakh+": [
    "⭐ 3 Lakh+",
    "⭐ ३ लाख+",
    "⭐ 3 लाख+"
  ],
  "🌿 15 Lakh+": [
    "🌿 15 Lakh+",
    "🌿 १५ लाख+",
    "🌿 15 लाख+"
  ],
  "💡 कामगार मदत वेळ:": [
    "💡 Worker Support Hours:",
    "💡 कामगार मदत वेळ:",
    "💡 वर्कर सहायता समय:"
  ],
  "🛡️ 7-Day": [
    "🛡️ 7-Day",
    "🛡️ ७-दिवस",
    "🛡️ 7-दिन"
  ],
  "🛡️ नोंद: स्पीडीहोमचे कमिशन (₹१,००० पर्यंत ८%, मोठ्या कामांवर ९%-१०%) फक्त मजुरीवर वजा होईल. साहित्याचे १००% पैसे कामगाराचे राहतील.": [
    "🛡️ Note: SpeedyHome commission (8% up to ₹1,000; 9%-10% on higher amounts) applies only to labor fare. 100% of material cost belongs to the worker.",
    "🛡️ नोंद: स्पीडीहोमचे कमिशन (₹१,००० पर्यंत ८%, मोठ्या कामांवर ९%-१०%) फक्त मजुरीवर वजा होईल. साहित्याचे १००% पैसे कामगाराचे राहतील.",
    "🛡️ नोट: SpeedyHome कमीशन (₹1,000 तक 8%, बड़े कामों पर 9%-10%) केवल मजदूरी पर कटेगा। सामग्री के 100% पैसे कारीगर के रहेंगे।"
  ],
  "🪪 QR ओळखपत्र": [
    "🪪 QR ID Card",
    "🪪 QR ओळखपत्र",
    "🪪 QR पहचान पत्र"
  ],
  "All Services": [
    "All Services",
    "सर्व सेवा",
    "सभी सेवाएं"
  ],
  "Get 3 Visits for ₹99": [
    "Get 3 Visits for ₹99",
    "₹९९ मध्ये ३ व्हिजिट मिळवा",
    "₹99 में 3 विजिट पाएं"
  ],
  "अपॉइंटमेंट बुक करण्यासाठी तुमच्या वॉलेटमध्ये किमान ₹१८० असणे आवश्यक आहे!": [
    "Minimum ₹180 wallet balance is required to book an appointment!",
    "अपॉइंटमेंट बुक करण्यासाठी तुमच्या वॉलेटमध्ये किमान ₹१८० असणे आवश्यक आहे!",
    "अपॉइंटमेंट बुक करने के लिए आपके वॉलेट में कम से कम ₹180 होना आवश्यक है!"
  ],
  "सध्याचा वॉलेट बॅलन्स:": [
    "Current Wallet Balance:",
    "सध्याचा वॉलेट बॅलन्स:",
    "वर्तमान वॉलेट बैलेंस:"
  ],
  "कृपया आधी वॉलेटमध्ये पैसे जोडा.": [
    "Please add money to your wallet first.",
    "कृपया आधी वॉलेटमध्ये पैसे जोडा.",
    "कृपया पहले वॉलेट में पैसे जोड़ें।"
  ],
  "वॉलेटमध्ये पैसे जोडा": [
    "Add Money to Wallet",
    "वॉलेटमध्ये पैसे जोडा",
    "वॉलेट में पैसे जोड़ें"
  ],
  "वॉलेटमध्ये पैसे जोडा (Add Money)": [
    "Add Money to Wallet",
    "वॉलेटमध्ये पैसे जोडा (Add Money)",
    "वॉलेट में पैसे जोड़ें (Add Money)"
  ],
  "किमान ₹180 बुकिंगसाठी": [
    "Min ₹180 for booking",
    "किमान ₹180 बुकिंगसाठी",
    "बुकिंग के लिए कम से कम ₹180"
  ],
  "किमान ₹180 आवश्यक": [
    "Min ₹180 required",
    "किमान ₹180 आवश्यक",
    "कम से कम ₹180 आवश्यक"
  ],
  "रक्कम टाका (उदा. 180)": [
    "Enter amount (e.g. 180)",
    "रक्कम टाका (उदा. 180)",
    "राशि दर्ज करें (उदा. 180)"
  ],
  "पैसे जोडा (Pay)": [
    "Add Money (Pay)",
    "पैसे जोडा (Pay)",
    "पैसे जोड़ें (Pay)"
  ],
  "कृपया किमान ₹1 किंवा त्यापेक्षा जास्त रक्कम टाका!": [
    "Please enter ₹1 or more!",
    "कृपया किमान ₹1 किंवा त्यापेक्षा जास्त रक्कम टाका!",
    "कृपया कम से कम ₹1 या उससे अधिक राशि दर्ज करें!"
  ],
  "कृपया आधी लॉगिन करा किंवा बुकिंग फॉर्ममध्ये अचूक १० अंकी मोबाईल नंबर टाका!": [
    "Please log in or enter a valid 10-digit mobile number in the booking form first!",
    "कृपया आधी लॉगिन करा किंवा बुकिंग फॉर्ममध्ये अचूक १० अंकी मोबाईल नंबर टाका!",
    "कृपया पहले लॉगिन करें या बुकिंग फॉर्म में सही 10 अंकों का मोबाइल नंबर दर्ज करें!"
  ],
  "Razorpay पेमेंट सिस्टम लोड होत आहे, कृपया काही सेकंदांनी पुन्हा प्रयत्न करा.": [
    "Razorpay payment system is loading, please try again in a few seconds.",
    "Razorpay पेमेंट सिस्टम लोड होत आहे, कृपया काही सेकंदांनी पुन्हा प्रयत्न करा.",
    "Razorpay पेमेंट सिस्टम लोड हो रहा है, कृपया कुछ सेकंड बाद पुनः प्रयास करें।"
  ],
  "❌ Razorpay उघडताना त्रुटी आली.": [
    "❌ Error opening Razorpay.",
    "❌ Razorpay उघडताना त्रुटी आली.",
    "❌ Razorpay खोलने में त्रुटि हुई।"
  ],
  "Install App on Home Screen": [
    "Install App on Home Screen",
    "होम स्क्रीनवर App इन्स्टॉल करा",
    "होम स्क्रीन पर App इंस्टॉल करें"
  ],
  "📍 तुम्ही लोकेशनवर पोहोचला आहात!": [
    "📍 You have reached the location!",
    "📍 तुम्ही लोकेशनवर पोहोचला आहात!",
    "📍 आप लोकेशन पर पहुंच गए हैं!"
  ],
  "काम सुरू करण्यासाठी ग्राहकाच्या स्क्रीनवरील किंवा 'Your Orders' मधील QR कोड स्कॅन करा किंवा ४-अंकी Start PIN टाका:": [
    "Scan the QR code from the customer's screen or 'Your Orders', or enter the 4-digit Start PIN to begin:",
    "काम सुरू करण्यासाठी ग्राहकाच्या स्क्रीनवरील किंवा 'Your Orders' मधील QR कोड स्कॅन करा किंवा ४-अंकी Start PIN टाका:",
    "काम शुरू करने के लिए ग्राहक की स्क्रीन या 'Your Orders' से QR कोड स्कैन करें या 4 अंकों का Start PIN दर्ज करें:"
  ],
  "काम सुरू करण्यासाठी ४-अंकी Start PIN टाका किंवा ग्राहकाचा QR कोड स्कॅन करा.": [
    "Enter 4-digit Start PIN or scan customer QR code to start work.",
    "काम सुरू करण्यासाठी ४-अंकी Start PIN टाका किंवा ग्राहकाचा QR कोड स्कॅन करा.",
    "काम शुरू करने के लिए 4 अंकों का Start PIN दर्ज करें या ग्राहक का QR कोड स्कैन करें।"
  ],
  "ग्राहकाच्या स्क्रीनवरील ४-अंकी Start PIN टाका:": [
    "Enter 4-digit Start PIN from customer screen:",
    "ग्राहकाच्या स्क्रीनवरील ४-अंकी Start PIN टाका:",
    "ग्राहक की स्क्रीन से 4 अंकों का Start PIN दर्ज करें:"
  ],
  "Pending (कारागीर शोधत आहे)": [
    "Pending (Finding Worker)",
    "Pending (कारागीर शोधत आहे)",
    "Pending (कारीगर खोज रहे हैं)"
  ],
  "On The Way (येत आहे)": [
    "On The Way",
    "On The Way (येत आहे)",
    "रास्ते में हैं (On The Way)"
  ],
  "कामगार पोहोचला (Scan QR / PIN)": [
    "Worker Reached (Scan QR / PIN)",
    "कामगार पोहोचला (Scan QR / PIN)",
    "कारीगर पहुंच गया (Scan QR / PIN)"
  ],
  "काम पॉज आहे": [
    "Work Paused",
    "काम पॉज आहे",
    "काम रुका है (Paused)"
  ],
  "काम चालू आहे (In Progress)": [
    "Work In Progress",
    "काम चालू आहे (In Progress)",
    "काम चल रहा है (In Progress)"
  ],
  "📍 कामगार पोहोचला आहे — काम सुरू करण्यासाठी हा QR स्कॅन करू द्या किंवा हा ४-अंकी PIN सांगा:": [
    "📍 Worker has arrived — let them scan this QR code or share this 4-digit PIN to start work:",
    "📍 कामगार पोहोचला आहे — काम सुरू करण्यासाठी हा QR स्कॅन करू द्या किंवा हा ४-अंकी PIN सांगा:",
    "📍 कारीगर पहुंच गया है — काम शुरू करने के लिए यह QR स्कैन कराएं या 4 अंकों का PIN बताएं:"
  ],
  "Start PIN:": [
    "Start PIN:",
    "Start PIN:",
    "Start PIN:"
  ],
  "काम सुरू झाले आहे (₹३/मि. मीटर चालू)": [
    "Work Started (₹3/min Meter Running)",
    "काम सुरू झाले आहे (₹३/मि. मीटर चालू)",
    "काम शुरू हो गया (₹3/मिनट मीटर चालू)"
  ],
  "QR कोड व Live Status स्क्रीनवर पहा": [
    "Show QR Code & Live Status",
    "QR कोड व Live Status स्क्रीनवर पहा",
    "QR कोड और Live Status स्क्रीन पर देखें"
  ],
  "Live Tracking व स्टेटस पहा": [
    "View Live Tracking & Status",
    "Live Tracking व स्टेटस पहा",
    "Live Tracking और स्टेटस देखें"
  ],
  "ऑर्डर व कामाचा तपशील": [
    "Order & Work Details",
    "ऑर्डर व कामाचा तपशील",
    "ऑर्डर और काम का विवरण"
  ],
  "📅 तारीख व वेळ": [
    "📅 Date & Time",
    "📅 तारीख व वेळ",
    "📅 तारीख और समय"
  ],
  "⏱️ कामाची वेळ (Time)": [
    "⏱️ Work Duration (Time)",
    "⏱️ कामाची वेळ (Time)",
    "⏱️ काम का समय (Time)"
  ],
  "🛍️ वापरलेले साहित्य (Material Used)": [
    "🛍️ Materials Used",
    "🛍️ वापरलेले साहित्य (Material Used)",
    "🛍️ उपयोग की गई सामग्री (Material Used)"
  ],
  "साहित्य नोंद नाही (₹0)": [
    "No material added (₹0)",
    "साहित्य नोंद नाही (₹0)",
    "कोई सामग्री नहीं (₹0)"
  ],
  "💳 बिल तपशील (Fare)": [
    "💳 Fare Breakdown",
    "💳 बिल तपशील (Fare)",
    "💳 बिल विवरण (Fare)"
  ],
  "💳 बिल तपशील": [
    "💳 Fare Breakdown",
    "💳 बिल तपशील",
    "💳 बिल विवरण"
  ],
  "✅ पेमेंट स्थिती": [
    "✅ Payment Status",
    "✅ पेमेंट स्थिती",
    "✅ भुगतान स्थिति"
  ],
  "🧾 पावती": [
    "🧾 Receipt",
    "🧾 पावती",
    "🧾 रसीद"
  ],
  "काम सुरू होणे बाकी": [
    "Work not started yet",
    "काम सुरू होणे बाकी",
    "काम शुरू होना बाकी है"
  ],
  "QR / PIN नंतर सुरू होईल": [
    "Starts after QR / PIN",
    "QR / PIN नंतर सुरू होईल",
    "QR / PIN के बाद शुरू होगा"
  ],
  "पूर्ण झाले": [
    "Completed",
    "पूर्ण झाले",
    "पूर्ण हुआ"
  ],
  "🕒 चालू वेळ:": [
    "🕒 Current Time:",
    "🕒 चालू वेळ:",
    "🕒 वर्तमान समय:"
  ],
  "▶️ काम सुरू:": [
    "▶️ Work Started:",
    "▶️ काम सुरू:",
    "▶️ काम शुरू:"
  ],
  "▶️ सुरू:": [
    "▶️ Started:",
    "▶️ सुरू:",
    "▶️ शुरू:"
  ],
  "कामाची वेळ (LIVE 3D TIMER)": [
    "WORK DURATION (LIVE 3D TIMER)",
    "कामाची वेळ (LIVE 3D TIMER)",
    "काम का समय (LIVE 3D TIMER)"
  ],
  "काम पूर्ण OTP:": [
    "Completion OTP:",
    "काम पूर्ण OTP:",
    "कार्य पूर्ण OTP:"
  ],
  "पुन्हा सुरू OTP:": [
    "Resume OTP:",
    "पुन्हा सुरू OTP:",
    "पुनः शुरू OTP:"
  ],
  "काम पुन्हा सुरू करण्यासाठी OTP (Resume OTP)": [
    "OTP to Resume Work (Resume OTP)",
    "काम पुन्हा सुरू करण्यासाठी OTP (Resume OTP)",
    "काम पुनः शुरू करने के लिए OTP (Resume OTP)"
  ],
  "कामगाराने काम पुन्हा सुरू करण्याची विनंती केली आहे. हा नवा OTP द्या:": [
    "Worker has requested to resume work. Share this new OTP:",
    "कामगाराने काम पुन्हा सुरू करण्याची विनंती केली आहे. हा नवा OTP द्या:",
    "कारीगर ने काम पुनः शुरू करने का अनुरोध किया है। यह नया OTP दें:"
  ],
  "▶️ काम पुन्हा सुरू OTP": [
    "▶️ Resume Work OTP",
    "▶️ काम पुन्हा सुरू OTP",
    "▶️ काम पुनः शुरू OTP"
  ],
  "पुन्हा सुरू करण्यासाठी कारागिराला हा नवा OTP द्या": [
    "Share this new OTP with worker to resume",
    "पुन्हा सुरू करण्यासाठी कारागिराला हा नवा OTP द्या",
    "पुनः शुरू करने के लिए कारीगर को यह नया OTP दें"
  ],
  "काम पुन्हा सुरू करण्यासाठी OTP टाका": [
    "Enter OTP to Resume Work",
    "काम पुन्हा सुरू करण्यासाठी OTP टाका",
    "काम पुनः शुरू करने के लिए OTP दर्ज करें"
  ],
  "ग्राहकाला स्क्रीनवर व नोटिफिकेशनमध्ये नवा ४-अंकी Resume OTP पाठवला आहे. तो OTP येथे टाका:": [
    "A new 4-digit Resume OTP has been sent to customer screen & notification. Enter it below:",
    "ग्राहकाला स्क्रीनवर व नोटिफिकेशनमध्ये नवा ४-अंकी Resume OTP पाठवला आहे. तो OTP येथे टाका:",
    "ग्राहक की स्क्रीन और नोटिफिकेशन पर नया 4 अंकों का Resume OTP भेजा गया है। इसे नीचे दर्ज करें:"
  ],
  "व्हेरिफाय व सुरू करा": [
    "Verify & Resume",
    "व्हेरिफाय व सुरू करा",
    "सत्यापित करें और शुरू करें"
  ],
  "नवा Resume OTP पुन्हा पाठवा": [
    "Resend New Resume OTP",
    "नवा Resume OTP पुन्हा पाठवा",
    "नया Resume OTP पुनः भेजें"
  ],
  "काम तात्पुरते थांबवले आहे": [
    "Work Temporarily Paused",
    "काम तात्पुरते थांबवले आहे",
    "काम अस्थायी रूप से रोका गया है"
  ],
  "कामगाराने काम पॉज केले आहे.": [
    "Worker has paused the work.",
    "कामगाराने काम पॉज केले आहे.",
    "कारीगर ने काम रोक (Pause) दिया है।"
  ],
  "Resume Work (OTP)": [
    "Resume Work (OTP)",
    "Resume Work (OTP)",
    "Resume Work (OTP)"
  ],
  "वेळेचा स्लॉट निवडा (QUICK SLOTS)": [
    "Choose Time Slot (QUICK SLOTS)",
    "वेळेचा स्लॉट निवडा (QUICK SLOTS)",
    "समय स्लॉट चुनें (QUICK SLOTS)"
  ],
  "🎁 प्रोमो / कूपन कोड (OPTIONAL)": [
    "🎁 Promo / Coupon Code (OPTIONAL)",
    "🎁 प्रोमो / कूपन कोड (OPTIONAL)",
    "🎁 प्रोमो / कूपन कोड (OPTIONAL)"
  ],
  "उदा. PUNE50 किंवा FIRST50": [
    "e.g. PUNE50 or FIRST50",
    "उदा. PUNE50 किंवा FIRST50",
    "उदा. PUNE50 या FIRST50"
  ],
  "SpeedyHome अधिकृत बिल": [
    "SpeedyHome Official Invoice",
    "SpeedyHome अधिकृत बिल",
    "SpeedyHome आधिकारिक बिल"
  ],
  "प्रिंट / PDF सेव्ह": [
    "Print / Save PDF",
    "प्रिंट / PDF सेव्ह",
    "प्रिंट / PDF सेव"
  ],
  "🧾 बिल / PDF": [
    "🧾 Bill / PDF",
    "🧾 बिल / PDF",
    "🧾 बिल / PDF"
  ],
  "🔄 पुन्हा बुक करा": [
    "🔄 Re-book",
    "🔄 पुन्हा बुक करा",
    "🔄 फिर से बुक करें"
  ],
  "पुणेकरांचा विश्वास (Verified Pune Reviews)": [
    "Trusted by Pune (Verified Pune Reviews)",
    "पुणेकरांचा विश्वास (Verified Pune Reviews)",
    "पुणे का भरोसा (Verified Pune Reviews)"
  ],
  "कृपया प्रोमो कोड टाका (उदा. PUNE50).": [
    "Please enter a promo code (e.g. PUNE50).",
    "कृपया प्रोमो कोड टाका (उदा. PUNE50).",
    "कृपया प्रोमो कोड दर्ज करें (उदा. PUNE50)."
  ],
  "❌ हा प्रोमो कोड वैध नाही. PUNE50 किंवा FIRST50 वापरा.": [
    "❌ Invalid promo code. Use PUNE50 or FIRST50.",
    "❌ हा प्रोमो कोड वैध नाही. PUNE50 किंवा FIRST50 वापरा.",
    "❌ यह प्रोमो कोड अमान्य है। PUNE50 या FIRST50 का उपयोग करें।"
  ]
};
    const AREAS = {
  "Aundh": [
    "Aundh",
    "औंध (Aundh)",
    "औंध (Aundh)"
  ],
  "Baner": [
    "Baner",
    "बाणेर (Baner)",
    "बानेर (Baner)"
  ],
  "Bavdhan": [
    "Bavdhan",
    "बावधन (Bavdhan)",
    "बावधन (Bavdhan)"
  ],
  "Bibwewadi": [
    "Bibwewadi",
    "बिबवेवाडी (Bibwewadi)",
    "बिबवेवाडी (Bibwewadi)"
  ],
  "Camp": [
    "Camp",
    "कॅम्प (Camp)",
    "कैंप (Camp)"
  ],
  "Chinchwad": [
    "Chinchwad",
    "चिंचवड (Chinchwad)",
    "चिंचवड (Chinchwad)"
  ],
  "Deccan": [
    "Deccan",
    "डेक्कन (Deccan)",
    "डेक्कन (Deccan)"
  ],
  "Dhankawadi": [
    "Dhankawadi",
    "धनकवडी (Dhankawadi)",
    "धनकवडी (Dhankawadi)"
  ],
  "Dhanori": [
    "Dhanori",
    "धानोरी (Dhanori)",
    "धानोरी (Dhanori)"
  ],
  "Hadapsar": [
    "Hadapsar",
    "हडपसर (Hadapsar)",
    "हडपसर (Hadapsar)"
  ],
  "Hinjawadi": [
    "Hinjawadi",
    "हिंजवडी (Hinjawadi)",
    "हिंजवडी (Hinjawadi)"
  ],
  "Katraj": [
    "Katraj",
    "कात्रज (Katraj)",
    "कात्रज (Katraj)"
  ],
  "Kharadi": [
    "Kharadi",
    "खराडी (Kharadi)",
    "खराडी (Kharadi)"
  ],
  "Kondhwa": [
    "Kondhwa",
    "कोंढवा (Kondhwa)",
    "कोंढवा (Kondhwa)"
  ],
  "Koregaon Park": [
    "Koregaon Park",
    "कोरेगाव पार्क (Koregaon Park)",
    "कोरेगांव पार्क (Koregaon Park)"
  ],
  "Kothrud": [
    "Kothrud",
    "कोथरूड (Kothrud)",
    "कोथरूड (Kothrud)"
  ],
  "Lohegaon": [
    "Lohegaon",
    "लोहगाव (Lohegaon)",
    "लोहगांव (Lohegaon)"
  ],
  "Magarpatta": [
    "Magarpatta",
    "मगरपट्टा (Magarpatta)",
    "मगरपट्टा (Magarpatta)"
  ],
  "NIBM": [
    "NIBM",
    "NIBM",
    "NIBM"
  ],
  "Pimple Saudagar": [
    "Pimple Saudagar",
    "पिंपळे सौदागर (Pimple Saudagar)",
    "पिंपले सौदागर (Pimple Saudagar)"
  ],
  "Pimpri": [
    "Pimpri",
    "पिंपरी (Pimpri)",
    "पिंपरी (Pimpri)"
  ],
  "Pimpri Chinchwad": [
    "Pimpri Chinchwad (PCMC)",
    "पिंपरी चिंचवड (PCMC)",
    "पिंपरी चिंचवड (PCMC)"
  ],
  "Shivajinagar": [
    "Shivajinagar",
    "शिवाजीनगर (Shivajinagar)",
    "शिवाजीनगर (Shivajinagar)"
  ],
  "Sinhagad Road": [
    "Sinhagad Road",
    "सिंहगड रोड (Sinhagad Road)",
    "सिंहगड रोड (Sinhagad Road)"
  ],
  "Swargate": [
    "Swargate",
    "स्वारगेट (Swargate)",
    "स्वारगेट (Swargate)"
  ],
  "Viman Nagar": [
    "Viman Nagar",
    "विमान नगर (Viman Nagar)",
    "विमान नगर (Viman Nagar)"
  ],
  "Vishrantwadi": [
    "Vishrantwadi",
    "विश्रांतवाडी (Vishrantwadi)",
    "विश्रांतवाडी (Vishrantwadi)"
  ],
  "Wagholi": [
    "Wagholi",
    "वाघोली (Wagholi)",
    "वाघोली (Wagholi)"
  ],
  "Wakad": [
    "Wakad",
    "वाकड (Wakad)",
    "वाकड (Wakad)"
  ],
  "Warje": [
    "Warje",
    "वारजे (Warje)",
    "वारजे (Warje)"
  ],
  "Yerawada": [
    "Yerawada",
    "येरवडा (Yerawada)",
    "येरवडा (Yerawada)"
  ],
  "Other Pune": [
    "Other Pune",
    "इतर पुणे",
    "अन्य पुणे"
  ]
};
    const SERVICES = {
  "Plumbing": [
    "Plumbing",
    "प्लंबिंग",
    "प्लंबिंग"
  ],
  "Electrician": [
    "Electrician",
    "इलेक्ट्रिशियन",
    "इलेक्ट्रीशियन"
  ],
  "Carpenter": [
    "Carpenter",
    "सुतारकाम",
    "बढ़ई (कारपेंटर)"
  ],
  "Painting": [
    "Painting",
    "रंगकाम (पेंटिंग)",
    "पेंटिंग"
  ],
  "Cleaning": [
    "Cleaning",
    "घर सफाई",
    "सफाई (क्लीनिंग)"
  ],
  "AC Repair": [
    "AC Repair",
    "एसी दुरुस्ती",
    "AC रिपेयर"
  ],
  "Appliance Repair": [
    "Appliance Repair",
    "उपकरण दुरुस्ती",
    "उपकरण रिपेयर"
  ],
  "Appliances": [
    "Appliances",
    "उपकरणे",
    "उपकरण"
  ],
  "Electronics repair": [
    "Electronics Repair",
    "इलेक्ट्रॉनिक्स दुरुस्ती",
    "इलेक्ट्रॉनिक्स रिपेयर"
  ],
  "Masonry": [
    "Masonry",
    "बांधकाम (गवंडी)",
    "राजमिस्त्री कार्य"
  ],
  "Locksmith": [
    "Locksmith",
    "कुलूप दुरुस्ती",
    "ताला रिपेयर"
  ],
  "Pest Control": [
    "Pest Control",
    "पेस्ट कंट्रोल",
    "पेस्ट कंट्रोल"
  ],
  "Gardening": [
    "Gardening",
    "बागकाम",
    "बागवानी"
  ],
  "Glass & Aluminium": [
    "Glass & Aluminium",
    "काच व ॲल्युमिनियम",
    "कांच और एल्युमिनियम"
  ],
  "TV & DTH": [
    "TV & DTH",
    "टीव्ही व डिश",
    "टीवी और डीटीएच"
  ],
  "Moving & Shifting": [
    "Moving & Shifting",
    "सामान वाहतूक",
    "सामान शिफ्टिंग"
  ],
  "Bathroom Services": [
    "Bathroom Services",
    "बाथरूम सेवा",
    "बाथरूम सेवाएं"
  ]
};

    // Build unified fast lookup maps
    const EXACT_MAP = Object.create(null);

    function registerEntry(key, arr) {
        if (!key || !Array.isArray(arr) || arr.length < 3) return;
        EXACT_MAP[key] = arr;
        // Also allow reverse lookup if original HTML text happened to be any variant
        arr.forEach(variant => {
            if (variant && !EXACT_MAP[variant]) {
                EXACT_MAP[variant] = arr;
            }
        });
    }

    Object.keys(DICT).forEach(k => registerEntry(k, DICT[k]));

    // Register all Pune areas (bare, ", Pune", "📍 ", and Marathi-in-parens variants)
    Object.keys(AREAS).forEach(area => {
        const [en, mr, hi] = AREAS[area];
        registerEntry(area, [en, mr, hi]);
        registerEntry(area + ', Pune', [en + ', Pune', mr.replace(/ \(.+\)$/, '') + ', पुणे', hi.replace(/ \(.+\)$/, '') + ', पुणे']);
        registerEntry('📍 ' + area, ['📍 ' + en, '📍 ' + mr, '📍 ' + hi]);
        const shortMr = mr.replace(/ \(.+\)$/, '');
        registerEntry(shortMr + ' (' + area + ')', [en, mr, hi]);
    });

    // Register services (bare and emoji prefixed)
    const SERVICE_EMOJIS = ['🪠', '🔧', '⚡', '🪚', '🎨', '🧹', '❄️', '🔌', '🧱', '🔑', '🦟', '🌿', '🪟', '📺', '📦', '🚿'];
    Object.keys(SERVICES).forEach(svc => {
        const [en, mr, hi] = SERVICES[svc];
        registerEntry(svc, [en, mr, hi]);
        SERVICE_EMOJIS.forEach(em => {
            registerEntry(em + ' ' + svc, [em + ' ' + en, em + ' ' + mr, em + ' ' + hi]);
        });
    });

    const LANG_IDX = { en: 0, mr: 1, hi: 2 };

    // Dynamic Regex Pattern Rules for strings with numbers / live values
    const PATTERNS = [
        {
            re: /^Proceed to Pay (₹[\d,]+) & Confirm Booking$/,
            fn: (m, l) => l === 'mr' ? `${m[1]} भरा आणि बुकिंग कन्फर्म करा` : (l === 'hi' ? `${m[1]} भुगतान करें और बुकिंग कन्फर्म करें` : m[0])
        },
        {
            re: /^Use Wallet Balance \(([^)]+) available\)$/,
            fn: (m, l) => l === 'mr' ? `वॉलेट शिल्लक वापरा (${m[1]} उपलब्ध)` : (l === 'hi' ? `वॉलेट बैलेंस उपयोग करें (${m[1]} उपलब्ध)` : m[0])
        },
        {
            re: /^Today: (₹[\d,]+) \((\d+) Jobs\)$/,
            fn: (m, l) => l === 'mr' ? `आज: ${m[1]} (${m[2]} कामे)` : (l === 'hi' ? `आज: ${m[1]} (${m[2]} काम)` : m[0])
        },
        {
            re: /^(\d+) \/ (\d+) Completed$/,
            fn: (m, l) => l === 'mr' ? `${m[1]} / ${m[2]} पूर्ण` : (l === 'hi' ? `${m[1]} / ${m[2]} पूरे` : m[0])
        },
        {
            re: /^(\d+) New Jobs?$/,
            fn: (m, l) => l === 'mr' ? `${m[1]} नवीन कामे` : (l === 'hi' ? `${m[1]} नए काम` : m[0])
        },
        {
            re: /^Active & Live Orders \((\d+)\)$/,
            fn: (m, l) => l === 'mr' ? `चालू व लाईव्ह ऑर्डर्स (${m[1]})` : (l === 'hi' ? `सक्रिय और लाइव ऑर्डर (${m[1]})` : m[0])
        },
        {
            re: /^Past Orders \((\d+)\)$/,
            fn: (m, l) => l === 'mr' ? `मागील ऑर्डर्स (${m[1]})` : (l === 'hi' ? `पिछले ऑर्डर (${m[1]})` : m[0])
        },
        {
            re: /^No orders found for mobile (.+)$/,
            fn: (m, l) => l === 'mr' ? `${m[1]} या नंबरसाठी कोणतीही ऑर्डर सापडली नाही` : (l === 'hi' ? `मोबाइल ${m[1]} के लिए कोई ऑर्डर नहीं मिला` : m[0])
        },
        {
            re: /^Unpaid Balance: (₹[\d,]+)$/,
            fn: (m, l) => l === 'mr' ? `थकीत रक्कम: ${m[1]}` : (l === 'hi' ? `बकाया राशि: ${m[1]}` : m[0])
        },
        {
            re: /^Pay (₹[\d,]+) Now$/,
            fn: (m, l) => l === 'mr' ? `आता ${m[1]} भरा` : (l === 'hi' ? `अभी ${m[1]} चुकाएं` : m[0])
        },
        {
            re: /^Reason: "(.+)"$/,
            fn: (m, l) => l === 'mr' ? `कारण: "${m[1]}"` : (l === 'hi' ? `कारण: "${m[1]}"` : m[0])
        },
        {
            re: /^(\d+) sec left$/,
            fn: (m, l) => l === 'mr' ? `${m[1]} सेकंद बाकी` : (l === 'hi' ? `${m[1]} सेकंड बाकी` : m[0])
        },
        {
            re: /^([\d:]+) left to start$/,
            fn: (m, l) => l === 'mr' ? `सुरू होण्यास ${m[1]} बाकी` : (l === 'hi' ? `शुरू होने में ${m[1]} बाकी` : m[0])
        },
        {
            re: /^~(\d+) मिनिटे$/,
            fn: (m, l) => l === 'en' ? `~${m[1]} mins` : (l === 'hi' ? `~${m[1]} मिनट` : m[0])
        },
        {
            re: /^GPS लॉक \((±\d+m)\)$/,
            fn: (m, l) => l === 'en' ? `GPS Locked (${m[1]})` : (l === 'hi' ? `GPS लॉक (${m[1]})` : m[0])
        },
        {
            re: /^अचूक GPS लॉक \((±\d+m)\)$/,
            fn: (m, l) => l === 'en' ? `Exact GPS Locked (${m[1]})` : (l === 'hi' ? `सटीक GPS लॉक (${m[1]})` : m[0])
        },
        {
            re: /^GPS अचूक करत आहे\.\.\. \((±\d+m)\)$/,
            fn: (m, l) => l === 'en' ? `Refining GPS... (${m[1]})` : (l === 'hi' ? `GPS सटीक हो रहा है... (${m[1]})` : m[0])
        },
        {
            re: /^Worker Live GPS जोडलेले आहे(.*)$/,
            fn: (m, l) => l === 'en' ? `Worker Live GPS Connected${m[1]}` : (l === 'mr' ? m[0] : `कारीगर लाइव GPS जुड़ा है${m[1]}`)
        },
        {
            re: /^OTP will be sent to: (.+)$/,
            fn: (m, l) => l === 'mr' ? `OTP येथे पाठवला जाईल: ${m[1]}` : (l === 'hi' ? `OTP यहाँ भेजा जाएगा: ${m[1]}` : m[0])
        },
        {
            re: /^Unable to load orders: (.+)$/,
            fn: (m, l) => l === 'mr' ? `ऑर्डर्स लोड करता आल्या नाहीत: ${m[1]}` : (l === 'hi' ? `ऑर्डर लोड करने में असमर्थ: ${m[1]}` : m[0])
        },
        {
            re: /^Starting from (₹[\d,]+)\/min • Professional at your door in 5-10 mins$/,
            fn: (m, l) => l === 'mr' ? `${m[1]}/मिनिट पासून सुरुवात • ५-१० मिनिटांत कारागीर दारात` : (l === 'hi' ? `${m[1]}/मिनट से शुरू • 5-10 मिनट में कारीगर आपके द्वार` : m[0])
        },
        {
            re: /^स्पीडीहोम वॉलेट वापरा \(₹$/,
            fn: (m, l) => l === 'en' ? 'Use SpeedyHome Wallet (₹' : (l === 'hi' ? 'SpeedyHome वॉलेट उपयोग करें (₹' : m[0])
        },
        {
            re: /^वॉलेट: ₹$/,
            fn: (m, l) => l === 'en' ? 'Wallet: ₹' : (l === 'hi' ? 'वॉलेट: ₹' : m[0])
        },
        {
            re: /^Today: ₹$/,
            fn: (m, l) => l === 'mr' ? 'आज: ₹' : (l === 'hi' ? 'आज: ₹' : m[0])
        }
    ];

    const origTextMap = new WeakMap();
    const origAttrMap = new WeakMap(); // element -> { attrName: originalValue }
    let origTitle = null;
    let currentLang = getSavedLang();
    let isApplying = false;
    let observer = null;

    function getSavedLang() {
        try {
            const v = localStorage.getItem(STORAGE_KEY);
            if (SUPPORTED.includes(v)) return v;
        } catch (e) {}
        return 'en';
    }

    function translateCore(core, lang) {
        if (!core || core.length < 2) return core;
        const idx = LANG_IDX[lang];
        if (idx === undefined) return core;

        if (Object.prototype.hasOwnProperty.call(EXACT_MAP, core)) {
            return EXACT_MAP[core][idx] || core;
        }

        // Case-insensitive fallback check for exact map
        for (let i = 0; i < PATTERNS.length; i++) {
            const p = PATTERNS[i];
            const m = core.match(p.re);
            if (m) {
                return p.fn(m, lang);
            }
        }
        return core;
    }

    function translateWithWhitespace(raw, lang) {
        if (!raw || !raw.trim()) return raw;
        const leadMatch = raw.match(/^\s*/);
        const trailMatch = raw.match(/\s*$/);
        const lead = leadMatch ? leadMatch[0] : '';
        const trail = trailMatch ? trailMatch[0] : '';
        const collapsed = raw.trim().replace(/\s+/g, ' ');
        const translated = translateCore(collapsed, lang);
        if (translated === collapsed) return raw;
        return lead + translated + trail;
    }

    function shouldSkipElement(el) {
        if (!el || el.nodeType !== 1) return false;
        const tag = el.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA' || tag === 'CODE' || tag === 'PRE') {
            return true;
        }
        if (el.hasAttribute && (el.hasAttribute('data-no-i18n') || el.hasAttribute('data-speedy-lang-select'))) {
            return true;
        }
        if (el.closest && (el.closest('[data-no-i18n]') || el.closest('[data-speedy-lang-select]'))) {
            return true;
        }
        return false;
    }

    function translateTextNode(node, lang) {
        if (!node || node.nodeType !== 3) return;
        const parent = node.parentElement;
        if (parent && shouldSkipElement(parent)) return;

        let orig = origTextMap.get(node);
        if (orig === undefined) {
            orig = node.nodeValue;
            origTextMap.set(node, orig);
        }
        const nextVal = translateWithWhitespace(orig, lang);
        if (node.nodeValue !== nextVal) {
            node.nodeValue = nextVal;
        }
    }

    function translateElementAttributes(el, lang) {
        if (!el || el.nodeType !== 1 || shouldSkipElement(el)) return;
        ['placeholder', 'title'].forEach(attr => {
            if (!el.hasAttribute(attr)) return;
            let map = origAttrMap.get(el);
            if (!map) {
                map = {};
                origAttrMap.set(el, map);
            }
            if (map[attr] === undefined) {
                map[attr] = el.getAttribute(attr);
            }
            const orig = map[attr];
            if (!orig) return;
            const next = translateCore(orig.trim().replace(/\s+/g, ' '), lang);
            if (el.getAttribute(attr) !== next) {
                el.setAttribute(attr, next);
            }
        });
    }

    function walkAndTranslate(root, lang) {
        if (!root) return;
        if (root.nodeType === 3) {
            translateTextNode(root, lang);
            return;
        }
        if (root.nodeType !== 1 || shouldSkipElement(root)) return;

        translateElementAttributes(root, lang);

        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
            {
                acceptNode: function (node) {
                    if (node.nodeType === 1 && shouldSkipElement(node)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (node.nodeType === 3 && node.parentElement && shouldSkipElement(node.parentElement)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        let cur;
        while ((cur = walker.nextNode())) {
            if (cur.nodeType === 3) {
                translateTextNode(cur, lang);
            } else if (cur.nodeType === 1) {
                translateElementAttributes(cur, lang);
            }
        }
    }

    function syncSelectors(lang) {
        document.querySelectorAll('[data-speedy-lang-select]').forEach(sel => {
            if (sel.value !== lang) sel.value = lang;
        });
    }

    function applyLanguage(lang) {
        if (!SUPPORTED.includes(lang)) lang = 'en';
        currentLang = lang;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {}

        if (document.documentElement) {
            document.documentElement.setAttribute('lang', lang);
        }

        if (origTitle === null) {
            origTitle = document.title;
        }
        if (origTitle) {
            document.title = translateCore(origTitle.trim(), lang);
        }

        isApplying = true;
        try {
            if (document.body) {
                walkAndTranslate(document.body, lang);
            }
            syncSelectors(lang);
        } finally {
            isApplying = false;
        }
    }

    function startObserver() {
        if (observer || !document.body || typeof MutationObserver === 'undefined') return;
        observer = new MutationObserver(mutations => {
            if (isApplying) return;
            isApplying = true;
            try {
                for (let i = 0; i < mutations.length; i++) {
                    const m = mutations[i];
                    if (m.type === 'characterData') {
                        const t = m.target;
                        if (t && t.nodeType === 3 && (!t.parentElement || !shouldSkipElement(t.parentElement))) {
                            // External JS mutated textContent/innerText directly -> update source and translate
                            origTextMap.set(t, t.nodeValue);
                            translateTextNode(t, currentLang);
                        }
                    } else if (m.type === 'childList') {
                        m.addedNodes.forEach(node => {
                            walkAndTranslate(node, currentLang);
                        });
                    }
                }
            } finally {
                isApplying = false;
            }
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    // Wrap alert/confirm cleanly so dynamic Marathi/English alerts match active language
    if (typeof window.alert === 'function') {
        const nativeAlert = window.alert.bind(window);
        window.alert = function (msg) {
            return nativeAlert(translateCore(String(msg || '').trim(), currentLang) || msg);
        };
    }
    if (typeof window.confirm === 'function') {
        const nativeConfirm = window.confirm.bind(window);
        window.confirm = function (msg) {
            return nativeConfirm(translateCore(String(msg || '').trim(), currentLang) || msg);
        };
    }

    window.changeSpeedyLanguage = function (lang) {
        applyLanguage(lang);
    };

    window.SpeedyI18n = {
        getLanguage: () => currentLang,
        setLanguage: (lang) => applyLanguage(lang),
        translateText: (txt) => translateCore(String(txt || '').trim(), currentLang)
    };

    function init() {
        applyLanguage(currentLang);
        startObserver();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
