package com.example.kedrbusiness.di

import android.content.Context
import androidx.room.Room
import com.example.kedrbusiness.data.local.AppDatabase
import com.example.kedrbusiness.data.local.dao.PurchasedRawDao
import com.example.kedrbusiness.data.repository.PurchasedRawRepositoryImpl
import com.example.kedrbusiness.domain.repository.PurchasedRawRepository
import dagger.Binds
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.components.SingletonComponent
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object AppDatabaseModule {
    @Provides
    @Singleton
    fun provideDatabase(@ApplicationContext context: Context): AppDatabase =
        Room.databaseBuilder(context, AppDatabase::class.java, "kedrbusiness.db").build()

    @Provides
    fun providePurchasedRawDao(database: AppDatabase): PurchasedRawDao = database.purchasedRawDao()
}

@Module
@InstallIn(SingletonComponent::class)
abstract class RepositoryModule {
    @Binds
    abstract fun bindPurchasedRawRepository(impl: PurchasedRawRepositoryImpl): PurchasedRawRepository
}