<script setup>
import { ref, computed } from 'vue'
import { Search, Eye, Filter, Download, Calendar, Tag, CreditCard, ChevronRight, RefreshCw, ShoppingBag } from 'lucide-vue-next'

// Mock sales history matching premium barber products
const sales = ref([
  { id: '#1234', date: '19/05/2026 18:24', seller: 'Carlos Mendes', client: 'Cliente Balcão', items: '1x Pomada Matte', payment: 'PIX', total: 45.00, status: 'Concluída' },
  { id: '#1233', date: '19/05/2026 17:15', seller: 'Ana Costa', client: 'Felipe Melo', items: '1x Kit Completo', payment: 'Cartão Crédito', total: 85.00, status: 'Concluída' },
  { id: '#1232', date: '19/05/2026 15:40', seller: 'Pedro Lima', client: 'Rodrigo Silva', items: '1x Óleo + 1x Balm', payment: 'Cartão Débito', total: 73.00, status: 'Concluída' },
  { id: '#1231', date: '18/05/2026 16:10', seller: 'Ana Costa', client: 'Marcos Souza', items: '1x Navalhete Inox', payment: 'Dinheiro', total: 65.00, status: 'Concluída' },
  { id: '#1230', date: '18/05/2026 11:30', seller: 'Carlos Mendes', client: 'Cliente Balcão', items: '1x Shampoo Capilar', payment: 'PIX', total: 49.00, status: 'Concluída' },
  { id: '#1229', date: '17/05/2026 15:30', seller: 'Pedro Lima', client: 'Pedro Oliveira', items: '2x Cera Brilho + 1x Pente', payment: 'Cartão Crédito', total: 106.00, status: 'Estornada' }
])

const searchQuery = ref('')
const selectedStatusFilter = ref('Todos')
const selectedSaleDetails = ref(null)
const isModalOpen = ref(false)

const filteredSales = computed(() => {
  return sales.value.filter(sale => {
    const matchesSearch = 
      sale.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      sale.client.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      sale.seller.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      sale.items.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesStatus = 
      selectedStatusFilter.value === 'Todos' || 
      sale.status === selectedStatusFilter.value

    return matchesSearch && matchesStatus
  })
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
}

const getStatusClass = (status) => {
  return status === 'Concluída' ? 'badge-success' : 'badge-neutral'
}

const showDetails = (sale) => {
  selectedSaleDetails.value = sale
  isModalOpen.value = true
}

const exportSales = () => {
  alert('Exportando relatório de vendas em formato CSV...')
}
</script>

<template>
  <div class="vendas-view">
    <!-- Top Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Vendas Hoje</p>
          <h2 class="stat-value">28</h2>
        </div>
        <div class="stat-icon-wrapper blue">
          <ShoppingBag size="20" />
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Faturamento Hoje</p>
          <h2 class="stat-value">{{ formatCurrency(1840.00) }}</h2>
        </div>
        <div class="stat-icon-wrapper orange">
          <span>$</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Ticket Médio</p>
          <h2 class="stat-value">{{ formatCurrency(65.71) }}</h2>
        </div>
        <div class="stat-icon-wrapper purple">
          <span>📈</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-info">
          <p class="stat-label">Itens Vendidos</p>
          <h2 class="stat-value">42</h2>
        </div>
        <div class="stat-icon-wrapper gold">
          <span>📦</span>
        </div>
      </div>
    </div>

    <!-- Filters & Actions -->
    <div class="table-actions flex-between">
      <div class="search-box">
        <Search size="18" class="search-icon" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Buscar por ID, cliente, vendedor ou item..." 
        />
      </div>

      <div class="action-buttons">
        <div class="status-select-wrapper">
          <Filter size="16" class="select-icon" />
          <select v-model="selectedStatusFilter" class="status-select">
            <option value="Todos">Todos os Status</option>
            <option value="Concluída">Concluídas</option>
            <option value="Estornada">Estornadas</option>
          </select>
        </div>

        <button @click="exportSales" class="btn-outline">
          <Download size="16" />
          <span>Exportar</span>
        </button>
      </div>
    </div>

    <!-- Table Card -->
    <div class="card table-card">
      <!-- Mobile List View (Hidden on Desktop) -->
      <div class="mobile-sales-list">
        <div 
          v-for="sale in filteredSales" 
          :key="sale.id" 
          class="mobile-sale-card"
          @click="showDetails(sale)"
        >
          <div class="flex-between mb-2">
            <div class="flex items-center gap-2">
              <span class="sale-id-badge">{{ sale.id }}</span>
              <span class="sale-date">{{ sale.date }}</span>
            </div>
            <span :class="['badge', getStatusClass(sale.status)]">{{ sale.status }}</span>
          </div>

          <h4 class="sale-items-desc">{{ sale.items }}</h4>

          <div class="flex-between mt-3 pt-2 border-top-dashed">
            <div class="text-xs text-muted">
              <span>Vendedor: <strong>{{ sale.seller }}</strong></span>
            </div>
            <div class="text-right">
              <span class="text-xs text-muted block">Total</span>
              <span class="sale-total-value">{{ formatCurrency(sale.total) }}</span>
            </div>
          </div>
          <div class="mobile-view-trigger flex-center mt-2">
            <span class="text-xs text-primary font-semibold flex items-center gap-1">
              Ver Detalhes <ChevronRight size="12" />
            </span>
          </div>
        </div>
        <div v-if="filteredSales.length === 0" class="text-center text-muted py-8">
          Nenhuma venda encontrada para o filtro atual.
        </div>
      </div>

      <!-- Desktop Table (Hidden on Mobile) -->
      <div class="desktop-table-container">
        <table class="table-premium">
          <thead>
            <tr>
              <th>Venda</th>
              <th>Data/Hora</th>
              <th>Vendedor</th>
              <th>Cliente</th>
              <th>Itens</th>
              <th>Pagamento</th>
              <th>Total</th>
              <th>Status</th>
              <th class="text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in filteredSales" :key="sale.id" class="table-row-hover">
              <td class="text-orange font-bold">{{ sale.id }}</td>
              <td class="text-muted text-xs">{{ sale.date }}</td>
              <td class="font-semibold">{{ sale.seller }}</td>
              <td>{{ sale.client }}</td>
              <td class="text-sm font-medium text-main">{{ sale.items }}</td>
              <td>
                <span class="payment-type flex items-center gap-1">
                  <CreditCard size="12" class="text-muted" />
                  {{ sale.payment }}
                </span>
              </td>
              <td class="font-bold text-main">{{ formatCurrency(sale.total) }}</td>
              <td>
                <span :class="['badge', getStatusClass(sale.status)]">
                  {{ sale.status }}
                </span>
              </td>
              <td class="text-center">
                <button @click="showDetails(sale)" class="btn-icon-action" title="Visualizar Detalhes">
                  <Eye size="15" />
                </button>
              </td>
            </tr>
            <tr v-if="filteredSales.length === 0">
              <td colspan="9" class="text-center text-muted py-8">
                Nenhuma venda encontrada para a busca realizada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Sales Detail Modal (Glassmorphic & Premium) -->
    <div class="modal-overlay" v-if="isModalOpen" @click.self="isModalOpen = false">
      <div class="modal-content glass-card">
        <div class="modal-header-custom flex-between mb-4 pb-2 border-bottom">
          <h3 class="flex items-center gap-2">
            <Tag size="18" class="text-primary" />
            <span>Detalhes da Venda {{ selectedSaleDetails.id }}</span>
          </h3>
          <button class="btn-close-modal" @click="isModalOpen = false">×</button>
        </div>
        <div class="modal-body-custom">
          <div class="info-row">
            <span class="info-label">Data e Hora:</span>
            <span class="info-val font-semibold">{{ selectedSaleDetails.date }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Cliente:</span>
            <span class="info-val font-semibold">{{ selectedSaleDetails.client }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Vendedor:</span>
            <span class="info-val font-semibold">{{ selectedSaleDetails.seller }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Itens:</span>
            <span class="info-val font-bold text-primary">{{ selectedSaleDetails.items }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Pagamento:</span>
            <span class="info-val font-semibold">{{ selectedSaleDetails.payment }}</span>
          </div>
          <div class="info-row highlight-box mt-4">
            <span class="info-label text-lg">Total Pago:</span>
            <span class="info-val text-xl font-extrabold text-orange">{{ formatCurrency(selectedSaleDetails.total) }}</span>
          </div>
          <div class="info-row mt-3">
            <span class="info-label">Status da Transação:</span>
            <span :class="['badge', getStatusClass(selectedSaleDetails.status)]">{{ selectedSaleDetails.status }}</span>
          </div>
        </div>
        <div class="modal-footer mt-5 flex-between">
          <button 
            v-if="selectedSaleDetails.status === 'Concluída'" 
            class="btn-refund flex items-center gap-1"
            @click="selectedSaleDetails.status = 'Estornada'; isModalOpen = false;"
          >
            <RefreshCw size="12" /> Estornar Venda
          </button>
          <span v-else class="text-xs text-muted italic">Esta transação já foi estornada</span>
          <button class="btn btn-primary" @click="isModalOpen = false">Fechar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vendas-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Stats Cards Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-smooth);
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: #cbd5e1;
}

.stat-label {
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-main);
}

.stat-icon-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
}

.stat-icon-wrapper.blue { background-color: #dbeafe; color: #1d4ed8; }
.stat-icon-wrapper.orange { background-color: var(--primary-light); color: var(--primary); }
.stat-icon-wrapper.purple { background-color: #f3e8ff; color: #7e22ce; }
.stat-icon-wrapper.gold { background-color: #fef9c3; color: #a16207; }

/* Table Actions */
.table-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 280px;
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
}

.search-box input {
  width: 100%;
  padding: 12px 14px 12px 42px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: white;
  font-size: 14px;
  outline: none;
  transition: var(--transition-smooth);
}
.search-box input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.action-buttons {
  display: flex;
  gap: 12px;
  align-items: center;
}

.status-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.select-icon {
  position: absolute;
  left: 12px;
  color: var(--text-muted);
  pointer-events: none;
}

.status-select {
  padding: 12px 24px 12px 38px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: white;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  appearance: none;
  min-width: 160px;
  transition: var(--transition-smooth);
}
.status-select:focus {
  border-color: var(--primary);
}

.btn-outline {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1px solid var(--border-color);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 14px;
  color: var(--text-main);
  cursor: pointer;
  transition: var(--transition-smooth);
}

.btn-outline:hover {
  background-color: #f8fafc;
  border-color: #cbd5e1;
}

/* Card & Table */
.table-card {
  padding: 8px;
  background: white;
}

.desktop-table-container {
  width: 100%;
  overflow-x: auto;
}

.table-premium {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.table-premium th,
.table-premium td {
  padding: 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.875rem;
}

.table-premium th {
  color: var(--text-muted);
  font-weight: 600;
  background-color: #f8fafc;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table-premium tr:last-child td {
  border-bottom: none;
}

.table-row-hover {
  transition: var(--transition-smooth);
}
.table-row-hover:hover {
  background-color: #fafafa;
}

.payment-type {
  font-size: 0.8rem;
  color: var(--text-main);
}

.btn-icon-action {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 8px;
  border-radius: 6px;
  transition: var(--transition-smooth);
}

.btn-icon-action:hover {
  background-color: var(--primary-light);
  color: var(--primary);
  transform: scale(1.05);
}

/* Mobile Sales List */
.mobile-sales-list {
  display: none;
  flex-direction: column;
  gap: 12px;
  padding: 8px;
}

.mobile-sale-card {
  background-color: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 16px;
  cursor: pointer;
  transition: var(--transition-smooth);
}
.mobile-sale-card:hover {
  border-color: var(--primary);
  background-color: white;
}

.sale-id-badge {
  background-color: var(--primary-light);
  color: var(--primary);
  font-weight: 700;
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}

.sale-date {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.sale-items-desc {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-main);
  margin-top: 8px;
  margin-bottom: 4px;
}

.border-top-dashed {
  border-top: 1px dashed var(--border-color);
}

.sale-total-value {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--primary);
}

.mobile-view-trigger {
  border-top: 1px solid var(--border-color);
  padding-top: 8px;
}

/* Modal Styling */
.modal-header-custom {
  border-bottom: 1px solid var(--border-color);
}

.btn-close-modal {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;
  font-weight: bold;
}
.btn-close-modal:hover {
  color: var(--danger);
}

.modal-body-custom {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}

.info-label {
  color: var(--text-muted);
}

.info-val {
  color: var(--text-main);
}

.highlight-box {
  background-color: var(--primary-light);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  border: 1px solid rgba(249, 115, 22, 0.15);
}

.btn-refund {
  background-color: var(--danger-light);
  color: var(--danger);
  border: none;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-smooth);
}
.btn-refund:hover {
  background-color: #fecaca;
  transform: translateY(-1px);
}

/* Responsive CSS */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .table-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    max-width: 100%;
  }
  
  .action-buttons {
    justify-content: space-between;
    width: 100%;
  }
  
  .status-select-wrapper {
    flex: 1;
  }
  .status-select {
    width: 100%;
  }
  
  .desktop-table-container {
    display: none;
  }
  
  .mobile-sales-list {
    display: flex;
  }
}
</style>
