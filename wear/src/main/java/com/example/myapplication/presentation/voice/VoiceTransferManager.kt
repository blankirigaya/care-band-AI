package com.example.myapplication.presentation.voice

import android.content.Context
import android.media.MediaRecorder
import android.os.Build
import com.google.android.gms.wearable.CapabilityClient
import com.google.android.gms.wearable.Wearable
import java.io.File

class VoiceTransferManager(private val context: Context) {
    private var recorder: MediaRecorder? = null
    private var recordingFile: File? = null

    fun startRecording() {
        stopRecorderSafely()
        val file = File.createTempFile("watch-voice-", ".m4a", context.cacheDir)
        recordingFile = file

        recorder =
            createRecorder().apply {
                setAudioSource(MediaRecorder.AudioSource.MIC)
                setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
                setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
                setAudioSamplingRate(44100)
                setAudioEncodingBitRate(96000)
                setOutputFile(file.absolutePath)
                prepare()
                start()
            }
    }

    fun stopAndSendRecording(
        onSent: () -> Unit,
        onError: (String) -> Unit,
    ) {
        val file = recordingFile
        try {
            recorder?.stop()
            recorder?.release()
            recorder = null
            recordingFile = null
        } catch (error: Exception) {
            stopRecorderSafely()
            onError(error.message ?: "Could not stop recording.")
            return
        }

        if (file == null || !file.exists()) {
            onError("Recording file was not created.")
            return
        }

        sendVoiceRecording(file, onSent, onError)
    }

    fun sendVoiceRecording(
        file: File,
        onSent: () -> Unit,
        onError: (String) -> Unit,
    ) {
        Wearable.getCapabilityClient(context)
            .getCapability(VOICE_RECEIVER_CAPABILITY, CapabilityClient.FILTER_REACHABLE)
            .addOnSuccessListener { capabilityInfo ->
                val nodes = capabilityInfo.nodes.toList()
                if (nodes.isEmpty()) {
                    sendToAnyConnectedNode(file, onSent, onError)
                    return@addOnSuccessListener
                }

                sendToNodes(file, nodes.map { it.id }, onSent, onError)
            }
            .addOnFailureListener { error ->
                onError(error.message ?: "Could not find phone app.")
            }
    }

    private fun sendToAnyConnectedNode(
        file: File,
        onSent: () -> Unit,
        onError: (String) -> Unit,
    ) {
        Wearable.getNodeClient(context).connectedNodes
            .addOnSuccessListener { nodes ->
                if (nodes.isEmpty()) {
                    onError("Phone app not reachable. Open Swasthya Setu on the paired phone.")
                    return@addOnSuccessListener
                }

                sendToNodes(file, nodes.map { it.id }, onSent, onError)
            }
            .addOnFailureListener { error ->
                onError(error.message ?: "Could not find paired phone.")
            }
    }

    private fun sendToNodes(
        file: File,
        nodeIds: List<String>,
        onSent: () -> Unit,
        onError: (String) -> Unit,
    ) {
        val payload = file.readBytes()
        var remaining = nodeIds.size
        nodeIds.forEach { nodeId ->
            Wearable.getMessageClient(context)
                .sendMessage(nodeId, PATH_VOICE_RECORDING, payload)
                .addOnSuccessListener {
                    remaining -= 1
                    if (remaining == 0) onSent()
                }
                .addOnFailureListener { error ->
                    onError(error.message ?: "Could not send recording.")
                }
        }
    }

    fun cancel() {
        stopRecorderSafely()
    }

    private fun createRecorder(): MediaRecorder =
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            MediaRecorder(context)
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
        recordingFile = null
    }

    private companion object {
        const val PATH_VOICE_RECORDING = "/voice-recording"
        const val VOICE_RECEIVER_CAPABILITY = "swasthya_voice_receiver"
    }
}
