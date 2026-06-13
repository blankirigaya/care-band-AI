package com.example.myapplication.presentation.voice

import android.content.Context
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.util.Log

object WatchVoiceAudioPlayer {
    private const val TAG = "SwasthyaSetuWatchAudio"

    private var player: MediaPlayer? = null

    fun play(context: Context, audioUrl: String) {
        stop()

        try {
            player =
                MediaPlayer().apply {
                    setAudioAttributes(
                        AudioAttributes.Builder()
                            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                            .setUsage(AudioAttributes.USAGE_ASSISTANCE_ACCESSIBILITY)
                            .build(),
                    )
                    setDataSource(context.applicationContext, android.net.Uri.parse(audioUrl))
                    setOnPreparedListener { preparedPlayer ->
                        preparedPlayer.start()
                        Log.d(TAG, "Playing Asha response on watch")
                    }
                    setOnCompletionListener {
                        stop()
                    }
                    setOnErrorListener { _, what, extra ->
                        Log.e(TAG, "Watch audio playback failed: what=$what extra=$extra")
                        stop()
                        true
                    }
                    prepareAsync()
                }
        } catch (error: Exception) {
            Log.e(TAG, "Could not start watch audio playback", error)
            stop()
        }
    }

    fun stop() {
        try {
            player?.stop()
        } catch (_: Exception) {
        }
        player?.release()
        player = null
    }
}
