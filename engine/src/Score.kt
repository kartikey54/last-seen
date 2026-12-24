package lastseen

/** A placed call: where, and how much of the dark was still left when it was last moved (0..1). */
data class Call(val spot: Vec, val nerve: Double)

data class CallResult(val call: Call?, val answer: Vec, val miss: Double?, val points: Int) {
    val deadOn: Boolean get() = miss != null && miss <= Score.DEAD_ON
}

data class ReadResult(val kind: ReadKind, val calls: List<CallResult>) {
    val points: Int get() = calls.sumOf { it.points }
    val best: Double? get() = calls.mapNotNull { it.miss }.minOrNull()
}

object Score {
    const val DEAD_ON = 0.5
    private const val REACH = 4.0
    private const val FULL = 1000.0
    private const val NERVE_BONUS = 0.25

    /** The most a perfect match can earn: every call dead on, placed the instant the lights go. */
    val MAX: Int = ReadKind.entries.sumOf { (FULL * it.weight * (1 + NERVE_BONUS)).toInt() }

    /** 1 inside half a cell, 0 at four cells, and falling fastest near the target. */
    fun accuracy(miss: Double): Double {
        if (miss <= DEAD_ON) return 1.0
        if (miss >= REACH) return 0.0
        val k = 1 - (miss - DEAD_ON) / (REACH - DEAD_ON)
        return k * (0.4 + 0.6 * k)
    }

    fun score(read: Read, calls: List<Call>): ReadResult {
        val answers = read.answers()
        val each = FULL * read.kind.weight / answers.size
        // Calls are not labelled, so take the pairing that is kindest to the player.
        val best = permutations(answers.indices.toList()).map { order ->
            answers.indices.map { a ->
                val call = calls.getOrNull(order[a])
                val miss = call?.spot?.distanceTo(answers[a])
                val points = if (call == null || miss == null) 0.0
                else each * accuracy(miss) * (1 + NERVE_BONUS * call.nerve.coerceIn(0.0, 1.0))
                CallResult(call, answers[a], miss, points.toInt())
            }
        }.maxWith(compareBy<List<CallResult>> { r -> r.sumOf { it.points } }.thenBy { r -> -r.sumOf { it.miss ?: 0.0 } })
        return ReadResult(read.kind, best)
    }

    private fun permutations(items: List<Int>): List<List<Int>> =
        if (items.size <= 1) listOf(items)
        else items.flatMap { head -> permutations(items - head).map { listOf(head) + it } }
}
