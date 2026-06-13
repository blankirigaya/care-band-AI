package com.example.myapplication.watchbridge

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableMap
import com.facebook.react.modules.core.DeviceEventManagerModule
import org.json.JSONObject

object WatchEventBus {
    private const val MAX_CACHED_EVENTS = 30
    private val cachedEvents = ArrayDeque<String>()

    @Volatile
    private var reactContext: ReactApplicationContext? = null

    @Synchronized
    fun attachReactContext(context: ReactApplicationContext) {
        reactContext = context
    }

    @Synchronized
    fun detachReactContext(context: ReactApplicationContext) {
        if (reactContext === context) {
            reactContext = null
        }
    }

    @Synchronized
    fun publish(payload: JSONObject) {
        val eventJson = payload.toString()
        cachedEvents.addFirst(eventJson)
        while (cachedEvents.size > MAX_CACHED_EVENTS) {
            cachedEvents.removeLast()
        }
        emit(eventJson)
    }

    @Synchronized
    fun snapshotEvents(): List<String> = cachedEvents.toList()

    private fun emit(eventJson: String) {
        val context = reactContext ?: return
        if (!context.hasActiveReactInstance()) return

        context
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(WatchEventConstants.RN_EVENT_NAME, jsonToWritableMap(JSONObject(eventJson)))
    }

    fun jsonToWritableMap(jsonObject: JSONObject): WritableMap {
        val map = Arguments.createMap()
        val keys = jsonObject.keys()
        while (keys.hasNext()) {
            val key = keys.next()
            when (val value = jsonObject.opt(key)) {
                is Int -> map.putInt(key, value)
                is Long -> map.putDouble(key, value.toDouble())
                is Double -> map.putDouble(key, value)
                is Boolean -> map.putBoolean(key, value)
                is JSONObject -> map.putMap(key, jsonToWritableMap(value))
                null -> map.putNull(key)
                else -> map.putString(key, value.toString())
            }
        }
        return map
    }
}
