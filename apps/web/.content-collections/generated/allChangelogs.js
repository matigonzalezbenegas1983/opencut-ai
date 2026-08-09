
export default [
  {
    "content": "",
    "version": "0.1.0",
    "date": "2026-02-23",
    "title": "Editor foundation",
    "description": "This first release focuses on making editing faster, clearer, and more reliable for day-to-day use.",
    "changes": [
      {
        "type": "new",
        "text": "Rebuilt the properties panel from scratch. Number inputs now support math expressions and click-drag scrubbing instead of just typing values in."
      },
      {
        "type": "new",
        "text": "The properties panel went from a flat list of basic text styles to organized sections: transform, blending, typography, spacing, and background controls. Text elements finally have position, scale, and rotation."
      },
      {
        "type": "new",
        "text": "New color picker with eyedropper, opacity control, and multiple color formats."
      },
      {
        "type": "new",
        "text": "Bookmarks now support notes, color labels, and optional duration to plan scenes more clearly."
      },
      {
        "type": "new",
        "text": "Move, scale, and rotate elements directly in the preview panel."
      },
      {
        "type": "new",
        "text": "Blend modes (Multiply, Screen, Overlay, etc). Only available on text elements for now."
      },
      {
        "type": "new",
        "text": "Paste images, videos, or audio from your clipboard straight into the editor."
      },
      {
        "type": "new",
        "text": "Hold Shift while moving or resizing to temporarily turn off snapping."
      },
      {
        "type": "improved",
        "text": "Expanded font selection from 7 to over 1,000."
      },
      {
        "type": "improved",
        "text": "Fonts load much faster."
      },
      {
        "type": "improved",
        "text": "All asset panel tabs now share a consistent layout."
      },
      {
        "type": "improved",
        "text": "Text rendering properly supports multiple lines, line height, and letter spacing."
      },
      {
        "type": "improved",
        "text": "Better contrast in the dark theme."
      },
      {
        "type": "fixed",
        "text": "Fixed undo/redo for drag-and-drop so dropped items are reliably undoable."
      }
    ],
    "_meta": {
      "filePath": "0.1.0.md",
      "fileName": "0.1.0.md",
      "directory": ".",
      "extension": "md",
      "path": "0.1.0"
    },
    "isLatest": false
  },
  {
    "content": "",
    "version": "0.2.0",
    "date": "2026-03-01",
    "title": "Motion & effects",
    "description": "This release adds the foundation for motion and effects, alongside many improvements & fixes.",
    "changes": [
      {
        "type": "new",
        "text": "Keyframe animation system for animating element properties over time."
      },
      {
        "type": "new",
        "text": "Entirely new efects system. Effects can be applied per-clip or added as standalone elements on the timeline (with our first effect: Blur!)"
      },
      {
        "type": "new",
        "text": "Added a changelog page to the site."
      },
      {
        "type": "new",
        "text": "Ripple editing mode."
      },
      {
        "type": "fixed",
        "text": "Fixed an issue where click-and-drag selection on one timeline track could accidentally select items from the track below."
      },
      {
        "type": "fixed",
        "text": "Audio could flicker or cut out at the start of playback when certain elements were selected. The scheduler now recovers from timing slips without losing audio."
      },
      {
        "type": "fixed",
        "text": "Dragging a clip onto the timeline and pressing Ctrl+Z now removes both the clip and the track it created in one step, instead of requiring two undos."
      },
      {
        "type": "fixed",
        "text": "A few values in the properties panel were previously showing incorrect values. This has been fixed."
      },
      {
        "type": "improved",
        "text": "New text elements no longer have a black background by default."
      },
      {
        "type": "improved",
        "text": "Selection outline in the preview is now dashed."
      },
      {
        "type": "improved",
        "text": "Clips sitting next to each other on the timeline now have a small gap between them so selected clips are always clearly visible."
      },
      {
        "type": "fixed",
        "text": "Timeline trim handles now sit outside the clip instead of inside them, so the clip's visible area accurately represents where it starts and ends."
      },
      {
        "type": "fixed",
        "text": "Clips being dragged on the timeline now render on top of other clips instead of underneath them."
      },
      {
        "type": "fixed",
        "text": "Undoing a trim-from-start operation now correctly restores the clip to its original position and length, instead of stretching it to the right."
      },
      {
        "type": "fixed",
        "text": "Resizing a clip on the timeline would deselect it when the mouse was released. The clip now stays selected after a resize."
      },
      {
        "type": "improved",
        "text": "Press Escape to deselect the current element."
      },
      {
        "type": "fixed",
        "text": "Resizing a clip could extend it past another clip on the same track, causing an overlap. The resize now stops at the next clip's edge."
      },
      {
        "type": "fixed",
        "text": "Dragging a clip to a different track would deselect it on drop. The clip stays selected after moving."
      },
      {
        "type": "fixed",
        "text": "Finishing a resize or drag with the mouse over empty track space would deselect the clip."
      }
    ],
    "_meta": {
      "filePath": "0.2.0.md",
      "fileName": "0.2.0.md",
      "directory": ".",
      "extension": "md",
      "path": "0.2.0"
    },
    "isLatest": false
  },
  {
    "content": "",
    "version": "0.3.0",
    "date": "2026-03-22",
    "title": "AI fork — transcription, voice, and beyond",
    "description": "OpenCut AI is born. This release forks OpenCut and wraps a full AI suite around it — transcription, text-based editing, voice cloning, filters, fact-checking, overlays, and more. Everything runs locally.",
    "changes": [
      {
        "type": "new",
        "text": "Forked from OpenCut and added a complete AI backend with FastAPI, Docker Compose, and 6 microservices (Whisper, TTS, Ollama, Image, AI Backend, Web)."
      },
      {
        "type": "new",
        "text": "Backend Whisper transcription with word-level timestamps. Video auto-splits at segment boundaries after transcription."
      },
      {
        "type": "new",
        "text": "Text-based video editing — delete transcript segments to cut video, drag to reorder scenes, remove individual words. Timeline compacts automatically to close gaps."
      },
      {
        "type": "new",
        "text": "Live word highlighting in the transcript panel. Auto-scrolls to the active segment during playback."
      },
      {
        "type": "new",
        "text": "Filler word detection with dotted underline styling. Mark words for removal and apply cuts in bulk."
      },
      {
        "type": "new",
        "text": "Voice cloning and TTS via Coqui XTTS v2. Upload a voice sample to clone any voice. Male/female voice selection. Multilingual voiceover with auto-translation."
      },
      {
        "type": "new",
        "text": "Per-segment voiceover generation — each transcript segment generates its own audio clip on a new voice track, aligned to the original timing."
      },
      {
        "type": "new",
        "text": "Subtitle system — add/remove subtitle text track from transcript. Positioned at the bottom of the screen with semi-transparent background."
      },
      {
        "type": "new",
        "text": "12 color filter presets (Grayscale, Sepia, Vintage, Warm, Cool, Vivid, Muted, Dramatic, High Key, Low Key, Noir, Golden Hour) via WebGL color-adjust shader."
      },
      {
        "type": "new",
        "text": "Adjustment panel with brightness, contrast, saturation, temperature, and vignette sliders. Filters and adjustments applied as timeline effect tracks scoped to selected clips."
      },
      {
        "type": "new",
        "text": "Overlays panel with picture-in-picture presets (4 corner positions), split screen (left/right/top/bottom), and compositing presets (ghost, dark, light leak). Per-element opacity and 17 blend modes."
      },
      {
        "type": "new",
        "text": "Fact-check panel — extracts claims from transcript, verifies them via local LLM, and shows verdicts (True/False/Partial/Unverifiable). Add fact-check overlays to the video."
      },
      {
        "type": "new",
        "text": "AI Studio script editing mode — when transcript exists, AI can rewrite, simplify, make more professional, or summarize the transcript text."
      },
      {
        "type": "new",
        "text": "Quick actions bar with one-click filler detection, silence detection, subtitle toggle, and fact-check. Actions derive state from the actual timeline."
      },
      {
        "type": "new",
        "text": "Audio separation — auto-detach audio from video into its own track after transcription. Per-clip volume control with draggable dB line on audio elements."
      },
      {
        "type": "new",
        "text": "Per-clip volume applied to playback via Web Audio GainNode. Split audio clips to set different volumes per section."
      },
      {
        "type": "new",
        "text": "Voiceover panel with 6 open-source TTS model options listed (XTTS v2, Bark, StyleTTS 2, Piper, Fish Speech, Kokoro). Voice generation runs as background tasks with progress in the task widget."
      },
      {
        "type": "new",
        "text": "Background tasks widget — shows running voiceover/transcription tasks with live progress, elapsed time, completion status, and error handling."
      },
      {
        "type": "new",
        "text": "Service health monitoring via proxied backend endpoint. RAM/GPU memory status in the header. All health checks go through the AI backend to avoid CORS issues."
      },
      {
        "type": "new",
        "text": "API keys management in Settings — Freesound, AI Backend URL, OpenAI, ElevenLabs. Shows existing env values, info popovers explaining each key, hide/show/clear controls."
      },
      {
        "type": "new",
        "text": "Self-hosting pricing page on the website — 4 tiers from $0 (local) to $150/mo (GPU server), comparison table vs Descript/Kapwing/Runway."
      },
      {
        "type": "improved",
        "text": "Renamed Captions tab to Transcript. Transcription now uses backend Whisper instead of browser-based ONNX Whisper for better accuracy."
      },
      {
        "type": "improved",
        "text": "Transcript segments filtered to actual video duration — hallucinated segments beyond the video length are dropped."
      },
      {
        "type": "improved",
        "text": "Transcript store syncs segment times to compacted timeline after deletion, so subsequent edits target the correct time ranges."
      },
      {
        "type": "improved",
        "text": "Transcript auto-restores from existing subtitle text elements when reopening a project. Clears automatically when all video is deleted."
      },
      {
        "type": "improved",
        "text": "Timeline track labels panel now scrolls vertically with synced scroll. Playhead line extends through all tracks including scrolled-off ones."
      },
      {
        "type": "improved",
        "text": "Tab bar scroll arrows — up/down buttons appear when there are more tabs than visible, with smooth scrolling."
      },
      {
        "type": "improved",
        "text": "Track icon tooltips — hover over any track icon to see the track name. Track labels are editable inline."
      },
      {
        "type": "improved",
        "text": "Quick actions tooltips moved to top to avoid being cut off by the timeline."
      },
      {
        "type": "improved",
        "text": "Landing page redesigned — cinematic hero with parallax scroll, SVG icons for features, animated accent lines, gradient text, stats row, terminal-style CTA."
      },
      {
        "type": "improved",
        "text": "Footer updated with correct page links (Editor, Models, Roadmap, Changelog, Blog, Contributors, Brand, Privacy, Terms)."
      },
      {
        "type": "improved",
        "text": "Privacy and Terms pages updated to reflect local-first, self-hosted architecture. No cloud uploads, no analytics, no tracking."
      },
      {
        "type": "improved",
        "text": "Roadmap rewritten with 15 items covering upstream foundation, fork, and all AI features added."
      },
      {
        "type": "improved",
        "text": "Contributors page now includes thank-you sections for OpenCut upstream project and the open-source community."
      },
      {
        "type": "fixed",
        "text": "Hydration mismatch in ThemeToggle — added mounted state to avoid server/client text mismatch."
      },
      {
        "type": "fixed",
        "text": "TTS service Dockerfile — added build-essential and cargo for compiling native dependencies. Added COQUI_TOS_AGREED env var. Pinned torch<2.6 for weights_only compatibility."
      },
      {
        "type": "fixed",
        "text": "Image service — changed rembg to rembg[cpu] to include onnxruntime dependency."
      },
      {
        "type": "fixed",
        "text": "TTS generation now runs in a thread pool so health checks remain responsive during long generation."
      },
      {
        "type": "fixed",
        "text": "Audio InputDisposedError — wrapped audio iterator in try-catch so deleting tracks during playback doesn't crash."
      },
      {
        "type": "fixed",
        "text": "React hooks violation in QuickActionsBar — moved early return after all hook declarations."
      },
      {
        "type": "fixed",
        "text": "File extension fix for transcription — creates a proper File with extension when mediaAsset has no filename."
      }
    ],
    "_meta": {
      "filePath": "0.3.0.md",
      "fileName": "0.3.0.md",
      "directory": ".",
      "extension": "md",
      "path": "0.3.0"
    },
    "isLatest": true
  }
]