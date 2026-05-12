package com.example.kedrbusiness.data.local.entity

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "expenses")
data class ExpenseEntity(
    @PrimaryKey val id: String,
    val serverId: String?,
    val lastModified: String,
    val isDeleted: Boolean = false,
    val type: String,
    val amount: Double,
    val date: String,
    val description: String?,
    val batchIdsJson: String
)