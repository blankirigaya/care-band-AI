package com.example.myapplication.presentation.wellness

import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.util.Log
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

data class HourlyWellnessSample(
    val hour: String,
    val heartRate: String,
    val stress: String,
    val ecg: String,
    val source: String,
)

object WellnessTrackerStore : SensorEventListener {
    private const val TAG = "SwasthyaWellness"
    private const val PREFS = "swasthya_wellness_tracker"
    private const val KEY_HR_PREFIX = "hr_"
    private val hourKeyFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd_HH")
    private val hourLabelFormatter = DateTimeFormatter.ofPattern("ha")

    private var appContext: Context? = null
    private var sensorManager: SensorManager? = null
    private var registered = false

    var samples by mutableStateOf<List<HourlyWellnessSample>>(emptyList())
        private set

    var status by mutableStateOf("Starting wellness tracker")
        private set

    fun start(context: Context) {
        appContext = context.applicationContext
        refreshSamples()

        if (registered) return

        sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val heartRateSensor = sensorManager?.getDefaultSensor(Sensor.TYPE_HEART_RATE)
        if (heartRateSensor == null) {
            status = "Heart sensor unavailable"
            Log.w(TAG, "No TYPE_HEART_RATE sensor found")
            return
        }

        registered = sensorManager?.registerListener(this, heartRateSensor, SensorManager.SENSOR_DELAY_NORMAL) == true
        Log.d(TAG, "Heart sensor=${heartRateSensor.name}, registered=$registered")
        status = if (registered) "Waiting for first heart reading" else "Wellness tracker unavailable"
    }

    fun stop() {
        sensorManager?.unregisterListener(this)
        registered = false
    }

    fun markPermissionDenied() {
        status = "Heart permission not enabled"
        refreshSamples()
    }

    fun refreshSamples() {
        samples = buildHourlySamples()
    }

    override fun onSensorChanged(event: SensorEvent) {
        if (event.sensor.type != Sensor.TYPE_HEART_RATE) return
        val heartRate = event.values.firstOrNull()?.toInt() ?: return
        if (heartRate <= 0) return
        Log.d(TAG, "Heart rate reading: $heartRate BPM")

        val context = appContext ?: return
        val hourKey = LocalDateTime.now().format(hourKeyFormatter)
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putInt(KEY_HR_PREFIX + hourKey, heartRate)
            .apply()

        status = "Recording heart rate"
        refreshSamples()
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit

    private fun buildHourlySamples(): List<HourlyWellnessSample> {
        val context = appContext
        val prefs = context?.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val now = LocalDateTime.now()

        if (prefs == null) return emptyList()

        return (0..23).mapNotNull { offset ->
            val time = now.minusHours(offset.toLong())
            val key = time.format(hourKeyFormatter)
            val recordedHeartRate = prefs.getInt(KEY_HR_PREFIX + key, -1)
            if (recordedHeartRate <= 0) return@mapNotNull null

            HourlyWellnessSample(
                hour = time.format(hourLabelFormatter).lowercase(),
                heartRate = "$recordedHeartRate BPM",
                stress = "Unavailable",
                ecg = "Unavailable",
                source = "Recorded",
            )
        }
    }

    fun todaySummary(): String {
        val recordedCount = samples.size
        return if (recordedCount == 1) {
            "1 hourly reading recorded"
        } else if (recordedCount > 1) {
            "$recordedCount hourly readings recorded"
        } else {
            "No wellness readings yet"
        }
    }
}
