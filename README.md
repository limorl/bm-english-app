# Kids English App

A voice-first English learning app for Hebrew-speaking kids (about 6-8) who can't read English yet. Every English word is spoken aloud, and the child answers by tapping pictures labeled in Hebrew.

No account and no server. Progress is saved in the browser on the device the child plays on, per player name, so friends or siblings can share one device without wiping each other's stars.

## Option 1: Play from the link (easiest)

Nothing to install. Open the app in a browser:

**https://limorl.github.io/bm-english-app/**

On an iPad or iPhone, you can add it to the home screen so it opens like an app:

1. Open the link in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open it from the home screen icon.

Tips:

- Turn Silent Mode off and the volume up so the words can be heard.
- Progress stays on that device and browser. Clearing Safari's website data resets it.
- After an update, close and reopen the app to get the newest version.

## Supported devices & browsers

The app works in any modern browser. For the **Exam prep speaking mode** (speech recognition via the browser's Web Speech API), use one of these with a microphone and an internet connection:

- **iPad / iPhone:** Safari (iPadOS / iOS 14.5+, including Add to Home Screen)
- **Mac:** Safari, Chrome, or Edge
- **Windows:** Chrome or Edge

Firefox is not supported for speaking mode (listening and picture exercises still work).

## Option 2: Clone and run on your computer

You need [Node.js](https://nodejs.org/) 20 or later and git.

    git clone https://github.com/limorl/bm-english-app.git
    cd bm-english-app
    npm install
    npm run dev

Open the local URL it prints (usually http://localhost:5173).

To build the static site (output goes to `dist/`):

    npm run build
    npm run preview

Every push to `main` publishes the site to GitHub Pages automatically (see `.github/workflows/deploy.yml`).

## How it works

- **Who is playing?** Pick a saved name or create a new player, with an avatar and color.
- **Home:** continue where you left off, choose a unit, play extra games, or switch player.
- **Each level:** Learn (hear the word and see the picture), Play (listen-and-tap, matching), then Quiz with a score at the end. You can skip straight to the quiz.
- **Hebrew helper text** under new words fades as the child masters them. Wrong answers mean "try again", never a fail screen.
- **For grown-ups:** hold the link on Home to see words, accuracy and streak, or to reset one player.

## Units

1. **Me:** greetings, numbers, colors, animals, family, food, body, verbs, simple phrases.
2. **Home:** rooms, clothes, morning routine, phrases, and a spoken teacher-kid chat at the end.
3. **Exam prep:** 124 words from a first English exam, with two modes: **listen and pick** (hear the word and pick the matching picture out of 4) or **speak the word** (see the picture, say the English word aloud, with a speaker button anytime to hear it). Both modes show a score at the end and let the child redo missed words until all are correct. Each new unit unlocks as the previous one is completed; Exam prep is open from the start.

Audio uses recorded voice clips in `public/audio/`, falling back to the browser's speech voice when a clip is missing.
