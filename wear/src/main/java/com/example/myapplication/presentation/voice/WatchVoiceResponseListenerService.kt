package com.example.myapplication.presentation.voice

import com.google.android.gms.wearable.MessageEvent
import com.google.android.gms.wearable.WearableListenerService
import org.json.JSONObject
import java.nio.charset.StandardCharsets

class WatchVoiceResponseListenerService : WearableListenerService() {
    override fun onMessageReceived(messageEvent: MessageEvent) {
        if (messageEvent.path != PATH_VOICE_RESPONSE) {
            super.onMessageReceived(messageEvent)
            return
        }

        val payload = JSONObject(String(messageEvent.data, StandardCharsets.UTF_8))
        WatchVoiceResponseStore.update(
            response = payload.optString("response"),
            audioUrl = payload.optString("audioUrl").takeIf { it.isNotBlank() },
            timestamp = payload.optLong("timestamp", System.currentTimeMillis()),
        )

        payload.optString("audioUrl").takeIf { it.isNotBlank() }?.let { audioUrl ->
            WatchVoiceAudioPlayer.play(applicationContext, audioUrl)
        }
    }

    private companion object {
        const val PATH_VOICE_RESPONSE = "/voice-response"
    }
}
