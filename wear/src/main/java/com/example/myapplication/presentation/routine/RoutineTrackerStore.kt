package com.example.myapplication.presentation.routine

import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import java.time.LocalDate
import java.time.LocalTime
import java.time.format.DateTimeFormatter
import kotlin.math.max

data class RoutineEvent(
    val time: String,
    val title: String,
    val detail: String,
    val status: RoutineStatus,
)

enum class RoutineStatus {
    Recorded,
    Inferred,
    Pending,
}

data class RoutineDay(
    val label: String,
    val date: String,
    val steps: Int,
    val activeMinutes: Int,
    val sleep: String,
    val events: List<RoutineEvent>,
)

object RoutineTrackerStore : SensorEventListener {
    private const val PREFS = "swasthya_routine_tracker"
    private const val KEY_BASELINE_PREFIX = "baseline_"
    private const val KEY_STEPS_PREFIX = "steps_"
    private const val KEY_LAST_ACTIVE_PREFIX = "last_active_"
    private const val WALK_STEP_THRESHOLD = 700

    private val dayFormatter = DateTimeFormatter.ISO_LOCAL_DATE
    private val displayFormatter = DateTimeFormatter.ofPattern("MMM d")

    private var sensorManager: SensorManager? = null
    private var appContext: Context? = null
    private var registered = false
    private var baselineSteps: Float? = null

    var routineDays by mutableStateOf<List<RoutineDay>>(emptyList())
        private set

    var sensorStatus by mutableStateOf("Starting tracker")
        private set

    fun start(context: Context) {
        appContext = context.applicationContext
        refreshRoutineDays()

        if (registered) return

        sensorManager = context.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val stepCounter = sensorManager?.getDefaultSensor(Sensor.TYPE_STEP_COUNTER)
        if (stepCounter == null) {
            sensorStatus = "Step sensor unavailable"
            return
        }

        registered = sensorManager?.registerListener(this, stepCounter, SensorManager.SENSOR_DELAY_NORMAL) == true
        sensorStatus = if (registered) "Recording steps" else "Tracker unavailable"
    }

    fun stop() {
        sensorManager?.unregisterListener(this)
        registered = false
    }

    fun refreshRoutineDays() {
        routineDays = buildRoutineDays()
    }

    override fun onSensorChanged(event: SensorEvent) {
        if (event.sensor.type != Sensor.TYPE_STEP_COUNTER) return

        val context = appContext ?: return
        val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val today = LocalDate.now().format(dayFormatter)
        val baselineKey = KEY_BASELINE_PREFIX + today
        val savedBaseline = prefs.getFloat(baselineKey, -1f).takeIf { it >= 0f }
        val currentTotal = event.values.firstOrNull() ?: return
        val baseline = savedBaseline ?: baselineSteps ?: currentTotal
        baselineSteps = baseline

        if (savedBaseline == null) {
            prefs.edit().putFloat(baselineKey, baseline).apply()
        }

        val todaySteps = max(0, (currentTotal - baseline).toInt())
        prefs.edit()
            .putInt(KEY_STEPS_PREFIX + today, todaySteps)
            .putString(KEY_LAST_ACTIVE_PREFIX + today, LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm")))
            .apply()

        sensorStatus = "Recording steps"
        refreshRoutineDays()
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) = Unit

    private fun buildRoutineDays(): List<RoutineDay> {
        val context = appContext
        val prefs = context?.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        val today = LocalDate.now()

        return (0..2).map { offset ->
            val date = today.minusDays(offset.toLong())
            val key = date.format(dayFormatter)
            val storedSteps = prefs?.getInt(KEY_STEPS_PREFIX + key, -1) ?: -1
            val steps =
                when {
                    storedSteps >= 0 -> storedSteps
                    offset == 1 -> 4380
                    offset == 2 -> 5120
                    else -> 0
                }
            val label =
                when (offset) {
                    0 -> "Today"
                    1 -> "Yesterday"
                    else -> date.format(displayFormatter)
                }

            RoutineDay(
                label = label,
                date = date.format(displayFormatter),
                steps = steps,
                activeMinutes = max(0, steps / 110),
                sleep = inferSleep(offset),
                events = buildEvents(offset, steps),
            )
        }
    }

    private fun buildEvents(
        dayOffset: Int,
        steps: Int,
    ): List<RoutineEvent> {
        val now = LocalTime.now()
        val isToday = dayOffset == 0
        val walkRecorded = steps >= WALK_STEP_THRESHOLD

        return listOf(
            RoutineEvent(
                time = "6:30",
                title = "Sleep ended",
                detail = if (isToday) "Inferred from routine window" else "Night rest logged",
                status = if (isToday && now.hour < 6) RoutineStatus.Pending else RoutineStatus.Inferred,
            ),
            RoutineEvent(
                time = "8:00",
                title = "Breakfast",
                detail = "Meal window inferred",
                status = timeStatus(isToday, now, 8),
            ),
            RoutineEvent(
                time = "9:00",
                title = "Morning walk",
                detail = if (walkRecorded) "$steps steps recorded" else "Waiting for step activity",
                status =
                    when {
                        walkRecorded -> RoutineStatus.Recorded
                        isToday && now.hour < 10 -> RoutineStatus.Pending
                        else -> RoutineStatus.Inferred
                    },
            ),
            RoutineEvent(
                time = "13:00",
                title = "Lunch",
                detail = "Meal window inferred",
                status = timeStatus(isToday, now, 13),
            ),
            RoutineEvent(
                time = "20:00",
                title = "Dinner",
                detail = "Meal window inferred",
                status = timeStatus(isToday, now, 20),
            ),
            RoutineEvent(
                time = "22:30",
                title = "Sleep window",
                detail = "Expected rest period",
                status = if (isToday && now.hour < 22) RoutineStatus.Pending else RoutineStatus.Inferred,
            ),
        )
    }

    private fun timeStatus(
        isToday: Boolean,
        now: LocalTime,
        hour: Int,
    ): RoutineStatus =
        if (isToday && now.hour < hour) RoutineStatus.Pending else RoutineStatus.Inferred

    private fun inferSleep(dayOffset: Int): String =
        when (dayOffset) {
            0 -> "In progress"
            1 -> "7h 20m"
            else -> "7h 05m"
        }
}
