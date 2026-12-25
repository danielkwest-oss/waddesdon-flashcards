# Waddesdon Science: Starter Flashcards

Lesson-starter flashcards for AQA GCSE, six at a time.

- Separate Sciences (8461, 8462, 8463): 1,188 questions in 104 subtopics
- Combined Science: Trilogy (8464): 887 questions in 62 subtopics

## Editing a question

Open `questions.js`, press the pencil, change the text between the quote marks and commit. Each line is
`["question","answer"],` or `["question","answer",1],` where `1` means Higher tier only.
The app updates itself, and tells people which subtopics changed.

## Telling people what's new

Add an entry to the top of `whatsnew.json` with the next `id`, the date and one or more notes. People see it once,
on the home page, after the app updates. Question edits are listed automatically, so they don't need a note.

## Linking straight to a subtopic

Open the subtopic and copy the address, for example `#sep/P/4.2.1`. It can go on a lesson slide.
`#sep/P/4.2` opens a random six from a whole topic, and `#sep/P/4.2/choose` opens its question list.
