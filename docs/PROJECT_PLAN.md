# VoiceLineup — agreed project plan

## Product decisions
| Decision | Agreed direction |
|---|---|
| Audience | Professor and classmates; no accounts or payment features |
| Aesthetic | Premium elegant dark; black + violet, restrained animation and subtle gradients |
| Opening | Animated landing page; headline: Every voice has an identity. |
| Language | English interface; Egyptian Arabic speech |
| Screen | Desktop first; phone support when multiplayer is developed |
| Game | Single-player first, multiplayer next, both modes ultimately |
| Rules | Untimed first, optional timed/speed scoring later |
| Choices | Simple speaker-alias buttons plus Unknown |
| AI opponent | Choose SVM, Random Forest or wav2vec2 + Logistic Regression |
| Audio | 10 prepared unseen clips first; live microphone later |
| Results | Interactive comparison dashboard |
| Hosting | Local development and fallback, then online deployment |
| Review | Build, test, show user, revise, commit after approval |

## Frontend/backend plan
React + Vite + Tailwind CSS with selected shadcn/ui components and Motion animations. FastAPI receives audio and returns model predictions. Vercel is intended for the frontend; backend hosting is to be selected after model resource and privacy testing. No public voice data. The first frontend demo may use explicitly labeled simulated results, never false accuracy claims.

## Course requirements
Recruit 8–10 known volunteers and 2 extra completely unseen volunteers, with written consent; 2–3 minutes per known speaker recorded across sessions on different days (confirm exact recording protocol with team). Cut into 1, 3, and 5 second clips. Compare MFCC statistics + SVM/Random Forest, dummy baseline, and pretrained wav2vec2 embeddings + Logistic Regression. Compare random split with train session 1/test session 2; evaluate unknown-speaker rejection by confidence threshold. Analyze confused voices, room/microphone effects and accuracy vs threshold. Present humans vs model on 10 new clips. Produce notebooks, PDF report, requirements and results table in Moodle zip. No raw recordings in GitHub or shared drives. All team members must explain the implementation.

## Milestone backlog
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

## Pending decisions
Recording script, speakers and scheduling, precise timing per session and whether professor offers an Arabic bonus; final model checkpoint, threshold, actual hosting and multiplayer join mechanism. No invented performance metrics or participant names.
