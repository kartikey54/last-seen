package lastseen.web

import lastseen.Arena
import lastseen.Block
import lastseen.Call
import lastseen.Match
import lastseen.Phase
import lastseen.Read
import lastseen.ReadResult
import lastseen.Route
import lastseen.Vec
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** A colour with a lit and an unlit value. The whole look of the game is moving between the two. */
private class Tone(private val dark: Triple<Int, Int, Int>, private val lit: Triple<Int, Int, Int>) {
    fun at(light: Double): String {
        fun mix(a: Int, b: Int) = (a + (b - a) * light).toInt()
        return "rgb(${mix(dark.first, lit.first)},${mix(dark.second, lit.second)},${mix(dark.third, lit.third)})"
    }
}

private val FLOOR = Tone(Triple(38, 34, 52), Triple(233, 222, 201))
private val FLOOR_EDGE = Tone(Triple(28, 25, 40), Triple(196, 180, 156))
private val SLAB = Tone(Triple(14, 12, 20), Triple(120, 101, 84))
private val TOP = Tone(Triple(68, 62, 90), Triple(253, 249, 240))
private val SIDE_LIT = Tone(Triple(28, 25, 39), Triple(214, 201, 180))
private val SIDE_SHADE = Tone(Triple(20, 17, 29), Triple(160, 143, 124))
private val DOTS = Tone(Triple(112, 103, 140), Triple(190, 174, 150))

private val RECESS = Tone(Triple(57, 51, 76), Triple(240, 231, 213))
private val LEAF_SHADE = Tone(Triple(30, 28, 40), Triple(178, 176, 140))
private val LEAF = Tone(Triple(50, 58, 72), Triple(122, 150, 104))
private val LEAF_TOP = Tone(Triple(62, 72, 86), Triple(160, 184, 134))
private val WATER = Tone(Triple(34, 44, 70), Triple(126, 178, 196))
private val WATER_TOP = Tone(Triple(44, 58, 90), Triple(168, 208, 220))
private val GLASS = Tone(Triple(38, 34, 52), Triple(196, 208, 208))
private val LAMP = Tone(Triple(112, 88, 74), Triple(210, 220, 218))

const val RUNNER = "#f2431b"
private const val RUNNER_DEEP = "#b32a0c"
private const val RING = "#ffb27a"
val SEAT_COLOURS = listOf("#2f9bff", "#ffc928")
private const val INK = "#17131f"

/** Where an arena sits on the canvas. The second duel seat is mirrored, so a glance across does not help. */
class View(val left: Double, val top: Double, val side: Double, val mirror: Boolean = false) {
    fun toArena(x: Double, y: Double, arena: Arena): Vec {
        val unit = side / arena.size
        val ax = (x - left) / unit
        return Vec(if (mirror) arena.size - ax else ax, (y - top) / unit)
    }

    fun contains(x: Double, y: Double, slack: Double): Boolean =
        x > left - slack && y > top - slack && x < left + side + slack && y < top + side + slack
}

/** Draws one arena as a lit architectural model seen from straight above. */
class Stage(private val g: Canvas) {
    private lateinit var view: View
    private var unit = 1.0
    private var half = 6.5
    private var eye = Vec(6.5, 6.5)

    fun draw(view: View, match: Match, seat: Int, light: Double, clock: Double, cursor: Vec?, calm: Boolean) {
        this.view = view
        val read = match.read
        unit = view.side / read.arena.size
        half = read.arena.size / 2.0
        val sway = if (calm) 0.0 else 0.5
        eye = Vec(half + sin(clock * 0.31) * sway, half + sin(clock * 0.23 + 1) * sway)
        g.save()
        ground(read.arena, light)
        when (match.phase) {
            Phase.READY -> read.routes.forEach { runner(it, 0.0, 1.0, clock, waiting = true) }
            Phase.WATCH -> read.routes.forEach { steps(it, match.readTime); runner(it, match.readTime, 1.0, clock) }
            Phase.DARK -> {
                // The runner is still there for the moment the light takes to die.
                if (light > 0.02) read.routes.forEach { runner(it, read.kind.watch, light, clock) }
            }

            else -> trails(read, match.phaseTime)
        }
        blocks(read.arena, light)
        val calls = match.seats[seat].calls
        if (match.phase == Phase.DARK) {
            rings(read, match.readTime)
            calls.forEach { marker(it, SEAT_COLOURS[seat], clock) }
            if (cursor != null) crosshair(cursor, SEAT_COLOURS[seat])
            fuse(match.darkLeft, SEAT_COLOURS[seat])
        }
        if (match.phase == Phase.REVEAL || match.phase == Phase.DONE) {
            val t = if (match.phase == Phase.DONE) 9.0 else match.phaseTime
            read.routes.forEach { runner(it, read.kind.total, min(1.0, t / 0.25), clock, waiting = true) }
            match.seats[seat].results.lastOrNull()?.let { verdict(it, SEAT_COLOURS[seat], t) }
        }
        g.restore()
    }

    // Projection: the camera hangs above the middle, so anything with height leans away from it.

    private fun px(x: Double, y: Double, z: Double = 0.0): Pair<Double, Double> {
        val k = CAMERA / (CAMERA - z)
        val wx = eye.x + (x - eye.x) * k
        val wy = eye.y + (y - eye.y) * k
        return Pair(view.left + (if (view.mirror) half * 2 - wx else wx) * unit, view.top + wy * unit)
    }

    private fun polygon(vararg points: Pair<Double, Double>) {
        points.forEachIndexed { i, (x, y) -> if (i == 0) g.moveTo(x, y) else g.lineTo(x, y) }
        g.closePath()
    }

    private fun ground(arena: Arena, light: Double) {
        val pad = unit * 0.28
        val r = unit * 0.35
        g.fillStyle = SLAB.at(light)
        g.beginPath()
        g.roundRect(view.left - pad, view.top - pad + unit * 0.3, view.side + pad * 2, view.side + pad * 2, r)
        g.fill()
        val glow = g.createRadialGradient(
            view.left + view.side * 0.38, view.top + view.side * 0.3, unit,
            view.left + view.side * 0.5, view.top + view.side * 0.5, view.side * 0.8,
        )
        glow.addColorStop(0.0, FLOOR.at(light))
        glow.addColorStop(1.0, FLOOR_EDGE.at(light))
        g.fillStyle = glow
        g.beginPath()
        g.roundRect(view.left - pad, view.top - pad, view.side + pad * 2, view.side + pad * 2, r)
        g.fill()
        shadows(arena, light)
        g.fillStyle = DOTS.at(light)
        for (cell in arena.floor) {
            val (x, y) = px(cell.centre.x, cell.centre.y)
            g.beginPath()
            g.arc(x, y, unit * if (arena.isJunction(cell)) 0.085 else 0.045, 0.0, TAU)
            g.fill()
        }
    }

    private fun shadows(arena: Arena, light: Double) {
        if (light < 0.02) return
        g.save()
        g.beginPath()
        g.roundRect(
            view.left - unit * 0.28,
            view.top - unit * 0.28,
            view.side + unit * 0.56,
            view.side + unit * 0.56,
            unit * 0.35
        )
        g.clip()
        g.globalAlpha = 0.3 * light
        g.fillStyle = "#4a3040"
        g.beginPath()
        for ((col, row, cols, rows, height) in arena.blocks) {
            val x0 = col + GAP
            val y0 = row + GAP
            val x1 = col + cols - GAP
            val y1 = row + rows - GAP
            // Light always falls from the top left of the screen, so a mirrored arena flips it back.
            val dy = height * 0.34
            if (view.mirror) {
                val d = height * 0.24
                polygon(px(x1, y0), px(x0, y0), px(x0 - d, y0 + dy), px(x0 - d, y1 + dy), px(x1 - d, y1 + dy), px(x1, y1))
            } else {
                val d = height * 0.24
                polygon(px(x1, y0), px(x1 + d, y0 + dy), px(x1 + d, y1 + dy), px(x0 + d, y1 + dy), px(x0, y1), px(x0, y0))
            }
        }
        g.fill()
        g.restore()
    }

    private fun blocks(arena: Arena, light: Double) {
        val far = arena.blocks.sortedByDescending { Vec(it.col + it.cols / 2.0, it.row + it.rows / 2.0).distanceTo(eye) }
        for (b in far) {
            block(b, light)
            roof(arena, b, light)
        }
    }

    private fun block(b: Block, light: Double) {
        val x0 = b.col + GAP
        val y0 = b.row + GAP
        val x1 = b.col + b.cols - GAP
        val y1 = b.row + b.rows - GAP
        val z = b.height * 0.5
        fun side(tone: Tone, ax: Double, ay: Double, bx: Double, by: Double) {
            g.fillStyle = tone.at(light)
            g.beginPath()
            polygon(px(ax, ay), px(bx, by), px(bx, by, z), px(ax, ay, z))
            g.fill()
        }

        val shadeRight = !view.mirror
        if (eye.y > y1) side(SIDE_SHADE, x0, y1, x1, y1)
        if (eye.y < y0) side(SIDE_LIT, x0, y0, x1, y0)
        if (eye.x > x1) side(if (shadeRight) SIDE_SHADE else SIDE_LIT, x1, y0, x1, y1)
        if (eye.x < x0) side(if (shadeRight) SIDE_LIT else SIDE_SHADE, x0, y0, x0, y1)
        val (ax, ay) = px(x0, y0, z)
        val (bx, by) = px(x1, y1, z)
        g.fillStyle = TOP.at(light)
        g.beginPath()
        g.roundRect(min(ax, bx), ay, abs(bx - ax), by - ay, unit * 0.06)
        g.fill()
    }

    /** Each arena is recognisable by its roofs: crates and skylights, planted beds, or round tanks. */
    private fun roof(arena: Arena, b: Block, light: Double) {
        val z = b.height * 0.5
        fun slab(x0: Double, y0: Double, x1: Double, y1: Double, top: Double, colour: String) {
            val (ax, ay) = px(x0, y0, top)
            val (bx, by) = px(x1, y1, top)
            g.fillStyle = colour
            g.beginPath()
            g.roundRect(min(ax, bx), ay, abs(bx - ax), by - ay, unit * 0.05)
            g.fill()
        }

        fun disc(x: Double, y: Double, r: Double, top: Double, colour: String) {
            val (cx, cy) = px(x, y, top)
            g.fillStyle = colour
            g.beginPath()
            g.arc(cx, cy, unit * r, 0.0, TAU)
            g.fill()
        }

        val x0 = b.col + GAP + 0.26
        val y0 = b.row + GAP + 0.26
        val x1 = b.col + b.cols - GAP - 0.26
        val y1 = b.row + b.rows - GAP - 0.26
        slab(x0, y0, x1, y1, z, RECESS.at(light))
        val pattern = b.col * 7 + b.row * 3
        when (arena) {
            Arena.TERRACE -> for (cy in 0 until b.rows) for (cx in 0 until b.cols) {
                if ((pattern + cx * 5 + cy * 3) % 4 == 0) continue
                val x = b.col + cx + 0.5
                val y = b.row + cy + 0.5
                disc(x + 0.06, y + 0.09, 0.27, z, LEAF_SHADE.at(light))
                disc(x, y, 0.26, z + 0.12, LEAF.at(light))
                disc(x - 0.06, y - 0.07, 0.13, z + 0.2, LEAF_TOP.at(light))
            }

            Arena.CISTERN -> {
                val r = min(b.cols, b.rows) / 2.0 - 0.52
                val x = b.col + b.cols / 2.0
                val y = b.row + b.rows / 2.0
                disc(x + 0.1, y + 0.14, r + 0.1, z, SIDE_SHADE.at(light))
                disc(x, y, r + 0.1, z + 0.15, TOP.at(light))
                disc(x, y, r, z + 0.15, WATER.at(light))
                disc(x - r * 0.25, y - r * 0.3, r * 0.4, z + 0.15, WATER_TOP.at(light))
            }

            else -> {
                val wide = b.cols >= b.rows
                val count = max(b.cols, b.rows)
                for (i in 0 until count) {
                    // Skylights: glass by day, and the only lamps left on at night.
                    val lamp = (pattern + i) % 3 == 0
                    val colour = if (lamp) LAMP.at(light) else GLASS.at(light)
                    val at = (if (wide) b.col else b.row) + i + 0.5
                    if (at - 0.24 < (if (wide) x0 else y0) || at + 0.24 > (if (wide) x1 else y1)) continue
                    if (wide) slab(at - 0.24, y0 + 0.2, at + 0.24, y1 - 0.2, z + 0.06, colour)
                    else slab(x0 + 0.2, at - 0.24, x1 - 0.2, at + 0.24, z + 0.06, colour)
                }
            }
        }
    }

    /** A turned wooden pawn: base, body, head. */
    private fun runner(route: Route, time: Double, alpha: Double, clock: Double, waiting: Boolean = false) {
        val p = route.at(time)
        val stride = if (waiting) 0.0 else abs(sin(time * route.speed * PI))
        val lift = stride * 0.09
        g.save()
        g.globalAlpha = alpha
        val (sx, sy) = px(p.x, p.y)
        g.fillStyle = "rgba(40,20,30,0.35)"
        g.beginPath()
        g.ellipse(sx + unit * 0.14, sy + unit * 0.18, unit * 0.36, unit * 0.28, 0.5, 0.0, TAU)
        g.fill()
        if (waiting) {
            val pulse = (clock * 0.9) % 1.0
            g.globalAlpha = alpha * (1 - pulse) * 0.8
            g.strokeStyle = RUNNER
            g.lineWidth = unit * 0.07
            g.beginPath()
            g.arc(sx, sy, unit * (0.36 + pulse * 0.55), 0.0, TAU)
            g.stroke()
            g.globalAlpha = alpha
        }
        fun disc(z: Double, r: Double, colour: String) {
            val (x, y) = px(p.x, p.y, z + lift)
            g.fillStyle = colour
            g.beginPath()
            g.arc(x, y, unit * r, 0.0, TAU)
            g.fill()
        }
        disc(0.0, 0.36, RUNNER_DEEP)
        disc(0.25, 0.33, RUNNER)
        disc(0.42, 0.2, RUNNER_DEEP)
        disc(0.62, 0.19, "#ff6a3d")
        val (hx, hy) = px(p.x, p.y, 0.66 + lift)
        g.fillStyle = "rgba(255,240,225,0.85)"
        g.beginPath()
        g.arc(hx - unit * 0.06, hy - unit * 0.07, unit * 0.05, 0.0, TAU)
        g.fill()
        g.restore()
    }

    private fun steps(route: Route, time: Double) {
        g.fillStyle = RUNNER
        for (i in 1..7) {
            val t = time - i * 0.13
            if (t < 0) break
            val (x, y) = route.at(t).let { px(it.x, it.y) }
            g.globalAlpha = 0.42 * (1 - i / 8.0)
            g.beginPath()
            g.arc(x, y, unit * 0.09, 0.0, TAU)
            g.fill()
        }
        g.globalAlpha = 1.0
    }

    private fun rings(read: Read, time: Double) {
        for ((heard, centre, radius) in read.noises.flatten()) {
            val age = time - heard
            if (age < 0) continue
            val (x, y) = px(centre.x, centre.y)
            val fade = max(0.0, 1 - age / 1.6)
            g.strokeStyle = RING
            g.fillStyle = RING
            g.globalAlpha = fade * 0.22
            g.beginPath()
            g.arc(x, y, unit * radius, 0.0, TAU)
            g.fill()
            for (k in 0..1) {
                val grow = min(1.0, max(0.0, age - k * 0.12) / 0.3)
                g.globalAlpha = fade * (1 - k * 0.45)
                g.lineWidth = unit * 0.09
                g.beginPath()
                g.arc(x, y, unit * radius * grow * (1 - k * 0.4), 0.0, TAU)
                g.stroke()
            }
        }
        g.globalAlpha = 1.0
    }

    private fun marker(call: Call, colour: String, clock: Double) {
        val (x, y) = px(call.spot.x, call.spot.y)
        g.strokeStyle = colour
        g.fillStyle = colour
        g.lineWidth = unit * 0.1
        g.globalAlpha = 0.25
        g.beginPath()
        g.arc(x, y, unit * (0.62 + 0.05 * sin(clock * 5)), 0.0, TAU)
        g.fill()
        g.globalAlpha = 1.0
        g.beginPath()
        g.arc(x, y, unit * 0.5, 0.0, TAU)
        g.stroke()
        g.beginPath()
        g.arc(x, y, unit * 0.13, 0.0, TAU)
        g.fill()
    }

    private fun crosshair(at: Vec, colour: String) {
        val (x, y) = px(at.x, at.y)
        g.strokeStyle = colour
        g.lineWidth = unit * 0.07
        g.beginPath()
        for ((dx, dy) in listOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)) {
            g.moveTo(x + dx * unit * 0.25, y + dy * unit * 0.25)
            g.lineTo(x + dx * unit * 0.7, y + dy * unit * 0.7)
        }
        g.stroke()
    }

    /** Time left, burnt off the rim of the table: readable from the back of a queue. */
    private fun fuse(left: Double, colour: String) {
        val inset = -unit * 0.28
        val s = view.side - inset * 2
        val x = view.left + inset
        val y = view.top + inset
        val path = listOf(x + s / 2 to y, x + s to y, x + s to y + s, x to y + s, x to y, x + s / 2 to y)
        var remaining = s * 4 * left
        g.strokeStyle = colour
        g.lineWidth = unit * 0.16
        g.lineJoin = "round"
        g.lineCap = "round"
        g.beginPath()
        g.moveTo(path[0].first, path[0].second)
        for (i in 1 until path.size) {
            val (ax, ay) = path[i - 1]
            val (bx, by) = path[i]
            val length = abs(bx - ax) + abs(by - ay)
            val k = min(1.0, remaining / length)
            g.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k)
            remaining -= length
            if (remaining <= 0) break
        }
        g.stroke()
    }

    private fun trails(read: Read, time: Double) {
        val k = min(1.0, max(0.0, (time - 0.15) / 0.7))
        g.strokeStyle = RUNNER
        g.lineWidth = unit * 0.13
        g.lineCap = "round"
        g.setLineDash(arrayOf(unit * 0.02, unit * 0.3))
        for (route in read.routes) {
            g.beginPath()
            for (i in 0..40) {
                val (x, y) = route.at(read.kind.watch + read.kind.dark * k * i / 40.0).let { px(it.x, it.y) }
                if (i == 0) g.moveTo(x, y) else g.lineTo(x, y)
            }
            g.stroke()
        }
        g.setLineDash(emptyArray())
    }

    private fun verdict(result: ReadResult, colour: String, time: Double) {
        val k = min(1.0, max(0.0, (time - 0.55) / 0.35))
        for (r in result.calls) {
            val call = r.call ?: continue
            val (x, y) = px(call.spot.x, call.spot.y)
            val (ax, ay) = px(r.answer.x, r.answer.y)
            g.strokeStyle = colour
            g.lineWidth = unit * 0.1
            g.beginPath()
            g.arc(x, y, unit * 0.5, 0.0, TAU)
            g.stroke()
            if (k <= 0) continue
            if (!r.deadOn) {
                g.strokeStyle = INK
                g.lineWidth = unit * 0.08
                g.beginPath()
                g.moveTo(x, y)
                g.lineTo(x + (ax - x) * k, y + (ay - y) * k)
                g.stroke()
            }
            g.globalAlpha = k
            tag(if (r.deadOn) "DEAD ON" else "${oneDecimal(r.miss ?: 0.0)} STEPS", x, y - unit * 1.05, colour)
            g.globalAlpha = 1.0
        }
    }

    private fun tag(text: String, x: Double, y: Double, colour: String) {
        g.font = "800 ${(unit * 0.52).toInt()}px Archivo, sans-serif"
        g.textAlign = "center"
        g.textBaseline = "middle"
        val w = g.measureText(text).width + unit * 0.5
        val h = unit * 0.86
        val cx = x.coerceIn(view.left + w / 2, view.left + view.side - w / 2)
        val cy = max(view.top + h / 2, y)
        g.fillStyle = INK
        g.beginPath()
        g.roundRect(cx - w / 2, cy - h / 2, w, h, unit * 0.14)
        g.fill()
        g.fillStyle = if (colour == SEAT_COLOURS[0]) "#8ecbff" else colour
        g.fillText(text, cx, cy + unit * 0.03)
    }

    private companion object {
        const val CAMERA = 15.0
        const val GAP = 0.1
        const val TAU = PI * 2
    }
}

fun oneDecimal(v: Double): String {
    val tenths = (v * 10 + 0.5).toInt()
    return "${tenths / 10}.${tenths % 10}"
}
