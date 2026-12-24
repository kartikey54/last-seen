package lastseen

/**
 * A seeded generator (mulberry32). A match depends only on its seed, so a challenge link can replay
 * the same five reads for a friend. All of it is integer maths, so the JVM and the browser agree exactly.
 */
class Rng(seed: Int) {
    private var state = seed

    fun nextInt(): Int {
        state += 0x6D2B79F5
        var t = state
        t = (t xor (t ushr 15)) * (t or 1)
        t = t xor (t + (t xor (t ushr 7)) * (t or 61))
        return t xor (t ushr 14)
    }

    /** Uniform in [0, 1). */
    fun unit(): Double = (nextInt().toLong() and 0xFFFFFFFFL).toDouble() / 4294967296.0

    fun below(bound: Int): Int = (unit() * bound).toInt()

    fun between(low: Double, high: Double): Double = low + (high - low) * unit()

    fun <T> pick(items: List<T>): T = items[below(items.size)]

    /** Close to normal (sum of 12 uniforms). Avoids log and cos, which differ between platforms. */
    fun gaussian(): Double {
        var sum = 0.0
        repeat(12) { sum += unit() }
        return sum - 6.0
    }
}
