package com.example.myapplication.presentation.theme

import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import androidx.wear.compose.material3.ColorScheme
import androidx.wear.compose.material3.MaterialTheme
import androidx.wear.compose.material3.Typography

private val swasthyaBaseTypography = Typography()

private val SwasthyaColorScheme =
    ColorScheme(
        primary = Color(0xFF8FF3D2),
        primaryDim = Color(0xFF5BD9B0),
        primaryContainer = Color(0xFF0F5C4D),
        onPrimary = Color(0xFF05251F),
        onPrimaryContainer = Color(0xFFE6FFF5),
        secondary = Color(0xFFFFD27D),
        secondaryDim = Color(0xFFE7B85A),
        secondaryContainer = Color(0xFF4F3510),
        onSecondary = Color(0xFF251803),
        onSecondaryContainer = Color(0xFFFFF1CF),
        tertiary = Color(0xFFAAD6FF),
        tertiaryDim = Color(0xFF78BDF3),
        tertiaryContainer = Color(0xFF153A55),
        onTertiary = Color(0xFF061D2D),
        onTertiaryContainer = Color(0xFFE7F5FF),
        surfaceContainerLow = Color(0xFF14201E),
        surfaceContainer = Color(0xFF1B2B28),
        surfaceContainerHigh = Color(0xFF253835),
        onSurface = Color(0xFFF1FFF9),
        onSurfaceVariant = Color(0xFFC2D8D0),
        outline = Color(0xFF8BB5AA),
        outlineVariant = Color(0xFF3C5550),
        background = Color(0xFF071311),
        onBackground = Color(0xFFF5FFFB),
        error = Color(0xFFFF6B6B),
        errorDim = Color(0xFFE95353),
        errorContainer = Color(0xFF671F24),
        onError = Color(0xFF2F0508),
        onErrorContainer = Color(0xFFFFE1E1),
    )

private val SwasthyaTypography =
    Typography(
        displaySmall =
            swasthyaBaseTypography.displaySmall.copy(
                fontSize = 24.sp,
                lineHeight = 28.sp,
                fontWeight = FontWeight.Bold,
            ),
        titleLarge =
            swasthyaBaseTypography.titleLarge.copy(
                fontSize = 20.sp,
                lineHeight = 24.sp,
                fontWeight = FontWeight.Bold,
            ),
        titleMedium =
            swasthyaBaseTypography.titleMedium.copy(
                fontSize = 17.sp,
                lineHeight = 21.sp,
                fontWeight = FontWeight.SemiBold,
            ),
        bodyLarge =
            swasthyaBaseTypography.bodyLarge.copy(
                fontSize = 16.sp,
                lineHeight = 20.sp,
                fontWeight = FontWeight.Medium,
            ),
        labelLarge =
            swasthyaBaseTypography.labelLarge.copy(
                fontSize = 15.sp,
                lineHeight = 19.sp,
                fontWeight = FontWeight.Bold,
            ),
        numeralMedium =
            swasthyaBaseTypography.numeralMedium.copy(
                fontSize = 24.sp,
                lineHeight = 28.sp,
                fontWeight = FontWeight.Bold,
            ),
    )

@Composable
fun MyApplicationTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = SwasthyaColorScheme,
        typography = SwasthyaTypography,
        content = content,
    )
}
