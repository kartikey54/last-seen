package lastseen

/**
 * Simulated visitors. They are a model, not data: they stand in for a crowd until a booth has its
 * own scores, and they let the lab check that better reading earns more points.
 */
enum class Skill(val drift: Double, val lost: Double, val hearing: Double, val nerve: Double, val asleep: Double) {
    /** Guesses from where the runner vanished and often picks the wrong lane. */
    FIRST_TIMER(drift = 1.7, lost = 0.5, hearing = 0.35, nerve = 0.35, asleep = 0.08),

    /** Keeps count, uses most of the footsteps. */
    REGULAR(drift = 0.95, lost = 0.25, hearing = 0.75, nerve = 0.35, asleep = 0.02),

    /** Reads speed well and trusts the rings. */
    SHOTCALLER(drift = 0.45, lost = 0.08, hearing = 0.97, nerve = 0.4, asleep = 0.0),
}

object Bots {
    fun play(seed: Int, skill: Skill, rng: Rng): Int = ReadFactory.match(seed).sumOf { read ->
        val calls = read.routes.indices.mapNotNull { call(read, it, skill, rng) }
        Score.score(read, calls).points
    }

    private fun call(read: Read, runner: Int, skill: Skill, rng: Rng): Call? {
        if (rng.unit() < skill.asleep) return null
        val route = read.routes[runner]
        val kind = read.kind
        val heard = read.noises[runner].lastOrNull()?.takeIf { rng.unit() < skill.hearing }
        val from = heard?.time ?: kind.watch
        val blind = kind.total - from
        val truth = route.at(kind.total)
        val wrongLane = route.turnsBetween(from, kind.total) > 0 && rng.unit() < skill.lost ||
                heard == null && kind.noises.isNotEmpty() && rng.unit() < skill.lost
        val spread = skill.drift * (0.45 + 0.3 * blind)
        val base = if (wrongLane) route.at(from) else truth
        val spot = Vec(base.x + rng.gaussian() * spread * 0.7, base.y + rng.gaussian() * spread * 0.7)
        // Waiting for the footsteps costs nerve, so a caller who used them cannot also be early.
        val latest = if (heard == null) 1.0 else 1 - kind.noises.last()
        return Call(spot, latest * (skill.nerve + (1 - skill.nerve) * rng.unit()))
    }
}
