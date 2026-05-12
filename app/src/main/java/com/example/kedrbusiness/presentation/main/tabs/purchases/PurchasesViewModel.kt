package com.example.kedrbusiness.presentation.main.tabs.purchases

import androidx.compose.runtime.State
import androidx.compose.runtime.mutableStateOf
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.kedrbusiness.data.local.entity.PurchasedRawEntity
import com.example.kedrbusiness.domain.usecase.purchases.DeletePurchaseUseCase
import com.example.kedrbusiness.domain.usecase.purchases.ObservePurchasesUseCase
import com.example.kedrbusiness.domain.usecase.purchases.SavePurchaseUseCase
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch
import javax.inject.Inject

data class PurchasesUiState(
    val items: List<PurchasedRawEntity> = emptyList(),
    val message: String? = null
)

@HiltViewModel
class PurchasesViewModel @Inject constructor(
    observePurchasesUseCase: ObservePurchasesUseCase,
    private val savePurchaseUseCase: SavePurchaseUseCase,
    private val deletePurchaseUseCase: DeletePurchaseUseCase
) : ViewModel() {
    private val _state = mutableStateOf(PurchasesUiState())
    val state: State<PurchasesUiState> = _state

    init {
        viewModelScope.launch {
            observePurchasesUseCase().collectLatest {
                _state.value = _state.value.copy(items = it)
            }
        }
    }

    fun onSearch(query: String) {}

    fun onEdit(id: String?) {}

    fun onSave(entity: PurchasedRawEntity) {
        viewModelScope.launch {
            savePurchaseUseCase(entity)
            _state.value = _state.value.copy(message = "Сохранено")
        }
    }

    fun onDelete(id: String) {
        viewModelScope.launch {
            deletePurchaseUseCase(id)
            _state.value = _state.value.copy(message = "Удалено")
        }
    }

    fun clearMessage() {
        _state.value = _state.value.copy(message = null)
    }
}