package com.example.myapplication.presentation.wellness

import android.content.Context
import android.util.Log
import com.google.android.gms.wearable.Wearable
import org.json.JSONObject
import java.nio.charset.StandardCharsets

class WellnessTransferManager(private val context: Context) {
    fun sendHourlyWellness(
        payload: JSONObject,
        onSent: () -> Unit,
        onError: (String) -> Unit,
    ) {
        Wearable.getNodeClient(context).connectedNodes
            .addOnSuccessListener { nodes ->
                if (nodes.isEmpty()) {
                    onError("Phone not reachable")
                    return@addOnSuccessListener
                }

                val bytes = payload.toString().toByteArray(StandardCharsets.UTF_8)
                var remaining = nodes.size
                var sentToAtLeastOneNode = false

                nodes.forEach { node ->
                    Wearable.getMessageClient(context)
                        .sendMessage(node.id, PATH_WELLNESS_HOURLY, bytes)
                        .addOnSuccessListener {
                            sentToAtLeastOneNode = true
                            remaining -= 1
                            Log.d(TAG, "Sent hourly wellness to ${node.displayName}: $payload")
                            if (remaining == 0) onSent()
                        }
                        .addOnFailureListener { error ->
                            remaining -= 1
                            Log.w(TAG, "Could not send hourly wellness to ${node.displayName}", error)
                            if (remaining == 0) {
                                if (sentToAtLeastOneNode) {
                                    onSent()
                                } else {
                                    onError(error.message ?: "Could not send wellness data")
                                }
                            }
                        }
                }
            }
            .addOnFailureListener { error ->
                onError(error.message ?: "Could not find paired phone")
            }
    }

    private companion object {
        const val TAG = "SwasthyaWellness"
        const val PATH_WELLNESS_HOURLY = "/wellness-hourly"
    }
}
