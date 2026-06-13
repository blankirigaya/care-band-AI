package com.example.myapplication.presentation.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.unit.dp
import androidx.wear.compose.material3.AppScaffold
import androidx.wear.compose.material3.MaterialTheme
import com.example.myapplication.presentation.screens.MicOnlyCompanionScreen
import com.example.myapplication.presentation.screens.RoutineTimelineScreen
import com.example.myapplication.presentation.screens.WellnessTrackingScreen

private enum class WatchPage {
    Companion,
    Routine,
    Wellness,
}

@Composable
fun SwasthyaSetuApp() {
    AppScaffold {
        var page by remember { mutableStateOf(WatchPage.Companion) }
        var dragTotal by remember { mutableFloatStateOf(0f) }

        Box(
            modifier =
                Modifier
                    .fillMaxSize()
                    .pointerInput(Unit) {
                        detectHorizontalDragGestures(
                            onDragStart = { dragTotal = 0f },
                            onHorizontalDrag = { _, dragAmount ->
                                dragTotal += dragAmount
                            },
                            onDragEnd = {
                                page =
                                    when {
                                        dragTotal < -42f -> nextPage(page)
                                        dragTotal > 42f -> previousPage(page)
                                        else -> page
                                    }
                                dragTotal = 0f
                            },
                        )
                    },
        ) {
            when (page) {
                WatchPage.Companion -> MicOnlyCompanionScreen()
                WatchPage.Routine -> RoutineTimelineScreen()
                WatchPage.Wellness -> WellnessTrackingScreen()
            }

            PageDots(
                currentPage = page,
                modifier =
                    Modifier
                        .align(Alignment.BottomCenter)
                        .padding(bottom = 8.dp),
            )
        }
    }
}

private fun nextPage(page: WatchPage): WatchPage =
    when (page) {
        WatchPage.Companion -> WatchPage.Routine
        WatchPage.Routine -> WatchPage.Wellness
        WatchPage.Wellness -> WatchPage.Wellness
    }

private fun previousPage(page: WatchPage): WatchPage =
    when (page) {
        WatchPage.Companion -> WatchPage.Companion
        WatchPage.Routine -> WatchPage.Companion
        WatchPage.Wellness -> WatchPage.Routine
    }

@Composable
private fun PageDots(
    currentPage: WatchPage,
    modifier: Modifier = Modifier,
) {
    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(5.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        WatchPage.entries.forEach { page ->
            val selected = page == currentPage
            Box(
                modifier =
                    Modifier
                        .size(if (selected) 8.dp else 6.dp)
                        .clip(CircleShape)
                        .background(
                            if (selected) MaterialTheme.colorScheme.primary
                            else MaterialTheme.colorScheme.outlineVariant,
                        ),
            )
        }
    }
}
