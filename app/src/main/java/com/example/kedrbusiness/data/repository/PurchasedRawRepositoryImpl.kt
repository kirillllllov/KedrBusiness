package com.example.kedrbusiness.data.repository

import com.example.kedrbusiness.data.local.dao.PurchasedRawDao
import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import com.example.kedrbusiness.domain.repository.PurchasedRawRepository
import kotlinx.coroutines.flow.Flow
import javax.inject.Inject

class PurchasedRawRepositoryImpl @Inject constructor(
    private val dao: PurchasedRawDao
) : PurchasedRawRepository {
    override fun observeAll(): Flow<List<PurchasedRawEntity>> = dao.getAllNotDeleted()
    override suspend fun getById(id: String): PurchasedRawEntity? = dao.getById(id)
    override suspend fun insert(entity: PurchasedRawEntity) = dao.insert(entity)
    override suspend fun update(entity: PurchasedRawEntity) = dao.update(entity)
    override suspend fun softDelete(id: String, lastModified: String) = dao.softDelete(id, lastModified)
}