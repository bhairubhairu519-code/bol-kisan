// Question understanding and answer building. No network calls, no keys.
(function (root) {
  const data = typeof module !== "undefined" ? require("./data.js") : { CROPS, DISTRICTS, PRICES, SCHEMES };
  const PRICE_WORDS = ["price", "rate", "cost", "mandi", "भाव", "दाम", "कीमत", "रेट", "ధర", "రేటు"];
  const SCHEME_WORDS = ["scheme", "yojana", "subsidy", "योजना", "सब्सिडी", "పథకం", "పథకాలు", "సబ్సిడీ"];

  const TEXT = {
    en: {
      askCrop: "Which crop?",
      askDistrict: "Which district?",
      price: (c, d, p) => `Sample price, not live: ${c} in ${d} is ${p} rupees per quintal.`,
      noData: (c, d) => `I don't have a price for ${c} in ${d}.`,
      askScheme: "Which scheme: income support or crop insurance?",
      unknown: "Sorry, I don't know that. Ask about a crop price or a scheme."
    },
    hi: {
      askCrop: "कौन सी फसल?",
      askDistrict: "कौन सा ज़िला?",
      price: (c, d, p) => `नमूना भाव, असली नहीं: ${d} में ${c} का भाव ${p} रुपये प्रति क्विंटल है।`,
      noData: (c, d) => `मेरे पास ${d} में ${c} का भाव नहीं है।`,
      askScheme: "कौन सी योजना: आय सहायता या फसल बीमा?",
      unknown: "माफ़ कीजिए, मुझे यह नहीं पता। फसल का भाव या योजना पूछें।"
    },
    te: {
      askCrop: "ఏ పంట?",
      askDistrict: "ఏ జిల్లా?",
      price: (c, d, p) => `నమూనా ధర, నిజమైనది కాదు: ${d}లో ${c} ధర క్వింటాల్‌కు ${p} రూపాయలు.`,
      noData: (c, d) => `${d}లో ${c} ధర నా దగ్గర లేదు.`,
      askScheme: "ఏ పథకం: ఆదాయ సహాయం లేదా పంట బీమా?",
      unknown: "క్షమించండి, అది నాకు తెలియదు. పంట ధర లేదా పథకం గురించి అడగండి."
    }
  };

  // English words must match whole words, so "price" is not read as "rice".
  // Indian-language words match inside longer words because of suffixes.
  function hasWord(query, word) {
    return /^[a-z]+$/.test(word) ? new RegExp(`\\b${word}\\b`).test(query) : query.includes(word);
  }

  function findKey(table, query) {
    return Object.keys(table).find(k => table[k].words.some(w => hasWord(query, w))) || null;
  }

  function newState() {
    return { intent: null, crop: null, district: null };
  }

  // Takes the previous state and a spoken sentence; returns { state, reply }.
  function answer(state, spoken, lang) {
    const q = spoken.toLowerCase().normalize("NFC");
    const t = TEXT[lang];
    const crop = findKey(data.CROPS, q);
    const district = findKey(data.DISTRICTS, q);
    const scheme = findKey(data.SCHEMES, q);
    const asksPrice = PRICE_WORDS.some(w => q.includes(w));
    const asksScheme = SCHEME_WORDS.some(w => q.includes(w)) || Boolean(scheme);

    if (asksScheme) {
      if (scheme) return { state: newState(), reply: data.SCHEMES[scheme].text[lang] };
      return { state: { ...newState(), intent: "scheme" }, reply: t.askScheme };
    }

    // A follow-up only counts if it adds a crop or district we recognise.
    const continuing = state.intent === "price" && (crop || district);
    if (!asksPrice && !continuing && !crop) return { state: newState(), reply: t.unknown };

    const next = {
      intent: "price",
      crop: crop || (continuing ? state.crop : null),
      district: district || (continuing ? state.district : null)
    };
    if (!next.crop) return { state: next, reply: t.askCrop };
    if (!next.district) return { state: next, reply: t.askDistrict };

    const price = data.PRICES[next.district][next.crop];
    const c = data.CROPS[next.crop].names[lang];
    const d = data.DISTRICTS[next.district].names[lang];
    return { state: newState(), reply: price ? t.price(c, d, price) : t.noData(c, d) };
  }

  const api = { answer, newState };
  if (typeof module !== "undefined") module.exports = api;
  else root.BolKisan = api;
})(this);
