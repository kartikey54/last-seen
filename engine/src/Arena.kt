package lastseen

import kotlin.math.sqrt

data class Vec(val x: Double, val y: Double) {
    operator fun plus(o: Vec) = Vec(x + o.x, y + o.y)
    operator fun times(k: Double) = Vec(x * k, y * k)
    fun distanceTo(o: Vec): Double {
        val dx = x - o.x
        val dy = y - o.y
        return sqrt(dx * dx + dy * dy)
    }
}

data class Cell(val col: Int, val row: Int) {
    val centre: Vec get() = Vec(col + 0.5, row + 0.5)
}

/** A solid block of the arena, in cells. [height] only matters to the renderer. */
data class Block(val col: Int, val row: Int, val cols: Int, val rows: Int, val height: Double)

/**
 * A square arena of one-cell-wide lanes between solid blocks. Lanes never widen and never dead-end,
 * so a runner's future is always a short list of options. That is what makes a read possible.
 */
class Arena(val name: String, plan: String) {
    private val rows: List<String> = plan.trimIndent().lines()
    val size: Int = rows.size
    val floor: List<Cell> =
        rows.flatMapIndexed { r, line -> line.mapIndexedNotNull { c, ch -> if (ch == '.') Cell(c, r) else null } }
    val blocks: List<Block> = mergeBlocks()

    init {
        require(rows.all { it.length == size }) { "$name must be square" }
    }

    fun isFloor(col: Int, row: Int): Boolean = row in 0 until size && col in 0 until size && rows[row][col] == '.'

    fun exits(cell: Cell): List<Cell> = STEPS
        .map { Cell(cell.col + it.col, cell.row + it.row) }
        .filter { isFloor(it.col, it.row) }

    fun isJunction(cell: Cell): Boolean = exits(cell).size > 2

    private fun mergeBlocks(): List<Block> {
        val taken = mutableSetOf<Cell>()
        val out = mutableListOf<Block>()
        for (r in 0 until size) for (c in 0 until size) {
            fun free(col: Int, row: Int) = rows[row][col] != '.' && Cell(col, row) !in taken
            if (!free(c, r)) continue
            var w = 1
            while (c + w < size && free(c + w, r)) w++
            var h = 1
            while (r + h < size && (c until c + w).all { free(it, r + h) }) h++
            for (y in r until r + h) for (x in c until c + w) taken += Cell(x, y)
            out += Block(c, r, w, h, HEIGHTS[out.size * 5 % HEIGHTS.size])
        }
        return out
    }

    companion object {
        private val STEPS = listOf(Cell(1, 0), Cell(-1, 0), Cell(0, 1), Cell(0, -1))
        private val HEIGHTS = listOf(0.9, 1.5, 1.1, 1.8, 1.3, 1.0, 1.6)

        val DEPOT = Arena(
            "Depot",
            """
            .............
            .####.######.
            .####.######.
            .####........
            ....##.##.##.
            .##.##.##.##.
            .##.##.##.##.
            .##.##....##.
            .......##....
            .####.###.##.
            .####.###.##.
            .####.###.##.
            .............
            """,
        )
        val TERRACE = Arena(
            "Terrace",
            """
            .............
            .##.#####.##.
            .##.#####.##.
            .##.......##.
            .##.##.##.##.
            ....##.##....
            .##.......##.
            .##.##.##.##.
            .##.##.##.##.
            .............
            .#####.#####.
            .#####.#####.
            .............
            """,
        )
        val CISTERN = Arena(
            "Cistern",
            """
            .............
            .###.###.###.
            .###.###.###.
            .###.....###.
            .....###.....
            .###.###.###.
            .###.###.###.
            .###.###.###.
            .....###.....
            .###.....###.
            .###.###.###.
            .###.###.###.
            .............
            """,
        )
        val ALL = listOf(DEPOT, TERRACE, CISTERN)
    }
}
