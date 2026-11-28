const assert = require("assert");
const { answer, newState } = require("../public/logic.js");

let r = answer(newState(), "cotton price", "en");
assert.strictEqual(r.reply, "Which district?");
r = answer(r.state, "Warangal", "en");
assert.match(r.reply, /7250/);
assert.match(answer(newState(), "गुंटूर में कपास का भाव", "hi").reply, /7100/);
assert.match(answer(newState(), "గుంటూరు పత్తి ధర", "te").reply, /7100/);
assert.match(answer(newState(), "maize price in Guntur", "en").reply, /don't have/);
assert.match(answer(newState(), "crop insurance", "en").reply, /insurance/);
assert.match(answer(newState(), "who won the match", "en").reply, /don't know/);
r = answer(newState(), "price", "en");
assert.match(answer(r.state, "tell me a joke", "en").reply, /don't know/);
console.log("All tests passed");
