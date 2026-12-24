@file:Suppress("unused")

package lastseen.web

/** The part of the browser this game touches, declared by hand. There are no other dependencies. */
external val window: Window
external val document: Document
external val navigator: Navigator
external val localStorage: Storage

external interface EventTarget {
    fun addEventListener(type: String, handler: (Event) -> Unit, options: Any = definedExternally)
}

external interface Window : EventTarget {
    val innerWidth: Int
    val innerHeight: Int
    val devicePixelRatio: Double
    val location: Location
    fun requestAnimationFrame(callback: (Double) -> Unit): Int
    fun setTimeout(callback: () -> Unit, ms: Int): Int
    fun matchMedia(query: String): MediaQuery
    fun confirm(message: String): Boolean
    fun prompt(message: String): String?
}

external interface MediaQuery {
    val matches: Boolean
}

external interface Location {
    val protocol: String
    val href: String
    var hash: String
}

external interface Navigator {
    fun getGamepads(): Array<Gamepad?>
}

external interface Gamepad {
    val axes: Array<Double>
    val buttons: Array<GamepadButton>
}

external interface GamepadButton {
    val pressed: Boolean
}

external interface Storage {
    fun getItem(key: String): String?
    fun setItem(key: String, value: String)
}

external interface Event {
    val target: Element?
    val key: String
    val code: String
    val repeat: Boolean
    val clientX: Double
    val clientY: Double
    val pointerId: Int
    fun preventDefault()
}

external interface Document : EventTarget {
    val body: Element
    val hidden: Boolean
    val activeElement: Element?
    val documentElement: Element
    fun getElementById(id: String): Element?
    fun createElement(tag: String): Element
}

external interface Element : EventTarget {
    var textContent: String?
    var className: String
    var hidden: Boolean
    var value: String
    var checked: Boolean
    var href: String
    var download: String
    var width: Int
    var height: Int
    var disabled: Boolean
    val tagName: String
    val classList: ClassList
    val style: Style
    fun append(child: Element)
    fun replaceChildren()
    fun setAttribute(name: String, value: String)
    fun getBoundingClientRect(): Rect
    fun getContext(kind: String): Canvas
    fun setPointerCapture(id: Int)
    fun focus()
    fun click()
    fun closest(selector: String): Element?
}

external interface ClassList {
    fun toggle(name: String, on: Boolean): Boolean
}

external interface Style {
    fun setProperty(name: String, value: String)
}

external interface Rect {
    val left: Double
    val top: Double
    val width: Double
    val height: Double
}

external interface Gradient {
    fun addColorStop(at: Double, colour: String)
}

external interface TextSize {
    val width: Double
}

external interface Canvas {
    var fillStyle: Any
    var strokeStyle: Any
    var lineWidth: Double
    var lineCap: String
    var lineJoin: String
    var globalAlpha: Double
    var font: String
    var textAlign: String
    var textBaseline: String
    fun save()
    fun restore()
    fun setTransform(a: Double, b: Double, c: Double, d: Double, e: Double, f: Double)
    fun clearRect(x: Double, y: Double, w: Double, h: Double)
    fun fillRect(x: Double, y: Double, w: Double, h: Double)
    fun beginPath()
    fun closePath()
    fun moveTo(x: Double, y: Double)
    fun lineTo(x: Double, y: Double)
    fun arc(x: Double, y: Double, r: Double, from: Double, to: Double)
    fun ellipse(x: Double, y: Double, rx: Double, ry: Double, turn: Double, from: Double, to: Double)
    fun roundRect(x: Double, y: Double, w: Double, h: Double, r: Double)
    fun fill()
    fun stroke()
    fun clip()
    fun setLineDash(pattern: Array<Double>)
    fun fillText(text: String, x: Double, y: Double)
    fun measureText(text: String): TextSize
    fun createRadialGradient(x0: Double, y0: Double, r0: Double, x1: Double, y1: Double, r1: Double): Gradient
}

external class AudioContext {
    val currentTime: Double
    val sampleRate: Double
    val destination: AudioNode
    val state: String
    fun resume()
    fun createOscillator(): Oscillator
    fun createGain(): Gain
    fun createStereoPanner(): Panner
    fun createBiquadFilter(): Filter
    fun createBuffer(channels: Int, length: Int, rate: Double): AudioBuffer
    fun createBufferSource(): BufferSource
}

external interface AudioNode {
    fun connect(to: AudioNode): AudioNode
}

external interface AudioParam {
    var value: Double
    fun setValueAtTime(v: Double, t: Double)
    fun exponentialRampToValueAtTime(v: Double, t: Double)
}

external interface Oscillator : AudioNode {
    var type: String
    val frequency: AudioParam
    fun start(at: Double)
    fun stop(at: Double)
}

external interface Gain : AudioNode {
    val gain: AudioParam
}

external interface Panner : AudioNode {
    val pan: AudioParam
}

external interface Filter : AudioNode {
    var type: String
    val frequency: AudioParam
}

external interface AudioBuffer {
    fun getChannelData(channel: Int): FloatArray
}

external interface BufferSource : AudioNode {
    var buffer: AudioBuffer
    fun start(at: Double)
}

fun byId(id: String): Element = document.getElementById(id) ?: error("missing #$id")

/** When today began, on this machine's clock. */
fun today(): Double = js("new Date().setHours(0, 0, 0, 0)").unsafeCast<Double>()

fun now(): Double = js("Date.now()").unsafeCast<Double>()
