# Last Seen

Watch the runner. The lights go out. Tap where they will be when the lights come back.

![Title screen: the arena in the dark, a prize score and today's board](docs/img/title.png)

Last Seen is a 52-second game for an esports booth. It takes one finger, you learn it by watching, and it is about one skill: knowing where someone is when you cannot see them.

**Play it now:** <https://kartikey54.github.io/last-seen/dist/>, or download this repository and open `dist/index.html`. There is nothing to install and the downloaded copy needs no network.

## Why a booth needs this

A full match is long, and hard to step into as a beginner. A booth can end up with a few confident players at the machines and a crowd that only watches. Whoever runs the booth has three more problems: the queue, the prize box, and what to do when nobody is playing.

| Problem | What the game does |
|---|---|
| Newcomers will not step up | One action, taught by the idle screen playing itself |
| The queue stalls | Every match is 52 seconds, however well it goes, plus a moment to sign the board |
| People waiting are bored | The queue sees exactly what the player sees, so everyone can make the call too |
| Prizes run out by noon, or are left over | The prize dial sets the score to beat from prizes left, hours left and how the crowd is really scoring |
| Visitors leave and forget | With a hosted copy, a QR code carries the same five reads home, with a score to beat |
| Venue Wi-Fi and privacy | Runs offline. Stores three letters, a score and the time of play, and sends nothing |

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

**Duel** puts two players side by side on the same read. The right arena is mirrored, so glancing across does not help. On a portrait screen the arenas stack.

![Duel](docs/img/duel.png)

Touch, mouse, keyboard and gamepad all work. On a keyboard, arrows move and Space or Enter calls. In a duel it is arrows and Enter against WASD and Space.

## For the host

Hold the event name for a second and a half, or press **H**. A host code keeps visitors out. Set the event name, the prizes left and the closing time. The big number is the score that wins right now.

QR codes need the game to be on the web somewhere, because a phone has to open it. On a hosted page they work at once. When the booth runs from a file, paste the web address into the host panel, or the code stays hidden.

![Host panel](docs/img/host.png)

Does the dial work? `./build.sh lab` simulates 200 booth days per row, with 40 prizes and 6 hours. The dial is told neither how good the crowd is nor how fast people arrive. It has to find out, as it would at an event.

| Crowd | Plays an hour | Prizes given with the dial (5th to 95th percentile) | Winners at a fixed score |
|---|---|---|---|
| Mostly first-timers | 25 | 40 (38 to 40) | 6 (2 to 10) |
| Mostly first-timers | 50 | 40 (39 to 40) | 11 (6 to 16) |
| Mixed | 25 | 40 (39 to 40) | 20 (14 to 28) |
| Mixed | 50 | 40 (39 to 40) | 41 (33 to 52) |
| Mostly experienced | 25 | 40 (40 to 40) | 52 (41 to 61) |
| Mostly experienced | 50 | 40 (40 to 40) | 104 (90 to 118) |

In a typical simulated day the last prize goes in the final 12 minutes. The visitors here are simulated, by the same model the dial uses as its starting guess, and no real queue has played yet. The fixed score is what the dial would ask at opening time. A host who kept adjusting it by hand would do better than that column.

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
  M --> T[25 engine tests]
  W --> E[8 browser tests with real taps]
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

Original names, art, sound and code. MIT licence. The narration in the demo video is [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache 2.0. The typeface is [Archivo](https://github.com/Omnibus-Type/Archivo), under the SIL Open Font License.
