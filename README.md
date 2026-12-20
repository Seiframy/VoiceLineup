# VoiceLineup

Speaker recognition course project: identify **who** is speaking from an audio clip.

## Roadmap

- [ ] 1. Collect consented recordings from 8–10 known speakers and 2 extra unseen speakers; use two different recording days.
- [ ] 2. Prepare mono 16 kHz audio and 1-, 3-, and 5-second clips.
- [ ] 3. Extract MFCC statistics.
- [ ] 4. Compare dummy baseline, SVM, and Random Forest.
- [ ] 5. Extract pretrained wav2vec2 embeddings and train Logistic Regression.
- [ ] 6. Compare random and session-held-out splits; analyze clip length, errors, and unknown-speaker rejection.
- [ ] 7. Build a simple live humans-vs-model demo using 10 new clips.
- [ ] 8. Finish results table, PDF report, and Moodle submission.

## Data privacy

Use written consent, anonymous speaker IDs, and local storage. Never commit recordings,
consent documents, speaker names, or personal data. Delete recordings after grading.
Keep large model weights outside the repository.

## Working approach

Complete and test one notebook at a time before continuing. Choose thresholds using
validation data and keep the final test data separate. Keep training runs under one hour.
