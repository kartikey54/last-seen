# Method

**The problem.** A booth game has to work for someone who has never played, in under a minute, in front of people, all day. It also has to work for the person running the booth.

**The idea.** Fans at an event have all seen a player fire at an empty doorway a moment before somebody walks through it. That is not reflex. The player saw someone a few seconds ago and kept them moving in their head. Last Seen removes everything except that moment.

**Rules first, screen second.** The rules are a small Kotlin engine that knows nothing about a screen. The tests, a simulator and the browser all run that same engine.

**Fair by construction.** A read is made from a seed and thrown away if it would be a coin toss. The opener never turns. The Fake always turns back before its last footstep. In every read, nobody turns after the last thing you could see or hear. Tests check these over 300 matches. Runners also finish at least two and a half steps apart where the arena allows it.

**Skill has to pay.** Three kinds of simulated player, 4,000 matches each, score a median of 2,458, 5,147 and 6,417 out of 7,500. They are a model, used to check the balance of points. They are not evidence about real visitors.

**The prize dial.** The host knows two numbers: prizes left and hours left. The dial works out what share of the remaining players should win, looks at the last 150 scores, and picks the score that gives that share. It starts from a simulated crowd and real scores outweigh that after about 20 plays. It never asks for less than the top 60% of the crowd, so a win near closing time still means something.

**Playing the finished build.** A browser test plays whole matches with real taps on the real build: accurate play, near misses, a visitor who walks away, keyboard only, a phone, duels on wide and portrait screens, and the host panel. It also checks that no words cover the arena, a mistake an early version made.

**Limits, and the first real day.** No real queue has played it yet, so its effect on a crowd is a claim still to be tested. Three things to check at the first event, two of them from the host panel and the exported scores:

- **Pace.** The dial starts from a guess of 45 plays an hour and switches to the measured rate after eight plays. If the real figure is far lower, signing the board is too slow.
- **Prizes.** Prizes left at closing time should be close to zero, with a winner in every hour.
- **The queue.** Count, for ten matches, how many people waiting point or call out a spot. If it is nobody, the screen is facing the wrong way or the idea is wrong.
