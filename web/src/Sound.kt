package lastseen.web

import kotlin.random.Random

/** Every sound is synthesised, so there are no audio files to load or license. */
class Sound {
    private var context: AudioContext? = null
    private var out: Gain? = null
    private var hiss: AudioBuffer? = null
    var on = true
        set(value) {
            field = value
            out?.gain?.value = if (value) VOLUME else 0.0
        }

    /** Browsers only allow sound after a press, so this is called from the first one. */
    fun wake() {
        val c = context ?: AudioContext().also { created ->
            context = created
            out = created.createGain().also {
                it.gain.value = if (on) VOLUME else 0.0
                it.connect(created.destination)
            }
            hiss = created.createBuffer(1, created.sampleRate.toInt() / 2, created.sampleRate).also { buffer ->
                val data = buffer.getChannelData(0)
                for (i in data.indices) data[i] = Random.nextFloat() * 2 - 1
            }
        }
        if (c.state != "running") c.resume()
    }

    fun footstep(pan: Double, loud: Boolean) {
        noise(if (loud) 420.0 else 900.0, if (loud) 0.9 else 0.22, if (loud) 0.16 else 0.05, pan)
        if (loud) tone("sine", 95.0, 60.0, 0.5, 0.14, pan)
    }

    fun lightsOut() {
        noise(300.0, 0.8, 0.22, 0.0)
        tone("sine", 120.0, 38.0, 0.9, 0.5, 0.0)
    }

    fun lightsUp() {
        noise(1600.0, 0.25, 0.09, 0.0)
        tone("triangle", 220.0, 330.0, 0.25, 0.25, 0.0)
    }

    fun place() = tone("triangle", 620.0, 480.0, 0.35, 0.09, 0.0)

    /** Quality runs from 0 to 1; a better read plays a longer rising phrase. */
    fun verdict(quality: Double) {
        val notes = listOf(262.0, 330.0, 392.0, 523.0, 659.0)
        val count = 1 + (quality * 4).toInt()
        for (i in 0 until count) tone("triangle", notes[i], notes[i], 0.3, 0.28, 0.0, 0.55 + i * 0.075)
    }

    fun win() = listOf(392.0, 523.0, 659.0, 784.0, 1047.0).forEachIndexed { i, f ->
        tone("triangle", f, f, 0.35, 0.5, 0.0, i * 0.11)
    }

    private fun chain(pan: Double, volume: Double, at: Double, length: Double): Gain? {
        val c = context ?: return null
        val gain = c.createGain()
        gain.gain.setValueAtTime(volume, at)
        gain.gain.exponentialRampToValueAtTime(0.001, at + length)
        val panner = c.createStereoPanner()
        panner.pan.value = pan.coerceIn(-1.0, 1.0)
        gain.connect(panner).connect(out ?: return null)
        return gain
    }

    private fun tone(type: String, from: Double, to: Double, volume: Double, length: Double, pan: Double, wait: Double = 0.0) {
        val c = context ?: return
        val at = c.currentTime + wait
        val gain = chain(pan, volume, at, length) ?: return
        val o = c.createOscillator()
        o.type = type
        o.frequency.setValueAtTime(from, at)
        o.frequency.exponentialRampToValueAtTime(to, at + length)
        o.connect(gain)
        o.start(at)
        o.stop(at + length)
    }

    private fun noise(cutoff: Double, volume: Double, length: Double, pan: Double) {
        val c = context ?: return
        val at = c.currentTime
        val gain = chain(pan, volume, at, length) ?: return
        val source = c.createBufferSource()
        source.buffer = hiss ?: return
        val filter = c.createBiquadFilter()
        filter.type = "lowpass"
        filter.frequency.value = cutoff
        source.connect(filter).connect(gain)
        source.start(at)
    }

    private companion object {
        const val VOLUME = 0.5
    }
}
