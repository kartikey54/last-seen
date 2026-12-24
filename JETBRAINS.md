# How IntelliJ IDEA was used

Last Seen is written in Kotlin and built, tested, formatted and inspected with IntelliJ IDEA 2026.3.2. IDEA was driven from its command line, so every step here can be repeated with a script in this repository.

| Job | What did it | Where to look |
|---|---|---|
| Compile to JavaScript and to the JVM | The Kotlin compiler bundled with IDEA | `build.sh` |
| Run 25 engine tests | IDEA's bundled JUnit and runtime | `engine/test`, `./build.sh test` |
| Simulate crowds | The same engine on IDEA's runtime | `lab/src`, `./build.sh lab` |
| Keep one code style | IDEA's formatter with the project style | `.idea/codeStyles` |
| Find mistakes | IDEA's inspections over Kotlin, CSS, HTML, JavaScript, shell and prose | `inspect.sh`, [before](docs/idea-inspections-before.txt), [after](docs/idea-inspections.txt) |
| Start work in one click | Shared run configurations | `.idea/runConfigurations` |

## What the inspections changed

- **Dead code.** A countdown sound was written and never played. It is gone.
- **A simpler leaderboard.** IDEA suggested an explicit backing field for the list of scores. `Board` now has one list instead of a private one and a public view of it.
- **Clearer loops.** Three loops now name the parts they use (`for ((heard, centre, radius) in ...)`).
- **A safer build script.** The script listed files by parsing `ls`. It now uses a plain loop.

## Two things that went wrong

**The project looked clean when it was not being read.** With the engine as a JVM module and the browser code as a JavaScript module, IDEA could not see one from the other. Linking the engine folder into the browser module did not help: IDEA then reported 206 pieces of "unreachable code" in a file that plainly runs, because a type it could not find made everything after it look dead. A function with a known flaw, planted in the browser code, went unreported. The fix was to put both in one JavaScript module and give the simulator the compiled engine as a library. The planted flaw was then reported, and the false alarms were gone.

**An old answer.** One report listed a file that had already been deleted, because IDEA was reading a cached view of the folder. The report in this repository was taken with a clean cache.

## What is left

`docs/idea-inspections.txt` has the current list. No finding is about the Kotlin logic. What remains is CSS values and classes that Kotlin sets while the game runs, the compiled script that only exists after a build, Playwright calls in a folder where Playwright is not installed, eight similar lines in two duel tests, and grammar suggestions on prose.
