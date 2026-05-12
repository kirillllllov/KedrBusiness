package com.example.kedrbusiness.domain.usecase.purchases

import com.example.kedrbusiness.domain.repository.PurchasedRawRepository
import javax.inject.Inject

class ObservePurchasesUseCase @Inject constructor(
    private val repository: PurchasedRawRepository
) {
    operator fun invoke() = repository.observeAll()
}