package lastseen

enum class Phase { READY, WATCH, DARK, REVEAL, DONE }

/** One player's calls for the current read and their results so far. */
class Seat {
    val calls = mutableListOf<Call>()
    val results = mutableListOf<ReadResult>()
    val total: Int get() = results.sumOf { it.points }
}

/**
 * The rules of a match with no idea what a screen is. The browser feeds it time and taps; the tests
 * and the lab feed it the same things without a browser.
 */
class Match(val seed: Int, seats: Int = 1) {
    val reads: List<Read> = ReadFactory.match(seed)
    val seats: List<Seat> = List(seats) { Seat() }
    var index = 0
        private set
    var phase = Phase.READY
        private set
    var phaseTime = 0.0
        private set
    var onPhase: (Phase) -> Unit = {}

    val read: Read get() = reads[index]
    val phaseLength: Double
        get() = when (phase) {
            Phase.READY -> if (index == 0) FIRST_READY else READY
            Phase.WATCH -> read.kind.watch
            Phase.DARK -> read.kind.dark
            Phase.REVEAL -> REVEAL
            Phase.DONE -> Double.POSITIVE_INFINITY
        }

    /** Seconds since the runners started moving. */
    val readTime: Double
        get() = when (phase) {
            Phase.READY -> 0.0
            Phase.WATCH -> phaseTime
            Phase.DARK -> read.kind.watch + phaseTime
            Phase.REVEAL, Phase.DONE -> read.kind.total
        }

    val darkLeft: Double get() = if (phase == Phase.DARK) 1 - phaseTime / read.kind.dark else 0.0

    fun advance(seconds: Double) {
        phaseTime += seconds
        while (phase != Phase.DONE && phaseTime >= phaseLength) {
            phaseTime -= phaseLength
            step()
        }
    }

    private fun step() {
        phase = when (phase) {
            Phase.READY -> Phase.WATCH
            Phase.WATCH -> Phase.DARK
            Phase.DARK -> {
                for (seat in seats) {
                    seat.results += Score.score(read, seat.calls)
                }
                Phase.REVEAL
            }

            Phase.REVEAL -> if (index == reads.lastIndex) Phase.DONE else {
                index++
                for (seat in seats) seat.calls.clear()
                Phase.READY
            }

            Phase.DONE -> Phase.DONE
        }
        onPhase(phase)
    }

    /**
     * Finger down: picks up a call that is under the finger, else places a new one, else moves the nearest.
     * Returns which call the finger now holds, or -1. Each finger keeps its own, so two can move at once.
     */
    fun press(seat: Int, spot: Vec): Int {
        if (phase != Phase.DARK) return NOTHING
        val calls = seats[seat].calls
        val near = calls.indices.minByOrNull { calls[it].spot.distanceTo(spot) }
        val held = when {
            near != null && calls[near].spot.distanceTo(spot) < GRAB -> near
            calls.size < read.kind.runners -> {
                calls += Call(spot, darkLeft)
                calls.lastIndex
            }

            else -> near ?: return NOTHING
        }
        drag(seat, held, spot)
        return held
    }

    fun drag(seat: Int, held: Int, spot: Vec) {
        val calls = seats[seat].calls
        if (phase != Phase.DARK || held !in calls.indices) return
        val limit = read.arena.size.toDouble()
        calls[held] = Call(Vec(spot.x.coerceIn(0.0, limit), spot.y.coerceIn(0.0, limit)), darkLeft)
    }

    /** True once two reads have ended with nobody making a call: the visitor has walked away. */
    val abandoned: Boolean
        get() = seats.all { seat -> seat.results.size >= 2 && seat.results.all { it.best == null } }

    companion object {
        const val NOTHING = -1
        const val FIRST_READY = 2.0
        const val READY = 1.3
        const val REVEAL = 2.6
        private const val GRAB = 0.8

        val LENGTH: Double = ReadKind.entries.sumOf { it.total + REVEAL } + FIRST_READY + READY * (ReadKind.entries.size - 1)
    }
}
