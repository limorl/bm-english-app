# Grok English

A kid-friendly English learning app for a Hebrew-speaking boy (about 6-8).
Mac is for development. The kid plays on an iPad (Safari, Add to Home Screen).

No account, no server. Progress is stored in the iPad browser, per username, so a friend can play on the same iPad without wiping the first child's stars.

## Run on a Mac (development)

Install and start the dev server:

    npm install
    npm run dev

Open the local URL Vite prints (usually http://localhost:5173).

Production build:

    npm run build
    npm run preview

Progress is saved in the browser (localStorage). Clearing Safari data for this site resets it.

## Play on iPad

This is a PWA, not an App Store or Xcode app.

1. Put the dist folder on https (GitHub Pages later: Settings, Pages).
2. On the iPad, open the site in Safari (not Chrome).
3. Tap Share, then Add to Home Screen.
4. Open English from the home screen. It runs fullscreen-ish, with big tap targets.

Notes:

- Speech (tap-to-hear) uses the iPad Web Speech voice. Keep Silent Mode off and volume up.
- Progress stays on that iPad, in Safari, per player name. Switching player does not overwrite another kid.
- A new username starts at level 1 with empty words.
- If you test on a Mac, use responsive mode around 1024x768 and 1080x810.

Optional later: wrap it in Capacitor for the App Store. Not needed. PWA is the product.

## How it works

- Who is playing? Pick a saved name or New player.
- Home: continue, units with stars, extra games, switch player.
- Each unit: Learn (listen + picture), Play (listen-and-tap / match), Quiz.
- Games: listen-and-tap, picture matching, memory pairs.
- Hebrew helper text fades as a word is mastered. Wrong answers are try again, never a fail screen.
- For grown-ups: hold the link on Home. See words, accuracy, streak. Reset or remove this player only (with confirmation).

## Units

1. Hello (greetings, yes/no, my name)
2. Numbers 1-10
3. Colors
4. Animals
5. Family
6. Food
7. Body parts
8. Common verbs
9. Simple phrases
