package lastseen.lab

import lastseen.ReadFactory

/** Prints where every runner ends up for a seed, as JSON, so a browser test can play with real taps. */
object Answers {
    @JvmStatic
    fun main(args: Array<String>) {
        val reads = ReadFactory.match(args[0].toInt()).joinToString(",") { read ->
            val spots = read.answers().joinToString(",") { "[${it.x},${it.y}]" }
            """{"kind":"${read.kind.title}","watch":${read.kind.watch},"dark":${read.kind.dark},"answers":[$spots]}"""
        }
        println("[$reads]")
    }
}
