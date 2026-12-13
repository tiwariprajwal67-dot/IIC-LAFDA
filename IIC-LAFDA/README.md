# IIC Lafda

A 2D browser fighting game made by friends, for friends. Create a room, share the code, pick a fighter and fight.

Unofficial: not connected to, approved by or endorsed by any college or institution.

**Live site:** https://iic-lafda.netlify.app

## Play

| Action | Keyboard |
|---|---|
| Move | A / D or arrow keys |
| Jump | W or Up |
| Block | S or Down |
| Punch / Kick | F / G |
| Ultimate | H |
| Pause (practice) | P |
| Music | M |

On phones, use the on-screen buttons.

## Run locally

No install or build step.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Online rooms need an internet connection.

## Project structure

```
index.html          page layout
css/styles.css      all styling (colours are in :root)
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
netlify.toml        Netlify settings
```

The scripts share globals, so keep their order in `index.html`.

## Common changes

- **Fighters:** `js/characters.js` (`CH` for the roster, `RANKING` for strength)
- **Ultimate descriptions:** `ULT_TEXT` in `js/menu.js`
- **Connection:** `CFG` in `js/config.js`. If two players on different networks cannot connect, add a TURN server there.

## Deploy

Netlify needs no build command; the publish folder is the repository root.

## Privacy and removal

The characters use friends' faces and voices. Anyone who wants theirs removed or changed can ask, and it will be changed.
