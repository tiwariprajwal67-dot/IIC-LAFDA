# Adding a fighter

All steps are in `js/characters.js`. Get your friend's permission before adding their face or voice.

## 1. Add the fighter

Add a line to the `CH` list, just **above** the `NPC` line:

```js
P('NAME','#2e5fd6','#2b2b2b','#d49a70','#2a1a10',1,'orb','#8fb4ff','Ultimate name'),
```

The values are: name, shirt colour, trouser colour, skin colour, hair colour, voice pitch, ultimate type, effect colour and ultimate name.

Ultimate types: `star`, `flag`, `tch`, `cig`, `lap`, `book`, `bus`, `car`, `wig`, `smoke`, `orb`.

## 2. Set the strength

Add the name to the `RANKING` list. First is strongest.

## 3. Add a face (optional)

Put a cut-out head with a transparent background in `assets/faces/`. Then add this **after** the `for(const k in FACES)` line. The new fighter is number `10` in the list:

```js
CH[10].img=new Image();CH[10].img.src='assets/faces/name.webp';
```

## 4. Add an ultimate sound (optional)

Put an MP3 in `assets/sounds/`. Add this **above** the `CH.forEach` line that preloads sounds:

```js
CH[10].sfx.ult='assets/sounds/name-ult.mp3';
```

Then run the game locally and try the new fighter in practice mode.
