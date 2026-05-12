package com.example.kedrbusiness.presentation.main

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.kedrbusiness.presentation.main.tabs.expenses.ExpensesTab
import com.example.kedrbusiness.presentation.main.tabs.orders.OrdersTab
import com.example.kedrbusiness.presentation.main.tabs.purchases.PurchasesTab
import com.example.kedrbusiness.presentation.main.tabs.batches.BatchesTab

@Composable
fun MainScreen() {
    var selected by remember { mutableStateOf<BottomNavItem>(BottomNavItem.Batches) }
    Scaffold(
        bottomBar = {
            NavigationBar {
                listOf(
                    BottomNavItem.Batches,
                    BottomNavItem.Purchases,
                    BottomNavItem.Orders,
                    BottomNavItem.Expenses
                ).forEach {
                    NavigationBarItem(
                        selected = selected.route == it.route,
                        onClick = { selected = it },
                        icon = { Icon(it.icon, contentDescription = it.title) },
                        label = { Text(it.title) }
                    )
                }
            }
        }
    ) { padding ->
        when (selected) {
            BottomNavItem.Batches -> BatchesTab(Modifier.padding(padding))
            BottomNavItem.Purchases -> PurchasesTab(Modifier.padding(padding))
            BottomNavItem.Orders -> OrdersTab(Modifier.padding(padding))
            BottomNavItem.Expenses -> ExpensesTab(Modifier.padding(padding))
        }
    }
}