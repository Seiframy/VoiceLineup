# VoiceLineup — project instructions

## Scope and sequence
Follow docs/PROJECT_PLAN.md and the GitHub issues. Work on one milestone at a time. First deliver the landing page, then the untimed single-player game, then other pages. Data preparation awaits team agreement. Never implement later milestones prematurely.

## Workflow
1. Read the relevant GitHub issue and existing files. Check local and remote state before editing.
2. Use a small feature branch for each issue (e.g. feat/landing-page). Never rewrite shared history or force-push. Keep changes focused, and avoid unrelated changes.
3. Build, test, and visually review UI against the requirements. Show the user the implementation and request feedback before finalizing/committing the milestone.
4. After approval, commit with a descriptive message, push to the appropriate branch, open or update a PR referencing the issue, and merge/close the issue only when the milestone is accepted and verified.
5. If local/remote histories differ, fetch and inspect when connectivity permits; do not force-push. Report blockers clearly.

## Design
Original premium, dark black/violet desktop-first aesthetic inspired by modern software design, not an exact copy of any proprietary interface. Headline: Every voice has an identity. Use restrained motion, strong typography, readable contrast and subtle gradients; navigation and CTAs must work. No decorative filler. Mobile work is deferred until multiplayer.

## Engineering
React + Vite + Tailwind, use shadcn/ui and Motion selectively; favor simple readable TypeScript. FastAPI is a separate Python backend; keep model and preprocessing code straightforward and explainable. Follow user's my-coding-style skill when available. Read applicable frontend design, React best practices and web design review skills before implementation/review (see docs/SKILLS.md). Don't silently install new software or globally change skill settings.

## ML and privacy
Follow the official course requirements and keep experiments reproducible. Use dummy baseline, MFCC/SVM, MFCC/Random Forest and wav2vec2 embeddings + Logistic Regression. Use fair splits, validation for tuning, and held-out final tests. Compare 1/3/5-second clips, random vs session-held-out tests, and unknown rejection. Do not commit raw audio, consent forms, personal data, secrets, or weights. Use aliases. Demo predictions must be visibly labeled simulated until connected to actual models.

## Verification
Run appropriate lint/build/test commands; for UI, review the actual rendered desktop page, test controls and keyboard accessibility. Explain decisions and any limits. Do not mark tasks complete without evidence.
