package com.example.kedrbusiness.presentation.main

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Category
import androidx.compose.material.icons.filled.Inventory2
import androidx.compose.material.icons.filled.ReceiptLong
import androidx.compose.material.icons.filled.ShoppingCart
import androidx.compose.material.icons.filled.WorkOutline
import androidx.compose.ui.graphics.vector.ImageVector

sealed class BottomNavItem(val title: String, val icon: ImageVector, val route: String) {
    data object Batches : BottomNavItem("Партии", Icons.Filled.Inventory2, "batches")
    data object Purchases : BottomNavItem("Закупки", Icons.Filled.ShoppingCart, "purchases")
    data object Orders : BottomNavItem("Заказы", Icons.Filled.ReceiptLong, "orders")
    data object Expenses : BottomNavItem("Расходы", Icons.Filled.Category, "expenses")
}