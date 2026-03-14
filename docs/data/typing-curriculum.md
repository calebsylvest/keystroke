# Keystroke — Full Typing Curriculum Specification

**Version:** 1.0  
**Purpose:** Complete curriculum definition for Claude Code implementation  
**Scope:** All 7 stages, ~60 lessons, seed content, progression rules, and WPM targets

---

## Instructions for Claude Code

This document defines the complete lesson curriculum for Keystroke. Each lesson entry includes:
- The exact `id`, `sequenceNumber`, `title`, `description`, `stage`, `targetKeys`, `targetWpm`, and `targetAccuracy` values to use in `lessons.ts`
- The content generation rules — the exact characters, words, or text type to use for `content`
- Any special implementation notes

Use this document as the source of truth when generating `src/data/lessons.ts`. Do not invent lesson content or targets not specified here.

For lessons marked **[CONTENT: GENERATE]**, generate the `content` string following the rules given. For lessons marked **[CONTENT: PROVIDED]**, use the exact string given.

All lesson `content` strings must:
- Be plain text only — no markdown, no HTML
- Use only the characters specified in the lesson's `targetKeys` plus any previously introduced keys
- End without a trailing newline
- Be between 150–600 characters depending on the lesson stage (see per-stage guidance)

---

## Curriculum Architecture

```
Stage 1 — Posture & setup          (5 lessons,  no typing content)
Stage 2 — Home row                 (8 lessons,  150–250 chars each)
Stage 3 — Top and bottom rows     (12 lessons, 200–300 chars each)
Stage 4 — Full keyboard            (5 lessons,  300–400 chars each)
Stage 5 — Capitals, numbers, symbols (10 lessons, 300–450 chars each)
Stage 6 — Real-world text         (8 lessons,  400–600 chars each)
Stage 7 — Speed and accuracy drills (12 lessons, parameterized)

Total: ~60 lessons
```

### Stage type values (used in `stage` field)
```
'posture' | 'home_row' | 'top_row' | 'bottom_row' | 'full_keyboard' | 'capitals' | 'numbers' | 'symbols' | 'real_world' | 'speed' | 'accuracy'
```

### Key unlock tracking

Track which keys have been introduced so far — later lessons can use all previously introduced keys freely. The introduction order is:

```
Stage 1: (no keys — conceptual only)
Stage 2: a s d f j k l ;  (+ space)
Stage 3 top: e i r u t y w o q p
Stage 3 bottom: c , v m b n x . z /
Stage 4: all letters (full alphabet)
Stage 5: A-Z (shift), 0-9, ! @ # $ % ^ & * ( ) - _ = + [ ] { } | \ : " ' < > ? /
Stage 6+: all characters
```

---

## Stage 1 — Posture and Setup

**Purpose:** Build correct physical foundations before any typing begins. These lessons have no `content` string — they are informational screens. The student reads the lesson, confirms they understand, and marks it complete with a single button press.

**Implementation note:** Lessons in `stage: 'posture'` should render differently from typing lessons. Instead of a `TypingArea`, show the lesson `description` as formatted instructional text with an illustration placeholder and a "Got it — continue" button. Mark as complete immediately on button press. No WPM or accuracy tracking for posture lessons.

**Content length:** N/A — no typing content  
**targetWpm:** 0  
**targetAccuracy:** 0  
**Passing condition:** Button press only

---

### Lesson 1.1 — Sitting position

```
id: 'lesson-1-1'
sequenceNumber: 1
title: 'Sitting position'
stage: 'posture'
targetKeys: []
targetWpm: 0
targetAccuracy: 0
content: ''
```

**Description to display:**
```
Good typing starts before your fingers touch the keyboard.

Sit with your back straight and your feet flat on the floor. Your elbows should be at roughly a 90-degree angle, close to your body. Your wrists should be level — not bent up or down.

Position your monitor an arm's length away, with the top of the screen at or slightly below eye level.

This posture prevents the wrist and shoulder strain that stops many people from ever becoming fast, comfortable typists.
```

**Illustration placeholder:** Show a simple side-view silhouette of a person sitting at a desk with annotation lines pointing to: straight back, 90° elbows, level wrists, screen distance.

---

### Lesson 1.2 — Hand placement

```
id: 'lesson-1-2'
sequenceNumber: 2
title: 'Hand placement'
stage: 'posture'
targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';']
targetWpm: 0
targetAccuracy: 0
content: ''
```

**Description to display:**
```
Place your left fingers on A, S, D, F — and your right fingers on J, K, L, and the semicolon key.

This is called the home row. It is the resting position your fingers return to after every single keystroke.

Feel the small raised bumps on the F and J keys. These are there so you can find home row without looking down. You will rely on these bumps constantly.

Keep your fingers gently curved — like you are holding a small ball. Never type with flat, straight fingers.
```

**Illustration placeholder:** Top-down view of hands on a keyboard with fingers labeled by key. F and J keys highlighted with bump indicators.

---

### Lesson 1.3 — The finger map

```
id: 'lesson-1-3'
sequenceNumber: 3
title: 'The finger map'
stage: 'posture'
targetKeys: []
targetWpm: 0
targetAccuracy: 0
content: ''
```

**Description to display:**
```
Every key on the keyboard belongs to a specific finger. Learning this map is the entire secret to touch typing.

Left pinky:   Q  A  Z  (and Tab, Shift, Caps Lock)
Left ring:    W  S  X
Left middle:  E  D  C
Left index:   R  F  V  T  G  B  (index covers two columns)

Right index:  Y  H  N  U  J  M  (index covers two columns)
Right middle: I  K  ,
Right ring:   O  L  .
Right pinky:  P  ;  /  (and Enter, Shift, Backspace)

Thumbs:       Space bar — either thumb, usually whichever is more comfortable

You do not need to memorize this now. The keyboard diagram on each lesson will remind you which finger to use. But understanding the pattern helps: each finger owns a vertical column, and the index fingers each own an extra column inward.
```

**Illustration placeholder:** Keyboard diagram with all keys colored by finger assignment. Same finger color scheme used throughout the app.

---

### Lesson 1.4 — Eyes on screen

```
id: 'lesson-1-4'
sequenceNumber: 4
title: 'Eyes on screen'
stage: 'posture'
targetKeys: []
targetWpm: 0
targetAccuracy: 0
content: ''
```

**Description to display:**
```
The single most important rule in touch typing: do not look at the keyboard.

This is harder than it sounds. Your instinct will be to glance down constantly. Resist it.

Here is why it matters: your brain can only build muscle memory for a key's location when it has to find it by feel. Every time you look down, you reset that process. Students who peek never build the automatic finger-to-key connection that makes fast typing possible.

When you start the next lesson, your accuracy will be low. That is normal. Stay on screen. Trust your fingers. The muscle memory forms faster than you expect — usually within a few sessions.

If you must look, use the keyboard diagram shown on each lesson screen. Never look at your physical keyboard.
```

---

### Lesson 1.5 — The return to home

```
id: 'lesson-1-5'
sequenceNumber: 5
title: 'The return to home'
stage: 'posture'
targetKeys: []
targetWpm: 0
targetAccuracy: 0
content: ''
```

**Description to display:**
```
After every keystroke, your fingers return to home row.

This is the habit that separates touch typists from fast hunt-and-peckers. The home row is not just a starting position — it is the position your hands live in. Every key on the keyboard is a reach away from home, followed by an immediate return.

Think of it like this: your fingers are springs. They stretch out to hit a key, then snap back to ASDF / JKL; before the next reach begins.

This habit feels slow at first. It is actually faster. Without a consistent home position, your fingers have to find their way from wherever they last landed — an unpredictable search every time. With home row as the anchor, every reach is the same known distance.

You are ready to begin. Start with Lesson 2.1.
```

---

## Stage 2 — Home Row

**Purpose:** Build complete mastery of the eight home row keys before introducing any others. Students who rush this stage plateau early. Do not rush it.

**Keys introduced this stage:** `a s d f j k l ;` (and space bar)  
**Content length:** 150–250 characters per lesson  
**Character constraint:** Use ONLY the keys listed in `targetKeys` for that lesson, plus any keys introduced in previous lessons within this stage. Space is always available.  
**Passing condition:** WPM ≥ targetWpm AND accuracy ≥ targetAccuracy

---

### Lesson 2.1 — F and J

```
id: 'lesson-2-1'
sequenceNumber: 6
title: 'F and J — your index fingers'
stage: 'home_row'
targetKeys: ['f', 'j']
targetWpm: 12
targetAccuracy: 80
```

**Description:**
```
Your left index finger rests on F. Your right index finger rests on J. These are your anchor keys — the bumps remind you where they are.

Type only F and J in this lesson. Focus on feeling which finger moves, not on watching the screen.
```

**[CONTENT: PROVIDED]**
```
content: 'ff jj ff jj fj fj jf jf ff jj fj jf fjf jfj fjf jfj fff jjj fff jjj ffjj jjff ffjj jjff fjjf jffj fjf jfj ff jj fj jf fjfjfj jfjfjf fff jjj fj jf'
```

**Implementation note:** This is the very first typing lesson. The content is intentionally monotonous — pure F and J repetition. Do not add variety. The goal is muscle memory, not engagement.

---

### Lesson 2.2 — D and K

```
id: 'lesson-2-2'
sequenceNumber: 7
title: 'D and K — your middle fingers'
stage: 'home_row'
targetKeys: ['d', 'k', 'f', 'j']
targetWpm: 13
targetAccuracy: 80
```

**Description:**
```
Your left middle finger rests on D. Your right middle finger rests on K. Keep your index fingers on F and J as anchors while your middle fingers move.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only d, k, f, j and space
- Start with isolated key practice: ddd kkk, then pairs: dk kd
- Mix in previously learned f and j
- Build to 4-key combinations
- End with alternating hand patterns
- Target length: ~180 characters
- Pattern: isolated → pairs → mixed → combinations
```

---

### Lesson 2.3 — S and L

```
id: 'lesson-2-3'
sequenceNumber: 8
title: 'S and L — your ring fingers'
stage: 'home_row'
targetKeys: ['s', 'l', 'd', 'k', 'f', 'j']
targetWpm: 13
targetAccuracy: 82
```

**Description:**
```
Your left ring finger rests on S. Your right ring finger rests on L. Ring fingers are weaker than index and middle — give them extra attention.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only s, l, d, k, f, j and space
- Emphasize s and l: start with sss lll, sl ls, sls lsl
- Mix with all previously introduced keys
- Include alternating-hand sequences: sf jl dk sl
- Target length: ~190 characters
```

---

### Lesson 2.4 — A and semicolon

```
id: 'lesson-2-4'
sequenceNumber: 9
title: 'A and semicolon — your pinky fingers'
stage: 'home_row'
targetKeys: ['a', ';', 's', 'l', 'd', 'k', 'f', 'j']
targetWpm: 13
targetAccuracy: 82
```

**Description:**
```
Your left pinky rests on A. Your right pinky rests on the semicolon key. Pinky fingers are the weakest — slow down and be deliberate. A is one of the most common letters in English, so your left pinky will work hard.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only a, ;, and all previously introduced keys: s l d k f j
- Emphasize a and ; heavily: aaa ;;; a;a ;a; asa ;l; 
- Include patterns that isolate the pinky reach: a;a ;a; asd ;lk
- Mix all 8 home row keys toward the end
- Target length: ~190 characters
- Note: semicolon is typed WITHOUT shift — it is the unshifted key
```

---

### Lesson 2.5 — Full home row

```
id: 'lesson-2-5'
sequenceNumber: 10
title: 'Full home row'
stage: 'home_row'
targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';']
targetWpm: 15
targetAccuracy: 83
```

**Description:**
```
All eight home row keys together. Type the sequences below without looking at the keyboard. Your fingers know where the keys are — trust them.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use all 8 home row keys: a s d f j k l ;
- Include: asdf jkl; fdsa ;lkj asdf;lkj jkl;asdf
- Include alternating sequences: aj sk dl f; and reverses
- Include inward rolls: fdsa and jkl; typed as smooth motions
- End with a speed sequence that cycles all 8 keys repeatedly
- Target length: ~220 characters
```

---

### Lesson 2.6 — Home row words

```
id: 'lesson-2-6'
sequenceNumber: 11
title: 'Home row words'
stage: 'home_row'
targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';']
targetWpm: 16
targetAccuracy: 85
```

**Description:**
```
Real English words using only home row keys. This is the first time your practice looks like actual typing. Focus on smooth transitions between letters — not key-by-key, but word-by-word.
```

**[CONTENT: PROVIDED]**
```
content: 'ask asks dad dads fall falls flask flasks fad fads glad lad lads lass all add adds sad a lad asks a dad; all lads fall; a glad flask; add a dash; ask a lass; falls all; sad dad adds; glad lad falls'
```

**Implementation note:** These are real English words that can be spelled using only ASDF JKL;. Verify each word before use. Valid home-row-only words include: ask, adds, dad, fall, flask, fad, glad, lad, lass, all, add, sad, jabs (no b — remove), lass, dads, lads, falls, flasks, fads.

---

### Lesson 2.7 — Home row sentences

```
id: 'lesson-2-7'
sequenceNumber: 12
title: 'Home row sentences'
stage: 'home_row'
targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';']
targetWpm: 17
targetAccuracy: 85
```

**Description:**
```
Short sentences using only home row letters and the space bar. No capitals yet — that comes later. Focus on maintaining your return-to-home habit between words.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only a s d f j k l ; and space — NO capitals, NO other punctuation
- Write 4–6 short sentences that read naturally despite the key constraint
- Each sentence ends with a semicolon (since period is not yet introduced)
- Words must be real English words spellable with a s d f j k l only
- Valid words: ask asks add adds all fall falls flask flasks fad fads glad lad lads lass sad dad dads alls dads flask
- Example sentence structure: "a sad lad asks a lass; all dads fall; glad flasks add fads"
- Target length: ~200 characters
```

---

### Lesson 2.8 — Home row speed test

```
id: 'lesson-2-8'
sequenceNumber: 13
title: 'Home row — speed pass'
stage: 'home_row'
targetKeys: ['a', 's', 'd', 'f', 'j', 'k', 'l', ';']
targetWpm: 18
targetAccuracy: 87
```

**Description:**
```
This is a passing test for the home row stage. Type the passage below at a steady pace. You need 18 WPM and 87% accuracy to unlock the next stage.

Do not rush — accuracy matters more than speed here. If you do not pass, practice the earlier lessons again before retrying.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only a s d f j k l ; and space
- Mix word-level and sentence-level content from previous lessons
- Include a variety of words: some short (all, ask, sad), some longer (flask, falls, flasks, gladly — wait, gladly has y — use: lads, dads, falls, flasks)
- Must feel like a genuine test — not just repetitive drills
- Target length: ~240 characters
- This is a gated test — make it feel slightly more demanding than 2.7
```

---

## Stage 3 — Top and Bottom Rows

**Purpose:** Introduce remaining letter keys in frequency order, not keyboard layout order. Pair each new key with its mirror on the opposite hand.

**Keys introduced — top row:** `e i` → `r u` → `t y` → `w o` → `q p`  
**Keys introduced — bottom row:** `c ,` → `v m` → `b n` → `x .` → `z /`  
**Content length:** 200–300 characters per lesson  
**Character constraint:** Each lesson may use its target keys PLUS all previously introduced keys  
**Passing condition:** WPM ≥ targetWpm AND accuracy ≥ targetAccuracy

---

### Lesson 3.1 — E and I

```
id: 'lesson-3-1'
sequenceNumber: 14
title: 'E and I — top row begins'
stage: 'top_row'
targetKeys: ['e', 'i']
targetWpm: 16
targetAccuracy: 85
```

**Description:**
```
E is the most common letter in English. I is in the top five. Your left middle finger reaches up from D to E; your right middle finger reaches up from K to I.

Reach up, press, and return to home row. Every reach ends with a return.
```

**[CONTENT: GENERATE]**
```
Rules:
- Introduce e and i with isolated practice first: eee iii eie iei
- Then mix with all home row keys: de ki se li fe ji ae ;i
- Build to short common words using e, i, and home row keys only:
  valid words include: idea, aide, is, if, ask, idea, like (l-i-k-e — yes), side, file, died, said, aisle, field, aside
  check each: 'like' = l i k e — all valid keys. 'side' = s i d e — valid. 'file' = f i l e — valid. 'said' = s a i d — valid.
- End with a short word-flow passage
- Target length: ~220 characters
```

---

### Lesson 3.2 — R and U

```
id: 'lesson-3-2'
sequenceNumber: 15
title: 'R and U'
stage: 'top_row'
targetKeys: ['r', 'u']
targetWpm: 17
targetAccuracy: 85
```

**Description:**
```
R belongs to your left index finger — a reach up and slightly right from F. U belongs to your right index finger — a reach up and slightly left from J. These are your first index-finger top-row reaches.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use r, u, e, i, and all home row keys
- Isolated: rrr uuu rur uru
- Word-level practice with available keys: rue, ruse, sure, sire, ride, rise, rule, furl, lure, rile, urge (g not available — avoid), rule, ruse, sure
  Valid: rue = r u e ✓, ruse = r u s e ✓, sure = s u r e ✓, sire = s i r e ✓, ride = r i d e ✓, rule = r u l e ✓, lure = l u r e ✓, rile = r i l e ✓
- Build natural-reading short phrases using only available keys
- Target length: ~230 characters
```

---

### Lesson 3.3 — T and Y

```
id: 'lesson-3-3'
sequenceNumber: 16
title: 'T and Y'
stage: 'top_row'
targetKeys: ['t', 'y']
targetWpm: 17
targetAccuracy: 85
```

**Description:**
```
T is typed by your left index finger stretching inward from F. Y is typed by your right index finger stretching inward from J. These inward reaches feel different from the outward ones — practice them slowly at first.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use t, y, r, u, e, i, and all home row keys
- Isolated: ttt yyy tyt yty
- Emphasize the inward reach: tf ty fty ytf trf yuj
- Words now available expand greatly: try, yet, yes, fry, stir, fire, tire, tier, true, duty (d-u-t-y ✓), tidy (t-i-d-y ✓), diet (d-i-e-t ✓), edit (e-d-i-t ✓), site, stay (s-t-a-y ✓), say, day, dry, fry, sky (no k yet — avoid), key (no — wait: k is home row! k-e-y ✓), rust, dust, just (no j... j IS home row: j-u-s-t ✓), just, jury, fury
- Target length: ~240 characters
```

---

### Lesson 3.4 — W and O

```
id: 'lesson-3-4'
sequenceNumber: 17
title: 'W and O'
stage: 'top_row'
targetKeys: ['w', 'o']
targetWpm: 18
targetAccuracy: 86
```

**Description:**
```
W is your left ring finger reaching up from S. O is your right ring finger reaching up from L. With W and O, most of the common vowels and high-frequency consonants are now available.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use w, o, t, y, r, u, e, i, and all home row keys
- Words now available include many common English words: word, work, wore, row, owl, two, low, slow, stow, flow, grow, old (no — wait: o-l-d ✓), fold (f-o-l-d ✓), told, sold, role, sole, dose, rose, rode, ode, owe, awe, was (w-a-s ✓), saw, law, raw, draw (no — d not a common draw... d-r-a-w ✓), sow
- Write a passage that reads naturally and uses w and o frequently
- Target length: ~250 characters
```

---

### Lesson 3.5 — Q and P

```
id: 'lesson-3-5'
sequenceNumber: 18
title: 'Q and P'
stage: 'top_row'
targetKeys: ['q', 'p']
targetWpm: 18
targetAccuracy: 86
```

**Description:**
```
Q is your left pinky stretching up from A. P is your right pinky stretching up from the semicolon key. Q is rare in English — but P is common. Give P extra practice.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use q, p, w, o, t, y, r, u, e, i, and all home row keys
- Q is rare — use it in a few drill patterns: qq pq qp ppp qqq, and word: quite (q-u-i-t-e ✓)
- Emphasize p: words like top, tip, tap, pit, pot, pout, pour, sport, trip, drip, drop, step, stop, puts, kept (no — k-e-p-t ✓ k is home row!), slip (s-l-i-p ✓)
- Mix Q words sparingly: quiet (q-u-i-e-t ✓), quilt (q-u-i-l-t ✓)
- Target length: ~250 characters
```

---

### Lesson 3.6 — Top row consolidation

```
id: 'lesson-3-6'
sequenceNumber: 19
title: 'Top row — consolidation'
stage: 'top_row'
targetKeys: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
targetWpm: 20
targetAccuracy: 88
```

**Description:**
```
All ten top row keys plus the full home row. Type the passage below steadily. You should be returning to home row after every keystroke without thinking about it.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use all top row keys (q w e r t y u i o p) and all home row keys (a s d f j k l ;)
- Write natural English prose — short sentences, real words
- No capitals, no period yet (use semicolons to end sentences if needed; or just use no ending punctuation)
- This should be the most "reading-like" content so far
- Choose common words; avoid words requiring b, c, g, h, m, n, v, x, z (not yet introduced)
  Available letters: a s d f g (no — g not introduced yet... wait: g is NOT listed in any stage yet. Let me check the finger map: g belongs to left index, but it was not introduced in the top row lessons above. Add g? No — keep strict. Avoid g, h, b, c, m, n, v, x, z for now.)
  Available: a s d f j k l ; q w e r t y u i o p + space
  Valid word examples: strip, sport, prose, write, twist, stir, world (w-o-r-l-d ✓), looks, tower, power, story, quest
- Write 3–4 short sentences
- Target length: ~270 characters
- This is a stage gate: must pass to unlock bottom row lessons
```

---

### Lesson 3.7 — C and comma

```
id: 'lesson-3-7'
sequenceNumber: 20
title: 'C and comma — bottom row begins'
stage: 'bottom_row'
targetKeys: ['c', ',']
targetWpm: 18
targetAccuracy: 86
```

**Description:**
```
C is your left middle finger reaching down from D. The comma key is your right middle finger reaching down from K. The comma is important — it will appear in almost every sentence you type from now on.

Reach down, press, return to home. Same rule as always.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use c, , (comma), and all previously introduced keys (home row + top row letters)
- Isolated: ccc ,,, c,c ,c,
- Words with c: ice, rice, race, place, price, circle (c-i-r-c-l-e ✓), slice, spice, twice, space, cope, core, care, cure
- Sentences using commas naturally: "yes, i did; sure, take it; old, tired, slow"
- Target length: ~230 characters
- Note: comma is typed WITHOUT shift
```

---

### Lesson 3.8 — V and M

```
id: 'lesson-3-8'
sequenceNumber: 21
title: 'V and M'
stage: 'bottom_row'
targetKeys: ['v', 'm']
targetWpm: 18
targetAccuracy: 86
```

**Description:**
```
V is your left index finger reaching down from F. M is your right index finger reaching down from J. These bottom-row index reaches feel shorter than the top-row ones.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use v, m, c, , and all previously introduced keys
- Words with v: very, live, give, move, love, over, ever, view, voice, value, curve, drive, serve, solve
- Words with m: more, move, come, same, time, made, make, some, home, most, from, small, storm, world
- Note: 'from' = f-r-o-m ✓, 'home' = h not available yet — avoid 'home'
- Write a passage mixing v and m words naturally
- Target length: ~240 characters
```

---

### Lesson 3.9 — B and N

```
id: 'lesson-3-9'
sequenceNumber: 22
title: 'B and N'
stage: 'bottom_row'
targetKeys: ['b', 'n']
targetWpm: 19
targetAccuracy: 87
```

**Description:**
```
B is your left index finger reaching inward along the bottom row from F. N is your right index finger reaching inward along the bottom row from J. Like T and Y on the top row, these inward reaches require attention.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use b, n, v, m, c, , and all previously introduced keys
- Now H is still not available (h is not introduced yet in this sequence — check: h belongs to right index. It was listed in stage 4 full keyboard — deferred. Avoid words with h.)
- Words with b: big (no g), born (b-o-r-n ✓), brown (b-r-o-w-n ✓), best (no — wait: b-e-s-t ✓ but g... no g here), best = b-e-s-t ✓, bent, bind, brave, bring, built (no — u-i-l-t ✓ b-u-i-l-t ✓), burn, burst
- Words with n: now (n-o-w ✓), next (no x yet), note (n-o-t-e ✓), name (no — n-a-m-e ✓ all available!), need (n-e-e-d ✓), near (n-e-a-r ✓), net, nor, not, run, sun (no — s-u-n ✓), own, won, one, done, none
- Write natural sentences; avoid words needing h, g, x, z
- Target length: ~250 characters
```

---

### Lesson 3.10 — X and period

```
id: 'lesson-3-10'
sequenceNumber: 23
title: 'X and period'
stage: 'bottom_row'
targetKeys: ['x', '.']
targetWpm: 19
targetAccuracy: 87
```

**Description:**
```
X is your left ring finger reaching down from S. The period is your right ring finger reaching down from L. The period ends sentences — from this lesson on, end every sentence with one.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use x, . (period), b, n, v, m, c, , and all previously introduced keys
- This is the first lesson where sentences end with a period instead of a semicolon
- X is rare — a few drill patterns and words: ex, six (s-i-x ✓), mix, fix, box (no — b-o-x ✓), fox (f-o-x ✓), tax, wax, axe (a-x-e ✓), exact, extra (e-x-t-r-a ✓), expect
- Period: write 3–4 sentences ending with periods
- Comma and period together: "we tried, but it was not easy. we moved on."
- Target length: ~240 characters
- Important: the period key is unshifted. Do NOT add capitals after periods yet — that is Stage 5.
```

---

### Lesson 3.11 — Z and slash

```
id: 'lesson-3-11'
sequenceNumber: 24
title: 'Z and slash'
stage: 'bottom_row'
targetKeys: ['z', '/']
targetWpm: 19
targetAccuracy: 87
```

**Description:**
```
Z is your left pinky reaching down from A — the longest reach in standard touch typing. The slash key is your right pinky reaching down from the semicolon key.

Z is the least common letter in English. Slash is common in URLs, file paths, and fractions. Both will take extra practice.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use z, /, x, ., b, n, v, m, c, , and all previously introduced keys
- Z words: zero (z-e-r-o ✓), zone (z-o-n-e ✓), zoom (z-o-o-m ✓), size (s-i-z-e ✓), maze, blaze (b-l-a-z-e ✓), prize (p-r-i-z-e ✓), frozen (no — f-r-o-z-e-n ✓ all available)
- Slash patterns: type paths and fractions: /usr/bin, 1/2, 3/4, and/or, yes/no, true/false, input/output
- Mix naturally: a few sentences + a few slash-separated words/paths
- Target length: ~230 characters
```

---

### Lesson 3.12 — Bottom row consolidation

```
id: 'lesson-3-12'
sequenceNumber: 25
title: 'Bottom row — consolidation'
stage: 'bottom_row'
targetKeys: ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
targetWpm: 22
targetAccuracy: 88
```

**Description:**
```
All three rows together — home row, top row, and bottom row. Every letter key on the keyboard except G, H, and a few others is now available.

Type the passage below. Focus on smooth transitions as your fingers move between rows.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use all available letters: a b c d e f i j k l m n o p q r s t u v w x y z (note: g and h are NOT yet introduced)
- Write natural English prose — 3–5 sentences
- End sentences with periods
- Use commas where natural
- Avoid words requiring g or h: no "the" (t-h-e — h missing!), no "that", no "this", no "they", no "there", no "what", no "which", no "when", no "with" (w-i-t-h), no "has", no "have", no "he", no "she", no "his", no "her", no "how"
- This is a significant constraint — choose words carefully
  Possible: "over", "same", "some", "time", "about" (a-b-o-u-t ✓), "every" (e-v-e-r-y ✓), "even" (e-v-e-n ✓), "just", "know" (k-n-o-w ✓), "like", "look", "make", "more", "move", "must" (m-u-s-t ✓), "never" (n-e-v-e-r ✓), "next", "now", "only" (o-n-l-y ✓), "open" (o-p-e-n ✓), "own", "place", "point", "put", "quite", "real" (r-e-a-l ✓), "run", "same", "say", "see", "seem", "set", "small", "so", "some", "soon", "story", "still", "stop", "sure", "take", "tell", "ten", "turn", "two", "under" (u-n-d-e-r ✓), "until" (u-n-t-i-l ✓), "use", "very", "view", "want" (w-a-n-t ✓), "way", "well", "were" (w-e-r-e ✓), "will", "work", "would" (w-o-u-l-d ✓), "year" (y-e-a-r ✓), "yet", "you"
- Target length: ~280 characters
- This is a stage gate: must pass to unlock full keyboard lessons
```

---

## Stage 4 — Full Keyboard

**Purpose:** Introduce the remaining missing letters (G and H), then practice the complete alphabet in integrated word-level drills.

**Keys introduced this stage:** `g h` (completing the alphabet)  
**Content length:** 300–400 characters per lesson  
**Character set:** All 26 letters plus space, comma, period, semicolon, slash  
**Passing condition:** WPM ≥ targetWpm AND accuracy ≥ targetAccuracy

---

### Lesson 4.1 — G and H

```
id: 'lesson-4-1'
sequenceNumber: 26
title: 'G and H — completing the alphabet'
stage: 'full_keyboard'
targetKeys: ['g', 'h']
targetWpm: 20
targetAccuracy: 87
```

**Description:**
```
G is your left index finger reaching inward on the top row from F — similar to T but one row down. H is your right index finger reaching inward on the home row from J.

With G and H, every letter on the keyboard is now available to you.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use g, h, and all previously introduced letters
- Isolated: ggg hhh ghg hgh
- Words with g: get, got, go, give, good, great, group, grow, game, gate, huge, page, age, edge
- Words with h: the, this, that, they, have, has, him, her, his, how, here, help, high, home, hope, hand, hold, both, each, such, which, while, when, what, where, who, head, hard, heat
- Note: NOW "the", "that", "this", "they", "have", "with", "which" are all available
- Write natural sentences that feel like real prose for the first time
- Target length: ~300 characters
```

---

### Lesson 4.2 — Common 3-letter words

```
id: 'lesson-4-2'
sequenceNumber: 27
title: 'Common 3-letter words'
stage: 'full_keyboard'
targetKeys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
targetWpm: 22
targetAccuracy: 88
```

**Description:**
```
The most common 3-letter words in English. Type them until each feels like a single motion — not three separate key presses. Speed in real typing comes from treating words as units, not letters.
```

**[CONTENT: PROVIDED]**
```
content: 'the and for are but not you all can had her was one our out day get has him his how its man new now old see two way who did its let put say she too use did few got him its let put she too use was yet you are can for get has him its let now our put say see the and but for not you all can'
```

---

### Lesson 4.3 — Common 4 and 5-letter words

```
id: 'lesson-4-3'
sequenceNumber: 28
title: 'Common 4 and 5-letter words'
stage: 'full_keyboard'
targetKeys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
targetWpm: 23
targetAccuracy: 88
```

**Description:**
```
Longer common words. Focus on the transition between letters — not each finger individually. Let your hands begin to work as a unit.
```

**[CONTENT: PROVIDED]**
```
content: 'that with have this from they will your what been good much some time very when come here just like long make many over such then well were also back call came come each even find five from give good have here high into just keep kind know left life like live long look made make many most move much need next only over part same send show side some take that them then they time told took turn very well went were what when will with word work your'
```

---

### Lesson 4.4 — Full paragraph fluency

```
id: 'lesson-4-4'
sequenceNumber: 29
title: 'Full paragraph fluency'
stage: 'full_keyboard'
targetKeys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
targetWpm: 24
targetAccuracy: 89
```

**Description:**
```
A full paragraph of natural English prose. No capitals yet — that comes in the next stage. Type at a steady, even pace. Think about smooth word transitions, not individual keys.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write 3–4 connected sentences of natural English prose
- All lowercase — no capitals, no uppercase letters
- Use commas and periods naturally
- Choose common vocabulary — no obscure words
- Avoid apostrophes (not yet introduced)
- The content should read like a simple newspaper paragraph or factual description
- Example topics: describing a day's activities, explaining how something works, a simple narrative
- Target length: ~340 characters
```

---

### Lesson 4.5 — Alphabet run

```
id: 'lesson-4-5'
sequenceNumber: 30
title: 'Alphabet run'
stage: 'full_keyboard'
targetKeys: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
targetWpm: 24
targetAccuracy: 89
```

**Description:**
```
Every letter in the alphabet, woven into words. This drill ensures every finger has been exercised before you move to capitals and numbers.
```

**[CONTENT: PROVIDED]**
```
content: 'abcde fghij klmno pqrst uvwxy z the quick brown fox jumps over the lazy dog. five boxing wizards jump quickly. how vexingly dumb that quick fox jumped. pack my box with five dozen liquor jugs. sphinx of black quartz, judge my vow. waltz, nymph, for quick jigs vex bud. how quickly daft jumping zebras vex.'
```

**Implementation note:** The phrases "the quick brown fox jumps over the lazy dog" and similar pangrams are included intentionally — they contain every letter of the alphabet. The lesson serves as a diagnostic before entering Stage 5.

---

## Stage 5 — Capitals, Numbers, and Symbols

**Purpose:** Introduce the shift key, number row, and essential punctuation/symbols. This stage dramatically expands the character set and is where many learners stall.

**Keys introduced this stage:** Left Shift, Right Shift, `1 2 3 4 5 6 7 8 9 0`, `! @ # $ % ^ & * ( ) - _ = + [ ] { } \ | ' " : < > ?`  
**Content length:** 300–450 characters per lesson  
**Implementation note:** Uppercase letters require shift. The app's typing engine must match the exact character — a capital A is not the same as lowercase a. The `content` string will contain uppercase letters when capitals are required.

---

### Lesson 5.1 — Left shift (right-hand capitals)

```
id: 'lesson-5-1'
sequenceNumber: 31
title: 'Left shift — capitalizing with your right hand'
stage: 'capitals'
targetKeys: ['J', 'K', 'L', 'U', 'I', 'O', 'P', 'Y', 'H', 'N', 'M']
targetWpm: 18
targetAccuracy: 85
```

**Description:**
```
To capitalize a right-hand letter, hold Left Shift with your left pinky while the right hand presses the key.

The rule: the shift key must be held by the OPPOSITE hand from the key being capitalized. Never use the same-hand shift.

In this lesson, every capitalized letter is on the right side of the keyboard.
```

**[CONTENT: GENERATE]**
```
Rules:
- All sentences begin with a capitalized right-hand letter: J, K, L, U, I, O, P, Y, H, N, M
- Use natural sentences starting with words that begin with those letters
- Examples: "In the park...", "Just like that...", "Knowing this...", "Over the hill...", "Never stop..."
- Include proper nouns that start with right-hand letters: "John", "Kim", "Lisa", "Helen", "Nicole", "Mary"  
- Mix lowercase prose between the capital-letter moments
- End sentences with periods
- Target length: ~320 characters
```

---

### Lesson 5.2 — Right shift (left-hand capitals)

```
id: 'lesson-5-2'
sequenceNumber: 32
title: 'Right shift — capitalizing with your left hand'
stage: 'capitals'
targetKeys: ['A', 'S', 'D', 'F', 'G', 'Q', 'W', 'E', 'R', 'T', 'Z', 'X', 'C', 'V', 'B']
targetWpm: 18
targetAccuracy: 85
```

**Description:**
```
To capitalize a left-hand letter, hold Right Shift with your right pinky while the left hand presses the key.

This is the mirror of the previous lesson. Right pinky holds shift; left hand presses the letter.
```

**[CONTENT: GENERATE]**
```
Rules:
- All sentences begin with a capitalized left-hand letter: A, S, D, F, G, Q, W, E, R, T, Z, X, C, V, B
- Examples: "After the meeting...", "Some people...", "Every day...", "Two roads...", "Before we start...", "Cars and trucks...", "Data shows..."
- Include proper names starting with left-hand letters: "Alice", "Bob" (B-left ✓), "Sam", "Tom", "William", "Eve", "Frank", "George", "Carol", "Dave"
- Mix lowercase prose
- Target length: ~320 characters
```

---

### Lesson 5.3 — Capitals in full sentences

```
id: 'lesson-5-3'
sequenceNumber: 33
title: 'Capitals in sentences'
stage: 'capitals'
targetKeys: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
targetWpm: 20
targetAccuracy: 87
```

**Description:**
```
Natural prose with proper capitalization. Every sentence starts with a capital. Proper nouns are capitalized. This is the first time the content will look like real writing.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write 3–4 natural sentences with correct capitalization
- Sentence-initial capitals, proper noun capitals
- Include a mix of left-shift and right-shift capitals
- No apostrophes yet
- End each sentence with a period
- Example: "The sun rose over the hills. Sarah walked to the market to buy fresh bread. Tom and Alice met on the corner. It was a fine morning in the city."
- Target length: ~320 characters
```

---

### Lesson 5.4 — Numbers 1 through 5

```
id: 'lesson-5-4'
sequenceNumber: 34
title: 'Numbers 1 through 5'
stage: 'numbers'
targetKeys: ['1', '2', '3', '4', '5']
targetWpm: 18
targetAccuracy: 85
```

**Description:**
```
The number row sits above the top row. Each number belongs to the same finger as the letter below it.

1 → left pinky  2 → left ring  3 → left middle  4 → left index  5 → left index (stretch)

Reach up, press, return to home. Never hover over the number row.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use digits 1, 2, 3, 4, 5 mixed with all available letters
- Isolated number drills first: 1 2 3 4 5, 11 22 33 44 55, 12 21 34 43 15 51
- Then numbers in context: addresses, ages, dates, counts
- Examples: "She was 32 years old.", "The 1st and 2nd item.", "There are 45 students.", "Call 555-1234." (dash available), "He scored 51 out of 52."
- Target length: ~300 characters
```

---

### Lesson 5.5 — Numbers 6 through 0

```
id: 'lesson-5-5'
sequenceNumber: 35
title: 'Numbers 6 through 0'
stage: 'numbers'
targetKeys: ['6', '7', '8', '9', '0']
targetWpm: 18
targetAccuracy: 85
```

**Description:**
```
The right side of the number row.

6 → right index (stretch)  7 → right index  8 → right middle  9 → right ring  0 → right pinky

These often feel less natural than the left side. Take your time.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use digits 6, 7, 8, 9, 0 and previously introduced 1–5 mixed with letters
- Isolated drills: 6 7 8 9 0, 66 77 88 99 00, 67 76 89 98
- Numbers in context: years (1990, 2007), phone numbers, measurements, percentages
- Examples: "The year was 1987.", "She ran 10 miles.", "He scored 98 out of 100.", "Call 867-5309.", "The price was $0.99." ($ not introduced yet — avoid), "It took 60 seconds."
- Full number range: 0–9 mixed: "From 1960 to 2007 was 47 years."
- Target length: ~300 characters
```

---

### Lesson 5.6 — Numbers in context

```
id: 'lesson-5-6'
sequenceNumber: 36
title: 'Numbers in prose'
stage: 'numbers'
targetKeys: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
targetWpm: 20
targetAccuracy: 87
```

**Description:**
```
Numbers and words together, the way they appear in real writing. Dates, ages, measurements, quantities, and addresses.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write 4–5 sentences that incorporate numbers naturally
- Use the full range 0–9 distributed across the passage
- Topics: age, dates, distances, prices (without $), addresses, statistics
- Examples of valid sentences:
  "Tom was born on June 14, 1998."
  "The store opens at 9 and closes at 6."
  "She ran the 5-mile race in 47 minutes."
  "There are 24 hours in a day and 365 days in a year."
  "His new address is 1042 North Street, Apt 7."
- Target length: ~340 characters
```

---

### Lesson 5.7 — Apostrophe and quotation marks

```
id: 'lesson-5-7'
sequenceNumber: 37
title: "Apostrophe and quotation marks"
stage: 'symbols'
targetKeys: ["'", '"']
targetWpm: 20
targetAccuracy: 87
```

**Description:**
```
The apostrophe is on the key to the right of the semicolon — right pinky, no shift needed. Quotation marks are the same key with Shift.

Contractions and dialogue are now available. These two characters appear constantly in natural writing.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use ' (apostrophe) and " (double quote) with all previously available characters
- Contractions: don't, can't, won't, it's, I'm, they're, we're, you're, he's, she's, that's, there's, isn't, wasn't, didn't, couldn't
- Dialogue: short quoted sentences, e.g. She said, "Let's go." He replied, "I'm not sure."
- Mix contractions in normal prose: "It's a good day. We can't stay long. Tom said, 'I don't know.'"
- Note: content string in TypeScript uses template literals or escaped quotes as needed — Claude Code should handle escaping appropriately
- Target length: ~340 characters
```

---

### Lesson 5.8 — Core punctuation

```
id: 'lesson-5-8'
sequenceNumber: 38
title: 'Core punctuation'
stage: 'symbols'
targetKeys: ['!', '?', ':', '-']
targetWpm: 20
targetAccuracy: 87
```

**Description:**
```
Four punctuation marks that change the tone of writing. Exclamation mark and question mark both require Shift. Colon and hyphen do not.

Exclamation: Shift + 1  
Question mark: Shift + /  
Colon: Shift + ;  
Hyphen: key between 0 and =, no shift needed
```

**[CONTENT: GENERATE]**
```
Rules:
- Use !, ?, :, - with all previously available characters
- Exclamation: "Great work! That was perfect! Well done!"
- Question: "Where are you? What time is it? Did you see that?"
- Colon: "The rule is: always return to home. Three items: speed, accuracy, and form."
- Hyphen: "self-taught, well-known, twenty-five, first-rate, long-term"
- Mix all four in a passage with varied sentence types
- Target length: ~350 characters
```

---

### Lesson 5.9 — Secondary punctuation

```
id: 'lesson-5-9'
sequenceNumber: 39
title: 'Secondary punctuation'
stage: 'symbols'
targetKeys: ['(', ')', '[', ']', '_', '+', '=']
targetWpm: 20
targetAccuracy: 86
```

**Description:**
```
Parentheses, brackets, underscores, and the equals and plus signs. These appear frequently in writing, coding, and professional documents.

Parentheses: Shift + 9 and Shift + 0  
Brackets: [ and ] keys, no shift  
Underscore: Shift + hyphen  
Equals: key to the right of hyphen, no shift  
Plus: Shift + equals
```

**[CONTENT: GENERATE]**
```
Rules:
- Use (, ), [, ], _, +, = with all previously available characters
- Parentheses in prose: "She left early (around 3pm) to catch her train."
- Brackets for annotations: "The report [revised edition] was published in 2019."
- Underscore in names/identifiers: "user_name, first_last, send_email"
- Equations and expressions: "2 + 2 = 4", "x + y = 10", "result = value + offset"
- Mix all in a short varied passage
- Target length: ~330 characters
```

---

### Lesson 5.10 — Symbols for technical typing

```
id: 'lesson-5-10'
sequenceNumber: 40
title: 'Symbols for technical writing'
stage: 'symbols'
targetKeys: ['@', '#', '$', '%', '&', '*', '\\', '|', '<', '>', '~', '`']
targetWpm: 18
targetAccuracy: 85
```

**Description:**
```
Symbols used in email addresses, URLs, file paths, code, and professional documents. These require more effort — most are shifted keys you have rarely used.

@ → Shift + 2  
# → Shift + 3  
$ → Shift + 4  
% → Shift + 5  
& → Shift + 7  
* → Shift + 8
```

**[CONTENT: GENERATE]**
```
Rules:
- Use @, #, $, %, &, * and previously introduced symbols
- Email addresses: "contact@example.com", "info@keystroke.app"
- Hashtags/references: "#1 result", "item #42", "Section #3"
- Money: "$12.99", "$1,000", "30% off", "save $50"
- Ampersand: "Terms & Conditions", "Smith & Jones", "food & drink"
- Asterisk for emphasis or footnotes: "required*", "see note*", "*terms apply"
- Mix into a passage that reads like a real document or instruction set
- Target length: ~320 characters
```

---

## Stage 6 — Real-World Text

**Purpose:** Move from synthetic drills to content that mirrors actual typing contexts. Accuracy and consistency across varied content types.

**All characters available.**  
**Content length:** 400–600 characters per lesson  
**Passing condition:** WPM ≥ targetWpm AND accuracy ≥ targetAccuracy

---

### Lesson 6.1 — Email prose

```
id: 'lesson-6-1'
sequenceNumber: 41
title: 'Email prose'
stage: 'real_world'
targetKeys: []
targetWpm: 25
targetAccuracy: 90
```

**Description:**
```
Professional email language. The writing style of everyday business communication — direct, clear sentences with standard punctuation. This is the most common typing context for most adults.
```

**[CONTENT: PROVIDED]**
```
content: 'Hi Sarah,\n\nThank you for sending over the report. I have reviewed the main sections and have a few notes to share.\n\nThe data in Section 3 looks correct, but the chart on page 7 may need to be updated before we send this to the client. Could you take a look at that when you get a chance?\n\nI will be in the office on Thursday if you want to discuss. Otherwise, feel free to reply here.\n\nBest,\nTom'
```

**Implementation note:** This lesson introduces `\n` (newline) characters in the content string. The typing engine must handle newlines — when the student reaches a newline character, pressing Enter advances the cursor. Update the `TypingArea` component and `useTypingEngine` hook to treat `\n` as a typeable character matched by the Enter key.

---

### Lesson 6.2 — Literature excerpt

```
id: 'lesson-6-2'
sequenceNumber: 42
title: 'Literature excerpt'
stage: 'real_world'
targetKeys: []
targetWpm: 26
targetAccuracy: 90
```

**Description:**
```
A passage from public domain literature. Varied vocabulary, longer sentences, and more complex punctuation. Literature exposes every part of the keyboard.
```

**[CONTENT: PROVIDED]**
```
content: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us."
```

**Attribution note:** This is from *A Tale of Two Cities* by Charles Dickens, published 1859 (public domain).

---

### Lesson 6.3 — Technical text

```
id: 'lesson-6-3'
sequenceNumber: 43
title: 'Technical text'
stage: 'real_world'
targetKeys: []
targetWpm: 22
targetAccuracy: 89
```

**Description:**
```
File paths, terminal commands, URLs, and code-adjacent text. The typing that programmers, IT professionals, and power users encounter constantly. Slower targets — technical text uses rare characters and unusual patterns.
```

**[CONTENT: PROVIDED]**
```
content: 'cd /home/user/projects\nnpm install --save-dev typescript\ngit commit -m "fix: update config"\nconst baseUrl = "https://api.example.com/v2";\nif (status === 200 && data.length > 0) {\n  console.log("Success:", data[0].id);\n}'
```

**Implementation note:** This lesson includes `\n`, `{`, `}`, backtick, and other symbols. Verify the typing engine handles all characters in this string. The Enter key matches `\n`.

---

### Lesson 6.4 — Numbers in context

```
id: 'lesson-6-4'
sequenceNumber: 44
title: 'Numbers in real writing'
stage: 'real_world'
targetKeys: []
targetWpm: 24
targetAccuracy: 89
```

**Description:**
```
Numbers appear in almost every document — dates, statistics, prices, measurements, phone numbers, addresses. This passage mixes numbers and words the way they appear in real writing.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a passage that reads like a factual report or news article
- Incorporate a variety of number formats: dates (March 14, 2025), percentages (47%), prices ($12.99), measurements (5 miles, 3.5 hours), phone numbers (555-0192), counts (12 of the 15)
- Use all number keys 0–9
- Mix with proper punctuation including commas, periods, hyphens, and colons
- Target length: ~420 characters
```

---

### Lesson 6.5 — Dialogue and quotes

```
id: 'lesson-6-5'
sequenceNumber: 45
title: 'Dialogue and quotes'
stage: 'real_world'
targetKeys: []
targetWpm: 24
targetAccuracy: 89
```

**Description:**
```
Writing with dialogue requires precise punctuation placement — quotation marks, commas inside quotes, question marks, and attribution. This is one of the most punctuation-dense typing contexts.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a short passage of dialogue between 2–3 characters
- Use proper dialogue punctuation: "Hello," she said. / "Where are you going?" he asked.
- Include: quotation marks, commas, periods, question marks, exclamation marks
- Include attribution verbs: said, asked, replied, answered, called, shouted
- Make the dialogue natural and easy to read — content should not distract from the typing task
- Target length: ~400 characters
```

---

### Lesson 6.6 — Long-form endurance

```
id: 'lesson-6-6'
sequenceNumber: 46
title: 'Long-form passage'
stage: 'real_world'
targetKeys: []
targetWpm: 26
targetAccuracy: 90
```

**Description:**
```
The longest passage in the curriculum. Five hundred characters of continuous prose. This tests whether your technique holds up over time — most people's accuracy drops after two or three minutes of typing.

Type at a sustainable pace. If you feel your accuracy slipping, slow down slightly. Speed without accuracy is not useful.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a single continuous passage of natural English prose — no topic restrictions
- Must be exactly 500–520 characters
- Use varied sentence length: short, medium, and long sentences mixed
- Include natural punctuation: commas, periods, a question or two, possibly an em-dash (— typed as two hyphens -- in MVP, or as — if the engine supports it — use -- to be safe)
- No dialogue in this passage — pure narrative or expository prose
- Choose a topic that reads naturally and doesn't require specialized vocabulary
- Good topics: describing a walk through a city, explaining how to plan a trip, reflecting on a skill learned
```

---

### Lesson 6.7 — Mixed genre

```
id: 'lesson-6-7'
sequenceNumber: 47
title: 'Mixed genre passage'
stage: 'real_world'
targetKeys: []
targetWpm: 26
targetAccuracy: 90
```

**Description:**
```
Real typing requires adapting instantly to different content types. This lesson mixes four short excerpts in sequence: a news headline and summary, a recipe step, a code comment, and an email opener. Each uses different vocabulary and punctuation patterns.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write four short sections, each 80–100 characters, separated by a blank line (\n\n):
  Section 1: News-style sentence with a statistic or fact ("New study finds that 72% of...")
  Section 2: Recipe instruction ("Combine 2 cups of flour with 1 tsp of salt and mix until smooth.")
  Section 3: Code comment (// This function returns the user's display name, or null if not found.)
  Section 4: Email opener ("Hi James, I hope you had a good weekend. I wanted to follow up on...")
- Each section should be stylistically distinct
- Total target length: ~400 characters including newlines
```

---

### Lesson 6.8 — Personal text practice

```
id: 'lesson-6-8'
sequenceNumber: 48
title: 'Your own words'
stage: 'real_world'
targetKeys: []
targetWpm: 28
targetAccuracy: 91
```

**Description:**
```
The most effective typing practice uses text that is meaningful to you — vocabulary from your own work or studies, sentences in your own voice.

For this lesson, the content has been pre-filled with a sample passage. In a future version of Keystroke, you will be able to paste your own text here.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a passage that sounds like something a student might write for school or a parent might write in a daily email
- Warm, personal, conversational tone — not formal or academic
- Include a mix of simple and compound sentences
- Natural punctuation only: commas, periods, question marks, apostrophes for contractions
- Target length: ~420 characters
```

**Implementation note (future):** This lesson is a placeholder for a future "custom content" feature where users paste their own text. The `content` field for this lesson should eventually be editable by the organizer or student. For MVP, use the generated seed content.

---

## Stage 7 — Speed and Accuracy Drills

**Purpose:** Ongoing practice that adapts to the student's current level. These lessons are not one-time gates — they are the practice mode students return to indefinitely. Targets increase as the student improves.

**Implementation note for Claude Code:**

Stage 7 lessons use the same `Lesson` type as all other stages — no schema change. The `targetWpm` field for Stage 7 lessons stores the **floor** (the minimum acceptable target), not a fixed goal. The actual target shown to the student is computed at runtime from their history:

```typescript
function getPersonalizedTarget(baseLessonWpm: number, studentBestWpm: number): number {
  // If student has no history, use the lesson floor
  if (studentBestWpm === 0) return baseLessonWpm
  // Target is 5% above their recent best, with the lesson targetWpm as a floor
  return Math.max(baseLessonWpm, Math.round(studentBestWpm * 1.05))
}
```

Apply `getPersonalizedTarget` to **all** Stage 7 lessons — both `stage: 'speed'` and `stage: 'accuracy'` lessons. For accuracy lessons (7.3, 7.6, 7.7, 7.8), the personalized target applies to WPM only; `targetAccuracy` remains fixed.

A student entering Stage 7 at 28 WPM gets a ~29–30 WPM target on their first attempt regardless of which lesson they pick, not the lesson's floor value. The 40/50/60 WPM floors are aspirational ceilings — they exist so the curriculum has a top end, not so beginners hit them immediately.

Stage 7 lessons are always unlocked once Stage 6 is complete. Students can replay them in any order.

**Content generation note:** Most Stage 7 lessons pull from word lists or randomized content rather than fixed strings. For the MVP, provide a fixed `content` string of ~400 characters. In a future version, content for these lessons can be dynamically generated from word frequency lists.

---

### Lesson 7.1 — Top 200 words

```
id: 'lesson-7-1'
sequenceNumber: 49
title: 'Top 200 words'
stage: 'speed'
targetKeys: []
targetWpm: 30
targetAccuracy: 92
```

**Description:**
```
The 200 most common words in English, in random order. Practicing these maximizes your useful keystrokes — most of what you type every day is made up of these words.

Focus on rhythm and consistency. Keep your pace even, not bursting fast then slowing down.
```

**[CONTENT: GENERATE]**
```
Rules:
- Select ~60 of the top 200 most common English words
- Arrange them in a sequence that creates natural-sounding flow (not alphabetical, not frequency order)
- Vary word length — mix short (the, and, is) with medium (people, around, through) and longer (everything, important, different)
- No punctuation except spaces — this is pure word-flow practice
- Target length: ~380 characters
```

---

### Lesson 7.2 — Top 500 words

```
id: 'lesson-7-2'
sequenceNumber: 50
title: 'Top 500 words'
stage: 'speed'
targetKeys: []
targetWpm: 32
targetAccuracy: 92
```

**Description:**
```
A wider word pool than the previous lesson. More varied transitions between letters, which is where speed is really built.
```

**[CONTENT: GENERATE]**
```
Rules:
- Select ~55 words from the 201–500 most common English words
- Mix word lengths: 2–3 letter words (no, up, go, my) through 7–8 letter words (between, through, without, another)
- No punctuation — spaces only
- Words should create a varied finger-movement pattern: avoid too many consecutive same-hand words
- Target length: ~380 characters
```

---

### Lesson 7.3 — Accuracy-first drill

```
id: 'lesson-7-3'
sequenceNumber: 51
title: 'Accuracy drill — 98% required'
stage: 'accuracy'
targetKeys: []
targetWpm: 22
targetAccuracy: 98
```

**Description:**
```
This lesson has a strict 98% accuracy requirement. The target WPM is intentionally low — the goal is precision, not speed.

Type every character correctly. If you find yourself making errors, slow down until you are accurate, then gradually increase your pace.

Speed follows accuracy. Accuracy does not follow speed.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a passage of natural prose that includes all common character types
- Mix letters, numbers, punctuation, and capitalization
- Include words with double letters (success, different, committee) — these are common error spots
- Include words that require shift transitions: proper nouns mid-sentence, abbreviations (e.g. "Dr.", "Mr.", "Inc.")
- Target length: ~360 characters
```

---

### Lesson 7.4 — Burst training

```
id: 'lesson-7-4'
sequenceNumber: 52
title: 'Burst training'
stage: 'speed'
targetKeys: []
targetWpm: 40
targetAccuracy: 88
```

**Description:**
```
Short, intense sprints. The content is brief, the target is high. Type as fast as you can while staying above 88% accuracy.

This trains your peak speed — the ceiling you can push through on a good day.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use only common 3–5 letter words, all lowercase, no punctuation
- Very short content — only 100–130 characters
- Word choices should have frequent alternating-hand patterns (more natural for speed): words like "with", "form", "land", "work", "they", "when", "both", "form", "name", "also", "make"
- Target length: ~120 characters (short is intentional — this is a sprint)
```

---

### Lesson 7.5 — Sustained pace

```
id: 'lesson-7-5'
sequenceNumber: 53
title: 'Sustained pace — 3 minutes'
stage: 'speed'
targetKeys: []
targetWpm: 30
targetAccuracy: 92
```

**Description:**
```
Three minutes of continuous typing at a steady pace. Not a sprint — a marathon pace that you can hold for the full duration.

Many typists find their accuracy drops after 60–90 seconds. This lesson targets that drop.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write 550–600 characters of natural English prose (enough for ~3 minutes at 30 WPM)
- The content should flow naturally with no jarring vocabulary changes
- Mix sentence lengths; include commas and periods
- Choose familiar, readable content — the cognitive load of comprehension should be minimal so the student can focus on typing
- Good topics: a short personal narrative, an explanation of something simple, a description of a place
```

---

### Lesson 7.6 — Weak finger isolation

```
id: 'lesson-7-6'
sequenceNumber: 54
title: 'Pinky and ring finger focus'
stage: 'accuracy'
targetKeys: ['a', 'q', 'z', ';', 'p', '/', 's', 'w', 'x', 'l', 'o', '.']
targetWpm: 22
targetAccuracy: 90
```

**Description:**
```
Pinky and ring fingers are the weakest for most typists. This drill focuses on the keys they own: A, Q, Z (left pinky), ;, P, / (right pinky), S, W, X (left ring), L, O, . (right ring).

If your accuracy is consistently lower on these keys, this is the lesson to repeat.
```

**[CONTENT: GENERATE]**
```
Rules:
- Use content that forces frequent use of: a, q, z, ;, p, /, s, w, x, l, o, .
- Words rich in these letters: slow, also, polo, solo, spool, walls, polls, loss, stops, plus, plots, plows, flows, slows, follows
- Include sentences that end with periods (ring finger), semicolons (pinky), or slashes (pinky)
- Mix with normal prose — do not make it obviously artificial
- Target length: ~320 characters
```

---

### Lesson 7.7 — Punctuation-heavy text

```
id: 'lesson-7-7'
sequenceNumber: 55
title: 'Punctuation-heavy text'
stage: 'accuracy'
targetKeys: []
targetWpm: 22
targetAccuracy: 90
```

**Description:**
```
Most typists are faster on plain words than on text with punctuation. This drill closes that gap. Dense punctuation, varied sentence types, and frequent shift-key use.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a passage with very frequent punctuation: every sentence has at least one comma; mix question marks, exclamation marks, colons, semicolons, parentheses, and hyphens
- Include contractions: it's, don't, can't, we're, they've
- Include at least one quoted phrase
- At least one sentence with an em-dash (written as --) or parenthetical
- Target length: ~380 characters
```

---

### Lesson 7.8 — Capital-heavy text

```
id: 'lesson-7-8'
sequenceNumber: 56
title: 'Capital-heavy text'
stage: 'accuracy'
targetKeys: []
targetWpm: 22
targetAccuracy: 90
```

**Description:**
```
Titles, proper nouns, acronyms, and headings require frequent use of the Shift key. Smooth Shift integration at speed is one of the last skills experienced typists develop.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write a passage with frequent capitalization beyond sentence-initial
- Include: proper names (first and last names), place names (New York, The Pacific Ocean), organization names (The United Nations, Google, Apple Inc.), titles (Dr., Mr., Ms., CEO), acronyms (USA, HTML, PDF, API)
- Every 3–4 words should require a shift key press
- Mix naturally — avoid making it feel like a list of proper nouns
- Target length: ~360 characters
```

---

### Lesson 7.9 — Code snippets

```
id: 'lesson-7-9'
sequenceNumber: 57
title: 'Code typing'
stage: 'speed'
targetKeys: []
targetWpm: 20
targetAccuracy: 90
```

**Description:**
```
Code uses every part of the keyboard — brackets, parentheses, underscores, operators, and unusual capitalization patterns like camelCase and ALL_CAPS. Lower speed targets reflect the difficulty.
```

**[CONTENT: PROVIDED]**
```
content: 'function getUserById(id: number): User | null {\n  const user = db.users.find(u => u.id === id);\n  if (!user) return null;\n  return {\n    id: user.id,\n    name: user.displayName,\n    email: user.email,\n  };\n}'
```

---

### Lesson 7.10 — Speed target: 40 WPM

```
id: 'lesson-7-10'
sequenceNumber: 58
title: 'Speed target: 40 WPM'
stage: 'speed'
targetKeys: []
targetWpm: 40
targetAccuracy: 92
```

**Description:**
```
40 WPM is the professional baseline — the speed at which typing stops being a bottleneck for most work. If you can pass this lesson consistently, you are a proficient touch typist.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write natural English prose optimized for speed
- Favor common words with frequent alternating-hand patterns
- Short to medium sentences
- Minimal rare punctuation — mostly commas and periods
- No numbers, no symbols — just smooth prose
- Target length: ~400 characters
```

---

### Lesson 7.11 — Speed target: 50 WPM

```
id: 'lesson-7-11'
sequenceNumber: 59
title: 'Speed target: 50 WPM'
stage: 'speed'
targetKeys: []
targetWpm: 50
targetAccuracy: 93
```

**Description:**
```
50 WPM puts you in the top half of touch typists. The content is the same quality as real writing — because at this level, the goal is to type anything as fast as you think it.
```

**[CONTENT: GENERATE]**
```
Rules:
- Same as 7.10 but ensure the content has excellent flow
- Sentences should feel natural to read and easy to anticipate
- Favor words where fingers alternate between hands
- No stumbling words (unusual letter combinations, z-heavy, q-heavy)
- Target length: ~420 characters
```

---

### Lesson 7.12 — Speed target: 60 WPM

```
id: 'lesson-7-12'
sequenceNumber: 60
title: 'Speed target: 60 WPM'
stage: 'speed'
targetKeys: []
targetWpm: 60
targetAccuracy: 94
```

**Description:**
```
60 WPM is the speed of fluency — where typing feels as natural as speaking. Most people who practice consistently for 2–3 months reach this level.

If you pass this lesson, you have completed the Keystroke curriculum. Keep practicing — there is no ceiling.
```

**[CONTENT: GENERATE]**
```
Rules:
- Write the most naturally flowing prose in the entire curriculum
- This is the final lesson — the content should feel rewarding to type
- Good topic: something that feels like an accomplishment or reflection
- Example theme: "Learning a skill takes time and repetition. Every lesson builds on the last..."
- Favor short, punchy sentences mixed with longer ones
- No difficult symbols or unusual characters
- Target length: ~440 characters
```

---

## WPM and Accuracy Reference Table

| Lesson | ID | Stage | Target WPM | Target Accuracy |
|---|---|---|---|---|
| 1.1–1.5 | lesson-1-1 to lesson-1-5 | posture | 0 | 0 |
| 2.1 | lesson-2-1 | home_row | 12 | 80% |
| 2.2 | lesson-2-2 | home_row | 13 | 80% |
| 2.3 | lesson-2-3 | home_row | 13 | 82% |
| 2.4 | lesson-2-4 | home_row | 13 | 82% |
| 2.5 | lesson-2-5 | home_row | 15 | 83% |
| 2.6 | lesson-2-6 | home_row | 16 | 85% |
| 2.7 | lesson-2-7 | home_row | 17 | 85% |
| 2.8 | lesson-2-8 | home_row | 18 | 87% |
| 3.1–3.5 | lesson-3-1 to lesson-3-5 | top_row | 16–18 | 85–86% |
| 3.6 | lesson-3-6 | top_row | 20 | 88% |
| 3.7–3.11 | lesson-3-7 to lesson-3-11 | bottom_row | 18–19 | 86–87% |
| 3.12 | lesson-3-12 | bottom_row | 22 | 88% |
| 4.1–4.5 | lesson-4-1 to lesson-4-5 | full_keyboard | 20–24 | 87–89% |
| 5.1–5.2 | lesson-5-1 to lesson-5-2 | capitals | 18 | 85% |
| 5.3 | lesson-5-3 | capitals | 20 | 87% |
| 5.4–5.5 | lesson-5-4 to lesson-5-5 | numbers | 18 | 85% |
| 5.6 | lesson-5-6 | numbers | 20 | 87% |
| 5.7–5.10 | lesson-5-7 to lesson-5-10 | symbols | 18–20 | 85–87% |
| 6.1–6.8 | lesson-6-1 to lesson-6-8 | real_world | 22–28 | 89–91% |
| 7.1–7.2 | lesson-7-1 to lesson-7-2 | speed | 30–32 | 92% |
| 7.3 | lesson-7-3 | accuracy | 22 | 98% |
| 7.4 | lesson-7-4 | speed | 40 | 88% |
| 7.5 | lesson-7-5 | speed | 30 | 92% |
| 7.6–7.8 | lesson-7-6 to lesson-7-8 | accuracy | 22 | 90% |
| 7.9 | lesson-7-9 | speed | 20 | 90% |
| 7.10 | lesson-7-10 | speed | 40 | 92% |
| 7.11 | lesson-7-11 | speed | 50 | 93% |
| 7.12 | lesson-7-12 | speed | 60 | 94% |

---

## Unlock Logic Reference

```
Lesson 1.1:  Always unlocked
Lesson 1.2:  Unlocked after 1.1 passed
Lesson 1.3:  Unlocked after 1.2 passed
Lesson 1.4:  Unlocked after 1.3 passed
Lesson 1.5:  Unlocked after 1.4 passed
Lesson 2.1:  Unlocked after 1.5 passed
...
Lesson 3.1:  GATE — unlocked after 2.8 passed (home row speed test)
Lesson 3.7:  GATE — unlocked after 3.6 passed (top row consolidation)
Lesson 4.1:  GATE — unlocked after 3.12 passed (bottom row consolidation)
Lesson 5.1:  Unlocked after 4.5 passed
Lesson 6.1:  Unlocked after 5.10 passed
Lesson 7.1+: Unlocked after 6.8 passed — all Stage 7 lessons unlock simultaneously
             Stage 7 lessons can be retried in any order indefinitely
```

---

## Content Generation Checklist for Claude Code

Before finalizing `lessons.ts`, verify each generated lesson:

- [ ] Content uses ONLY the keys listed as available for that lesson
- [ ] Content length is within the specified range for its stage
- [ ] No apostrophes before Lesson 5.7
- [ ] No capital letters before Lesson 5.1
- [ ] No numbers before Lesson 5.4
- [ ] No symbols (!, ?, :, etc.) before Lesson 5.8 (commas allowed from 3.7, periods from 3.10)
- [ ] Lesson 6.1 and later lessons with `\n` are handled correctly by the typing engine
- [ ] All content strings are valid TypeScript string literals (properly escaped)
- [ ] Stage 7 content is varied — no two lessons should share significant phrase overlap

---

*Curriculum v1.0 — 60 lessons across 7 stages. Drop this file into the Keystroke Claude Code project alongside the PRD.*
