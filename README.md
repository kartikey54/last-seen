# Last Seen

Watch the runner. The lights go out. Tap where they will be when the lights come back.

![Title screen: the arena in the dark, a prize score and today's board](docs/img/title.png)

Last Seen is a 52-second game for an esports booth. It takes one finger and no instructions, and it is about the skill fans admire most from the crowd: knowing where someone is when you cannot see them.

**Play it now:** download this repository and open `dist/index.html`. There is nothing to install and it needs no network.

## Why a booth needs this

A real match is long, and it is unkind to beginners. At a booth that means a few confident players at the machines and a crowd that only watches. Whoever runs the booth has three more problems: the queue, the prize box, and what to do when nobody is playing.

| Problem | What the game does |
|---|---|
| Newcomers will not step up | One action, taught by the idle screen playing itself |
| The queue stalls | Every match is 52 seconds, however well it goes |
| People waiting are bored | The queue sees exactly what the player sees, so everyone makes the call out loud |
| Prizes run out by noon, or are left over | The prize dial sets the score to beat from prizes left, hours left and how the crowd is really scoring |
| Visitors leave and forget | A QR code carries the same five reads home, with a score to beat |
| Venue Wi-Fi and privacy | Runs offline. Stores three letters and a score, and sends nothing |

## A match

| Read | What happens in the dark |
|---|---|
| Opener | One runner, straight on |
| Rotate | They turn. An orange ring is a footstep: they are inside it |
| Split | Two runners, two calls |
| Fake | They double back |
| Clutch | Three runners, double points |

A call is worth more the closer it lands, and up to 25% more the earlier you make it. Footsteps arrive late, so each read asks the same question: call now, or wait and know more?

![The reveal: how far off each call was](docs/img/reveal.png)

**Duel** puts two players side by side on the same read. The right arena is mirrored, so glancing across does not help.

Touch, mouse, keyboard and gamepad all work. On a keyboard, arrows move and Space or Enter calls. In a duel it is arrows and Enter against WASD and Space.

## For the host

Hold the event name for a second and a half, or press **H**. Set the event name, the prizes left and the closing time. The big number is the score that wins right now.

![Host panel](docs/img/host.png)

Does the dial work? `./build.sh lab` simulates 200 booth days for each kind of crowd, with 40 prizes, 6 hours and 50 plays an hour:

| Crowd | Prizes given with the dial (5th to 95th percentile) | Prizes a fixed score would have cost |
|---|---|---|
| Mostly first-timers | 40 (39 to 40) | 10 (5 to 17) |
| Mixed | 40 (40 to 40) | 36 (27 to 46) |
| Mostly experienced | 40 (40 to 40) | 97 (83 to 109) |

These crowds are simulated players, not real visitors. The game uses them only as a starting guess, and real scores outweigh them after about 20 plays.

## How it is built

Kotlin, compiled to one script, with no runtime libraries. The renderer, the sounds and the QR codes are all made in code.

```mermaid
flowchart LR
  subgraph engine [engine: rules, no screen]
    R[Seeded reads] --> M[Match]
    M --> S[Scoring]
    S --> B[Board]
    B --> P[Prize dial]
    Q[QR encoder]
  end
  M --> W[web: stage, sound, input, screens]
  P --> W
  Q --> W
  M --> L[lab: simulated crowds]
  P --> L
  M --> T[21 engine tests]
  W --> E[7 browser tests with real taps]
```

The same rules run in the browser, in the tests and in the simulator. A match is a pure function of its seed, which is how a QR code can replay it.

### Build it

Open the folder in IntelliJ IDEA and choose a run configuration, or use a terminal:

```
./build.sh          # tests, then dist/
./build.sh lab      # balance and prize-dial tables
./inspect.sh        # IDEA's inspections, written to docs/idea-inspections.txt
```

The scripts use the Kotlin compiler and JUnit that ship inside IDEA, so nothing is downloaded. If IDEA is not in `/Applications`, set `IDEA` to its `Contents` folder. Tested on macOS with IntelliJ IDEA 2026.3.2.

More: [how JetBrains tools were used](JETBRAINS.md), [method](METHODOLOGY.md).

## Credits

Original names, art, sound and code. MIT licence. The typeface is [Archivo](https://github.com/Omnibus-Type/Archivo), under the SIL Open Font License.
