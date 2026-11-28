// Browser voice input and output.
const LOCALES = { te: "te-IN", hi: "hi-IN", en: "en-IN" };
const UI = {
  te: { hint: "మైక్ నొక్కి అడగండి", listening: "వింటున్నాను…", repeat: "మళ్ళీ", slower: "నెమ్మదిగా",
        retry: "వినబడలేదు. మళ్ళీ ప్రయత్నించండి.", noVoice: "ఈ ఫోన్‌లో ఈ భాష వాయిస్ లేదు. సమాధానం చదవండి." },
  hi: { hint: "माइक दबाकर पूछें", listening: "सुन रहा हूँ…", repeat: "दोबारा", slower: "धीरे",
        retry: "सुनाई नहीं दिया। फिर कोशिश करें।", noVoice: "इस फ़ोन में इस भाषा की आवाज़ नहीं है। जवाब पढ़ें।" },
  en: { hint: "Tap the mic and ask", listening: "Listening…", repeat: "Repeat", slower: "Slower",
        retry: "I didn't hear that. Please try again.", noVoice: "No voice for this language on this device. Read the answer." }
};

const $ = id => document.getElementById(id);
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let lang = "te";
let state = BolKisan.newState();
let lastReply = "";
let listener = null;

function setLanguage(next) {
  lang = next;
  state = BolKisan.newState();
  lastReply = "";
  if (listener) listener.abort();
  if (window.speechSynthesis) speechSynthesis.cancel();
  document.documentElement.lang = next;
  document.querySelectorAll("[data-lang]").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
  $("status").textContent = UI[next].hint;
  $("repeat").textContent = UI[next].repeat;
  $("slower").textContent = UI[next].slower;
  $("question").textContent = "";
  $("answer").textContent = "";
  $("repeat").disabled = $("slower").disabled = true;
}

function speak(text, rate) {
  if (!window.speechSynthesis) { $("status").textContent = UI[lang].noVoice; return; }
  speechSynthesis.cancel();
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.replace("_", "-").startsWith(lang));
  if (voices.length && !voice) { $("status").textContent = UI[lang].noVoice; return; }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LOCALES[lang];
  if (voice) utterance.voice = voice;
  utterance.rate = rate;
  speechSynthesis.speak(utterance);
}

function handleQuestion(text) {
  $("question").textContent = text;
  const result = BolKisan.answer(state, text, lang);
  state = result.state;
  lastReply = result.reply;
  $("answer").textContent = lastReply;
  $("repeat").disabled = $("slower").disabled = false;
  $("status").textContent = UI[lang].hint;
  speak(lastReply, 1);
}

function listen() {
  if (!Recognition) {
    $("status").textContent = "Voice input is not supported here. Please use Google Chrome.";
    return;
  }
  if (listener) return;
  if (window.speechSynthesis) speechSynthesis.cancel();
  listener = new Recognition();
  listener.lang = LOCALES[lang];
  let heard = false;
  listener.onresult = e => { heard = true; handleQuestion(e.results[0][0].transcript); };
  listener.onerror = e => {
    if (e.error === "aborted") return;
    heard = true;
    $("status").textContent = e.error === "no-speech" ? UI[lang].retry : `Microphone error: ${e.error}`;
  };
  listener.onend = () => {
    listener = null;
    $("mic").classList.remove("on");
    if (!heard) $("status").textContent = UI[lang].hint;
  };
  $("mic").classList.add("on");
  $("status").textContent = UI[lang].listening;
  listener.start();
}

document.querySelectorAll("[data-lang]").forEach(b =>
  b.addEventListener("click", () => setLanguage(b.dataset.lang)));
$("mic").addEventListener("click", listen);
$("repeat").addEventListener("click", () => speak(lastReply, 1));
$("slower").addEventListener("click", () => speak(lastReply, 0.65));
if (window.speechSynthesis) speechSynthesis.getVoices();
setLanguage("te");
