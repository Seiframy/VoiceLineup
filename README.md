# VoiceLineup

**Every voice has an identity.**

A six-person Voice Recognition & NLP course project. Humans compete against AI to identify **who** is speaking, not what was said.

## Plan

Build a premium desktop-first React website with a black/violet theme, then connect a simple Python/FastAPI speaker recognition backend. Egyptian Arabic audio; English interface. Frontend work starts now; data collection awaits the team's agreement.

- [Project requirements](docs/PROJECT_PLAN.md)
- [GitHub issue backlog](https://github.com/Seiframy/VoiceLineup/issues)
- [Agent rules](AGENTS.md)
- [Development skills](docs/SKILLS.md)

## Roadmap

- [ ] [01 · Build premium desktop landing page](https://github.com/Seiframy/VoiceLineup/issues/1)
- [ ] [02 · Build untimed single-player Human vs AI game](https://github.com/Seiframy/VoiceLineup/issues/2)
- [ ] [03 · Build remaining website pages and results dashboard](https://github.com/Seiframy/VoiceLineup/issues/3)
- [ ] [04 · Agree recording protocol and collect consented Egyptian Arabic data](https://github.com/Seiframy/VoiceLineup/issues/4)
- [ ] [05 · Prepare audio and fair datasets](https://github.com/Seiframy/VoiceLineup/issues/5)
- [ ] [06 · Extract MFCC features and train classic models](https://github.com/Seiframy/VoiceLineup/issues/6)
- [ ] [07 · Compare pretrained wav2vec2 embeddings + Logistic Regression](https://github.com/Seiframy/VoiceLineup/issues/7)
- [ ] [08 · Evaluate clip lengths, session gap and unknown speakers](https://github.com/Seiframy/VoiceLineup/issues/8)
- [ ] [09 · Integrate FastAPI with trained models](https://github.com/Seiframy/VoiceLineup/issues/9)
- [ ] [10 · Add live microphone recognition](https://github.com/Seiframy/VoiceLineup/issues/10)
- [ ] [11 · Add optional timer and speed-based scoring](https://github.com/Seiframy/VoiceLineup/issues/11)
- [ ] [12 · Add multiplayer, then enable both game modes](https://github.com/Seiframy/VoiceLineup/issues/12)
- [ ] [13 · Deploy website and prepare local fallback](https://github.com/Seiframy/VoiceLineup/issues/13)
- [ ] [14 · Final report, demo and Moodle submission](https://github.com/Seiframy/VoiceLineup/issues/14)

## Structure

- `frontend/` — React application (planned)
- `backend/` — FastAPI inference service (planned)
- `notebooks/` — reproducible ML experiments
- `data/`, `models/` — local-only data and model weights
- `results/`, `report/` — anonymized evaluations and report
- `docs/` — project decisions and workflow
- `app/` — original placeholder; new UI lives in frontend/

## Privacy and scientific integrity

Never commit recordings, consent documents, identities, secrets, or model weights. Use written consent and anonymous speaker IDs. Keep raw audio off shared drives and delete it after grading. Keep the final test set untouched until evaluation; label simulated results and never present them as measured accuracy.

