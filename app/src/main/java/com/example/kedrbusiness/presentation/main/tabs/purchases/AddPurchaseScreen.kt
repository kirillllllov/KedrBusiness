package com.example.kedrbusiness.presentation.main.tabs.purchases

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import java.util.UUID

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AddPurchaseScreen(
    onSave: (PurchasedRawEntity) -> Unit,
    modifier: Modifier = Modifier
) {
    var supplierName by remember { mutableStateOf("") }
    var type by remember { mutableStateOf("") }
    var quantityKg by remember { mutableStateOf("") }
    var total by remember { mutableStateOf("") }
    var pricePerKg by remember { mutableStateOf("") }
    var status by remember { mutableStateOf("NEW") }

    Column(modifier = modifier.padding(16.dp)) {
        OutlinedTextField(supplierName, { supplierName = it }, label = { Text("Поставщик") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(type, { type = it }, label = { Text("Тип") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(quantityKg, { quantityKg = it }, label = { Text("Кг") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(total, { total = it }, label = { Text("Сумма") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(pricePerKg, { pricePerKg = it }, label = { Text("Цена за кг") }, modifier = Modifier.fillMaxWidth())
        OutlinedTextField(status, { status = it }, label = { Text("Статус") }, modifier = Modifier.fillMaxWidth())
        Button(onClick = {
            onSave(
                PurchasedRawEntity(
                    id = UUID.randomUUID().toString(),
                    serverId = null,
                    lastModified = java.time.Instant.now().toString(),
                    type = type,
                    quantityKg = quantityKg.toDoubleOrNull() ?: 0.0,
                    purchasePriceTotal = total.toDoubleOrNull() ?: 0.0,
                    pricePerKg = pricePerKg.toDoubleOrNull() ?: 0.0,
                    supplierName = supplierName,
                    purchaseDate = java.time.Instant.now().toString(),
                    status = status,
                    batchId = null
                )
            )
        }) {
            Text("Сохранить")
        }
    }
}