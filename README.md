# Bol Kisan

Voice-first crop price and scheme helper in Telugu, Hindi and English.

## Run
    docker compose up
Open http://localhost:3000 in Google Chrome and allow the microphone.
No API keys, .env file or environment variables are needed.

## Try saying
- "cotton price" then "Warangal"
- "crop insurance"

## Limits
- All prices and scheme text are sample data, not real or official.
- Voice input uses the browser's speech recognition, which may need internet.
- Spoken output depends on the voices installed on the device.

## Test
    node test/logic.test.js
