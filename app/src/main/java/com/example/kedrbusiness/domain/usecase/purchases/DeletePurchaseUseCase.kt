package com.example.kedrbusiness.domain.usecase.purchases

import com.example.kedrbusiness.domain.repository.PurchasedRawRepository
import java.time.Instant
import javax.inject.Inject

class DeletePurchaseUseCase @Inject constructor(
    private val repository: PurchasedRawRepository
) {
    suspend operator fun invoke(id: String) {
        repository.softDelete(id, Instant.now().toString())
    }
}