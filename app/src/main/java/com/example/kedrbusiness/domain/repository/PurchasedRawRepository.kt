package com.example.kedrbusiness.domain.repository

import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import kotlinx.coroutines.flow.Flow

interface PurchasedRawRepository {
    fun observeAll(): Flow<List<PurchasedRawEntity>>
    suspend fun getById(id: String): PurchasedRawEntity?
    suspend fun insert(entity: PurchasedRawEntity)
    suspend fun update(entity: PurchasedRawEntity)
    suspend fun softDelete(id: String, lastModified: String)
}