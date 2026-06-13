package com.example.myapplication.presentation.data

data class HealthStat(
    val icon: String,
    val title: String,
    val value: String,
    val supportingText: String,
)

data class RoutineItem(
    val icon: String,
    val title: String,
    val status: String,
    val completed: Boolean,
)

data class MedicationItem(
    val title: String,
    val time: String,
    val status: String,
    val taken: Boolean,
)

object MockHealthData {
    val homeStats =
        listOf(
            HealthStat("♥", "Heart Rate", "78 BPM", "Steady"),
            HealthStat("👣", "Steps", "5,420", "Today"),
            HealthStat("🚶", "Activity", "Normal", "Balanced"),
        )

    val summaryStats =
        listOf(
            HealthStat("♥", "Heart Rate", "78 BPM", "Calm"),
            HealthStat("👣", "Steps", "5,420", "Good"),
            HealthStat("☾", "Sleep", "7h 32m", "Restful"),
            HealthStat("😊", "Mood", "Good", "Positive"),
        )

    val routine =
        listOf(
            RoutineItem("✓", "Morning Walk", "Completed", true),
            RoutineItem("✓", "Breakfast", "Completed", true),
            RoutineItem("✓", "Medication", "Completed", true),
            RoutineItem("⚠", "Evening Walk", "Pending", false),
        )

    val medications =
        listOf(
            MedicationItem("Morning Medicine", "8:00 AM", "Taken", true),
            MedicationItem("Afternoon Medicine", "1:00 PM", "Pending", false),
            MedicationItem("Evening Medicine", "7:30 PM", "Pending", false),
        )
}
