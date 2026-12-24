package lastseen

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

class ArenaTest {
    @Test
    fun everyLaneIsOneCellWideAndHasTwoWaysOut() {
        for (arena in Arena.ALL) for (cell in arena.floor) {
            assertTrue(arena.exits(cell).size >= 2, "${arena.name} $cell is a dead end")
            val square = listOf(0 to 0, 1 to 0, 0 to 1, 1 to 1).all { (c, r) -> arena.isFloor(cell.col + c, cell.row + r) }
            assertFalse(square, "${arena.name} $cell opens into a plaza")
        }
    }

    @Test
    fun everyCellCanBeReached() {
        for (arena in Arena.ALL) {
            val seen = mutableSetOf(arena.floor.first())
            val queue = ArrayDeque(seen)
            while (queue.isNotEmpty()) arena.exits(queue.removeFirst()).filter { seen.add(it) }.forEach { queue += it }
            assertEquals(arena.floor.size, seen.size, arena.name)
        }
    }

    @Test
    fun blocksCoverExactlyTheSolidCells() {
        for (arena in Arena.ALL) {
            assertEquals(arena.size * arena.size - arena.floor.size, arena.blocks.sumOf { it.cols * it.rows }, arena.name)
        }
    }
}

class ReadTest {
    private val seeds = 1..300

    @Test
    fun theSameSeedIsTheSameMatch() {
        for (seed in seeds.take(30)) {
            val a = ReadFactory.match(seed).map { it.answers() }
            assertEquals(a, ReadFactory.match(seed).map { it.answers() })
            assertTrue(a != ReadFactory.match(seed + 1).map { it.answers() })
        }
    }

    @Test
    fun runnersNeverLeaveTheLanes() {
        for (seed in seeds) for (read in ReadFactory.match(seed)) for (route in read.routes) {
            var t = 0.0
            while (t <= read.kind.total) {
                val p = route.at(t)
                assertTrue(read.arena.isFloor(p.x.toInt(), p.y.toInt()), "seed $seed ${read.kind} at $t")
                t += 0.05
            }
        }
    }

    @Test
    fun footstepsAlwaysContainTheRunner() {
        for (seed in seeds) for (read in ReadFactory.match(seed)) read.noises.forEachIndexed { i, noises ->
            for ((time, centre, radius) in noises) assertTrue(centre.distanceTo(read.routes[i].at(time)) <= radius)
        }
    }

    @Test
    fun theOpenerIsAStraightLineAndRotateSettlesAfterItsFootsteps() {
        for (seed in seeds) {
            val (opener, rotate) = ReadFactory.match(seed)
            assertEquals(0, opener.routes[0].turnsBetween(opener.kind.watch, opener.kind.total))
            assertEquals(0, rotate.routes[0].turnsBetween(rotate.noises[0].last().time, rotate.kind.total))
        }
    }

    @Test
    fun theFakeDoublesBackInTheDark() {
        for (seed in seeds) {
            val fake = ReadFactory.match(seed).first { it.kind == ReadKind.FAKE }
            val cells = fake.routes[0].cells
            val flips = (2 until cells.size).filter { cells[it] == cells[it - 2] }
            assertEquals(1, flips.size, "seed $seed")
            val at = (flips[0] - 1) / fake.kind.speed
            assertTrue(at > fake.kind.watch && at < fake.noises[0].last().time, "seed $seed flips at $at")
        }
    }
}

class ScoreTest {
    private val clutch = ReadFactory.match(5).last()

    @Test
    fun aPerfectMatchScoresTheMaximum() {
        val total = ReadFactory.match(9).sumOf { read ->
            Score.score(read, read.answers().map { Call(it, 1.0) }).points
        }
        assertTrue(total in Score.MAX - 3..Score.MAX, "$total of ${Score.MAX}")
    }

    @Test
    fun theOrderOfCallsDoesNotMatter() {
        val calls = clutch.answers().map { Call(it + Vec(0.7, 0.0), 0.5) }
        assertEquals(Score.score(clutch, calls).points, Score.score(clutch, calls.reversed()).points)
    }

    @Test
    fun closerIsNeverWorseAndMissingCallsScoreNothing() {
        var last = 2.0
        for (i in 0..50) {
            val a = Score.accuracy(i / 10.0)
            assertTrue(a <= last)
            last = a
        }
        val one = Score.score(clutch, listOf(Call(clutch.answers()[1], 0.0)))
        assertEquals(2, one.calls.count { it.points == 0 })
        assertEquals(1, one.calls.count { it.deadOn })
    }

    @Test
    fun skillPays() {
        val rng = Rng(3)
        val medians = Skill.entries.map { skill -> List(400) { Bots.play(rng.nextInt(), skill, rng) }.sorted()[200] }
        assertTrue(medians[0] * 1.3 < medians[1] && medians[1] * 1.2 < medians[2], "$medians")
    }
}

class MatchTest {
    private fun Match.runTo(target: Phase) {
        while (phase != target) advance(1 / 60.0)
    }

    @Test
    fun aMatchFitsTheBoothSlotAtAnyFrameRate() {
        for (step in listOf(1 / 144.0, 1 / 60.0, 1 / 20.0, 1.0)) {
            val match = Match(1)
            var t = 0.0
            while (match.phase != Phase.DONE) {
                match.advance(step)
                t += step
            }
            assertTrue(t in Match.LENGTH - 0.01..Match.LENGTH + step + 0.01, "$t at $step")
        }
        assertTrue(Match.LENGTH in 30.0..60.0)
    }

    @Test
    fun callsOnlyCountInTheDark() {
        val match = Match(2)
        assertFalse(match.press(0, Vec(3.0, 3.0)))
        match.runTo(Phase.WATCH)
        assertFalse(match.press(0, Vec(3.0, 3.0)))
        match.runTo(Phase.DARK)
        assertTrue(match.press(0, Vec(3.0, 3.0)))
        match.runTo(Phase.REVEAL)
        assertFalse(match.press(0, Vec(9.0, 9.0)))
        assertEquals(Vec(3.0, 3.0), match.seats[0].results[0].calls[0].call?.spot)
    }

    @Test
    fun aSecondPressMovesTheCallAndSpendsNerve() {
        val match = Match(2)
        match.runTo(Phase.DARK)
        match.press(0, Vec(3.0, 3.0))
        match.release(0)
        val early = match.seats[0].calls[0].nerve
        match.advance(1.0)
        match.press(0, Vec(9.0, 9.0))
        assertEquals(1, match.seats[0].calls.size)
        assertTrue(match.seats[0].calls[0].nerve < early)
    }

    @Test
    fun duelSeatsAreIndependent() {
        val match = Match(4, seats = 2)
        match.runTo(Phase.DARK)
        match.press(0, match.read.answers()[0])
        match.runTo(Phase.REVEAL)
        assertTrue(match.seats[0].total > 0)
        assertEquals(0, match.seats[1].total)
        assertNull(match.seats[1].results[0].calls[0].call)
    }
}

class BoothTest {
    @Test
    fun theDialAsksForMoreWhenPrizesAreScarce() {
        val many = assertNotNull(PrizeDial.target(emptyList(), 100, 6.0, 50.0))
        val few = assertNotNull(PrizeDial.target(emptyList(), 10, 6.0, 50.0))
        assertTrue(few > many)
        assertNull(PrizeDial.target(emptyList(), 0, 6.0, 50.0))
    }

    @Test
    fun theDialFollowsTheCrowd() {
        val weak = assertNotNull(PrizeDial.target(List(100) { 600 + it }, 30, 3.0, 50.0))
        val strong = assertNotNull(PrizeDial.target(List(100) { 5000 + it }, 30, 3.0, 50.0))
        assertTrue(strong > weak + 1000)
    }

    @Test
    fun theBoardSurvivesStorageAndBadLines() {
        val board = Board()
        board.add(Entry("KAI", 4200, 1.0, -77, true))
        board.add(Entry("ZOE", 5100, 2.0, 12, false))
        val back = Board.decode(board.encode() + "\nnot,a,line\n")
        assertEquals(board.entries, back.entries)
        assertEquals("ZOE", back.top(1)[0].name)
        assertEquals(2, back.rankOf(5000))
        assertNull(back.beats(5000))
    }

    @Test
    fun challengeLinksRoundTripAndRejectNonsense() {
        for (seed in listOf(0, 1, -1, Int.MIN_VALUE, Int.MAX_VALUE)) {
            val c = Challenge(seed, 4321, "KAI")
            assertEquals(c, Challenge.decode("#" + c.encode()))
        }
        assertNull(Challenge.decode("#c=zz.99999999.ABC"))
        assertNull(Challenge.decode("#hello"))
    }

    @Test
    fun qrSizesGrowWithTheText() {
        assertEquals(21, Qr.encode("LAST SEEN").size)
        assertEquals(29, Qr.encode("x".repeat(50)).size)
        assertEquals(57, Qr.encode("x".repeat(271)).size)
    }
}
