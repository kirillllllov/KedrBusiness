package com.example.kedrbusiness.domain.usecase.purchases

import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import com.example.kedrbusiness.domain.repository.PurchasedRawRepository
import javax.inject.Inject

class SavePurchaseUseCase @Inject constructor(
    private val repository: PurchasedRawRepository
) {
    suspend operator fun invoke(entity: PurchasedRawEntity) {
        repository.insert(entity)
    }
}