package lastseen

/** One finished play. Three letters and a score: nothing that identifies a visitor. */
data class Entry(val name: String, val score: Int, val at: Double, val seed: Int, val won: Boolean) {
    fun encode(): String = listOf(name, score, at.toLong(), seed, if (won) 1 else 0).joinToString(",")

    companion object {
        fun decode(line: String): Entry? {
            val f = line.split(",")
            if (f.size != 5) return null
            return Entry(
                Names.clean(f[0]),
                f[1].toIntOrNull() ?: return null,
                f[2].toDoubleOrNull() ?: return null,
                f[3].toIntOrNull() ?: return null,
                f[4] == "1",
            )
        }
    }
}

object Names {
    const val LENGTH = 3
    private val BLOCKED = setOf(
        "ASS", "CUM", "FAG", "FCK", "FUC", "FUK", "FUX", "JEW", "KKK", "NIG", "NGR", "SEX", "TIT", "WTF",
        "CNT", "DIK", "DIC", "COK", "SHT", "SUK", "VAG", "PNS", "KYS", "GAY", "GEY", "PIS", "POO", "RAP",
    )

    fun clean(raw: String): String = raw.uppercase().filter { it in 'A'..'Z' }.take(LENGTH).padEnd(LENGTH, 'A')

    fun allowed(name: String): Boolean = name !in BLOCKED
}

class Board(saved: List<Entry> = emptyList()) {
    val entries: List<Entry>
        field = saved.toMutableList()

    fun add(entry: Entry) {
        entries += entry
    }

    /** The best entries played at or after [since]. */
    fun top(count: Int, since: Double = 0.0): List<Entry> = entries.filter { it.at >= since }
        .sortedWith(compareByDescending<Entry> { it.score }.thenBy { it.at }).take(count)

    fun rankOf(score: Int, since: Double = 0.0): Int = entries.count { it.at >= since && it.score > score } + 1

    /** Share of the day's earlier players this score beats, or null while there are too few to be meaningful. */
    fun beats(score: Int, since: Double = 0.0): Int? {
        val day = entries.filter { it.at >= since }
        return if (day.size < 10) null else day.count { it.score < score } * 100 / day.size
    }

    /** Plays per hour over the recent past, or null until there is enough of a queue to measure. */
    fun perHour(now: Double): Double? {
        val recent = entries.filter { now - it.at < WINDOW }
        if (recent.size < 8) return null
        val span = (now - recent.minOf { it.at }).coerceAtLeast(5 * 60_000.0)
        return recent.size * 3_600_000.0 / span
    }

    fun encode(): String = entries.joinToString("\n") { it.encode() }

    fun csv(): String = "initials,score,unix_ms,seed,won_prize\n" + encode() + "\n"

    companion object {
        private const val WINDOW = 90 * 60_000.0
        fun decode(text: String) = Board(text.lines().mapNotNull { Entry.decode(it) })
    }
}

/** The part of a take-home link after the '#': the same five reads, and a score to beat. */
data class Challenge(val seed: Int, val score: Int, val name: String) {
    fun encode(): String = "c=${seed.toUInt().toString(36)}.${score.toString(36)}.$name"

    companion object {
        fun decode(fragment: String): Challenge? {
            val f = fragment.removePrefix("#").removePrefix("c=").split(".")
            if (f.size != 3) return null
            val seed = f[0].toUIntOrNull(36)?.toInt() ?: return null
            val score = f[1].toIntOrNull(36)?.takeIf { it in 0..Score.MAX } ?: return null
            return Challenge(seed, score, Names.clean(f[2]).takeIf { Names.allowed(it) } ?: "AAA")
        }
    }
}
