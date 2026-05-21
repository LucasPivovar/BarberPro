<script setup>
import { ref } from 'vue'
import { Percent, TrendingUp, DollarSign, Calendar, BarChart3, Award } from 'lucide-vue-next'

const commissions = ref([
  { period: 'Maio 2026', sales: 82, revenue: 3840.00, commission: 192.00 },
  { period: 'Abril 2026', sales: 74, revenue: 3420.00, commission: 171.00 },
  { period: 'Março 2026', sales: 68, revenue: 3150.00, commission: 157.50 },
  { period: 'Fevereiro 2026', sales: 60, revenue: 2800.00, commission: 140.00 }
])

const formatCurrency = (val) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
}
</script>

<template>
  <div class="comissoes-view">
    <!-- Top Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card gold">
        <div class="stat-content">
          <p class="stat-label">Comissão do Mês (Maio)</p>
          <h2 class="stat-value text-gold">{{ formatCurrency(192.00) }}</h2>
          <div class="stat-trend flex items-center gap-1 mt-1">
            <TrendingUp size="12" />
            <span>+12.2% vs mês anterior</span>
          </div>
        </div>
        <div class="stat-icon-wrapper">
          <Award size="22" />
        </div>
      </div>

      <div class="stat-card orange">
        <div class="stat-content">
          <p class="stat-label">Total Vendido (Mês)</p>
          <h2 class="stat-value text-orange">{{ formatCurrency(3840.00) }}</h2>
          <div class="stat-trend flex items-center gap-1 mt-1">
            <TrendingUp size="12" />
            <span>Meta de R$ 3.000 superada</span>
          </div>
        </div>
        <div class="stat-icon-wrapper">
          <DollarSign size="22" />
        </div>
      </div>

      <div class="stat-card dark">
        <div class="stat-content">
          <p class="stat-label">Taxa de Comissão</p>
          <h2 class="stat-value text-main">5%</h2>
          <div class="stat-trend flex items-center gap-1 mt-1">
            <span>Aplicada a todos os cosméticos</span>
          </div>
        </div>
        <div class="stat-icon-wrapper">
          <Percent size="22" />
        </div>
      </div>
    </div>

    <!-- Table / List Card -->
    <div class="card content-card mt-6">
      <div class="card-header flex items-center gap-2 mb-4">
        <BarChart3 size="18" class="text-primary" />
        <h3>Histórico Mensal de Comissões</h3>
      </div>

      <!-- Mobile List View -->
      <div class="mobile-commissions-list">
        <div 
          v-for="item in commissions" 
          :key="item.period" 
          class="mobile-commission-item"
        >
          <div class="flex-between mb-2">
            <div class="flex items-center gap-2">
              <Calendar size="14" class="text-primary" />
              <span class="period-title font-bold text-main">{{ item.period }}</span>
            </div>
            <span class="sales-count-badge">{{ item.sales }} vendas</span>
          </div>

          <div class="flex-between mt-3 pt-2 border-top-dashed">
            <div>
              <span class="text-xs text-muted">Faturamento Balcão</span>
              <p class="faturamento-val font-semibold">{{ formatCurrency(item.revenue) }}</p>
            </div>
            <div class="text-right">
              <span class="text-xs text-muted">Sua Comissão (5%)</span>
              <p class="comissao-val font-extrabold text-gold">{{ formatCurrency(item.commission) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop Table View -->
      <div class="desktop-table-container">
        <table class="table-premium">
          <thead>
            <tr>
              <th>Período</th>
              <th>Vendas Registradas</th>
              <th>Faturamento Balcão</th>
              <th class="text-right">Minha Comissão (5%)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in commissions" :key="item.period" class="table-row-hover">
              <td class="font-bold text-main">
                <span class="flex items-center gap-2">
                  <Calendar size="14" class="text-muted" />
                  {{ item.period }}
                </span>
              </td>
              <td class="font-medium">{{ item.sales }} vendas</td>
              <td class="text-muted font-medium">{{ formatCurrency(item.revenue) }}</td>
              <td class="text-right text-gold font-bold text-lg">{{ formatCurrency(item.commission) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.comissoes-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.stat-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-smooth);
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.stat-label {
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-main);
}

.stat-trend {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--success);
}

.stat-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-smooth);
}

/* Accents per color class */
.stat-card.gold:hover { border-color: rgba(234, 179, 8, 0.4); }
.stat-card.gold .stat-icon-wrapper { background: rgba(234, 179, 8, 0.1); color: rgb(234, 179, 8); }
.stat-card.gold:hover .stat-icon-wrapper { background: rgb(234, 179, 8); color: white; }

.stat-card.orange:hover { border-color: rgba(249, 115, 22, 0.4); }
.stat-card.orange .stat-icon-wrapper { background: var(--primary-light); color: var(--primary); }
.stat-card.orange:hover .stat-icon-wrapper { background: var(--primary); color: white; }

.stat-card.dark:hover { border-color: #cbd5e1; }
.stat-card.dark .stat-icon-wrapper { background: #f1f5f9; color: var(--text-main); }
.stat-card.dark:hover .stat-icon-wrapper { background: var(--text-main); color: white; }

.text-gold {
  color: rgb(202, 138, 4);
}
.text-orange {
  color: var(--primary);
}

/* Table Design */
.content-card {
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

/* Mobile View Commissions */
.mobile-commissions-list {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.mobile-commission-item {
  background-color: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.period-title {
  font-size: 1rem;
}

.sales-count-badge {
  background-color: #f1f5f9;
  color: var(--text-muted);
  font-weight: 700;
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
}

.border-top-dashed {
  border-top: 1px dashed var(--border-color);
}

.faturamento-val {
  font-size: 0.95rem;
  color: var(--text-main);
}

.comissao-val {
  font-size: 1.15rem;
}

/* Responsiveness Media Queries */
@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .stat-card.dark {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .stat-card.dark {
    grid-column: span 1;
  }
  
  .desktop-table-container {
    display: none;
  }
  
  .mobile-commissions-list {
    display: flex;
  }
}
</style>
