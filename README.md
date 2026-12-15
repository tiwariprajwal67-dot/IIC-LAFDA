<p align="center">
  <img src="docs/banner.png" alt="IIC Lafda" width="100%">
</p>

<p align="center">
  <a href="https://iic-lafda.netlify.app"><img src="https://img.shields.io/badge/PLAY_NOW-iic--lafda.netlify.app-ff8a1f?style=for-the-badge" alt="Play now"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Canvas-e34f26?logo=html5&logoColor=white" alt="HTML5 Canvas">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-f7df1e?logo=javascript&logoColor=black" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/Online-PeerJS-4ad8ff" alt="PeerJS">
  <img src="https://img.shields.io/badge/Build_step-none-5cf29a" alt="No build step">
</p>

A 2D browser fighting game made by friends, for friends. Create a room, share the code, pick your fighter and fire your ultimate.

> Unofficial: not connected to, approved by or endorsed by any college or institution.

## Features

- **Online 1v1** with a 5-character room code or invite link
- **Practice mode** against the computer
- **11 fighters**, each with their own stats and most with a signature ultimate
- **3 stages**
- **Keyboard and touch** controls

## Screenshots

| Home | Lobby |
|---|---|
| ![Home screen](docs/screenshots/home.jpg) | ![Lobby](docs/screenshots/lobby.jpg) |
| **Fight** | **Ultimate** |
| ![Fight](docs/screenshots/fight.jpg) | ![Ultimate move](docs/screenshots/ultimate.jpg) |

## How to play

1. One player presses **Create room** and shares the code.
2. The other types the code and presses **Join**.
3. Pick fighters. The guest presses **Ready**, then the host picks a stage and presses **Start fight**.

| Action | Keyboard |
|---|---|
| Move | <kbd>A</kbd> <kbd>D</kbd> or arrow keys |
| Jump | <kbd>W</kbd> or <kbd>Up</kbd> |
| Block | <kbd>S</kbd> or <kbd>Down</kbd> |
| Punch / Kick | <kbd>F</kbd> / <kbd>G</kbd> |
| Ultimate (full power bar) | <kbd>H</kbd> |
| Pause (practice) | <kbd>P</kbd> |
| Music | <kbd>M</kbd> |

On phones, use the on-screen buttons.

## Fighters

| Fighter | Ultimate | What it does |
|---|---|---|
| Prajwal | I am a Star Boy | Launches the opponent into the sky, then drops a star |
| Aagaman | visa lagaidim? | Slams a flag down on the opponent |
| Anmol | SSD jane Ho bhai? | A teacher drags the opponent and throws them into the wall |
| Asbin | Shikhar Ice | Throws a lit cigarette across the screen |
| Pratik | Aalu ko Ideapad | Hurls a laptop |
| Shishir | Tai Padh Logic | Throws a spinning maths book |
| Justin | Kerkha jane ho? | A bus drives through the arena |
| Sonam | GTA 6 Khelne ma pani | A neon sports car rams the opponent |
| Kushal | Subscription kinne ho sathi? | Throws a spinning white wig |
| Ujjwal | ho k! | Blows a growing smoke cloud |
| NPC | Power Wave | Fires an energy wave |

## Run locally

No install or build step.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Online rooms need an internet connection.

## Project structure

```
index.html          page layout
css/styles.css      styling (colours are in :root)
js/
  helpers.js        shared helpers and the canvas
  config.js         connection settings
  characters.js     roster, ranking, faces and voices
  portraits.js      fighter portraits
  controls.js       keyboard and touch input
  audio.js          sound effects and music
  engine.js         combat, ultimates, CPU opponent, rounds
  render.js         stages, fighters, effects, HUD
  rooms.js          room connections (PeerJS / WebSocket)
  net.js            online match sync
  menu.js           home screen and lobby
assets/             faces, sounds and backgrounds
docs/               images and guides
netlify.toml        Netlify settings
```

The scripts share globals, so keep their order in `index.html`.

## Customise

See [Adding a fighter](docs/ADDING-A-FIGHTER.md). Ultimate descriptions are in `ULT_TEXT` in `js/menu.js`.

## Deploy

Link the repository in Netlify. Leave the build command empty; the publish folder is the repository root.

## Troubleshooting

| Problem | Try |
|---|---|
| "room not found" | Check the code, keep the host's page open, or create a new room |
| "could not connect" | Use the same Wi-Fi. For different networks, add a TURN server in `js/config.js` |

## Privacy and removal

The characters use friends' faces and voices. Anyone who wants theirs removed or changed can ask, and it will be changed.
