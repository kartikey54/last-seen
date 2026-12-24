package lastseen.lab

import lastseen.Bots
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
    println("Prize dial: 40 prizes, 6 hours, 50 plays an hour, 200 simulated days per row")
    println()
    println("| crowd | dial: prizes given (5th to 95th) | score asked, first hour and last hour | fixed score: prizes asked for (5th to 95th) |")
    println("|---|---|---|---|")
    val fixed = checkNotNull(PrizeDial.target(emptyList(), PRIZES, HOURS, RATE))
    for ((label, mix) in CROWDS) {
        val days = List(200) { day(mix, rng, fixed) }
        val given = days.map { it.given }.sorted()
        val asked = days.map { it.askedAtFixed }.sorted()
        val first = days.map { it.firstHour }.average().toInt()
        val last = days.map { it.lastHour }.average().toInt()
        println("| $label | ${given[100]} (${given[10]} to ${given[190]}) | $first and $last | ${asked[100]} (${asked[10]} to ${asked[190]}) |")
    }
    println()
    println("Fixed score used in the last column: $fixed")
}

private const val PRIZES = 40
private const val HOURS = 6.0
private const val RATE = 50.0

private val CROWDS = listOf(
    "mostly first-timers" to listOf(0.8, 0.18, 0.02),
    "mixed" to listOf(0.5, 0.4, 0.1),
    "mostly experienced" to listOf(0.15, 0.55, 0.3),
)

private class Day(val given: Int, val askedAtFixed: Int, val firstHour: Double, val lastHour: Double)

private fun day(mix: List<Double>, rng: Rng, fixed: Int): Day {
    val scores = mutableListOf<Int>()
    val plays = (RATE * HOURS).toInt()
    var given = 0
    var asked = 0
    val targets = mutableListOf<Pair<Double, Int>>()
    repeat(plays) { i ->
        val hoursLeft = HOURS - i / RATE
        val target = PrizeDial.target(scores, PRIZES - given, hoursLeft, RATE)
        val r = rng.unit()
        val skill = if (r < mix[0]) Skill.FIRST_TIMER else if (r < mix[0] + mix[1]) Skill.REGULAR else Skill.SHOTCALLER
        val score = Bots.play(rng.nextInt(), skill, rng)
        if (target != null && score >= target) given++
        if (score >= fixed) asked++
        if (target != null) targets += hoursLeft to target
        scores += score
    }
    return Day(
        given,
        asked,
        targets.filter { it.first > HOURS - 1 }.map { it.second }.average(),
        targets.filter { it.first <= 1 }.map { it.second }.ifEmpty { listOf(0) }.average(),
    )
}
