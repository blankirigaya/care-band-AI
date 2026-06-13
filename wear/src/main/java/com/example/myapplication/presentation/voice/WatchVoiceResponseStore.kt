package com.example.myapplication.presentation.voice

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

data class WatchVoiceResponse(
    val response: String,
    val audioUrl: String?,
    val timestamp: Long,
)

object WatchVoiceResponseStore {
    var latestResponse by mutableStateOf<WatchVoiceResponse?>(null)
        private set

    fun update(response: String, audioUrl: String?, timestamp: Long) {
        latestResponse = WatchVoiceResponse(response, audioUrl, timestamp)
    }
}
