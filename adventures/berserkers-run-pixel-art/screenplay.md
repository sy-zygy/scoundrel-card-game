# The Berserker’s Run · Pixel Art Edition

**Visual direction · 8-bit turn-based RPG**

*Production notes only. The browser plays a continuous animated film. All turns, reactions and transitions run on the film’s timeline. Never pause for input or show a cursor, command menu or choice prompt.*

**The dungeon**<br>
Use a low, frontal view into a deep stone chamber. Heavy arches frame the sides. Receding rows of chipped flagstones lead the eye toward a dark opening in the far wall. Cool blue light picks out individual courses of brick. Amber torches leave broken copper reflections across the floor. Keep the middle ground clear for the encounter. Vary the shape of the architecture as the descent continues, from dressed stone to exposed rock and black ice. Save the broad wash of warm daylight for the final stair.

**Pixel art and light**<br>
Draw original sprites and tiled scenery on a 384 × 216 pixel grid. Build shapes from deliberate clusters of pixels, with crisp stepped edges, two or three shades per material and sparse dithering where light falls away. Start with midnight ink `#08091D`, violet shadow `#281B3D`, deep blue stone `#183458` and slate `#396789`. Use icy cyan `#74C3DA` on wet edges, ember coral `#ED7155`, amber `#FFAF53` and pale gold `#FFE4A0` at the flame. Animate firelight by shifting small patches of colour across nearby stones. Keep the darkest outline around each moving figure.

**Battle view**<br>
Stage the Scoundrel in three-quarter view on the near left, facing into the room. Place the opposition at staggered depths across the middle and right. Use the specific blocking in each opening wide for ambushes and unusual spaces. Give small items a distinct silhouette, a contrasting base and a two-pixel glint. Keep the full encounter readable as the default shot. After the opening beat, cut in for a glance, a joke or a decisive blow, then return to the same positions. Preserve scale, facing, wounds and equipment across cuts. Returning monsters keep their original sprites and signature movements.

**Turn rhythm**<br>
While the narration plays, hold the formation alive with two- to four-frame loops. A chest rises, a tail curls, a torch spits. At each scripted action, brighten the matching card border and put a small glint on its subject. The acting sprite anticipates, commits, makes contact and recovers. Hold the contact pose for a fraction of a beat, then let the target recoil. Animate weapons in the hand through the swing. A new weapon replaces the old one on the pickup frame. During a combination, pass the highlight directly to the next target and carry the movement through. Leave space for the punchline before the next turn.

**On-screen display**<br>
Use the Markdown boards as state references. Draw a compact pixel HUD with a twenty-pip life bar, numeric HP, equipped blade and limit across the top. Keep the room number, dungeon progress, remaining plays and flee state legible. Along the bottom, show one compact entry per visible card, in board order, with a drawn suit, rank, name and effect. Use ivory bitmap lettering on dark indigo with a fine stone border. Keep the centre of the image free of panels. Update cards in place as actions land. Mark spent items dimly and keep them visible until removed. Show only the two remaining cards in the last room.

**Browser playback**<br>
Compose in 16:9. Scale the pixel canvas with nearest-neighbour sampling, using integer multiples where they fit. At 1920 × 1080 each art pixel covers a 5 × 5 square. Keep camera positions and sprite edges on whole pixels. Fit the whole composition on smaller screens without cropping the cards or stretching the art. Use a shared playback clock for speech, sprite frames, effects and HP changes. Step character poses at roughly 8–12 frames per second while audio runs continuously. Keep the HUD steady during impact shakes. Let each signed number rise in short pixel steps, linger long enough to read and clear without covering the next result.

**Captions and sound**

Show narration on blue and dialogue on plum with a gold nameplate. *Italics give direction for action, camera and sound.* Use stereo effects for the action and ambience. Keep the boards, sign and HUD cues on screen only.

**Every room opens wide**<br>
On the first frame inside each room, show every monster and item on the opening board together in one wide shot. Bring up all matching cards and names on that same frame, in board order. Include anything carried over from the previous room. Hold for one clear beat before the first spoken line or close-up.

Keep every figure and prop readable in the scene itself. Leave space around small items and keep the HUD clear of them. A monster can be hidden from the Scoundrel and still be visible to the audience. The narration directs attention to what’s already there. Never introduce subjects one by one as their names are spoken, pan from one reveal to the next, or deal the cards in sequence. Later board updates only change the existing shot’s game state.

**HUD**<br>
Trigger each cue on the preceding beat. Float damage in red at the wound and healing in green at the chest. A silver `0` marks a clean defence. The limit beside a weapon applies to its next strike. On a retreat, let the four cards slip beneath the dungeon meter in order.

---

## Room 1 — The old arena

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look through the gate, with the Minotaur poised to bow, the Shiv upright in the near sand, the Boar low on the far side and the Elixir floating in the trough.*

**Room 1 · 20/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
**Dungeon** `░░░░░░░░░░` **0%** · 44 cards left<br>
Unarmed · Flee yes · Plays left 3

| 9♣ | 2♦ | 5♣ | 6♥ |
| :---: | :---: | :---: | :---: |
| Minotaur | Shiv | Boar | Elixir |
| Hit 9 | Blade 2 | Hit 5 | +6 HP |

**8-bit battle direction** · *Set the warm sand against blue-black gate bars. Keep the Minotaur’s horns clear of the upper HUD when he bows. On the first hit, the red `-7` rises from the torn shirt as seven life pips go dark.*

*Sun on a worn stone sill. A little tuft of grass grows between two flagstones. A boot brushes it flat on the way in. It springs back.*

**Narrator:** You slip through the iron gate beneath the old arena. Somewhere overhead, a lone spectator starts to clap.

*The Scoundrel looks up into the empty tiers. One pair of hands, just visible in a slant of sunlight. He gives a modest nod.*

**Narrator:** The Minotaur gives a little bow.

*One horn sweeps past the Scoundrel’s ear.*

**Narrator:** The clapping stops.

*Sand underfoot. A Shiv sticks out of it, hilt up. A Boar angles its tusks at his knees. A flask of Elixir bobs in the drinking trough.*

**Scoundrel:** *He snatches the Shiv from the sand.*

> **HUD** · Equip 2♦ Shiv · fresh

**Narrator:** You catch the Minotaur halfway up from his bow. One horn tears across your ribs as you drive the blade under his jaw.

> **HUD** · 9♣ Minotaur · 2♦ Shiv · max 8 · `-7` · HP 20 → 13

**Narrator:** He drops. Somewhere overhead, a low whistle.

**Room 1 · 13/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `▌░░░░░░░░░` **5%** · 42 cards left<br>
2♦ Shiv · max 8 · Flee no · Plays left 1

| 5♣ | 6♥ |
| :---: | :---: |
| Boar | Elixir |
| Hit 5 | +6 HP |

**Scoundrel:** *He stumbles backward, pressing a hand against his ribs. He seizes the Elixir and drains it.*

> **HUD** · 6♥ Elixir · `+6` · HP 13 → 19

**Narrator:** The gash across your ribs knits shut.

*He puts two fingers through the long rip in his shirt. A snort. He backs through a gate and feels for the first step with his heel.*

---

## Room 2 — The Wyrm and the Ash King

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Frame the Boar in the gateway, the Wyrm coiled across the vault, the Scimitar bright on the bench and the Ash King above it, spear in hand.*

**Room 2 · 19/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥⬛<br>
**Dungeon** `▋░░░░░░░░░` **7%** · 41 cards left<br>
2♦ Shiv · max 8 · Flee yes · Plays left 3

| 5♣ | A♣ | 8♦ | K♠ |
| :---: | :---: | :---: | :---: |
| Boar | Wyrm | Scimitar | Ash King |
| Hit 5 | Hit 14 | Blade 8 | Hit 13 |

**8-bit battle direction** · *Curve the Wyrm around the arch in linked sprite segments. Two pale sparks skip off the scales in quick succession. On the third swing, open the coils and let the Scoundrel drop through the gap.*

*The steps curl around an open shaft. On the wall opposite, the Scoundrel’s shadow descends between the shadows of enormous iron bars.*

**Narrator:** The Boar follows you through the gate, tusks low. Overhead, a Wyrm uncoils.

*A Scimitar lies across a stone bench. A black spear comes down between the Scoundrel and the blade.*

**Narrator:** The Ash King levels his spear at your heart. From under his visor comes that same low whistle.

**Scoundrel:** *He turns his back on the spear and runs straight at the Boar.*

**Narrator:** The Boar’s tusk catches your thigh as you bury the Shiv behind its ear.

> **HUD** · 5♣ Boar · 2♦ Shiv · max 4 · `-3` · HP 19 → 16

**Scoundrel:** *He leaves the Shiv there, rolls across the bench and sweeps up the Scimitar.*

> **HUD** · Equip 8♦ Scimitar · fresh

**Narrator:** The Ash King stops whistling.

**Room 2 · 16/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥⬛⬛⬛⬛<br>
**Dungeon** `█▏░░░░░░░░` **11%** · 39 cards left<br>
8♦ Scimitar · fresh · Flee no · Plays left 1

| A♣ | K♠ |
| :---: | :---: |
| Wyrm | Ash King |
| Hit 14 | Hit 13 |

*The Wyrm drops its head. Its open jaws fill the width of the arch.*

**Scoundrel:** *He raises the Scimitar high above his head.* “Come on, then.” *He charges.*

**Narrator:** The Wyrm dives to meet your charge. Twice your Scimitar skates off its scales. Its coils squeeze the breath out of you…

> **HUD** · A♣ Wyrm · 8♦ Scimitar · max 13 · `-6` · HP 16 → 10

**Narrator:** Then your third slash opens its throat.

*The coils give way. He tumbles down a flight of stone steps in a rush of blood and scales. Above him, a spear butt begins to tap its way down.*

---

## Room 3 — Berserker rage

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look across the landing. The Ash King is on the stairs behind him, the Specter between the rails, the Witch Queen beside his shadow and the Sabre on the chipped step.*

**Room 3 · 10/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█▍░░░░░░░░` **14%** · 38 cards left<br>
8♦ Scimitar · max 13 · Flee yes · Plays left 3

| K♠ | 8♣ | Q♣ | 5♦ |
| :---: | :---: | :---: | :---: |
| Ash King | Specter | Witch Queen | Sabre |
| Hit 13 | Hit 8 | Hit 12 | Blade 5 |

**8-bit battle direction** · *Use the wall as a second stage. In the first surge of rage, the shadow lunges two sprite frames ahead of the Scoundrel. On the knot pull, still the torch loops until his heart beats again.*

*A brass-hilted Sabre lies on a chipped step. A moth rests on the guard, slowly opening and closing its wings.*

**Narrator:** The Ash King follows you in, spear low. A Specter reaches through the banister for your throat.

*The Scoundrel ducks. A sharp tug at his scalp makes him turn.*

**Narrator:** The Witch Queen has plucked a hair from your shadow. She’s tying it in a knot.

**Narrator:** The Ash King waits behind the spearpoint.

*The Scoundrel’s grip tightens until his knuckles whiten. A heartbeat drowns out the tap of the spear. On the wall, his shadow charges. A fraction of a second later, he does too.*

**Narrator:** The Ash King plants his spear. It punches through your shoulder.

> **HUD** · K♠ Ash King · 8♦ Scimitar · max 12 · `-5` · HP 10 → 5

**Narrator:** He’s counting on that to stop you. It doesn’t.

*The Scoundrel runs himself up the shaft.*

**Narrator:** Your Scimitar sweeps across his throat, just beneath the visor. The King folds into a heap of ash. His crown rolls down the steps.

**Room 3 · 5/20 HP**<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█▋░░░░░░░░` **16%** · 37 cards left<br>
8♦ Scimitar · max 12 · Flee no · Plays left 2

| 8♣ | Q♣ | 5♦ |
| :---: | :---: | :---: |
| Specter | Witch Queen | Sabre |
| Hit 8 | Hit 12 | Blade 5 |

**Scoundrel:** *Reeling from the spear, he catches himself and turns toward the Witch Queen.* “You’re next, bitch.”

*He lunges. She holds the knot up to the torchlight.*

**Witch Queen:** “I think you mean, your majesty.”

**Narrator:** She pulls the knot tight. Your heart stops mid-stride.

> **HUD** · Q♣ Witch Queen · 8♦ Scimitar · max 11 · `-4` · HP 5 → 1

**Narrator:** The swing’s already in motion.

*His Scimitar cuts across her belly. She crumples. Her fingers go slack.*

**Narrator:** Somewhere down the steps, the crown rattles to a stop.

*Hold in silence. The moth closes its wings.*

**Narrator:** Then your heart beats again.

**Room 3 · 1/20 HP**<br>
🟥⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█▉░░░░░░░░` **18%** · 36 cards left<br>
8♦ Scimitar · max 11 · Flee no · Plays left 1

| 8♣ | 5♦ |
| :---: | :---: |
| Specter | Sabre |
| Hit 8 | Blade 5 |

**Scoundrel:** *Barely able to stand, he bursts into a ragged laugh. He points the Scimitar at the approaching Specter.* “What are you waiting for?”

**Narrator:** The Specter laughs back. In your voice.

*He charges, carving great ribbons of mist off it with the Scimitar.*

> **HUD** · 8♣ Specter · 8♦ Scimitar · max 7 · `0` · HP 1 → 1

**Narrator:** By the third swing, you’re the only one laughing.

*He bounds down the stairs. The moth takes flight.*

---

## Room 4 — The Fiend

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Frame the Sabre on the step, the Fiend hanging from the beam, the red Potion on the shelf and the Cutlass sunk into the post below it.*

**Room 4 · 1/20 HP**<br>
🟥⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `██░░░░░░░░` **20%** · 35 cards left<br>
8♦ Scimitar · max 7 · Flee yes · Plays left 3

| 5♦ | 6♣ | 5♥ | 7♦ |
| :---: | :---: | :---: | :---: |
| Sabre | Fiend | Potion | Cutlass |
| Blade 5 | Hit 6 | +5 HP | Blade 7 |

**8-bit battle direction** · *Pick out the moth in pale gold against the brass guard. Give the Fiend and its tail separate frames so the tail remains hooked for one comic beat after the body lands.*

*The ceiling drops to a lattice of blackened beams. Under the lowest one, another landing. A glint of brass.*

**Narrator:** The Sabre. Still on the steps.

*The moth settles back onto the guard. The corner of this step is chipped in exactly the same place.*

**Narrator:** A Fiend hangs by its tail from the rafters, flexing its claws just above your head.

*A red Potion sits on a shelf. A Cutlass is buried deep in the oak post that holds it up.*

**Scoundrel:** *He storms in without slowing. His shadow runs up the post and along the beam.*

**Narrator:** Berserker momentum carries you up at the Fiend.

*It swings down to rake his face. He slips under the claws and slashes upward.*

> **HUD** · 6♣ Fiend · 8♦ Scimitar · max 5 · `0` · HP 1 → 1

**Narrator:** The Fiend hits the floor. Its tail takes a moment to let go of the beam.

**Room 4 · 1/20 HP**<br>
🟥⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `██▎░░░░░░░` **23%** · 34 cards left<br>
8♦ Scimitar · max 5 · Flee no · Plays left 2

| 5♦ | 5♥ | 7♦ |
| :---: | :---: | :---: |
| Sabre | Potion | Cutlass |
| Blade 5 | +5 HP | Blade 7 |

**Scoundrel:** *He drops the Scimitar and wrenches the Cutlass from the oak.*

> **HUD** · Equip 7♦ Cutlass · fresh

*The shelf tilts. He catches the Potion with his free hand and drains it in one swift motion.*

> **HUD** · 5♥ Potion · `+5` · HP 1 → 6

**Narrator:** Warmth spreads through your wounded shoulder.

*The empty bottle tumbles down a sloping passage. Its clatter ends in a soft, deliberate crunch.*

---

## Room 5 — The Brute and the Viper

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Keep the Sabre on the near step and the Greatsword across the barrels in view. The Brute stands between them, the Viper on his shoulder silhouetted against a lit arch.*

**Room 5 · 6/20 HP**<br>
🟥🟥🟥🟥🟥🟥⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `██▊░░░░░░░` **27%** · 32 cards left<br>
7♦ Cutlass · fresh · Flee yes · Plays left 3

| 5♦ | 8♠ | 10♦ | 2♠ |
| :---: | :---: | :---: | :---: |
| Sabre | Brute | Greatsword | Viper |
| Blade 5 | Hit 8 | Blade 10 | Hit 2 |

**8-bit battle direction** · *Give the Viper a bright eye and a hooked profile against the blue arch. Keep her sprite perched on the falling Brute. Transfer the card highlight to her only when the Scoundrel jumps.*

*An enormous heel grinds the glass into the flagstones. Behind it a Greatsword rests across two barrels. On the lowest step, the Sabre catches the light.*

**Narrator:** A Brute draws back an iron club. A Viper coils to strike from his shoulder. He tilts his head to give her a clear shot.

**Narrator:** The Brute’s club is rising.

**Scoundrel:** *He charges to meet him head-on.*

**Narrator:** The iron club clips your shoulder as you step inside the swing and drive your Cutlass under the Brute’s ribs.

> **HUD** · 8♠ Brute · 7♦ Cutlass · max 7 · `-1` · HP 6 → 5

**Narrator:** He goes down hard. The Viper rides him all the way to the floor, still coiled.

**Room 5 · 5/20 HP**<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███░░░░░░░` **30%** · 31 cards left<br>
7♦ Cutlass · max 7 · Flee no · Plays left 2

| 5♦ | 10♦ | 2♠ |
| :---: | :---: | :---: |
| Sabre | Greatsword | Viper |
| Blade 5 | Blade 10 | Hit 2 |

**Narrator:** You leap. So does the Viper.

*Her fangs catch his ankle just before both boots come down on her.*

> **HUD** · 2♠ Viper · Bare hands · `-2` · HP 5 → 3

**Narrator:** There’s a crunch, and the hissing stops.

**Room 5 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███▏░░░░░░` **32%** · 30 cards left<br>
7♦ Cutlass · max 7 · Flee no · Plays left 1

| 5♦ | 10♦ |
| :---: | :---: |
| Sabre | Greatsword |
| Blade 5 | Blade 10 |

**Scoundrel:** *He studies the Cutlass for a moment.* “Still a good blade. Damn shame.”

*He lets it fall. It takes both hands to lift the Greatsword off the barrels.*

> **HUD** · Equip 10♦ Greatsword · fresh

*He shoulders the blade and limps down a ramp scored with old wheel tracks. The tip drags a bright line between them.*

---

## Room 6 — A moment of reason

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look down the ramp. The Sabre lies at its foot, the Banshee faces him across the landing, the Hound crouches clear of her skirts and the jug of Brew sits on the ledge.*

**Room 6 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███▍░░░░░░` **34%** · 29 cards left<br>
10♦ Greatsword · fresh · Flee yes · Plays left 3

| 5♦ | 9♠ | 6♠ | 4♥ |
| :---: | :---: | :---: | :---: |
| Sabre | Banshee | Hound | Brew |
| Blade 5 | Hit 9 | Hit 6 | +4 HP |

**8-bit battle direction** · *Cycle every flame sideways toward the Banshee together. Leave the Hound crouched low and the Greatsword trembling. The retreat starts with a backward step and ends in a shower of square sparks.*

*At the bottom of the ramp, the moth flutters in a sudden draught.*

*The Scoundrel steps past it. A clay jug of Brew sits on a ledge just out of reach.*

**Narrator:** A Banshee draws a breath so deep the torch flames bend toward her. A Hound flattens its ears and snaps at your wounded ankle.

**Narrator:** The Banshee’s breath is still gathering.

*He raises the Greatsword. His arms shake. On the wall, his shadow waits for him. He glances up the long ramp at the Cutlass he left behind.*

**Scoundrel:** “A blade won’t do me much good if I’m dead.”

**Narrator:** Reason wins. You bolt for the next gate.

> **HUD** · Flee · 5♦ 9♠ 6♠ 4♥ · HP 3 unchanged

*He ducks through a side door, slams it shut and rides the Greatsword down a steep chute in a shower of sparks.*

---

## Room 7 — The Mad King

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Catch the Cyclops with the bench already off the floor, the Dagger exposed beneath it, the Mad King sighting along his crossbow and the Shade outlined on the wall behind the Scoundrel.*

**Room 7 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███▍░░░░░░` **34%** · 29 cards left<br>
10♦ Greatsword · fresh · Flee no · Plays left 3

| 10♠ | K♣ | 4♦ | 5♠ |
| :---: | :---: | :---: | :---: |
| Cyclops | Mad King | Dagger | Shade |
| Hit 10 | Hit 13 | Blade 4 | Hit 5 |

**8-bit battle direction** · *Use a bright line of mortar to separate the Shade from the wall. Carry the Greatsword’s downward arc into the rising cut. Let the two silver `0` results register separately.*

**Narrator:** The Banshee hits a note that shakes the rust off the hinges.

*Fine red dust catches up with him at the bottom. Through it, a Cyclops hoists a stone bench over his head. A Dagger glints where the bench stood.*

**Narrator:** Behind you, a Shade peels off the wall, claws out.

*The Mad King sights down a crossbow at the Scoundrel’s chest. Leans left. Leans right.*

**Mad King:** “Hold still. I’m trying to miss the big fellow.”

**Scoundrel:** *He braces the Greatsword in both hands.* “So be it.”

**Narrator:** Your Greatsword takes the Cyclops across the knees. The stone bench finishes him off.

> **HUD** · 10♠ Cyclops · 10♦ Greatsword · max 9 · `0` · HP 3 → 3

*He pivots with the weight of the blade.*

**Narrator:** You split the Shade from hem to hood. Both halves dissolve into smoke.

> **HUD** · 5♠ Shade · 10♦ Greatsword · max 4 · `0` · HP 3 → 3

*Through the clearing smoke, a perfect view down the crossbow.*

**Mad King:** “Well, that does simplify the shot.”

**Room 7 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███▉░░░░░░` **39%** · 27 cards left<br>
10♦ Greatsword · max 4 · Flee no · Plays left 1

| K♣ | 4♦ |
| :---: | :---: |
| Mad King | Dagger |
| Hit 13 | Blade 4 |

*The Greatsword clatters to the stones. The Scoundrel drops to one knee.*

**Narrator:** A crossbow bolt whistles through the space where your head was.

**Scoundrel:** *His bloodied fist closes around the Dagger.*

> **HUD** · Equip 4♦ Dagger · fresh

*He ducks through a torn velvet curtain. A narrow flight of stairs drops away behind it. The crossbow ratchet starts up again.*

---

## Room 8 — Another big fellow

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Frame the Mad King on the entry steps, the Goblin low in the aisle, the Ice Queen beside the carved wall and the Giant towering at the far end.*

**Room 8 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████▏░░░░░` **41%** · 26 cards left<br>
4♦ Dagger · fresh · Flee yes · Plays left 3

| K♣ | 3♠ | Q♠ | 10♣ |
| :---: | :---: | :---: | :---: |
| Mad King | Goblin | Ice Queen | Giant |
| Hit 13 | Hit 3 | Hit 12 | Hit 10 |

**8-bit battle direction** · *Give the Mad King’s crank a tiny repeating elbow motion. Hold it halfway through a turn when he sizes up the Giant. The blue spear grows one cluster of ice crystals at a time.*

*The last of the arena’s painted plaster flakes away here. Beneath it, faces carved directly into the rock. One of them blinks.*

**Narrator:** A Goblin creeps low with a hooked knife. A spear of ice grows in the Ice Queen’s palm.

*The Mad King comes down the steps, cranking his crossbow. A Giant raises a fist the size of a barrel. The King sighs.*

**Mad King:** “Oh, splendid. Another big fellow.”

**Scoundrel:** *Panting at the threshold, he surveys the room. Looks down at his little Dagger.* “Not with this.”

*He turns on his heel and bolts down a winding stair.*

> **HUD** · Flee · K♣ 3♠ Q♠ 10♣ · HP 3 unchanged

**Goblin:** “Left!”

**Mad King:** “His left or ours?”

*Their voices fade. His boots drum down the spiral. The last step gives him a wet foot.*

---

## Room 9 — The flooded orchestra pit

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look along the stage. The Siren’s face is above water, the Tonic and Nectar lie apart on the boards and the Spider hangs in the foreground above his shoulder.*

**Room 9 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████▏░░░░░` **41%** · 26 cards left<br>
4♦ Dagger · fresh · Flee no · Plays left 3

| 7♣ | 2♥ | 8♥ | 3♣ |
| :---: | :---: | :---: | :---: |
| Siren | Tonic | Nectar | Spider |
| Hit 7 | +2 HP | +8 HP | Hit 3 |

**8-bit battle direction** · *Break the reflected sprites into thin horizontal strips. Shift those strips by a pixel as the Siren sings. The Spider’s reflection crosses the Scoundrel’s reflected shoulder while its body stays visible overhead.*

*Water laps at the lip of a sunken stage. A bow floats by, sawing softly at the strings of a drowned fiddle.*

**Narrator:** A Siren rises from the flooded orchestra pit. She sings the first few notes in your own voice, then bares a mouthful of needle teeth.

*A vial of Tonic and a golden flask of Nectar roll together on the sloping boards.*

**Narrator:** A Spider lowers itself toward the back of your neck, fangs spread.

**Scoundrel:** *He lunges for the Tonic and downs it in one gulp.*

> **HUD** · 2♥ Tonic · `+2` · HP 3 → 5

**Narrator:** The Siren works the sound of that gulp into her melody.

**Room 9 · 5/20 HP**<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████▍░░░░░` **43%** · 25 cards left<br>
4♦ Dagger · fresh · Flee no · Plays left 2

| 7♣ | 8♥ | 3♣ |
| :---: | :---: | :---: |
| Siren | Nectar | Spider |
| Hit 7 | Spent | Hit 3 |

*In the water, over his reflected shoulder, eight legs unfold.*

**Narrator:** The Siren sinks her teeth into your forearm. Your Dagger cuts her song short.

> **HUD** · 7♣ Siren · 4♦ Dagger · max 6 · `-3` · HP 5 → 2

**Scoundrel:** *He whirls and brings the blade straight down.*

**Narrator:** You pin the Spider to the floorboards between your knees.

> **HUD** · 3♣ Spider · 4♦ Dagger · max 2 · `0` · HP 2 → 2

*Blood drips off his sleeve. A thin red line runs down the slope of the stage to the golden flask. He picks it up and eases through a pair of swinging doors below the footlights.*

---

## Room 10 — The bar

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look down the counter. The Nectar is in his hand, the Ambrosia and Cordial stand side by side and the Dirk pins the sign to the wall above them.*

**Room 10 · 2/20 HP**<br>
🟥🟥⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████▊░░░░░` **48%** · 23 cards left<br>
4♦ Dagger · max 2 · Flee yes · Plays left 3

| 8♥ | 10♥ | 3♥ | 3♦ |
| :---: | :---: | :---: | :---: |
| Nectar | Ambrosia | Cordial | Dirk |
| +8 HP | +10 HP | +3 HP | Blade 3 |

**8-bit battle direction** · *Keep the battle layout for the quiet turn at the bar. Distinguish the three drinks by silhouette and colour. After the Ambrosia, dim the other two card effects together. The broken Cordial gets glass sparks only.*

**Narrator:** Behind the orchestra pit, you find… the bar.

*The counter has sunk a foot at one end. The Scoundrel sets down the Nectar and watches it slide into a decanter of Ambrosia and a little cherry Cordial.*

*A Dirk pins a hand-lettered sign to the wall.*

> **Sign**<br>
> Only the first drink heals.

**Narrator:** Three bottles and a warning.

**Scoundrel:** *He looks from the Nectar to the Ambrosia to the Cordial.* “Half this dungeon I’ve been praying for something to drink. Now you give me the bloody tavern.”

**Narrator:** The dungeon has a nasty sense of timing.

*He casts the Dagger aside and pulls the Dirk from the wall. The sign falls facedown on the bar.*

> **HUD** · Equip 3♦ Dirk · fresh

**Scoundrel:** *He drains the Ambrosia.*

> **HUD** · 10♥ Ambrosia · `+10` · HP 2 → 12

**Narrator:** The punctures in your forearm close one by one.

*He tests the last tooth mark with his thumb. Picks up the Cordial. Glances at the back of the sign.*

**Narrator:** The sign’s down, but the rule still stands.

**Room 10 · 12/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████▎░░░░` **52%** · 21 cards left<br>
3♦ Dirk · fresh · Flee no · Plays left 1

| 8♥ | 3♥ |
| :---: | :---: |
| Nectar | Cordial |
| Spent | Spent |

**Scoundrel:** *He sighs, holds the cherry Cordial over an open cellar hatch and lets it slip through his fingers.*

*For a surprisingly long time, there’s no sound at all. He tucks the Nectar through his belt and starts down the ladder.*

**Narrator:** Glass shatters on the flagstones far below.

> **HUD** · 3♥ Cordial · Shattered · HP 12 unchanged

---

## Room 11 — The Hydra in a barrel

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look past his hip on the ladder. Frame the Nectar at his belt, the Hydra with all seven heads including the barrel, the Wight by the casks and the Leech at the foot of the ladder.*

**Room 11 · 12/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████▌░░░░` **55%** · 20 cards left<br>
3♦ Dirk · fresh · Flee yes · Plays left 3

| 8♥ | A♠ | 7♠ | 2♣ |
| :---: | :---: | :---: | :---: |
| Nectar | Hydra | Wight | Leech |
| +8 HP | Hit 14 | Hit 7 | Hit 2 |

**8-bit battle direction** · *Arrange the Hydra’s necks in a fan against the cellar wall. Stagger the six exposed heads’ idle frames. Let the barrel turn a beat late, its two iron bands catching the torchlight.*

**Narrator:** The cellar smells of cherries.

*Six heads snap toward the sound. In the pool of red Cordial, six reflections turn toward the ladder.*

**Narrator:** You follow the necks back to a single, enormous Hydra. A seventh head is still trying to get its snout out of a barrel.

*The Scoundrel reaches the floor. A Wight draws a rusted hook along the iron hoops of a cask. A Leech inches up his boot, probing for skin. The golden flask taps against his belt.*

**Narrator:** The Hydra looks hungry.

**Scoundrel:** *He glances from the Hydra to the Leech.* “Another time.”

*He shakes the Leech off his boot. As he drops through a cooper’s trapdoor, the flask catches on the latch and slips free. A golden flash as it disappears between the casks.*

> **HUD** · Flee · 8♥ A♠ 7♠ 2♣ · HP 12 unchanged

**Narrator:** Six furious roars follow you. The seventh sounds like someone blowing across the top of a bottle.

*The hollow note follows him down the barrel chute. It climbs in pitch until it’s a furious buzzing.*

---

## Room 12 — The Reaver and the Wasp

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look along the table with the foaming Draught close to camera, the Wasp against the rafters, the Rapier on its hook and the Reaver at the far end.*

**Room 12 · 12/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████▌░░░░` **55%** · 20 cards left<br>
3♦ Dirk · fresh · Flee no · Plays left 3

| 7♥ | 4♠ | 6♦ | J♣ |
| :---: | :---: | :---: | :---: |
| Draught | Wasp | Rapier | Reaver |
| +7 HP | Hit 4 | Blade 6 | Hit 11 |

**8-bit battle direction** · *Snap the Wasp from its hovering loop into a diagonal dive on the second whistle note. Give the red `-1` and green `+7` separate beats. Leave one leg ticking on the tabletop.*

*He slides out onto a long oak table. A tankard of foaming Draught jumps an inch and lands upright. A Rapier hangs from a brass hook by the door.*

**Narrator:** A Wasp the size of a crow circles overhead.

*At the far end of the table the Reaver sets down a whetstone, raises his axe and gives a sharp, two-note whistle.*

**Narrator:** The Wasp dives straight for your face.

**Scoundrel:** *He thrusts the Dirk up into its path.*

**Narrator:** You catch the Wasp on the point of your Dirk. Its stinger grazes your cheek.

> **HUD** · 4♠ Wasp · 3♦ Dirk · max 3 · `-1` · HP 12 → 11

*One eye swells shut. Through the other, he sights the tankard. He grabs it and drinks deep.*

> **HUD** · 7♥ Draught · `+7` · HP 11 → 18

**Narrator:** By the time the foam clears, so has the sting.

*The Reaver gives another whistle. A little less confidently this time. The Wasp lies on its back. One leg ticks.*

**Room 12 · 18/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥🟥🟥⬛⬛<br>
**Dungeon** `█████▉░░░░` **59%** · 18 cards left<br>
3♦ Dirk · max 3 · Flee no · Plays left 1

| 6♦ | J♣ |
| :---: | :---: |
| Rapier | Reaver |
| Blade 6 | Hit 11 |

**Scoundrel:** *He eyes the bent point of the Dirk.* “Well, you’ve served your purpose.” *He hurls it at the Reaver.*

**Narrator:** The Dirk whistles past the Reaver’s ear and sticks in the doorframe.

*The Reaver turns to look. The Scoundrel sweeps the Rapier off its brass hook.*

> **HUD** · Equip 6♦ Rapier · fresh

*He slips through the door and down a flight of stairs cut into a seam of black slate. The scrape of the axe follows him.*

---

## Room 13 — Just us

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look across the stall. Keep the Reaver on the stairs, the Remedy in its leather loop, the Knight in the aisle and the Falchion across the saddle in separate lines of sight.*

**Room 13 · 18/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥🟥🟥⬛⬛<br>
**Dungeon** `██████▏░░░` **61%** · 17 cards left<br>
6♦ Rapier · fresh · Flee yes · Plays left 3

| J♣ | 9♥ | J♠ | 9♦ |
| :---: | :---: | :---: | :---: |
| Reaver | Remedy | Knight | Falchion |
| Hit 11 | +9 HP | Hit 11 | Blade 9 |

**8-bit battle direction** · *Hold the three figures in their battle stances for the exchange about the Wasp. On “No,” let the Scoundrel turn and walk out while the other two keep their weapons raised.*

*Rows of empty stalls descend in tiers around the shaft. A Falchion lies across a saddle. A green bottle of Remedy hangs by its neck from a leather loop.*

**Narrator:** The Reaver comes down behind you, axe raised. A Knight levels his lance at your chest.

*Two pale eyes burn in an otherwise empty helm. They look past the Scoundrel, over the Reaver’s shoulder.*

**Knight:** “Where’s the Wasp?”

**Reaver:** “It’s just us.”

**Scoundrel:** *He looks at the Knight. Then at the Reaver. For a moment he says nothing.*

*The two warriors brace for it.*

**Scoundrel:** *He shakes his head.* “No.”

*He turns and walks out through the open side of the stall.*

> **HUD** · Flee · J♣ 9♥ J♠ 9♦ · HP 18 unchanged

**Knight:** “The Wasp would’ve caught him.”

*The Scoundrel ducks under a rail and follows a steep bridle path down the inside wall. Across the shaft, torchlight bends sideways.*

---

## Room 14 — The flowing Rapier

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Frame the Kobold on the landing, the Sabre on the chipped step, the Banshee between the torches and the Hound crouched at the foot of the stair.*

**Room 14 · 18/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥🟥🟥🟥⬛⬛<br>
**Dungeon** `██████▏░░░` **61%** · 17 cards left<br>
6♦ Rapier · fresh · Flee no · Plays left 3

| 4♣ | 5♦ | 9♠ | 6♠ |
| :---: | :---: | :---: | :---: |
| Kobold | Sabre | Banshee | Hound |
| Hit 4 | Blade 5 | Hit 9 | Hit 6 |

**8-bit battle direction** · *Repeat the chipped-step tile and the Sabre’s moth exactly. Run the Rapier sequence as one continuous movement. Pass the bright border from Banshee to Hound to Kobold on the three contacts.*

*A stone strikes sparks off a brass hilt. A moth takes flight.*

**Narrator:** That Sabre. Same step.

*The Scoundrel looks up. Far above, the torches of the upper landings are pinpricks. He runs a thumb over the familiar chip in the stone.*

**Narrator:** A Kobold whirls a sling over his head. The Hound’s coming in low, and the Banshee’s winding up again.

*The Hound flattens its ears and goes straight for the same ankle.*

**Scoundrel:** *He raises the Rapier. This time he goes with the pull of the air.*

**Narrator:** The Banshee gets one piercing note out before your Rapier finds her throat.

> **HUD** · 9♠ Banshee · 6♦ Rapier · max 8 · `-3` · HP 18 → 15

*A thread of blood runs from his ear. The point of the Rapier dips.*

**Narrator:** You catch the Hound mid-leap…

> **HUD** · 6♠ Hound · 6♦ Rapier · max 5 · `0` · HP 15 → 15

**Narrator:** …then rise into a lunge that takes the Kobold clean through the chest.

> **HUD** · 4♣ Kobold · 6♦ Rapier · max 3 · `0` · HP 15 → 15

**Narrator:** His sling’s still spinning as he falls.

*The stone comes free, skips down the stairs and knocks a curl of clay off the rim of a jug. The Scoundrel follows it down.*

---

## Room 15 — Your Majesty

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look across the steps. The Sabre and jug of Brew rest side by side. The Mad King has the higher ground. The Goblin is already visible just behind the Scoundrel’s left shoulder.*

**Room 15 · 15/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
**Dungeon** `██████▉░░░` **68%** · 14 cards left<br>
6♦ Rapier · max 3 · Flee yes · Plays left 3

| 5♦ | 4♥ | K♣ | 3♠ |
| :---: | :---: | :---: | :---: |
| Sabre | Brew | Mad King | Goblin |
| Blade 5 | +4 HP | Hit 13 | Hit 3 |

**8-bit battle direction** · *Draw the thrown Rapier in distinct end-over-end poses. After it lands, leave it embedded. Hold on the King’s little downward glance before his line. The moth lifts when the Sabre is finally equipped.*

*The jug of Brew rocks on the bottom step beside the Sabre. Far below the arena now, the sound of a crossbow ratchet is unmistakable.*

**Narrator:** The Mad King’s got his crossbow loaded again.

*A hooked knife slips over the Scoundrel’s left shoulder.*

**Goblin:** “Told you it was his left.”

*The Scoundrel slips out of his coat. The Goblin staggers back with the empty garment on his knife.*

**Scoundrel:** *He studies the Goblin. A curious smile crosses his face as he weighs the Rapier in his hand.* “Let’s see if this works.”

*He throws it.*

**Narrator:** The Rapier turns end over end and buries its point squarely in the Goblin’s forehead.

> **HUD** · 3♠ Goblin · 6♦ Rapier · max 2 · `0` · HP 15 → 15

*He topples backward. The hilt wags gently to a stop. The Mad King looks down at his crossbow.*

**Mad King:** “And here I am, winding this bloody thing.”

**Room 15 · 15/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
**Dungeon** `███████░░░` **70%** · 13 cards left<br>
6♦ Rapier · max 2 · Flee no · Plays left 2

| 5♦ | 4♥ | K♣ |
| :---: | :---: | :---: |
| Sabre | Brew | Mad King |
| Blade 5 | +4 HP | Hit 13 |

**Scoundrel:** *He leaves the Rapier where it landed and dashes to the steps.*

**Narrator:** And finally, you pick up that Sabre.

> **HUD** · Equip 5♦ Sabre · fresh

*The moth lifts off his knuckles. For a beat the only sound is the soft click of the King’s trigger finger finding its place.*

**Narrator:** Somewhere high above the arena, a lone spectator starts clapping again.

**Room 15 · 15/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
**Dungeon** `███████▎░░` **73%** · 12 cards left<br>
5♦ Sabre · fresh · Flee no · Plays left 1

| 4♥ | K♣ |
| :---: | :---: |
| Brew | Mad King |
| +4 HP | Hit 13 |

**Scoundrel:** *He turns toward the Mad King with a crooked smile.* “Only one of us wears the crown, but I’d wager I’m the madder of the two.”

*The King straightens his crown with a thumb. The Scoundrel lunges.*

**Narrator:** Madness meets royalty.

*The bowstring snaps forward.*

**Narrator:** For once, the Mad King doesn’t miss.

*The bolt tears into the Scoundrel’s side just as the Sabre slides between the King’s ribs.*

> **HUD** · K♣ Mad King · 5♦ Sabre · max 12 · `-8` · HP 15 → 7

*The King gives him a crooked grin.*

**Mad King:** “I concede… Your Majesty.”

*His crown drops at the Scoundrel’s feet. It rolls down a long, shallow incline. He follows, one hand around the bolt. A skin of frost races down the stone after him.*

---

## Room 16 — The Ice Queen and the Giant

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look low across the ice. The Brew stands on the bank, the Ice Queen and Giant loom beyond it, and the whole golden flask of Nectar is visible through clear ice in the foreground.*

**Room 16 · 7/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `███████▌░░` **75%** · 11 cards left<br>
5♦ Sabre · max 12 · Flee yes · Plays left 3

| 4♥ | Q♠ | 10♣ | 8♥ |
| :---: | :---: | :---: | :---: |
| Brew | Ice Queen | Giant | Nectar |
| +4 HP | Hit 12 | Hit 10 | +8 HP |

**8-bit battle direction** · *Mirror the two crowns in the ice with broken blue pixels. Run the frost up the sword arm in stepped bands. Let the Giant’s final knuckle crack land in the gap after the ice settles.*

*The crown spins to a stop on black ice. Beneath the ice, a golden glint. The lost flask of Nectar has come to rest in a frozen runnel fed by the cellars above. A clay jug of Brew stands on the bank, a fresh chip in its rim.*

**Narrator:** The Ice Queen draws back that spear of ice. The Giant cracks his knuckles, one thunderclap at a time.

**Scoundrel:** *He breaks the thin ice with the pommel of the Sabre, snatches up the Nectar and drains it.*

> **HUD** · 8♥ Nectar · `+8` · HP 7 → 15

**Narrator:** As the wound in your side knits shut, the Mad King’s bolt drops out and rings against his crown.

**Room 16 · 15/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
**Dungeon** `███████▊░░` **77%** · 10 cards left<br>
5♦ Sabre · max 12 · Flee no · Plays left 2

| 4♥ | Q♠ | 10♣ |
| :---: | :---: | :---: |
| Brew | Ice Queen | Giant |
| Spent | Hit 12 | Hit 10 |

*The note stretches. Deepens into a pounding heartbeat. On the wall, his shadow is already halfway to the Queen.*

**Scoundrel:** *He brandishes the Sabre. The old fury takes him. He roars and charges.*

**Narrator:** The Ice Queen drives her spear into your shoulder. Frost locks your fist around the hilt of the Sabre.

> **HUD** · Q♠ Ice Queen · 5♦ Sabre · max 11 · `-7` · HP 15 → 8

**Narrator:** You slash straight through her. She shatters, and her crown lands neatly inside the Mad King’s.

**Room 16 · 8/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████████░░` **80%** · 9 cards left<br>
5♦ Sabre · max 11 · Flee no · Plays left 1

| 4♥ | 10♣ |
| :---: | :---: |
| Brew | Giant |
| Spent | Hit 10 |

*The Giant is down to his last knuckle.*

**Scoundrel:** *He looks up at the Giant.* “You like a good fight, do you?”

*He charges without waiting for an answer. The Giant grins.*

**Giant:** “Love it.”

**Narrator:** The Giant catches you in one fist and squeezes until your ribs crack.

> **HUD** · 10♣ Giant · 5♦ Sabre · max 9 · `-5` · HP 8 → 3

*The Scoundrel’s sword arm sticks out between two enormous fingers.*

**Narrator:** Then he makes the mistake of lifting you to eye level.

*A beat as they both see where that puts the blade.*

**Narrator:** One slash across his neck with the Sabre, and down you both go.

*The ice gives way. The clay jug tips into the dark after them.*

---

## Room 17 — On a knife’s edge

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look up the shale slope. The Brew is falling with the debris, the Hydra fills the rear arch, the Wight stands clear of the rubble and the Leech crosses a pale stone close to camera.*

**Room 17 · 3/20 HP**<br>
🟥🟥🟥⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████████▏░` **82%** · 8 cards left<br>
5♦ Sabre · max 9 · Flee yes · Plays left 3

| 4♥ | A♠ | 7♠ | 2♣ |
| :---: | :---: | :---: | :---: |
| Brew | Hydra | Wight | Leech |
| +4 HP | Hit 14 | Hit 7 | Hit 2 |

**8-bit battle direction** · *Reuse the barrel sprite with two newly chewed eyeholes. Isolate the last lit HP pip against the dark stone. Let the Brew restore four pips in a single green pulse.*

*The Giant lands first. Ice, stone and the Scoundrel follow. The jug bounces down a slope of broken shale and comes to rest on its side. Brew begins to trickle out.*

**Narrator:** Six heads bare their teeth. The seventh has chewed two eyeholes in the barrel.

*The barrel turns until both holes line up with the Scoundrel. A rusted hook whistles past his nose.*

**Narrator:** The Wight’s back. So’s the Leech, making another run at your boot.

**Scoundrel:** *He wriggles free of the Giant’s fingers. Each breath comes short. He flies at the Wight and slashes across its waist.*

**Narrator:** Your Sabre cuts the Wight in two. Its hook rakes your ribs on the way down.

> **HUD** · 7♠ Wight · 5♦ Sabre · max 6 · `-2` · HP 3 → 1

*He lifts his boot to stomp on the Leech. Two little fang marks show above the leather. He thinks better of it.*

**Narrator:** You turn the blade and slice the Leech clean in half, close enough to shave a curl of leather off your boot.

> **HUD** · 2♣ Leech · 5♦ Sabre · spent · `0` · HP 1 → 1

*The tip strikes stone. A crack runs through the steel at the guard.*

**Room 17 · 1/20 HP**<br>
🟥⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████████▋░` **86%** · 6 cards left<br>
5♦ Sabre · spent · Flee no · Plays left 1

| 4♥ | A♠ |
| :---: | :---: |
| Brew | Hydra |
| +4 HP | Hit 14 |

**Scoundrel:** *He staggers to the leaking jug, tucks the Sabre under one arm and lifts the Brew with both hands. He drains what’s left.*

> **HUD** · 4♥ Brew · `+4` · HP 1 → 5

**Narrator:** For the first time since the Giant got hold of you, you can draw a full breath.

*His breath steams in the cold. Through the mist, the scrape of a whetstone on an axe. He slides down a bank of loose shale into a low archway.*

---

## Room 18 — The long way

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. View the bridge from the side. The Hydra fills the near arch, the Reaver stands at the far end and the Remedy hangs in full view beside the Knight, clear of his lance.*

**Room 18 · 5/20 HP**<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████████▉░` **89%** · 5 cards left<br>
5♦ Sabre · spent · Flee yes · Plays left 3

| A♠ | J♣ | 9♥ | J♠ |
| :---: | :---: | :---: | :---: |
| Hydra | Reaver | Remedy | Knight |
| Hit 14 | Hit 11 | +9 HP | Hit 11 |

**8-bit battle direction** · *Hold a side view across the entire bridge. On the whistle all seven heads pivot together, including the barrel. Give the Knight’s line a clean beat before the cards retreat.*

*The arch opens onto a narrow bridge over the central shaft. The Scoundrel kicks a pebble over the edge. This far down, he finally hears one hit bottom.*

**Narrator:** The Hydra squeezes through the arch behind you. The Reaver raises his axe and whistles. All seven heads turn.

*On the other side of the bridge the Knight lowers his lance. A green bottle of Remedy swings on its leather loop behind him.*

**Knight:** “I liked the Wasp better.”

**Scoundrel:** *His eyes linger on the Remedy. The lance tip shifts an inch. He draws back his hand, turns and runs.*

> **HUD** · Flee · A♠ J♣ 9♥ J♠ · HP 5 unchanged

*He takes the long passage spiralling down the outside of the shaft. Between the pillars, the Reaver watches him go. Then he steps onto a narrow stair that cuts straight down the middle.*

---

## Room 19 — The Falchion

**Opening wide** · *All four subjects and their named cards appear together on the first frame. Hold before narration. Look across the foot of the spiral. Frame the Falchion on the saddle, the Hydra in pursuit, the Reaver on the last stair and the green Remedy swinging clear of the saddle.*

**Room 19 · 5/20 HP**<br>
🟥🟥🟥🟥🟥⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `████████▉░` **89%** · 5 cards left<br>
5♦ Sabre · spent · Flee no · Plays left 3

| 9♦ | A♠ | J♣ | 9♥ |
| :---: | :---: | :---: | :---: |
| Falchion | Hydra | Reaver | Remedy |
| Blade 9 | Hit 14 | Hit 11 | +9 HP |

**8-bit battle direction** · *Use the pillars as a repeating foreground layer during the chase. In the encounter, hold the Reaver’s silhouette still as the Scoundrel whistles. Let the freed barrel roll down through the bottom of the scene behind the HUD.*

*Sand kicks up under the Scoundrel’s boots. Six sets of jaws snap at his heels. A barrel bangs off every other pillar.*

**Narrator:** At the foot of the spiral, there’s the Falchion, still lying across that saddle. And the very same bottle of Remedy.

*The Reaver steps off the last stair into the Scoundrel’s path, axe raised.*

**Reaver:** “You took the long way.”

**Narrator:** The saddle creaks under the Falchion. In the archway, the barrel bumps against stone again.

**Scoundrel:** *He tears the Remedy free. His hands shake so hard the glass rattles against his teeth, but he drinks every last drop.*

> **HUD** · 9♥ Remedy · `+9` · HP 5 → 14

**Narrator:** It tastes like cloves and old pennies. One by one, your ribs click back into place.

**Room 19 · 14/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥🟥<br>
🟥🟥🟥🟥⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████████▏` **91%** · 4 cards left<br>
5♦ Sabre · spent · Flee no · Plays left 2

| 9♦ | A♠ | J♣ |
| :---: | :---: | :---: |
| Falchion | Hydra | Reaver |
| Blade 9 | Hit 14 | Hit 11 |

*The empty bottle rolls toward the saddle, tapping once against a stirrup. A line of torchlight catches a word hacked into the flat of the axe. REAVER.*

**Scoundrel:** *He drops the useless Sabre and sweeps the Falchion off the saddle.*

> **HUD** · Equip 9♦ Falchion · fresh

*He levels the blade at the Hydra. The Reaver puts his lips together.*

**Narrator:** This time, you whistle first.

*Seven heads swing toward him. He steps into the rush.*

**Narrator:** Teeth sink into your shoulder as you slash deep where all seven necks meet.

> **HUD** · A♠ Hydra · 9♦ Falchion · max 13 · `-5` · HP 14 → 9

*The beast shudders and falls.*

**Narrator:** At long last, the barrel comes off.

*It rolls through a split in the rock, bumps down a last flight of stairs and rolls out across sand. The Scoundrel follows the sound until there are no more steps.*

---

## Room 20 — The last room

**Opening wide** · *Both subjects and their named cards appear together on the first frame. Hold before narration. Frame the Reaver in the entrance behind the Scoundrel and the Knight before the iron door. Both are visible across the sand. The opening board holds only their two cards.*

**Room 20 · 9/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥🟥🟥⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████████▌` **95%** · 2 cards left<br>
9♦ Falchion · max 13 · Flee no · Plays left 2

| J♣ | J♠ |
| :---: | :---: |
| Reaver | Knight |
| Hit 11 | Hit 11 |

**8-bit battle direction** · *Give the two Jacks equal visual weight across the sand. The shadow now moves on the very same frame as the Scoundrel. On the last blow, show the full red `-11` as the seven remaining pips empty. After the board fades, hold the long stair in a locked wide. The moth is a tiny gold sprite flying toward the daylight. Let the applause finish before the tally.*

*At the bottom of the shaft, a circle of pale sand the size of the old arena. Far overhead, a pinhole of daylight. An iron door stands shut in the rock. A thin green blade of grass pokes out beneath it.*

**Narrator:** The Reaver follows you in with his axe raised. The Knight lowers his lance.

**Knight:** “Just us?”

**Reaver:** “Just us.”

**Narrator:** The Reaver rolls one shoulder beneath the axe haft. The Knight’s lance tip hangs steady, while torch smoke curls between the two of them.

*The barrel traces a wide, lazy circle. Tips over. The pounding in the Scoundrel’s ears fades.*

*He opens his sword hand a little. On the sand his shadow opens its hand at exactly the same time.*

**Scoundrel:** *He looks at the Knight, then the Reaver. Blood runs from the Hydra bite down his sword arm. He tries to close his hand. Two fingers stay open.*

*A laugh catches in his throat. He tries to hold it in, which only makes it worse. Soon he’s bent double, laughing from the bottom of his belly. The two warriors exchange a look.*

**Knight:** “Why are you laughing?”

**Scoundrel:** *He straightens, eyes wet, and smiles at them both.* “Because none of us are leaving this room.”

**Narrator:** Your laughter’s still echoing when you charge. The Knight’s lance grazes your ribs.

> **HUD** · J♠ Knight · 9♦ Falchion · max 10 · `-2` · HP 9 → 7

**Narrator:** You step inside his reach, and one clean, measured slash of the Falchion finds the gap beneath his helm.

*He falls in a long clatter of empty iron.*

**Reaver:** “Just us.”

**Narrator:** This time, he’s talking to you.

**Room 20 · 7/20 HP**<br>
🟥🟥🟥🟥🟥🟥🟥⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `█████████▊` **98%** · 1 card left<br>
9♦ Falchion · max 10 · Flee no · Plays left 1

| J♣ |
| :---: |
| Reaver |
| Hit 11 |

*The Reaver’s boots scrape into a wider stance. His whistle comes back, low and tuneless, filling the last room.*

**Narrator:** A bead of torch resin pops between notes. The axe head tilts slightly, catching a thin orange line.

**Scoundrel:** *He folds the two slack fingers around the hilt with his other hand.* “Your name suits you. But you know how this ends, don’t you? Neither of us walks out of here.”

*The Reaver stops whistling.*

**Reaver:** “Aye.”

*He looks once at the iron door.*

**Reaver:** “I know.”

*For a heartbeat they stand there. Then the Scoundrel swings the Falchion anyway.*

**Narrator:** Your blade glances off the haft of his axe.

> **HUD** · 9♦ Falchion · max 10 · J♣ Reaver · 11 · Blade fails

**Scoundrel:** *He lets it fall, raises his bloodied fists and throws himself at the Reaver.*

*A left to the mouth. A right to the ribs.*

**Narrator:** His axe bites deep into your side.

> **HUD** · J♣ Reaver · Bare hands · `-11` · HP 7 → 0

**Narrator:** Your last punch takes him under the jaw.

*For a moment they stay upright, leaning against each other.*

**Narrator:** He hits the sand a heartbeat before you do.

*Sand settles in the Scoundrel’s open palm. The last red square goes dark.*

**Room 20 · 0/20 HP**<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛<br>
**Dungeon** `██████████` **100%** · 0 cards left

*Hold on the two bodies. The dungeon meter finishes filling. The board fades. A latch lifts.*

**Narrator:** The iron door swings open.

*Beyond it, stone stairs climb straight up. The first steps are wet and black. Farther up, grey. Farther still, pale gold. They go on so long that the two edges of the stair seem to meet in a sliver of daylight.*

*Wind comes down the stair. It stirs the grass on the threshold. From very far away, the sound of a bird.*

**Narrator:** Neither of you walks through it.

*One clap. It travels down the shaft, past the chipped step, the painted halls, the broken ice. At the foot of the spiral, on the brass guard of the discarded Sabre, the moth opens its wings.*

**Narrator:** And somewhere high above the arena, that lone spectator gets to his feet and applauds.

*The moth flutters past the Scoundrel’s open hand. It slips through the door and starts up the stairs, one step at a time.*

### ⚔️ Defeat — Mutual destruction

| Final tally | |
| :--- | ---: |
| Rooms entered | 20 |
| Monsters slain | 26/26 |
| Cards resolved | 44/44 |
| Final health | 0/20 |
| **Final score** | **0** |

*The dungeon is empty. The gate stands open. Nobody leaves.*
