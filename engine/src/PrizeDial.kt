package lastseen

import kotlin.math.roundToInt

/**
 * Turns "I have 40 shirts and six hours" into a score to beat.
 *
 * The host states prizes left and hours left. The dial looks at what this crowd has scored so far
 * and picks the score that should hand out the remaining prizes over the remaining time. It moves as
 * the day goes, so a strong crowd does not empty the box by noon and a shy one does not leave it full.
 */
object PrizeDial {
    private const val STEP = 50

    /** How many real scores it takes for the crowd to outweigh the simulated starting point. */
    private const val PRIOR_WEIGHT = 20.0
    private const val RECENT = 150
    private const val EASIEST = 0.6

    /** Scores from a simulated mixed crowd, sorted. Used alone only before the first visitor. */
    val prior: List<Int> by lazy {
        val rng = Rng(20_27)
        List(400) { i ->
            val skill = when {
                i % 10 < 5 -> Skill.FIRST_TIMER
                i % 10 < 9 -> Skill.REGULAR
                else -> Skill.SHOTCALLER
            }
            Bots.play(rng.nextInt(), skill, rng)
        }.sorted()
    }

    fun target(scores: List<Int>, prizesLeft: Int, hoursLeft: Double, playersPerHour: Double): Int? {
        if (prizesLeft <= 0) return null
        val expected = playersPerHour * hoursLeft
        // Even with prizes to spare near closing time, a win should mean beating a fair part of the crowd.
        val share = if (expected <= 0) EASIEST else (prizesLeft / expected).coerceAtMost(EASIEST)
        val seen = scores.takeLast(RECENT)
        val priorEach = PRIOR_WEIGHT / prior.size
        val weighted = (seen.map { it to 1.0 } + prior.map { it to priorEach }).sortedByDescending { it.first }
        val goal = weighted.sumOf { it.second } * share
        var passed = 0.0
        for ((score, weight) in weighted) {
            passed += weight
            if (passed >= goal) return ((score / STEP.toDouble()).roundToInt() * STEP).coerceIn(STEP, Score.MAX)
        }
        return STEP
    }
}
