package com.example.myapplication.watchbridge

import android.util.Log
import com.google.android.gms.wearable.MessageEvent
import com.google.android.gms.wearable.WearableListenerService
import org.json.JSONObject
import java.io.File
import java.nio.charset.StandardCharsets

class WatchEventListenerService : WearableListenerService() {
    override fun onMessageReceived(messageEvent: MessageEvent) {
        if (messageEvent.path == WatchEventConstants.PATH_VOICE_RECORDING) {
            handleVoiceRecording(messageEvent)
            return
        }

        if (!isSupportedPath(messageEvent.path)) {
            super.onMessageReceived(messageEvent)
            return
        }

        val rawPayload = String(messageEvent.data, StandardCharsets.UTF_8)
        val payload = JSONObject(rawPayload)

        logWatchEvent(payload)
        Log.d(TAG, "[BACKEND PLACEHOLDER] Would send outgoing request: $payload")

        WatchEventBus.publish(payload)
    }

    private fun isSupportedPath(path: String): Boolean =
            path == WatchEventConstants.PATH_HEALTH ||
            path == WatchEventConstants.PATH_SOS ||
            path == WatchEventConstants.PATH_VOICE

    private fun handleVoiceRecording(messageEvent: MessageEvent) {
        val filename = "watch-voice-${System.currentTimeMillis()}.m4a"
        val file = File(cacheDir, filename)
        file.writeBytes(messageEvent.data)

        val payload =
            JSONObject()
                .put("type", "watch_voice_recording")
                .put("path", file.absolutePath)
                .put("uri", "file://${file.absolutePath}")
                .put("fileName", filename)
                .put("mimeType", "audio/mp4")
                .put("timestamp", System.currentTimeMillis())

        Log.d(TAG, "[WATCH VOICE] Received recording ${file.length()} bytes")
        WatchEventBus.publish(payload)
    }

    private fun logWatchEvent(payload: JSONObject) {
        val type = payload.optString("type")
        val details =
            when (type) {
                "health" ->
                    "Heart Rate: ${payload.optInt("heartRate")}\n" +
                        "Steps: ${payload.optInt("steps")}"

                "sos" -> "Message: ${payload.optString("message")}"
                "voice" -> "Transcript: ${payload.optString("transcript")}"
                else -> payload.toString()
            }

        Log.d(
            TAG,
            "[WATCH EVENT]\n" +
                "Type: $type\n" +
                details,
        )
    }

    private companion object {
        const val TAG = "SwasthyaSetu"
    }
}
