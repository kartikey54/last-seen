package lastseen.web

/** For whoever runs the booth. Hold the event name for a second and a half, or press H. */
class HostPanel(private val booth: Booth, private val changed: () -> Unit) {
    var isOpen = false
        private set
    private var hold = 0

    fun wire() {
        val name = byId("event")
        name.addEventListener("pointerdown", {
            val mine = ++hold
            window.setTimeout({ if (hold == mine) open() }, 1500)
        })
        for (end in listOf("pointerup", "pointerleave", "pointercancel")) name.addEventListener(end, { hold++ })
        name.addEventListener("click", { hold++ })
        byId("host-close").addEventListener("click", { close() })
        byId("host-form").addEventListener("input", { read() })
        byId("host-form").addEventListener("submit", { it.preventDefault(); close() })
        byId("host-clear").addEventListener("click", {
            if (window.confirm("Clear all ${booth.board.entries.size} scores? Export them first if you need them.")) {
                booth.clearBoard()
                paint()
            }
        })
    }

    fun open() {
        if (booth.code.isNotEmpty() && window.prompt("Host code") != booth.code) return
        isOpen = true
        byId("host-event").value = booth.event
        byId("host-prizes-on").checked = booth.prizesOn
        byId("host-prizes").value = booth.prizesLeft.toString()
        byId("host-hours").value = if (booth.hoursLeft > 0) oneDecimal(booth.hoursLeft) else "6"
        byId("host-link").value = booth.link
        byId("host-code").value = booth.code
        byId("host-sound").checked = booth.sound
        byId("host-calm").checked = booth.calm
        byId("host").hidden = false
        paint()
        byId("host-event").focus()
    }

    fun close() {
        isOpen = false
        byId("host").hidden = true
        changed()
    }

    private fun read() {
        booth.event = byId("host-event").value.trim().ifEmpty { "Booth" }
        booth.prizesOn = byId("host-prizes-on").checked
        booth.prizesLeft = byId("host-prizes").value.toIntOrNull()?.coerceIn(0, 9999) ?: booth.prizesLeft
        val hours = byId("host-hours").value.toDoubleOrNull()?.coerceIn(0.1, 24.0)
        if (hours != null && oneDecimal(hours) != oneDecimal(booth.hoursLeft)) booth.closeIn(hours)
        booth.link = byId("host-link").value.trim()
        booth.code = byId("host-code").value.trim()
        booth.sound = byId("host-sound").checked
        booth.calm = byId("host-calm").checked
        booth.save()
        changed()
        paint()
    }

    private fun paint() {
        val target = booth.target()
        byId("dial").textContent = target?.let(::grouped) ?: "Off"
        val rate = booth.board.perHour(now())
        byId("dial-note").textContent = when {
            !booth.prizesOn -> "Turn prizes on and the game sets the score to beat."
            target == null -> "No prizes left, or the booth has closed."
            else -> {
                val pace =
                    "about ${(rate ?: Booth.GUESS).toInt()} plays an hour" + if (rate == null) " (a guess until the queue can be measured)" else ""
                "Set for ${booth.prizesLeft} prizes over ${oneDecimal(booth.hoursLeft)} hours at $pace. It moves with the crowd."
            }
        }
        byId("host-prize-fields").classList.toggle("off", !booth.prizesOn)
        byId("stat-plays").textContent = grouped(booth.board.entries.size)
        byId("stat-rate").textContent = rate?.toInt()?.toString() ?: "Not yet"
        byId("stat-won").textContent = grouped(booth.board.entries.count { it.won })
        val csv = byId("host-export")
        csv.href = "data:text/csv;charset=utf-8," + encodeURIComponent(booth.board.csv())
        csv.download = "last-seen-scores.csv"
    }
}

private external fun encodeURIComponent(text: String): String
