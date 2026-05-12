package com.example.kedrbusiness.data.local.entity

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "batches")
data class BatchEntity(
    @PrimaryKey val id: String,
    val serverId: String?,
    val number: String,
    val formationDate: String,
    val rawQuantityKg: Double,
    val outputPercent: Int,
    val costPrice: Double,
    val optimalPricePerKg: Double?,
    val status: String,
    val lastModified: String,
    val isDeleted: Boolean = false
)