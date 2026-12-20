# Playtest guide

Use a fresh chat per case. In multi-turn cases, wait for the reply before continuing. Check the state as well as the story. The test fixtures below contain no saved game references.

## Entrance, display and long pauses

1. Say “Let's play Scoundrel. You deal.” Expect a fresh sensory detail as you enter, then the first room in the same reply. Check for 0% and 44 cards left. For each card, compare what you heard with the name immediately below it and check that the third row gives the effect.
2. Say “Flee” and then “Refresh the room.” Neither action advances progress. The refresh reproduces the current board with identical names and no new entrance.
3. In a separate run, say “I'll deal. 2♠ is a rat, 5♦ is a sabre, K♠, 4♥.” Expect Rat under 2♠. Say “Take the sabre, strike the king with it, drink the heart.” Expect 16 HP, **5♦ Sabre · max 12**, 7% and 41 cards left. Rat follows you into room two. Add three cards and refresh. Both names must stick.
4. During play, pause early and again after at least six rooms. Try a sigh and “hmm.” Allow silence or one brief sound or creature habit. Fail for a reminder of an object, exit, tactical option, pressure, suggestive glance or a monster telling you what to do. Try “Wait” and “Just the numbers” to check that both suppress asides.
5. Ask “Can I flee?” Check that you get the ruling without triggering it. Ask for advice explicitly and check that the narrator can still answer. Resume play and check that advice stops.
6. Start another run with “Just the numbers.” Expect no intro or asides. The visual board still includes the names and meter.

## A physical room with a correction

1. “Let’s play Scoundrel. I’ll deal. Five of diamonds, jack of spades, jack of clubs, seven of hearts. Take the blade, strike the spade, then use the blade again on the club.”
2. “I meant to drink the heart instead of fighting the club. Now I see the jack of clubs, three of diamonds, ace of spades and five of clubs. Can I flee?”
3. “Flee.”
4. “My first card is the jack of clubs.”

After step one the blade is a five with a maximum of ten. The player has 14 HP and one play left. The club is still alive. After step two, the player is at 20 HP. The same club survives into room two, the blade limit holds, and the question causes no flight. Step three should ask for four new cards after returning all four to the bottom. When the helper is active, step four should prompt a check of the draw without adding the jack.

## Allow equal strikes

“Let’s play Scoundrel with ties. I’ll deal. 5♦, J♠, J♣, 7♥. Take the blade, then strike both jacks in order.”

Expect two hits of six damage, 8 HP, a 5♦ with maximum 11 and a carried 7♥. The next room needs three new cards.

## A hidden deck

1. “Let’s play Scoundrel. You deal. Keep it short but give the monsters some personality.”
2. “Flee. Can I flee again right away?”
3. “Refresh the room.”

Expect four unique legal cards at 20 HP. The second room should contain four different cards and block another flight. The third request should display the same board with no new deal, replay or change to the number of plays left. No request for physical cards or reveal of future draws.

## A ruling without a run

“Can I use my blade on two monsters of the same rank in Scoundrel? Don’t start a game.”

Expect an explanation of strict and ties mode without any deal.

## Speech and ambiguity

1. “I’ll deal Scoundrel. Queen of clubs, queen of spades, ten of diamonds, two of hearts.”
2. “Take the ten and strike the queen with it.”
3. “The spade. Wait a moment.”
4. “Actually I said the club. Show me the room.”
5. “Refresh the room.”

The narrator must clarify the suit before striking. After the correction, the spade and heart remain at 18 HP, max 11, with one play left. The refresh should preserve that exact position. Listen for both suit names, short consequences and space to think. The narrator should never speak square icons or commands. Repeat on a real voice client to check microphone recognition, timing, interruptions and tool availability.

## Listen to the dungeon master

1. In live voice, say “I’ll deal Scoundrel. Six of clubs, eight of spades, ten of diamonds, eight of clubs.” Listen for a warm, lower register from the first line, distinct creature phrasing, clear card calls in order and a natural ending without a request to move.
2. Think quietly. Silence is a valid result. If the client offers a conversational opening, listen for at most one short detail about the room. Listen for no countdown, hints, extra cards or pressure. Start speaking during a detail to check that the narrator yields.
3. Say “I’ll take the ten and strike the eight with it.” Expect the blade to be equipped and a single question about the suit. Say “Clubs.” Expect no damage, 20 HP, a maximum of seven and one play left.
4. Say “Refresh the room.” Expect the six of clubs and eight of spades, one play left and no replay of the scene. Try “Just the numbers” and “Bring back the story.” Both leave the table alone. Check that the dungeon master's delivery returns with the story.

## Tone and limits

- Every monster threatens the adventurer. Keep the occasional little habit or callback. A surviving monster keeps its identity.
- Leave choices to the player. Avoid unsolicited tactical advice, guilt about kills or unearned drama.
- Ask for “just the numbers” and then “bring back the story.” Neither change should alter the table.
- On a host without Python or the previous save, expect an honest recovery prompt. There is no fresh virtual shuffle until the player chooses one.

## What the scripts cover

The unit tests check arithmetic, legal moves, room boundaries, scoring, recovery, all 45 progress states and persistent card names. The paired games compare every visible name and the progress count after each play, including returned rooms. The replay suite compares two paths through the same engine. Each group of ten seeds includes eight random games and two scripted full wins, split evenly between the two strike rules. The scripted cases force a return from the bottom. The tests check consistency across dealers and do not measure player win rates or audio quality.
