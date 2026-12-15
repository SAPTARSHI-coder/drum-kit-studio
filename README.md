# drum-kit-studio

Interactive browser Drum Kit Studio with keyboard/mouse Web Audio playback and live beat recorder & replay.

## Key Engineering Highlights

- Event delegation for both click pads and `keydown` shortcuts (`W A S D J K L`) with `event.repeat` guard.
- Timestamped beat recording (`performance.now()`) and scheduled `setTimeout` playback with clean timer teardown.
- Audio sprite triggering with CSS active-state visual feedback.

## Quick Start

```bash
Open `index.html` directly in any browser (or serve via `npx serve .`).
```

## License

MIT © [Saptarshi Sadhu](https://github.com/SAPTARSHI-coder)
