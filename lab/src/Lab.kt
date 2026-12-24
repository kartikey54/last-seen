package lastseen.lab

import lastseen.Board
import lastseen.Bots
import lastseen.Entry
import lastseen.Match
import lastseen.PrizeDial
import lastseen.Rng
import lastseen.Score
import lastseen.Skill

/** `./build.sh lab`: does skill pay, how long is a match, and does the prize dial land? */
fun main() {
    println("Match length: ${"%.1f".format(Match.LENGTH)} s, best possible score: ${Score.MAX}")
    println()
    println("| simulated player | 10th | median | 90th |")
    println("|---|---|---|---|")
    val rng = Rng(7)
    for (skill in Skill.entries) {
        val s = List(4000) { Bots.play(rng.nextInt(), skill, rng) }.sorted()
        println("| ${skill.name.lowercase()} | ${s[400]} | ${s[2000]} | ${s[3600]} |")
    }
    println()
    println("Prize dial: 40 prizes, 6 hours, 200 simulated days per row. The dial is told neither the crowd nor the pace.")
    println()
    println("| crowd | plays an hour | dial: prizes given (5th to 95th) | hours left when the last prize went | fixed score: winners (5th to 95th) |")
    println("|---|---|---|---|---|")
    val fixed = checkNotNull(PrizeDial.target(emptyList(), PRIZES, HOURS, GUESS))
    for ((label, mix) in CROWDS) for (rate in listOf(25.0, 50.0)) {
        val days = List(200) { day(mix, rate, rng, fixed) }
        val given = days.map { it.given }.sorted()
        val asked = days.map { it.askedAtFixed }.sorted()
        val spare = days.map { it.spareHours }.sorted()
        println(
            "| $label | ${rate.toInt()} | ${given[100]} (${given[10]} to ${given[190]}) | " +
                    "${"%.1f".format(spare[100])} | ${asked[100]} (${asked[10]} to ${asked[190]}) |",
        )
    }
    println()
    println("Fixed score used in the last column: $fixed")
}

private const val PRIZES = 40
private const val HOURS = 6.0
private const val HOUR_MS = 3_600_000.0

/** What the game assumes until it can measure the queue. */
private const val GUESS = 45.0

private val CROWDS = listOf(
    "mostly first-timers" to listOf(0.8, 0.18, 0.02),
    "mixed" to listOf(0.5, 0.4, 0.1),
    "mostly experienced" to listOf(0.15, 0.55, 0.3),
)

private class Day(val given: Int, val askedAtFixed: Int, val spareHours: Double)

/** Visitors arrive at uneven gaps. The dial sees only the board, exactly as in the game. */
private fun day(mix: List<Double>, rate: Double, rng: Rng, fixed: Int): Day {
    val board = Board()
    var given = 0
    var asked = 0
    var spare = 0.0
    var hour = 0.0
    while (true) {
        hour += rng.between(0.2, 1.8) / rate
        if (hour >= HOURS) return Day(given, asked, spare)
        val now = hour * HOUR_MS
        val target = PrizeDial.target(board.entries.map { it.score }, PRIZES - given, HOURS - hour, board.perHour(now) ?: GUESS)
        val r = rng.unit()
        val skill = if (r < mix[0]) Skill.FIRST_TIMER else if (r < mix[0] + mix[1]) Skill.REGULAR else Skill.SHOTCALLER
        val seed = rng.nextInt()
        val score = Bots.play(seed, skill, rng)
        val won = target != null && score >= target
        if (won && ++given == PRIZES) spare = HOURS - hour
        if (score >= fixed) asked++
        board.add(Entry("BOT", score, now, seed, won))
    }
}
