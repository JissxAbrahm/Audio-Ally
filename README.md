  <p align="center">      
    <img src="nnn.svg" alt="pulsefetch: live system stats for your terminal" width="100%">     
   </p>

   
# Audio Ally

A music player that started as my Figma concept and now runs in the browser. You can scratch the record, build a beat, play a guessing game with the songs, or add your own music.

It is plain HTML, CSS and JavaScript: no framework, no build step and no libraries.

## What it does
**Listening**

- Curved progress line over the play button that you can drag to seek
- Record mode: the cover becomes a spinning record you can scratch
- Synced lyrics, shuffle, repeat, sleep timer and three visualizers
- Sound panel with presets, bass, mids, treble, speed, slowed pitch and 8D audio
- Stage mode: a full-screen light show that follows the beat


**Making and playing**

- Beat maker with 16 steps and six sounds; save a beat and it becomes a song
- Eight DJ pads and short loops over any song
- Guess the song: eight clips, with more points for faster answers
- Ambience mixer with rain, waves, a night train, a campfire and crickets

**Your music**

- Add MP3, WAV, OGG or M4A files; title, artist, album and cover are read from MP3 tags
- Artist pages for the people you upload, with your own photo and bio
- Playlists, a library, a mix based on what you play, and listening stats
- A profile for each person, plus a login history

![Search, artist page, player and beat maker on a phone](docs/screens.png)

| Player | Stage mode |
| --- | --- |
| ![Player with record mode, live lyrics and the next covers](docs/player.png) | ![Stage mode with a spectrum ring and large lyrics](docs/stage.png) |

## Run it on your computer

```bash
git clone https://github.com/JissxAbrahm/Audio-Ally.git
cd Audio-Ally
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Put it online with GitHub Pages

1. Push these files to a public repository named `Audio-Ally`.
2. Open **Settings**, then **Pages**.
3. Under **Source**, choose **Deploy from a branch**. Pick `main` and `/ (root)`, then **Save**.
4. Wait a minute or two, then open `https://<your-username>.github.io/Audio-Ally/`.

On a phone, use **Add to Home Screen** in the browser menu to install it like an app. After the first visit it also works offline.

## How it works

| Part | How |
| --- | --- |
| Demo songs, pads, beats, ambience | Generated in code with the Web Audio API, so the repo has no audio files |
| Covers and artist portraits | Drawn as SVG in `js/app.js` |
| Visualizer, stage mode, background waves | Canvas, driven by an `AnalyserNode` |
| Uploaded songs, covers and photos | IndexedDB in your browser |
| Playlists, stats, profiles, login history | `localStorage` in your browser |
| Offline use | Service worker in `sw.js` |

```
Audio-Ally/
├── index.html            page structure
├── css/style.css         all styles
├── js/app.js             the app
├── sw.js                 offline support
├── manifest.webmanifest  install details
├── fonts/                Inter and Alfa Slab One
├── icons/                app icons
└── docs/                 images for this README
```

To change the demo catalogue, edit `ARTISTS`, `ALBUMS` and `TR` near the top of `js/app.js`.

### Keyboard

| Key | Action |
| --- | --- |
| Space | Play or pause |
| Left / Right | Skip 5 seconds |
| 1 to 8 | DJ pads, while the pads are open |
| Esc | Close or go back |

## Good to know

- **Nothing is uploaded.** Songs and profiles stay in the browser where they were added, so they do not follow you to another device. Clearing site data removes them.
- **Profiles have no password.** They separate people who share a device; they do not protect anything.
- **The demo artists are invented.** Any likeness to real artists is accidental.

## Next steps

- [ ] Search a real catalogue through the Jamendo API
- [ ] Accounts that work across devices
- [ ] Smarter recommendations from listening history


**[Open the live app](https://jissxabrahm.github.io/Audio-Ally/)**

![Audio Ally opening, signing in and showing the home screen](docs/demo.gif)

## Credits

Design and concept by **Jiss Abraham** ([@JissxAbrahm](https://github.com/JissxAbrahm)).

Fonts: [Inter](https://rsms.me/inter/) and [Alfa Slab One](https://fonts.google.com/specimen/Alfa+Slab+One), both under the SIL Open Font License.

## License

© 2026 Jiss Abraham. All rights reserved. You are welcome to use the app and read the code. Copying, changing, rehosting or selling it needs my permission. See [LICENSE](LICENSE).
