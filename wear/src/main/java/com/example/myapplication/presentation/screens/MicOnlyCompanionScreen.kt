package com.example.myapplication.presentation.screens

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Stop
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.wear.compose.material3.Button
import androidx.wear.compose.material3.ButtonDefaults
import androidx.wear.compose.material3.Icon
import androidx.wear.compose.material3.MaterialTheme
import androidx.wear.compose.material3.Text
import com.example.myapplication.presentation.voice.VoiceTransferManager
import com.example.myapplication.presentation.voice.WatchVoiceResponseStore

private enum class MicState {
    Ready,
    Listening,
    Sending,
    Error,
}

@Composable
fun MicOnlyCompanionScreen() {
    val context = LocalContext.current
    val transferManager = remember(context) { VoiceTransferManager(context) }
    val latestResponse = WatchVoiceResponseStore.latestResponse
    var micState by rememberSaveable { mutableStateOf(MicState.Ready) }
    var statusText by rememberSaveable { mutableStateOf("Tap to talk") }
    var hasRecordAudioPermission by remember {
        mutableStateOf(
            context.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED,
        )
    }

    val permissionLauncher =
        rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            hasRecordAudioPermission = granted
            if (granted) {
                startRecording(
                    transferManager = transferManager,
                    onState = { micState = it },
                    onStatus = { statusText = it },
                )
            } else {
                micState = MicState.Error
                statusText = "Mic permission needed"
            }
        }

    val pulse by
        rememberInfiniteTransition(label = "micPulse").animateFloat(
            initialValue = 1f,
            targetValue = if (micState == MicState.Listening) 1.12f else 1f,
            animationSpec =
                infiniteRepeatable(
                    animation = tween(650),
                    repeatMode = RepeatMode.Reverse,
                ),
            label = "micPulseScale",
        )

    DisposableEffect(Unit) {
        onDispose { transferManager.cancel() }
    }

    Box(
        modifier =
            Modifier
                .fillMaxSize()
                .background(MaterialTheme.colorScheme.background)
                .padding(18.dp),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
        ) {
            Button(
                onClick = {
                    when (micState) {
                        MicState.Listening ->
                            stopAndSendRecording(
                                transferManager = transferManager,
                                onState = { micState = it },
                                onStatus = { statusText = it },
                            )

                        MicState.Sending -> Unit
                        MicState.Ready,
                        MicState.Error,
                        -> {
                            if (hasRecordAudioPermission) {
                                startRecording(
                                    transferManager = transferManager,
                                    onState = { micState = it },
                                    onStatus = { statusText = it },
                                )
                            } else {
                                permissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
                            }
                        }
                    }
                },
                modifier =
                    Modifier
                        .size(116.dp)
                        .graphicsLayer {
                            scaleX = pulse
                            scaleY = pulse
                        }
                        .clip(CircleShape),
                colors =
                    ButtonDefaults.buttonColors(
                        containerColor =
                            when (micState) {
                                MicState.Listening -> MaterialTheme.colorScheme.error
                                MicState.Sending -> MaterialTheme.colorScheme.secondary
                                MicState.Error -> MaterialTheme.colorScheme.error
                                MicState.Ready -> MaterialTheme.colorScheme.primary
                            },
                        contentColor =
                            when (micState) {
                                MicState.Listening -> MaterialTheme.colorScheme.onError
                                MicState.Sending -> MaterialTheme.colorScheme.onSecondary
                                MicState.Error -> MaterialTheme.colorScheme.onError
                                MicState.Ready -> MaterialTheme.colorScheme.onPrimary
                            },
                    ),
            ) {
                Icon(
                    imageVector = if (micState == MicState.Listening) Icons.Filled.Stop else Icons.Filled.Mic,
                    contentDescription = if (micState == MicState.Listening) "Stop and send" else "Talk to Asha",
                    modifier = Modifier.size(48.dp),
                )
            }

            Text(
                text = latestResponse?.response ?: statusText,
                modifier = Modifier.padding(top = 14.dp),
                style = MaterialTheme.typography.bodyLarge,
                color = MaterialTheme.colorScheme.onBackground,
                textAlign = TextAlign.Center,
                maxLines = 3,
                overflow = TextOverflow.Ellipsis,
            )
        }
    }
}

private fun startRecording(
    transferManager: VoiceTransferManager,
    onState: (MicState) -> Unit,
    onStatus: (String) -> Unit,
) {
    try {
        transferManager.startRecording()
        onState(MicState.Listening)
        onStatus("Listening")
    } catch (error: Exception) {
        onState(MicState.Error)
        onStatus(error.message ?: "Could not start")
    }
}

private fun stopAndSendRecording(
    transferManager: VoiceTransferManager,
    onState: (MicState) -> Unit,
    onStatus: (String) -> Unit,
) {
    onState(MicState.Sending)
    onStatus("Sending")
    transferManager.stopAndSendRecording(
        onSent = {
            onState(MicState.Ready)
            onStatus("Sent")
        },
        onError = { message ->
            onState(MicState.Error)
            onStatus(message)
        },
    )
}
