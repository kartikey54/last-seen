package lastseen

import kotlin.math.abs

/**
 * QR codes for take-home links, made on the spot so the booth needs no network.
 * Byte mode, error correction level L, versions 1 to 10 (up to 271 bytes), as in ISO/IEC 18004.
 */
class Qr private constructor(val size: Int, private val dark: Array<BooleanArray>) {
    operator fun get(col: Int, row: Int): Boolean = dark[row][col]

    private class Version(val number: Int, val eccPerBlock: Int, val blocks: List<Int>, val align: List<Int>) {
        val dataCodewords = blocks.sum()
        val size = 17 + 4 * number
    }

    companion object {
        private val VERSIONS = listOf(
            Version(1, 7, listOf(19), emptyList()),
            Version(2, 10, listOf(34), listOf(6, 18)),
            Version(3, 15, listOf(55), listOf(6, 22)),
            Version(4, 20, listOf(80), listOf(6, 26)),
            Version(5, 26, listOf(108), listOf(6, 30)),
            Version(6, 18, listOf(68, 68), listOf(6, 34)),
            Version(7, 20, listOf(78, 78), listOf(6, 22, 38)),
            Version(8, 24, listOf(97, 97), listOf(6, 24, 42)),
            Version(9, 30, listOf(116, 116), listOf(6, 26, 46)),
            Version(10, 18, listOf(68, 68, 69, 69), listOf(6, 28, 50)),
        )

        fun encode(text: String): Qr {
            val bytes = text.encodeToByteArray().map { it.toInt() and 0xFF }
            val v = VERSIONS.firstOrNull { bytes.size <= capacity(it) }
                ?: throw IllegalArgumentException("${bytes.size} bytes is too long for a booth QR code")
            val codewords = interleave(v, dataCodewords(v, bytes))
            return (0 until 8).map { mask -> draw(v, codewords, mask) }.minBy { penalty(it) }
        }

        private fun lengthBits(v: Version) = if (v.number < 10) 8 else 16

        private fun capacity(v: Version) = (v.dataCodewords * 8 - 4 - lengthBits(v)) / 8

        private fun dataCodewords(v: Version, bytes: List<Int>): List<Int> {
            val bits = mutableListOf<Int>()
            fun put(value: Int, count: Int) {
                for (i in count - 1 downTo 0) bits += (value ushr i) and 1
            }
            put(0b0100, 4)
            put(bytes.size, lengthBits(v))
            bytes.forEach { put(it, 8) }
            repeat(minOf(4, v.dataCodewords * 8 - bits.size)) { bits += 0 }
            while (bits.size % 8 != 0) bits += 0
            val out = bits.chunked(8).map { it.fold(0) { acc, b -> acc * 2 + b } }.toMutableList()
            var pad = 0xEC
            while (out.size < v.dataCodewords) {
                out += pad
                pad = pad xor 0xEC xor 0x11
            }
            return out
        }

        private fun interleave(v: Version, data: List<Int>): List<Int> {
            val generator = generator(v.eccPerBlock)
            var from = 0
            val blocks = v.blocks.map { n -> data.subList(from, from + n).also { from += n } }
            val ecc = blocks.map { remainder(it, generator) }
            val out = mutableListOf<Int>()
            for (i in 0 until v.blocks.max()) for (b in blocks) if (i < b.size) out += b[i]
            for (i in 0 until v.eccPerBlock) for (e in ecc) out += e[i]
            return out
        }

        private fun multiply(a: Int, b: Int): Int {
            var product = 0
            for (i in 7 downTo 0) {
                product = (product shl 1) xor ((product ushr 7) * 0x11D)
                product = product xor (((b ushr i) and 1) * a)
            }
            return product and 0xFF
        }

        private fun generator(degree: Int): IntArray {
            val g = IntArray(degree)
            g[degree - 1] = 1
            var root = 1
            repeat(degree) {
                for (j in 0 until degree) {
                    g[j] = multiply(g[j], root)
                    if (j + 1 < degree) g[j] = g[j] xor g[j + 1]
                }
                root = multiply(root, 2)
            }
            return g
        }

        private fun remainder(data: List<Int>, generator: IntArray): IntArray {
            val r = IntArray(generator.size)
            for (byte in data) {
                val factor = byte xor r[0]
                r.copyInto(r, 0, 1, r.size)
                r[r.lastIndex] = 0
                for (i in r.indices) r[i] = r[i] xor multiply(generator[i], factor)
            }
            return r
        }

        private fun draw(v: Version, codewords: List<Int>, mask: Int): Qr {
            val n = v.size
            val dark = Array(n) { BooleanArray(n) }
            val fixed = Array(n) { BooleanArray(n) }
            fun set(col: Int, row: Int, on: Boolean) {
                if (col !in 0 until n || row !in 0 until n) return
                dark[row][col] = on
                fixed[row][col] = true
            }
            for (i in 0 until n) {
                set(6, i, i % 2 == 0)
                set(i, 6, i % 2 == 0)
            }
            for ((cx, cy) in listOf(3 to 3, n - 4 to 3, 3 to n - 4)) {
                for (dy in -4..4) for (dx in -4..4) {
                    val ring = maxOf(abs(dx), abs(dy))
                    set(cx + dx, cy + dy, ring != 2 && ring != 4)
                }
            }
            for (cy in v.align) for (cx in v.align) {
                val onFinder = (cx == 6 && cy == 6) || (cx == 6 && cy == n - 7) || (cx == n - 7 && cy == 6)
                if (onFinder) continue
                for (dy in -2..2) for (dx in -2..2) set(cx + dx, cy + dy, maxOf(abs(dx), abs(dy)) != 1)
            }
            drawFormat(n, mask, ::set)
            if (v.number >= 7) drawVersion(n, v.number, ::set)
            drawData(n, codewords, mask, dark, fixed)
            return Qr(n, dark)
        }

        private fun drawFormat(n: Int, mask: Int, set: (Int, Int, Boolean) -> Unit) {
            val data = (0b01 shl 3) or mask
            var rem = data
            repeat(10) { rem = (rem shl 1) xor ((rem ushr 9) * 0x537) }
            val bits = ((data shl 10) or rem) xor 0x5412
            fun bit(i: Int) = (bits ushr i) and 1 == 1
            for (i in 0..5) set(8, i, bit(i))
            set(8, 7, bit(6))
            set(8, 8, bit(7))
            set(7, 8, bit(8))
            for (i in 9 until 15) set(14 - i, 8, bit(i))
            for (i in 0 until 8) set(n - 1 - i, 8, bit(i))
            for (i in 8 until 15) set(8, n - 15 + i, bit(i))
            set(8, n - 8, true)
        }

        private fun drawVersion(n: Int, number: Int, set: (Int, Int, Boolean) -> Unit) {
            var rem = number
            repeat(12) { rem = (rem shl 1) xor ((rem ushr 11) * 0x1F25) }
            val bits = (number shl 12) or rem
            for (i in 0 until 18) {
                val on = (bits ushr i) and 1 == 1
                set(n - 11 + i % 3, i / 3, on)
                set(i / 3, n - 11 + i % 3, on)
            }
        }

        private fun drawData(n: Int, words: List<Int>, mask: Int, dark: Array<BooleanArray>, fixed: Array<BooleanArray>) {
            var i = 0
            var right = n - 1
            while (right >= 1) {
                if (right == 6) right = 5
                for (vertical in 0 until n) for (j in 0..1) {
                    val col = right - j
                    val row = if ((right + 1) and 2 == 0) n - 1 - vertical else vertical
                    if (fixed[row][col]) continue
                    val on = i < words.size * 8 && (words[i / 8] ushr (7 - i % 8)) and 1 == 1
                    dark[row][col] = on xor masked(mask, col, row)
                    i++
                }
                right -= 2
            }
        }

        private fun masked(mask: Int, x: Int, y: Int): Boolean = when (mask) {
            0 -> (x + y) % 2 == 0
            1 -> y % 2 == 0
            2 -> x % 3 == 0
            3 -> (x + y) % 3 == 0
            4 -> (x / 3 + y / 2) % 2 == 0
            5 -> x * y % 2 + x * y % 3 == 0
            6 -> (x * y % 2 + x * y % 3) % 2 == 0
            else -> ((x + y) % 2 + x * y % 3) % 2 == 0
        }

        /** The two rules that matter most for phone cameras: long runs and an even share of dark. */
        private fun penalty(q: Qr): Int {
            var total = 0
            for (a in 0 until q.size) for (vertical in listOf(false, true)) {
                var run = 0
                var last: Boolean? = null
                for (b in 0 until q.size) {
                    val on = if (vertical) q[a, b] else q[b, a]
                    run = if (on == last) run + 1 else 1
                    last = on
                    if (run == 5) total += 3 else if (run > 5) total++
                }
            }
            var darkCount = 0
            for (r in 0 until q.size) for (c in 0 until q.size) {
                if (q[c, r]) darkCount++
                if (r > 0 && c > 0 && q[c, r] == q[c - 1, r] && q[c, r] == q[c, r - 1] && q[c, r] == q[c - 1, r - 1]) total += 3
            }
            return total + abs(darkCount * 100 / (q.size * q.size) - 50) / 5 * 10
        }
    }
}
