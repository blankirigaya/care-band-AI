package com.example.myapplication.presentation.navigation

enum class PrimaryRoute(
    val label: String,
    val icon: String,
) {
    Home("Home", "⌂"),
    Companion("AI", "✦"),
    Routine("Routine", "✓"),
    Health("Health", "+"),
    Settings("Settings", "⚙"),
}

enum class DetailRoute {
    Sos,
    Medication,
    Caregiver,
}
