package com.example.kedrbusiness.data.local

import androidx.room.Database
import androidx.room.RoomDatabase
import com.example.kedrbusiness.data.local.dao.BatchDao
import com.example.kedrbusiness.data.local.dao.ExpenseDao
import com.example.kedrbusiness.data.local.dao.OrderDao
import com.example.kedrbusiness.data.local.dao.PurchasedRawDao
import com.example.kedrbusiness.data.local.entity.BatchEntity
import com.example.kedrbusiness.data.local.entity.ExpenseEntity
import com.example.kedrbusiness.data.local.entity.OrderEntity
import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity

@Database(
    entities = [BatchEntity::class, PurchasedRawEntity::class, OrderEntity::class, ExpenseEntity::class],
    version = 1,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun batchDao(): BatchDao
    abstract fun purchasedRawDao(): PurchasedRawDao
    abstract fun orderDao(): OrderDao
    abstract fun expenseDao(): ExpenseDao
}