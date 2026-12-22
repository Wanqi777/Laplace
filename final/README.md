# LAPLACE · In Data We Trust

An interactive story by **Wanqi Wu** for MSTU 5003/5013, Fall 2026.

[Enter Babel](https://wanqi777.github.io/Laplace/final/) · [Read the decision rules](model.js) · [Inspect the five forecasts](story.js)

You are Joshua Null, a maintenance engineer in a collapsing tower. The Cocoon says the east stairs will flood. Alva is standing there in dry boots. Whose word will you act on?

## How to play

1. Select **Enter**. Move with the arrow keys or A/D, tap a glowing marker, or use Space to approach the next stop. The top controls switch sound and English/Chinese.
2. Pull the bell, slide the bolt, connect the power, check the nursery and choose who speaks on the radio. You can also click or use Tab and Enter. Open the evidence to check a forecast.
3. Follow two recommendations in a row to see a preset you can change. Choose **Decide for me** twice to enable a ten-second countdown at the next stop. **Interrupt** returns control to you. The archive lets you revoke permissions while decisions remain.
4. Compare the record against the observations. Dispute failed forecasts before sealing or broadcasting. Start a new cycle to test a different route.

## Two runs to compare

- Delegate at the bell and stairs. Let all three later timers expire. All five recommendations were enacted, two predictions held up, and the visitor made zero direct selections. Seal without disputes to see The Believer.
- Ring, seal, switch the preset to the lifts, send a rescue crew and keep the radio. Two recommendations were enacted. Seal without objections for The Unknown, or dispute the failed stairs and nursery forecasts and broadcast for The Dissenter. Try leaving the stairs open on a second run. Listen for Alva.

## Code and data

Open `final/index.html` in a modern browser or run `python3 -m http.server 8000` inside this directory. Visit http://localhost:8000/ when using the server. No build, API key or external libraries are needed.

- [story.js](story.js) stores the bilingual cases. Earlier records change later evidence and consequences. Confidence and correctness are scripted for this fiction.
- [model.js](model.js) appends a record for each decision. It derives permissions, audit percentages and endings. Revocation changes where permissions start counting and preserves earlier events.
- [app.js](app.js) connects controls, screens, archive, timer and browser storage. [devices.js](devices.js) handles the instruments.
- [route.js](route.js), [traveler.js](traveler.js), [landmarks.js](landmarks.js) and [babel.js](babel.js) draw and animate the walk. [loom.js](loom.js) and [sound.js](sound.js) handle the eye and audio. [styles.css](styles.css) and [cinema.css](cinema.css) style the interface.

Run `node tests/paths.cjs` from this directory to check 1,127 simulated paths, including revocation and late delegation. This checks model behavior. It cannot establish what a visitor felt.

The current run, previous summary and preferences use browser storage under `laplace.cinematic.v2`. The eye and radio do not request camera or microphone access. The AI in the story is fictional.

## Process and credits

I developed the world, chose the design direction, and asked how my actions could change the rules of the story. I used ChatGPT to explore the distinction between agreement and authority, and Codex to build, revise and test the implementation. I asked for the opening subtitle to be removed and the flat sequence of questions to become a walk. Testing exposed an ending that mistook permission for action. The revised rule checks whether an automatic decision actually happened.

The audiovisual material comes from my earlier [Laplace project](../Laplace%20Web/). The walking rhythm was inspired by [On Our Way Home](https://vw2335.github.io/on-our-way-home/). This version uses its own city, character, instruments and story. The earlier work remains in its separate directory.
