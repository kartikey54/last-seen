package lastseen.web

import lastseen.Challenge
import lastseen.Entry
import lastseen.Match
import lastseen.Names
import lastseen.Phase
import lastseen.Qr
import lastseen.ReadKind
import lastseen.ReadResult
import lastseen.Rng
import lastseen.Score
import lastseen.Vec
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.random.Random

fun main() {
    App().start()
}

private enum class Screen { ATTRACT, PLAY, RESULT, DUEL_RESULT }

private class App {
    private val canvas = byId("stage")
    private val g = canvas.getContext("2d")
    private val stage = Stage(g)
    private val sound = Sound()
    private val booth = Booth()
    private val host = HostPanel(booth, ::settingsChanged)
    private val result = ResultScreen(booth)

    private var screen = Screen.ATTRACT
    private var match = Match(Random.nextInt())
    private var demo = Demo(match)
    private var challenge: Challenge? = Challenge.decode(window.location.hash)
    private var light = 1.0
    private var clock = 0.0
    private var last = 0.0
    private var idle = 0.0
    private var target: Int? = null
    private val cursors = arrayOf<Vec?>(null, null)
    private val pointers = mutableMapOf<Int, Pair<Int, Int>>()
    private val held = mutableSetOf<String>()
    private var padWasDown = listOf(false, false)
    private var heardSteps = 0
    private var heardRings = 0
    private var shownScore = listOf(0.0, 0.0)

    fun start() {
        booth.load()
        host.wire()
        result.wire(again = { begin(1) }, done = ::attract)
        byId("play").addEventListener("click", { begin(1) })
        byId("duel").addEventListener("click", { begin(2) })
        byId("rematch").addEventListener("click", { begin(2) })
        byId("duel-done").addEventListener("click", { attract() })
        input()
        settingsChanged()
        attract()
        window.requestAnimationFrame(::frame)
    }

    private fun settingsChanged() {
        sound.on = booth.sound
        document.documentElement.classList.toggle("calm", calm())
        if (screen == Screen.ATTRACT) paintAttract()
    }

    private fun calm() = booth.calm || window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Screens

    private fun show(next: Screen) {
        screen = next
        idle = 0.0
        document.body.setAttribute("data-screen", next.name.lowercase().replace('_', '-'))
        document.body.setAttribute("data-seats", match.seats.size.toString())
    }

    private fun attract() {
        newDemo()
        show(Screen.ATTRACT)
        paintAttract()
        byId("play").focus()
    }

    private fun newDemo() {
        match = Match(Random.nextInt())
        demo = Demo(match)
        match.onPhase = {}
    }

    private fun paintAttract() {
        byId("event").textContent = booth.event
        val prize = booth.target()
        byId("prize").hidden = prize == null
        byId("prize-score").textContent = prize?.let(::grouped)
        val c = challenge
        byId("dare").hidden = c == null
        if (c != null) byId("dare").textContent = "${c.name} scored ${grouped(c.score)} on five reads. Same five for you."
        board(byId("board"), booth.board.top(8, today()))
        byId("board-empty").hidden = booth.board.top(1, today()).isNotEmpty()
        byId("storage").hidden = booth.storageWorks
    }

    private fun begin(seats: Int) {
        sound.wake()
        match = Match(if (seats == 1) challenge?.seed ?: Random.nextInt() else Random.nextInt(), seats)
        match.onPhase = ::phaseChanged
        target = if (seats == 1) booth.target() else null
        cursors.fill(null)
        pointers.clear()
        shownScore = listOf(0.0, 0.0)
        show(Screen.PLAY)
        byId("goal").hidden = target == null && challenge == null
        byId("goal-label").textContent = if (target != null) "Prize at" else "${challenge?.name} scored"
        byId("goal-score").textContent = (target ?: challenge?.score)?.let(::grouped)
        phaseChanged(Phase.READY)
    }

    private fun phaseChanged(phase: Phase) {
        val kind = match.read.kind
        document.body.setAttribute("data-phase", phase.name.lowercase())
        when (phase) {
            Phase.READY -> {
                if (match.abandoned) return attract()
                heardSteps = 0
                heardRings = 0
                byId("read-number").textContent = "Read ${match.index + 1} of ${match.reads.size}, ${match.read.arena.name}"
                byId("read-title").textContent = kind.title
                byId("read-hint").textContent = kind.hint
                ReadKind.entries.forEachIndexed { i, _ ->
                    byId("pip-$i").className = if (i < match.index) "done" else if (i == match.index) "now" else ""
                }
                cue("Find ${if (kind.runners == 1) "the runner" else "the runners"}")
            }

            Phase.WATCH -> cue("Watch")
            Phase.DARK -> {
                sound.lightsOut()
                cue(listOf("Where will they be?", "Where will both be?", "Where will all three be?")[kind.runners - 1])
                cursors.indices.forEach { if (cursors[it] != null) cursors[it] = Vec(6.5, 6.5) }
            }

            Phase.REVEAL -> {
                sound.lightsUp()
                val points = match.seats.maxOf { it.results.last().points }
                sound.verdict(points / (1000.0 * kind.weight))
                cue(verdictLine())
                pointers.clear()
            }

            Phase.DONE -> finish()
        }
    }

    private fun verdictLine(): String {
        if (match.seats.size == 2) {
            val (a, b) = match.seats.map { it.results.last().points }
            return if (a == b) "Dead heat" else if (a > b) "Blue takes it" else "Yellow takes it"
        }
        val r = match.seats[0].results.last()
        if (r.best == null) return "No call"
        return when {
            r.calls.all { it.deadOn } -> "Dead on"
            r.points >= 700 * r.kind.weight -> "Good read"
            r.points >= 330 * r.kind.weight -> "Close"
            else -> "Lost them"
        }
    }

    private fun cue(text: String) {
        byId("cue").textContent = text
    }

    private fun finish() {
        if (match.seats.size == 2) {
            val (a, b) = match.seats.map { it.total }
            byId("duel-title").textContent = if (a == b) "Dead heat" else if (a > b) "Blue wins" else "Yellow wins"
            byId("duel-a").textContent = grouped(a)
            byId("duel-b").textContent = grouped(b)
            show(Screen.DUEL_RESULT)
            byId("rematch").focus()
            sound.win()
            return
        }
        val goal = target
        val won = goal != null && match.seats[0].total >= goal && booth.prizesLeft > 0
        if (won) {
            booth.prizesLeft--
            sound.win()
        }
        result.open(match, goal, won, challenge)
        challenge = null
        show(Screen.RESULT)
    }

    // Time

    private fun frame(ms: Double) {
        val dt = min(0.25, max(0.0, (ms - last) / 1000))
        last = ms
        clock += dt
        if (!host.isOpen && !document.hidden) advance(dt)
        draw(dt)
        window.requestAnimationFrame(::frame)
    }

    private fun advance(dt: Double) {
        when (screen) {
            Screen.ATTRACT -> {
                match.advance(dt)
                demo.act()
                if (match.phase == Phase.DONE) newDemo()
            }

            Screen.PLAY -> {
                match.advance(dt)
                if (screen != Screen.PLAY) return
                moveCursors(dt)
                listen()
                score(dt)
            }

            else -> {
                idle += dt
                if (idle > RESULT_IDLE) {
                    result.leave()
                    attract()
                }
                byId("idle").style.setProperty("--left", "${max(0.0, 1 - idle / RESULT_IDLE)}")
            }
        }
        gamepadButtons()
    }

    /** Footsteps: soft while you can see the runner, loud when a ring is all you get. */
    private fun listen() {
        val read = match.read
        if (match.phase == Phase.WATCH) {
            val steps = (match.readTime * read.kind.speed * 2).toInt()
            if (steps > heardSteps) {
                heardSteps = steps
                read.routes.forEach { sound.footstep(it.at(match.readTime).x / 6.5 - 1, loud = false) }
            }
        }
        if (match.phase == Phase.DARK) {
            val rings = read.noises.flatten().filter { it.time <= match.readTime }
            if (rings.size > heardRings) {
                rings.sortedBy { it.time }.drop(heardRings).forEach { sound.footstep(it.centre.x / 6.5 - 1, loud = true) }
                heardRings = rings.size
            }
        }
    }

    private fun score(dt: Double) {
        shownScore = shownScore.mapIndexed { i, shown ->
            val total = match.seats.getOrNull(i)?.total?.toDouble() ?: 0.0
            val wait = match.phase == Phase.REVEAL && match.phaseTime < 0.6
            if (wait) shown else shown + (total - shown) * min(1.0, dt * 7)
        }
        byId("score").textContent = grouped((shownScore[0] + 0.5).toInt())
        byId("score-a").textContent = grouped((shownScore[0] + 0.5).toInt())
        byId("score-b").textContent = grouped((shownScore[1] + 0.5).toInt())
        byId("nerve").style.setProperty("--left", "${if (match.phase == Phase.DARK) match.darkLeft else 0.0}")
    }

    // Drawing

    private fun views(): List<View> {
        val ids = if (screen == Screen.PLAY && match.seats.size == 2) listOf("slot-a", "slot-b") else listOf("slot")
        return ids.mapIndexed { i, id ->
            val r = byId(id).getBoundingClientRect()
            val side = min(r.width, r.height) * 0.94
            View(r.left + (r.width - side) / 2, r.top + (r.height - side) / 2, side, mirror = i == 1)
        }
    }

    private fun draw(dt: Double) {
        val ratio = min(2.0, window.devicePixelRatio)
        val w = (window.innerWidth * ratio).toInt()
        val h = (window.innerHeight * ratio).toInt()
        if (canvas.width != w || canvas.height != h) {
            canvas.width = w
            canvas.height = h
        }
        g.setTransform(ratio, 0.0, 0.0, ratio, 0.0, 0.0)
        g.clearRect(0.0, 0.0, window.innerWidth.toDouble(), window.innerHeight.toDouble())
        if (screen == Screen.RESULT || screen == Screen.DUEL_RESULT) return
        val goal = if (match.phase == Phase.DARK) 0.0 else 1.0
        // About a third of a second each way: a dimmer, never a flash.
        light += (goal - light).coerceIn(-dt / 0.3, dt / 0.4)
        document.body.style.setProperty("--light", "$light")
        views().forEachIndexed { seat, view -> stage.draw(view, match, seat, light, clock, cursors[seat], calm()) }
    }

    // Input

    private fun input() {
        canvas.addEventListener("pointerdown", { e ->
            idle = 0.0
            if (screen != Screen.PLAY) return@addEventListener
            val views = views()
            val seat = views.indexOfFirst { it.contains(e.clientX, e.clientY, it.side * 0.06) }
            if (seat < 0) return@addEventListener
            cursors[seat] = null
            val held = match.press(seat, views[seat].toArena(e.clientX, e.clientY, match.read.arena))
            if (held != Match.NOTHING) {
                pointers[e.pointerId] = seat to held
                canvas.setPointerCapture(e.pointerId)
                sound.place()
            }
        })
        canvas.addEventListener("pointermove", { e ->
            val (seat, held) = pointers[e.pointerId] ?: return@addEventListener
            match.drag(seat, held, views()[seat].toArena(e.clientX, e.clientY, match.read.arena))
        })
        val up = { e: Event -> pointers.remove(e.pointerId); Unit }
        canvas.addEventListener("pointerup", up)
        canvas.addEventListener("pointercancel", up)
        document.addEventListener("pointerdown", { idle = 0.0 })
        document.addEventListener("contextmenu", { it.preventDefault() })
        document.addEventListener("keydown", ::keyDown)
        document.addEventListener("keyup", { held -= it.code })
        window.addEventListener("blur", { held.clear() })
        window.addEventListener("hashchange", {
            challenge = Challenge.decode(window.location.hash)
            if (screen == Screen.ATTRACT) paintAttract()
        })
    }

    private fun keyDown(e: Event) {
        idle = 0.0
        if (host.isOpen) {
            if (e.key == "Escape") host.close()
            return
        }
        when (screen) {
            Screen.PLAY -> {
                if (e.key == "Escape") return attract()
                held += e.code
                val seat = if (match.seats.size == 2 && e.code == "Space") 1 else 0
                if (!e.repeat && e.code in setOf("Space", "Enter")) commit(seat)
                if (e.code.startsWith("Arrow") || e.code == "Space") e.preventDefault()
            }

            Screen.RESULT -> if (!result.type(e.key)) return
            Screen.ATTRACT -> if (e.key == "h" || e.key == "H") {
                e.preventDefault()
                host.open()
            }

            else -> Unit
        }
    }

    private fun commit(seat: Int) {
        val at = cursors[seat] ?: Vec(6.5, 6.5).also { cursors[seat] = it }
        if (match.press(seat, at) != Match.NOTHING) {
            sound.place()
        }
    }

    private fun moveCursors(dt: Double) {
        for (seat in match.seats.indices) {
            var dx = 0.0
            var dy = 0.0
            val keys = if (seat == 0) ARROWS else LETTERS
            if (keys[0] in held) dx -= 1
            if (keys[1] in held) dx += 1
            if (keys[2] in held) dy -= 1
            if (keys[3] in held) dy += 1
            navigator.getGamepads().filterNotNull().getOrNull(seat)?.let { pad ->
                if (abs(pad.axes[0]) > 0.2) dx += pad.axes[0]
                if (abs(pad.axes[1]) > 0.2) dy += pad.axes[1]
            }
            if (dx == 0.0 && dy == 0.0) continue
            val c = cursors[seat] ?: Vec(6.5, 6.5)
            val flip = if (seat == 1) -1 else 1
            val pace = CURSOR_SPEED * dt
            cursors[seat] = Vec((c.x + dx * pace * flip).coerceIn(0.0, 13.0), (c.y + dy * pace).coerceIn(0.0, 13.0))
        }
    }

    private fun gamepadButtons() {
        val pads = navigator.getGamepads().filterNotNull()
        val down = List(2) { i -> pads.getOrNull(i)?.buttons?.firstOrNull()?.pressed == true }
        for (i in 0..1) if (down[i] && !padWasDown[i]) {
            idle = 0.0
            if (screen == Screen.PLAY) {
                if (i < match.seats.size) commit(i)
            } else document.activeElement?.takeIf { it.tagName == "BUTTON" }?.click()
        }
        padWasDown = down
    }

    private companion object {
        const val RESULT_IDLE = 40.0
        const val CURSOR_SPEED = 9.0
        val ARROWS = listOf("ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown")
        val LETTERS = listOf("KeyA", "KeyD", "KeyW", "KeyS")
    }
}

/** Plays the attract loop through the same rules as a visitor, so the idle screen teaches the game. */
private class Demo(private val match: Match) {
    private val rng = Rng(match.seed xor 0x5EED)

    fun act() {
        if (match.phase != Phase.DARK) return
        val calls = match.seats[0].calls
        val due = 0.75 - calls.size * 0.17
        if (calls.size < match.read.kind.runners && match.darkLeft < due) {
            val answer = match.read.answers()[calls.size]
            match.press(0, answer + Vec(rng.gaussian() * 0.55, rng.gaussian() * 0.55))
        }
    }
}

/** The end of a solo match: what happened, whether it won, three letters, and a link to take home. */
private class ResultScreen(private val booth: Booth) {
    private val letters = CharArray(Names.LENGTH) { 'A' }
    private var pending: Entry? = null
    private var typed = 0

    fun wire(again: () -> Unit, done: () -> Unit) {
        for (i in 0 until Names.LENGTH) {
            byId("up-$i").addEventListener("click", { turn(i, 1) })
            byId("down-$i").addEventListener("click", { turn(i, -1) })
        }
        byId("again").addEventListener("click", { leave(); again() })
        byId("done").addEventListener("click", { leave(); done() })
    }

    fun open(match: Match, goal: Int?, won: Boolean, challenge: Challenge?) {
        val total = match.seats[0].total
        pending = Entry("AAA", total, now(), match.seed, won)
        letters.fill('A')
        typed = 0
        byId("total").textContent = grouped(total)
        byId("rank").textContent = rank(total)
        byId("result-title").textContent = when {
            won -> "You win a prize"
            challenge != null && total > challenge.score -> "You beat ${challenge.name}"
            challenge != null -> "${challenge.name} still leads"
            total >= Score.MAX * 0.72 -> "You make the calls"
            total >= Score.MAX * 0.5 -> "Sharp read"
            total >= Score.MAX * 0.3 -> "You kept up"
            else -> "They got away"
        }
        byId("result-note").textContent = when {
            won -> "Show this screen to the host."
            goal != null -> "${grouped((goal - total).coerceAtLeast(1))} short of today's prize."
            challenge != null -> "They scored ${grouped(challenge.score)} on the same five reads."
            else -> "Out of a possible ${grouped(Score.MAX)}."
        }
        document.body.classList.toggle("won", won)
        val list = byId("reads")
        list.replaceChildren()
        for (r in match.seats[0].results) {
            val row = document.createElement("li")
            row.append(span("name", r.kind.title))
            val bar = span("bar", "")
            bar.style.setProperty("--fill", "${min(1.0, r.points / (1250.0 * r.kind.weight))}")
            row.append(bar)
            row.append(span("miss", distance(r)))
            row.append(span("points", grouped(r.points)))
            list.append(row)
        }
        paintName()
        byId("again").focus()
    }

    /** The average over every call, so one lucky call cannot hide two bad ones. */
    private fun distance(read: ReadResult): String {
        val misses = read.calls.mapNotNull { it.miss }
        return when {
            misses.isEmpty() -> "No call"
            misses.size < read.calls.size -> "${read.calls.size - misses.size} not called"
            read.calls.all { it.deadOn } -> "Dead on"
            else -> "${oneDecimal(misses.average())} steps off"
        }
    }

    private fun rank(total: Int): String {
        val place = booth.board.rankOf(total, today())
        val beats = booth.board.beats(total, today())
        return if (place <= 8) "Number $place today" else if (beats != null) "Better than $beats% of players today" else "Number $place today"
    }

    /** Letters may be typed as well as tapped. Returns true when the key was used. */
    fun type(key: String): Boolean {
        val c = key.uppercase().singleOrNull()?.takeIf { it in 'A'..'Z' } ?: return false
        letters[typed % Names.LENGTH] = c
        typed++
        paintName()
        return true
    }

    private fun turn(i: Int, by: Int) {
        letters[i] = 'A' + (letters[i] - 'A' + by + 26) % 26
        paintName()
    }

    private fun name() = letters.concatToString().takeIf { Names.allowed(it) } ?: "AAA"

    private fun paintName() {
        letters.forEachIndexed { i, c -> byId("letter-$i").textContent = c.toString() }
        val entry = pending ?: return
        val base =
            booth.link.ifBlank { if (window.location.protocol == "file:") "" else window.location.href.substringBefore('#') }
        byId("take-home").hidden = base.isEmpty()
        if (base.isEmpty()) return
        val url = base.substringBefore('#') + "#" + Challenge(entry.seed, entry.score, name()).encode()
        val drawn = try {
            Qr.encode(url)
        } catch (_: IllegalArgumentException) {
            byId("take-home").hidden = true
            return
        }
        val box = byId("qr")
        val scale = 8
        val quiet = 4
        box.width = (drawn.size + quiet * 2) * scale
        box.height = box.width
        box.setAttribute("data-url", url)
        val q = box.getContext("2d")
        q.fillStyle = "#fdf9f0"
        q.fillRect(0.0, 0.0, box.width.toDouble(), box.height.toDouble())
        q.fillStyle = "#17131f"
        for (r in 0 until drawn.size) for (c in 0 until drawn.size) if (drawn[c, r]) {
            q.fillRect((c + quiet) * scale.toDouble(), (r + quiet) * scale.toDouble(), scale.toDouble(), scale.toDouble())
        }
    }

    /** Saves the score under whatever letters are showing. Also called when a visitor walks away. */
    fun leave() {
        pending?.let { booth.record(it.copy(name = name())) }
        pending = null
        document.body.classList.toggle("won", false)
    }
}

fun span(kind: String, text: String): Element = document.createElement("span").also {
    it.className = kind
    it.textContent = text
}

fun board(list: Element, entries: List<Entry>) {
    list.replaceChildren()
    for ((name, score) in entries) {
        val row = document.createElement("li")
        row.append(span("name", name))
        row.append(span("points", grouped(score)))
        list.append(row)
    }
}

fun grouped(n: Int): String = n.toString().reversed().chunked(3).joinToString(",").reversed()
