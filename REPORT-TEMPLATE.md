# Pocket Gallery — Individual Assignment Report

**Student:** [Your name]  
**Course:** UI Programming  
**Institution:** Savonia  
**Date:** [Submission date]  
**Repository:** https://github.com/Anup13579/pocket-gallery

## 1. Overview
Describe the purpose of Pocket Gallery and the Cleveland Museum of Art Open Access collection.

## 2. Personas and design goals
- Raili (72): explain large readable text, high contrast, clear labels and accessible controls.
- Mikko (19): explain data saver, manual image loading, saved offline works and search continuation.

## 3. Digital sketches
Insert screenshots/exported images of the three sketches in `design/`. Explain changes made after reviewing them.

## 4. Architecture
Explain the role of `screens/`, `components/`, `hooks/`, `api/`, and `db/`. Explain how Drizzle ORM accesses SQLite.

## 5. Decision records
For each decision, document the problem, options considered, chosen option, reason and consequence. Complete the course's required D1–D13 and E1–E3 records with your own actual decisions.

## 6. Implementation
Describe search and pagination, artwork details, saved works, settings, API handling, accessibility and feedback states.

## 7. Testing
Fill this table only after performing the tests.

| Test | Steps | Expected result | Actual result |
|---|---|---|---|
| Search | Search for "cat" | Matching artworks appear | [Your result] |
| No results | Search a nonsense word | Helpful empty state | [Your result] |
| Offline favourites | Save a work, enable airplane mode, open Saved | Saved work remains visible | [Your result] |
| Long title | Open a long-titled artwork | Text remains readable | [Your result] |
| High contrast | Enable setting | Strong contrast applied | [Your result] |
| Data saver | Enable setting | Result images wait for tap | [Your result] |
| Rapid search | Submit different terms quickly | Old request is cancelled | [Your result] |
| Restart | Close and reopen app | Favourites/settings persist | [Your result] |

Add device model, OS version, Expo Go version, date, and screenshots.

## 8. Limitations and future improvements
Document issues you actually found and what you would improve.

## 9. Conclusion
Summarize what you learned and what you personally implemented.
