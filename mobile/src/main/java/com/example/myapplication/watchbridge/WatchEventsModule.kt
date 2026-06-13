package com.example.myapplication.watchbridge

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.android.gms.wearable.Wearable
import org.json.JSONObject
import java.nio.charset.StandardCharsets

class WatchEventsModule(
    private val reactApplicationContext: ReactApplicationContext,
) : ReactContextBaseJavaModule(reactApplicationContext) {
    override fun getName(): String = "WatchEvents"

    override fun initialize() {
        super.initialize()
        WatchEventBus.attachReactContext(reactApplicationContext)
    }

    override fun invalidate() {
        WatchEventBus.detachReactContext(reactApplicationContext)
        super.invalidate()
    }

    @ReactMethod
    fun getInitialEvents(promise: Promise) {
        val events = Arguments.createArray()
        WatchEventBus.snapshotEvents().forEach { eventJson ->
            events.pushMap(WatchEventBus.jsonToWritableMap(JSONObject(eventJson)))
        }
        promise.resolve(events)
    }

    @ReactMethod
    fun addListener(eventName: String) {
        // Required by NativeEventEmitter.
    }

    @ReactMethod
    fun removeListeners(count: Int) {
        // Required by NativeEventEmitter.
    }

    @ReactMethod
    fun sendVoiceResponse(response: String, audioUrl: String?, promise: Promise) {
        val payload =
            JSONObject()
                .put("type", "voice_response")
                .put("response", response)
                .put("audioUrl", audioUrl ?: "")
                .put("timestamp", System.currentTimeMillis())
                .toString()
                .toByteArray(StandardCharsets.UTF_8)

        Wearable.getNodeClient(reactApplicationContext).connectedNodes
            .addOnSuccessListener { nodes ->
                if (nodes.isEmpty()) {
                    promise.reject("NO_WEAR_NODES", "No connected Wear OS device found.")
                    return@addOnSuccessListener
                }

                val tasks =
                    nodes.map { node ->
                        Wearable
                            .getMessageClient(reactApplicationContext)
                            .sendMessage(node.id, WatchEventConstants.PATH_VOICE_RESPONSE, payload)
                    }

                tasks.forEach { task ->
                    task.addOnFailureListener { error ->
                        promise.reject("VOICE_RESPONSE_FAILED", error)
                    }
                }
                tasks.last().addOnSuccessListener { promise.resolve(true) }
            }
            .addOnFailureListener { error -> promise.reject("NODE_LOOKUP_FAILED", error) }
    }
}
