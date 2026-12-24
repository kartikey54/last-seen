package lastseen

/** One runner's route: a chain of neighbouring cells walked at a constant speed (cells per second). */
class Route(val cells: List<Cell>, val speed: Double) {
    val length: Double get() = (cells.size - 1).toDouble()

    fun at(time: Double): Vec {
        val d = time * speed
        // Averaging a point just behind and just ahead rounds the corners without leaving the lane.
        return (along(d - CORNER) + along(d + CORNER)) * 0.5
    }

    private fun along(distance: Double): Vec {
        val d = distance.coerceIn(0.0, length)
        val i = d.toInt().coerceAtMost(cells.size - 2)
        val a = cells[i].centre
        val b = cells[i + 1].centre
        val k = d - i
        return Vec(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k)
    }

    fun turnsBetween(from: Double, to: Double): Int = (1 until cells.size - 1).count { i ->
        val t = i / speed
        t > from && t < to && !straight(cells[i - 1], cells[i], cells[i + 1])
    }

    private companion object {
        const val CORNER = 0.28
        fun straight(a: Cell, b: Cell, c: Cell) = c.col - b.col == b.col - a.col && c.row - b.row == b.row - a.row
    }
}

/** Footsteps heard in the dark: the runner is somewhere inside this circle at [time]. */
data class Noise(val time: Double, val centre: Vec, val radius: Double)

enum class ReadKind(
    val title: String,
    val hint: String,
    val runners: Int,
    val watch: Double,
    val dark: Double,
    val speed: Double,
    val noises: List<Double>,
    val weight: Int,
) {
    OPENER("Opener", "They keep moving in the dark.", 1, 3.0, 2.2, 2.1, emptyList(), 1),
    ROTATE("Rotate", "They will turn. Rings are footsteps.", 1, 3.0, 3.0, 2.4, listOf(0.6), 1),
    SPLIT("Split", "Two runners. Two calls.", 2, 3.6, 2.8, 2.1, listOf(0.55), 1),
    FAKE("Fake", "This one doubles back.", 1, 2.8, 3.4, 2.5, listOf(0.35, 0.72), 1),
    CLUTCH("Clutch", "Three runners. Double points.", 3, 4.2, 3.6, 2.0, listOf(0.4, 0.72), 2),
    ;

    val total: Double get() = watch + dark
}

/** Everything that is fixed about one read before it is shown. */
class Read(val kind: ReadKind, val arena: Arena, val routes: List<Route>, val noises: List<List<Noise>>) {
    fun answers(): List<Vec> = routes.map { it.at(kind.total) }
}

object ReadFactory {
    private const val NOISE_JITTER = 0.45
    private const val NOISE_RADIUS = 1.0
    private const val MIN_SPREAD = 2.5
    private const val TRIES = 400

    fun match(seed: Int): List<Read> {
        val rng = Rng(seed)
        val first = rng.below(Arena.ALL.size)
        return ReadKind.entries.mapIndexed { i, kind -> read(kind, Arena.ALL[(first + i) % Arena.ALL.size], rng) }
    }

    fun read(kind: ReadKind, arena: Arena, rng: Rng): Read {
        val routes = mutableListOf<Route>()
        repeat(kind.runners) {
            var best: Route? = null
            for (attempt in 0 until TRIES) {
                val candidate = walk(kind, arena, rng)
                if (!fair(kind, candidate)) continue
                best = candidate
                // Runners that finish on top of each other would make two calls into one.
                if (routes.all { it.at(kind.total).distanceTo(candidate.at(kind.total)) >= MIN_SPREAD }) break
            }
            routes += checkNotNull(best) { "no fair route for $kind on ${arena.name}" }
        }
        val noises = routes.map { route ->
            kind.noises.map { fraction ->
                val time = kind.watch + kind.dark * fraction
                val p = route.at(time)
                val centre = Vec(
                    p.x + rng.between(-NOISE_JITTER, NOISE_JITTER),
                    p.y + rng.between(-NOISE_JITTER, NOISE_JITTER),
                )
                Noise(time, centre, NOISE_RADIUS)
            }
        }
        return Read(kind, arena, routes, noises)
    }

    private fun walk(kind: ReadKind, arena: Arena, rng: Rng): Route {
        val steps = (kind.total * kind.speed).toInt() + 3
        val cells = mutableListOf(rng.pick(arena.floor))
        cells += rng.pick(arena.exits(cells[0]))
        val flipAt = if (kind == ReadKind.FAKE) ((kind.watch + kind.dark * 0.2) * kind.speed).toInt() + 1 else -1
        while (cells.size <= steps) {
            val here = cells.last()
            val before = cells[cells.size - 2]
            val ahead = arena.exits(here).filter { it != before }
            cells += if (cells.size - 1 == flipAt || ahead.isEmpty()) before else rng.pick(ahead)
        }
        return Route(cells, kind.speed)
    }

    private fun fair(kind: ReadKind, route: Route): Boolean {
        val turns = route.turnsBetween(kind.watch, kind.total)
        // Something must be learnable: a turn after the last footsteps would be a coin toss.
        val lastNoise = kind.noises.lastOrNull()?.let { kind.watch + kind.dark * it } ?: kind.watch
        val late = route.turnsBetween(lastNoise, kind.total)
        return when (kind) {
            ReadKind.OPENER -> turns == 0
            ReadKind.ROTATE -> turns in 1..2 && late == 0
            ReadKind.FAKE -> late <= 1
            else -> late <= 1 && turns <= 3
        }
    }
}
