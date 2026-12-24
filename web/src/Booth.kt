package lastseen.web

import lastseen.Board
import lastseen.Entry
import lastseen.PrizeDial

/** What the host set up, and everything played so far. Lives in this browser only. */
class Booth {
    var event = "Booth"
    var prizesOn = false
    var prizesLeft = 40
    var closesAt = 0.0
    var link = ""
    var sound = true
    var calm = false

    /** Optional. Keeps visitors out of the host panel; it is a latch, not security. */
    var code = ""
    var board = Board()
        private set
    var storageWorks = true
        private set

    val hoursLeft: Double get() = ((closesAt - now()) / HOUR).coerceAtLeast(0.0)

    fun closeIn(hours: Double) {
        closesAt = now() + hours * HOUR
    }

    /** The score that wins right now, or null when no prize is on offer. */
    fun target(): Int? {
        if (!prizesOn || hoursLeft <= 0) return null
        val scores = board.entries.map { it.score }
        return PrizeDial.target(scores, prizesLeft, hoursLeft, board.perHour(now()) ?: GUESS)
    }

    fun record(entry: Entry) {
        board.add(entry)
        save()
    }

    fun clearBoard() {
        board = Board()
        save()
    }

    fun load() {
        val saved = try {
            localStorage.getItem(SETTINGS)?.split("\n") to localStorage.getItem(SCORES)
        } catch (_: Throwable) {
            storageWorks = false
            return
        }
        saved.second?.let { board = Board.decode(it) }
        val s = saved.first ?: return
        if (s.size < 7) return
        event = s[0]
        prizesOn = s[1] == "1"
        prizesLeft = s[2].toIntOrNull() ?: prizesLeft
        closesAt = s[3].toDoubleOrNull() ?: 0.0
        link = s[4]
        sound = s[5] == "1"
        calm = s[6] == "1"
        code = s.getOrElse(7) { "" }
    }

    fun save() {
        fun flag(b: Boolean) = if (b) "1" else "0"
        val settings = listOf(event, flag(prizesOn), "$prizesLeft", "$closesAt", link, flag(sound), flag(calm), code)
        storageWorks = try {
            localStorage.setItem(SETTINGS, settings.joinToString("\n") { it.replace("\n", " ") })
            localStorage.setItem(SCORES, board.encode())
            true
        } catch (_: Throwable) {
            false
        }
    }

    companion object {
        const val HOUR = 3_600_000.0

        /** Plays per hour assumed until the queue can be measured. */
        const val GUESS = 45.0
        private const val SETTINGS = "last-seen.booth"
        private const val SCORES = "last-seen.scores"
    }
}
