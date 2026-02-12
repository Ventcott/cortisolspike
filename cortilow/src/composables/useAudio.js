import calvinHarrisSrc from '@/assets/reference_DA/Calvin Harris - Feel So Close (Lyrics) (mp3cut.net).mp3'
import alarmeSrc from '@/assets/reference_DA/son_alarme.mp3'

export function useAudio() {
    let currentAudio = null

    function stopAll() {
        if (currentAudio) {
            currentAudio.pause()
            currentAudio.currentTime = 0
            currentAudio = null
        }
    }

    function playLow() {
        stopAll()
        const audio = new Audio(calvinHarrisSrc)
        audio.loop = true
        audio.volume = 0.3
        audio.play().catch(() => { })
        currentAudio = audio
    }

    function playHigh() {
        stopAll()
        const audio = new Audio(alarmeSrc)
        audio.loop = true
        audio.volume = 0.6
        audio.play().catch(() => { })
        currentAudio = audio
    }

    function playForZone(zone) {
        stopAll()
        if (zone === 'low') playLow()
        else if (zone === 'high') playHigh()
        // 'mid' → silence
    }

    return {
        playForZone,
        stopAll,
    }
}
