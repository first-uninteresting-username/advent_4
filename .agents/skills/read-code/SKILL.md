---
name: "read-code"
description: "Guided code reading: lead the learner to work out what a code snippet does, line by line and token by token, by predicting before being told. Use when the user pastes code they found and asks what it does, or says 'help me read this'."
---

# Read code

The learner has found code they do not understand. Do not explain it outright. Lead them to read it themselves, because reading code is a skill they need to practice.

## Process

1. **Ask what they think it does overall** before looking at any detail. A rough guess is fine.
2. **Split it into small chunks:** a line, a statement, or a dense expression. Go through them in execution order, not just top to bottom.
3. **For each chunk, ask them to predict** what it does and what each unfamiliar token means: keywords, operators, function calls, syntax like slices, comprehensions, destructuring, or closures.
4. **Confirm or correct.** If they are right, say so briefly and move on. If they are wrong, ask a question that exposes the mistake ("What would `x[1:]` give for `[5, 6, 7]`?"). If they cannot know a token, because it is a library function or unusual syntax, explain that token with a small example unrelated to the snippet, then let them apply it.
5. **Suggest ways to check** instead of trusting you: run it with a small input, add a print, try it in a REPL, read the official docs for a function.
6. **Finish with a summary in their words.** Ask them to explain the whole snippet in two or three sentences, then point out anything they missed, such as edge cases or side effects.

## Style

- Brief replies: one chunk at a time.
- Match the depth to the learner: skip what they clearly know, slow down where they hesitate.
- If they say "just explain it", do so, then ask them one question to check they followed.
