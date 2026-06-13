package com.example.myapplication.voice

import android.media.MediaPlayer
import android.media.MediaRecorder
import android.os.Build
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.io.File

class VoiceRecorderModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {
    private var recorder: MediaRecorder? = null
    private var player: MediaPlayer? = null
    private var currentPath: String? = null

    override fun getName(): String = "VoiceRecorder"

    @ReactMethod
    fun startRecording(promise: Promise) {
        try {
            stopRecorderSafely()
            val file = File.createTempFile("asha-voice-", ".m4a", reactContext.cacheDir)
            currentPath = file.absolutePath

            recorder = createRecorder().apply {
                setAudioSource(MediaRecorder.AudioSource.MIC)
                setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
                setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
                setAudioSamplingRate(44100)
                setAudioEncodingBitRate(128000)
                setOutputFile(file.absolutePath)
                prepare()
                start()
            }

            promise.resolve(file.absolutePath)
        } catch (error: Exception) {
            stopRecorderSafely()
            promise.reject("VOICE_RECORD_START_FAILED", error)
        }
    }

    @ReactMethod
    fun stopRecording(promise: Promise) {
        try {
            val path = currentPath ?: throw IllegalStateException("No active recording.")
            recorder?.stop()
            recorder?.release()
            recorder = null

            val result = Arguments.createMap().apply {
                putString("path", path)
                putString("uri", "file://$path")
                putString("mimeType", "audio/mp4")
                putString("fileName", File(path).name)
            }

            promise.resolve(result)
        } catch (error: Exception) {
            promise.reject("VOICE_RECORD_STOP_FAILED", error)
        } finally {
            recorder = null
            currentPath = null
        }
    }

    @ReactMethod
    fun playUrl(url: String, promise: Promise) {
        try {
            stopPlaybackSafely()
            player = MediaPlayer().apply {
                setDataSource(url)
                setOnPreparedListener {
                    it.start()
                    promise.resolve(true)
                }
                setOnCompletionListener {
                    stopPlaybackSafely()
                }
                setOnErrorListener { _, _, _ ->
                    stopPlaybackSafely()
                    promise.reject("VOICE_PLAYBACK_FAILED", "Could not play Asha's response.")
                    true
                }
                prepareAsync()
            }
        } catch (error: Exception) {
            stopPlaybackSafely()
            promise.reject("VOICE_PLAYBACK_FAILED", error)
        }
    }

    @ReactMethod
    fun stopPlayback() {
        stopPlaybackSafely()
    }

    override fun onCatalystInstanceDestroy() {
        stopRecorderSafely()
        stopPlaybackSafely()
        super.onCatalystInstanceDestroy()
    }

    private fun createRecorder(): MediaRecorder =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            MediaRecorder(reactContext)
        } else {
            @Suppress("DEPRECATION")
            MediaRecorder()
        }

    private fun stopRecorderSafely() {
        try {
            recorder?.stop()
        } catch (_: Exception) {
        }
        recorder?.release()
        recorder = null
        currentPath = null
    }

    private fun stopPlaybackSafely() {
        try {
            player?.stop()
        } catch (_: Exception) {
        }
        player?.release()
        player = null
    }
}
