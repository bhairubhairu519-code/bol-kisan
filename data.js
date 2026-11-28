// SAMPLE DATA ONLY. These are not real market prices or official scheme details.
const CROPS = {
  rice: { names: { en: "paddy", hi: "धान", te: "వరి" }, words: ["paddy", "rice", "धान", "चावल", "వరి", "బియ్యం"] },
  cotton: { names: { en: "cotton", hi: "कपास", te: "పత్తి" }, words: ["cotton", "कपास", "పత్తి", "ప్రత్తి"] },
  chilli: { names: { en: "chilli", hi: "मिर्च", te: "మిర్చి" }, words: ["chilli", "chillies", "chili", "mirchi", "मिर्च", "మిర్చి", "మిరప"] },
  maize: { names: { en: "maize", hi: "मक्का", te: "మొక్కజొన్న" }, words: ["maize", "corn", "मक्का", "మొక్కజొన్న"] }
};

const DISTRICTS = {
  guntur: { names: { en: "Guntur", hi: "गुंटूर", te: "గుంటూరు" }, words: ["guntur", "गुंटूर", "గుంటూరు"] },
  warangal: { names: { en: "Warangal", hi: "वारंगल", te: "వరంగల్" }, words: ["warangal", "वारंगल", "వరంగల్"] },
  kurnool: { names: { en: "Kurnool", hi: "कुरनूल", te: "కర్నూలు" }, words: ["kurnool", "कुरनूल", "కర్నూలు"] },
  nalgonda: { names: { en: "Nalgonda", hi: "नालगोंडा", te: "నల్గొండ" }, words: ["nalgonda",  "नालगोंडा", "నల్గొండ", "నల్లగొండ"] },
};

// Rupees per quintal (sample values)
const PRICES = {
  guntur: { rice: 2300, cotton: 7100, chilli: 14500 },
  warangal: { rice: 2250, cotton: 7250, maize: 2150 },
  kurnool: { cotton: 7000, chilli: 13800, maize: 2200 },
  nalgonda: { rice: 2280, cotton: 7150, chilli: 14000 },
};

const SCHEMES = {
  income: {
    words: ["kisan", "income", "किसान", "सम्मान", "కిసాన్", "పెట్టుబడి"],
    text: {
      en: "Sample scheme: farmer income support. Check eligibility and the last date at your agriculture office.",
      hi: "नमूना योजना: किसान आय सहायता। पात्रता और अंतिम तारीख कृषि कार्यालय में जाँचें।",
      te: "నమూనా పథకం: రైతు ఆదాయ సహాయం. అర్హత, చివరి తేదీ వ్యవసాయ కార్యాలయంలో తెలుసుకోండి."
    }
  },
  insurance: {
    words: ["insurance", "बीमा", "బీమా", "ఇన్సూరెన్స్"],
    text: {
      en: "Sample scheme: crop insurance. Ask your bank or agriculture office for the last date.",
      hi: "नमूना योजना: फसल बीमा। अंतिम तारीख बैंक या कृषि कार्यालय से पूछें।",
      te: "నమూనా పథకం: పంట బీమా. చివరి తేదీ కోసం బ్యాంకు లేదా వ్యవసాయ కార్యాలయాన్ని అడగండి."
    }
  }
};

if (typeof module !== "undefined") module.exports = { CROPS, DISTRICTS, PRICES, SCHEMES };
