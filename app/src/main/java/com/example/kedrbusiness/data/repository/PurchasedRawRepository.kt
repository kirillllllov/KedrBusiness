package com.example.kedrbusiness.data.repository

import com.example.kedrbusiness.data.local.dao.PurchasedRawDao
import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject

class PurchasedRawRepository @Inject constructor(
    private val dao: PurchasedRawDao
) {
    fun observeAll(): Flow<List<PurchasedRawEntity>> = dao.getAllNotDeleted()
    suspend fun getById(id: String): PurchasedRawEntity? = dao.getById(id)
    suspend fun insert(entity: PurchasedRawEntity) = dao.insert(entity)
    suspend fun update(entity: PurchasedRawEntity) = dao.update(entity)
    suspend fun softDelete(id: String, lastModified: String) = dao.softDelete(id, lastModified)
}