package com.example.kedrbusiness.presentation.main

import androidx.compose.material3.BottomNavigation
import androidx.compose.material3.BottomNavigationItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainScreen() {
    var selected by remember { mutableStateOf<BottomNavItem>(BottomNavItem.Batches) }
    Scaffold(
        bottomBar = {
            BottomNavigation {
                listOf(
                    BottomNavItem.Batches,
                    BottomNavItem.Purchases,
                    BottomNavItem.Orders,
                    BottomNavItem.Expenses
                ).forEach {
                    BottomNavigationItem(
                        selected = selected.route == it.route,
                        onClick = { selected = it },
                        icon = { androidx.compose.material3.Icon(it.icon, contentDescription = it.title) },
                        label = { Text(it.title) }
                    )
                }
            }
        }
    ) { padding ->
        Text(text = selected.title, modifier = androidx.compose.ui.Modifier)
    }
}