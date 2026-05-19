<script setup>
import { ref } from 'vue'
import { DollarSign, Percent, ShoppingCart, Sparkles, ArrowUpRight, TrendingUp } from 'lucide-vue-next'

const formatCurrency = (val) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
}

const stats = ref([
  { 
    label: 'Total Vendido', 
    value: 3840.00, 
    trend: '+18.4% vs mês anterior', 
    icon: DollarSign,
    colorClass: 'gold'
  },
  { 
    label: 'Comissão Gerada', 
    value: 192.00, 
    trend: '5% sobre vendas de balcão', 
    icon: Percent,
    colorClass: 'orange'
  },
  { 
    label: 'Vendas Realizadas', 
    value: 82, 
    trend: '+12 novos pedidos esta semana', 
    icon: ShoppingCart,
    colorClass: 'emerald'
  }
])

const recentSales = ref([
  { time: 'Hoje, 18:24', product: 'Pomada Modeladora Efeito Matte', value: 45.0, commission: 2.25, client: 'Venda Avulsa', status: 'Concluída' },
  { time: 'Hoje, 17:15', product: 'Kit Completo Barba de Respeito', value: 85.0, commission: 4.25, client: 'Felipe Melo', status: 'Concluída' },
  { time: 'Hoje, 15:40', product: 'Óleo para Barba Wood & Spice', value: 38.0, commission: 1.90, client: 'Rodrigo Silva', status: 'Concluída' },
  { time: 'Ontem, 16:10', product: 'Navalhete Inox Clássico', value: 65.0, commission: 3.25, client: 'Marcos Souza', status: 'Concluída' },
  { time: 'Ontem, 11:30', product: 'Shampoo Anticaspa & Fortificante', value: 49.0, commission: 2.45, client: 'Venda Avulsa', status: 'Concluída' }
])
</script>

<template>
  <div class="dashboard-container">
    <!-- Header Welcome Card -->
    <div class="welcome-banner">
      <div class="welcome-text">
        <div class="flex items-center gap-2 mb-1">
          <Sparkles size="20" class="text-gold" />
          <span class="banner-badge">Painel Administrativo</span>
        </div>
        <h1>Olá, Administrador</h1>
        <p class="text-sm text-light-muted">Acompanhe as vendas de cosméticos, comissões de barbeiros e desempenho em tempo real.</p>
      </div>
      <div class="welcome-graphic">
        <div class="circle-glow"></div>
      </div>
    </div>

    <!-- Quick Stats Grid -->
    <div class="stats-grid">
      <div 
        v-for="stat in stats" 
        :key="stat.label" 
        class="stat-card"
        :class="stat.colorClass"
      >
        <div class="stat-body">
          <p class="stat-label">{{ stat.label }}</p>
          <h2 class="stat-value">
            {{ stat.label.includes('Vendido') || stat.label.includes('Comissão') ? formatCurrency(stat.value) : stat.value }}
          </h2>
          <div class="stat-trend">
            <TrendingUp size="12" class="trend-icon" />
            <span>{{ stat.trend }}</span>
          </div>
        </div>
        <div class="stat-icon-outer">
          <component :is="stat.icon" size="22" />
        </div>
      </div>
    </div>

    <!-- Histórico de Vendas Recentes -->
    <div class="card recent-sales-card">
      <div class="card-header flex-between mb-4">
        <div class="flex items-center gap-2">
          <ShoppingCart size="18" class="text-primary" />
          <h3>Vendas de Cosméticos Recentes</h3>
        </div>
        <router-link to="/vendas" class="see-all-link">
          Ver todas <ArrowUpRight size="16" />
        </router-link>
      </div>

      <!-- Mobile List View (Shows on screens <= 768px) -->
      <div class="mobile-sales-list">
        <div 
          v-for="(sale, idx) in recentSales" 
          :key="idx" 
          class="mobile-sale-item"
        >
          <div class="flex-between mb-1">
            <span class="mobile-sale-time">{{ sale.time }}</span>
            <span class="badge badge-success">Concluída</span>
          </div>
          <h4 class="mobile-sale-product">{{ sale.product }}</h4>
          <p class="mobile-sale-client">Cliente: <strong>{{ sale.client }}</strong></p>
          <div class="flex-between mt-2 pt-2 border-top-dashed">
            <div>
              <span class="text-xs text-muted">Valor:</span>
              <p class="mobile-sale-value">{{ formatCurrency(sale.value) }}</p>
            </div>
            <div class="text-right">
              <span class="text-xs text-muted">Comissão:</span>
              <p class="mobile-sale-commission">{{ formatCurrency(sale.commission) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop Table View (Hidden on mobile) -->
      <div class="desktop-table-container">
        <table class="table-premium">
          <thead>
            <tr>
              <th>Data/Hora</th>
              <th>Produto</th>
              <th>Cliente</th>
              <th>Valor Total</th>
              <th class="text-right">Comissão (5%)</th>
              <th class="text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(sale, idx) in recentSales" :key="idx" class="table-row-hover">
              <td class="text-muted text-xs">{{ sale.time }}</td>
              <td class="font-bold text-main">{{ sale.product }}</td>
              <td>{{ sale.client }}</td>
              <td class="font-semibold text-primary">{{ formatCurrency(sale.value) }}</td>
              <td class="text-right text-emerald font-semibold">{{ formatCurrency(sale.commission) }}</td>
              <td class="text-right">
                <span class="badge badge-success">Concluída</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Welcome Banner */
.welcome-banner {
  background: var(--gradient-dark);
  border-radius: var(--radius-lg);
  padding: 32px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(255,255,255,0.06);
}

.welcome-text {
  position: relative;
  z-index: 2;
  max-width: 60%;
}

.banner-badge {
  background: rgba(249, 115, 22, 0.2);
  border: 1px solid rgba(249, 115, 22, 0.4);
  color: var(--primary);
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.welcome-text h1 {
  color: white;
  font-size: 2rem;
  margin-top: 8px;
  margin-bottom: 8px;
}

.text-light-muted {
  color: #94a3b8;
}

.welcome-graphic {
  position: absolute;
  top: -50%;
  right: -10%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(249, 115, 22, 0.2) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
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
  transition: var(--transition-smooth);
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: #cbd5e1;
}

.stat-label {
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 6px;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--success);
}

.stat-icon-outer {
  width: 46px;
  height: 46px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-smooth);
}

/* Accent Stat Card Styles */
.stat-card.gold:hover { border-color: rgba(234, 179, 8, 0.4); }
.stat-card.gold .stat-icon-outer { background: rgba(234, 179, 8, 0.1); color: rgb(234, 179, 8); }
.stat-card.gold:hover .stat-icon-outer { background: rgb(234, 179, 8); color: white; }

.stat-card.orange:hover { border-color: rgba(249, 115, 22, 0.4); }
.stat-card.orange .stat-icon-outer { background: var(--primary-light); color: var(--primary); }
.stat-card.orange:hover .stat-icon-outer { background: var(--primary); color: white; }

.stat-card.emerald:hover { border-color: rgba(16, 185, 129, 0.4); }
.stat-card.emerald .stat-icon-outer { background: rgba(16, 185, 129, 0.1); color: rgb(16, 185, 129); }
.stat-card.emerald:hover .stat-icon-outer { background: rgb(16, 185, 129); color: white; }

/* Recent Sales */
.recent-sales-card {
  background: white;
}

.see-all-link {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--primary);
  transition: var(--transition-smooth);
}
.see-all-link:hover {
  color: var(--primary-hover);
  gap: 6px;
}

/* Desktop Premium Table */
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

.table-row-hover {
  transition: var(--transition-smooth);
}
.table-row-hover:hover {
  background-color: #fafafa;
}

.table-premium tr:last-child td {
  border-bottom: none;
}

.text-emerald {
  color: var(--success);
}

/* Mobile Sales List */
.mobile-sales-list {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.mobile-sale-item {
  background-color: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 16px;
}

.mobile-sale-time {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-weight: 500;
}

.mobile-sale-product {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-main);
  margin-top: 4px;
  margin-bottom: 2px;
}

.mobile-sale-client {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.border-top-dashed {
  border-top: 1px dashed var(--border-color);
}

.mobile-sale-value {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--primary);
}

.mobile-sale-commission {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--success);
}

/* Responsiveness Media Queries */
@media (max-width: 1024px) {
  .welcome-text { max-width: 80%; }
}

@media (max-width: 768px) {
  .welcome-banner { padding: 20px; }
  .welcome-text { max-width: 100%; }
  .welcome-text h1 { font-size: 1.5rem; }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .desktop-table-container {
    display: none;
  }
  
  .mobile-sales-list {
    display: flex;
  }
}
</style>
