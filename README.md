# Khazana Island

[Play the live 3D game](https://khazana-island-dusk27.effervescentfjord32.chatgpt.site/) · [Play the 2D edition](https://khazana-island-dusk27.effervescentfjord32.chatgpt.site/classic/)

Pick Agni, Neel or Baaz and explore an original island inspired by Diu, India. Find three golden keys, unlock the central fort and carry the treasure to the southern jetty. You can also win by outlasting all 19 computer-controlled rivals. Each solo match lasts up to ten minutes.

## Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Choose character | Click the arrows | Tap the arrows |
| Rotate or look | Drag | Swipe |
| Move | WASD | Left joystick |
| Fire | Space | Fire |
| Aim / crouch / jump | Q / C / J | Aim / Duck / Jump |

Press **Deploy** to begin. The rifle fires automatically at nearby visible opponents in front of you. Walk up to items to collect them. On the minimap, gold marks keys or their holders, white marks the fort, pink marks the treasure, and cyan marks the boat. Stay inside the storm circle.

## Run locally

Open docs/index.html to try the bundled game. For source development with Node.js and npm, run the following from the project root.

```sh
npm ci
npm start
```

Open http://127.0.0.1:8080. Run `npm run build` before committing JavaScript changes.

## GitHub Pages

Commit the folders and files in this directory to the main branch. In Settings → Pages, choose Deploy from a branch, select main and /docs, and save. The docs folder includes the compiled game and locally hosted fonts. No server-side services or API keys are required.

## Source

- src/app.mjs handles controls, the match, AI combat, the camera and the minimap.
- src/fighter.mjs builds and animates the three tactical characters using procedural meshes.
- src/world.mjs creates the island, structures, lighting and water.
- src/soft.mjs provides a software renderer for browsers without WebGL. It runs at reduced detail and may be slow on some devices.
- docs/classic contains the standalone top-down game.

This is a stylized browser prototype with local AI opponents. It has no online multiplayer or Android APK. Performance depends on browser and hardware.

## Credits

Made with Three.js (MIT) and Barlow / Barlow Condensed (SIL Open Font License). See the license notices in docs. The island layout and character models are original.
