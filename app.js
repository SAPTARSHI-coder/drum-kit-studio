const SOUND_MAP = {
  w: "./sounds/tom-1.mp3",
  a: "./sounds/tom-2.mp3",
  s: "./sounds/tom-3.mp3",
  d: "./sounds/tom-4.mp3",
  j: "./sounds/snare.mp3",
  k: "./sounds/crash.mp3",
  l: "./sounds/kick-bass.mp3",
};

let isRecording = false;
let recordStart = 0;
let recordedHits = [];
let replayTimers = [];

const recordBtn = document.getElementById("recordBtn");
const playBtn = document.getElementById("playBtn");
const clearBtn = document.getElementById("clearBtn");

function updateReplayLabel() {
  playBtn.textContent = `Replay Beat (${recordedHits.length} hits)`;
  playBtn.disabled = recordedHits.length === 0;
}

function triggerPad(key, shouldRecord = true) {
  const normalized = key.toLowerCase();
  const src = SOUND_MAP[normalized];
  if (!src) return;

  const audio = new Audio(src);
  audio.play().catch(() => {});

  const pad = document.querySelector(`.drum[data-key="${normalized}"]`);
  if (pad) {
    pad.classList.add("pressed");
    setTimeout(() => pad.classList.remove("pressed"), 110);
  }

  if (shouldRecord && isRecording) {
    recordedHits.push({ key: normalized, offsetMs: performance.now() - recordStart });
    updateReplayLabel();
  }
}

document.querySelectorAll(".drum").forEach((btn) => {
  btn.addEventListener("click", () => triggerPad(btn.dataset.key));
});

window.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  triggerPad(event.key);
});

recordBtn.addEventListener("click", () => {
  isRecording = !isRecording;
  if (isRecording) {
    recordedHits = [];
    recordStart = performance.now();
    recordBtn.textContent = "Stop Recording";
    recordBtn.classList.add("recording");
  } else {
    recordBtn.textContent = "Start Recording";
    recordBtn.classList.remove("recording");
  }
  updateReplayLabel();
});

playBtn.addEventListener("click", () => {
  replayTimers.forEach(clearTimeout);
  replayTimers = recordedHits.map((hit) =>
    setTimeout(() => triggerPad(hit.key, false), hit.offsetMs)
  );
});

clearBtn.addEventListener("click", () => {
  replayTimers.forEach(clearTimeout);
  replayTimers = [];
  recordedHits = [];
  isRecording = false;
  recordBtn.textContent = "Start Recording";
  recordBtn.classList.remove("recording");
  updateReplayLabel();
});
