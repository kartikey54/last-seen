# Method

**The problem.** A booth game has to work for someone who has never played, in under a minute, in front of people, all day. It also has to work for the person running the booth.

**The idea.** Fans at an event have all seen a player fire at an empty doorway a moment before somebody walks through it. That is not reflex. The player saw someone a few seconds ago and kept them moving in their head. Last Seen removes everything except that moment.

**Rules first, screen second.** The rules are a small Kotlin engine that knows nothing about a screen. The tests, a simulator and the browser all run that same engine.

**Fair by construction.** A read is made from a seed and thrown away if it would be a coin toss. The opener never turns. In Rotate, no turn comes after the last footstep. In the Fake, the runner always turns back before the last footstep. Runners finish at least two and a half steps apart where the arena allows it. Tests check the first three over 300 matches.

**Skill has to pay.** Three kinds of simulated player, 4,000 matches each, score a median of 2,362, 4,970 and 6,385 out of 7,500. They are a model, used to check the balance of points. They are not evidence about real visitors.

**The prize dial.** The host knows two numbers: prizes left and hours left. The dial works out what share of the remaining players should win, looks at the last 150 scores, and picks the score that gives that share. It starts from a simulated crowd and real scores outweigh that after about 20 plays. It never asks for less than the top 60% of the crowd, so a win near closing time still means something.

**Playing the finished build.** A browser test plays whole matches with real taps on the real build: accurate play, near misses, no input, keyboard only, a phone in portrait, a duel and the host panel. It also checks that no words cover the arena, a mistake an early version made.

**Limits.** It has not been in front of a real queue yet. The first thing to watch at an event is whether people waiting call out answers, and whether 52 seconds feels short.
