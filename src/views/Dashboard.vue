<script setup>
import { ref, computed } from 'vue'
import {
  DollarSign, Scissors, ShoppingCart, Percent,
  Calendar, Package, Sparkles, ArrowUpRight,
  TrendingUp, TrendingDown, ChevronDown, Filter,
  Search, Eye, Download, CreditCard, ChevronRight,
  RefreshCw, Tag, ShoppingBag
} from 'lucide-vue-next'

// ── Formatters ───────────────────────────────────────────────
const fmt = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
const fmtShort = (val) => {
  return new Intl.NumberFormat('pt-BR', { notation: 'compact', compactDisplay: 'short', style: 'currency', currency: 'BRL' }).format(val)
}

// ── Unified Transactions (Barber-Themed Mock Data) ───────────
const transactions = ref([
  { id: '#1234', time: 'Hoje, 18:24', description: 'Pomada Modeladora Matte BarberStyle', type: 'Produto', value: 45.0, commission: 2.25, partner: 'João Silva', client: 'Cliente Balcão', payment: 'PIX', status: 'Concluída' },
  { id: '#1233', time: 'Hoje, 17:50', description: 'Corte Degradê Navalhado + Barba', type: 'Serviço', value: 80.0, commission: 16.00, partner: 'Marcos Paulo', client: 'Felipe Melo', payment: 'Cartão Crédito', status: 'Concluída' },
  { id: '#1232', time: 'Hoje, 17:15', description: 'Kit Completo Barba Forte (Óleo + Balm)', type: 'Produto', value: 85.0, commission: 4.25, partner: 'João Silva', client: 'Rodrigo Silva', payment: 'PIX', status: 'Concluída' },
  { id: '#1231', time: 'Hoje, 16:30', description: 'Selagem Térmica Masculina & Degradê', type: 'Serviço', value: 150.0, commission: 30.00, partner: 'Ana Beatriz', client: 'Gabriel Souza', payment: 'Cartão Débito', status: 'Concluída' },
  { id: '#1230', time: 'Hoje, 15:40', description: 'Óleo Hidratante de Barba Wood & Spice', type: 'Produto', value: 38.0, commission: 1.90, partner: 'Marcos Paulo', client: 'Cliente Balcão', payment: 'Dinheiro', status: 'Concluída' },
  { id: '#1229', time: 'Ontem, 18:00', description: 'Barboterapia Premium (Toalha Quente)', type: 'Serviço', value: 120.0, commission: 24.00, partner: 'Ana Beatriz', client: 'Pedro Oliveira', payment: 'Cartão Crédito', status: 'Concluída' },
  { id: '#1228', time: 'Ontem, 16:10', description: 'Navalhete Clássico de Inox com Cabo Wood', type: 'Produto', value: 65.0, commission: 3.25, partner: 'João Silva', client: 'Renan Costa', payment: 'PIX', status: 'Concluída' },
  { id: '#1227', time: 'Ontem, 11:30', description: 'Shampoo Forte Cabelo & Barba Refresh', type: 'Produto', value: 49.0, commission: 2.45, partner: 'Marcos Paulo', client: 'Cliente Balcão', payment: 'Dinheiro', status: 'Estornada' },
  { id: '#1226', time: '19/05/2026 15:30', description: 'Corte Degradê Infantil', type: 'Serviço', value: 50.0, commission: 10.00, partner: 'Carlos Melo', client: 'Lucas (Mãe Mariana)', payment: 'PIX', status: 'Concluída' },
  { id: '#1225', time: '19/05/2026 11:20', description: 'Corte Social na Tesoura & Alinhamento Barba', type: 'Serviço', value: 90.0, commission: 18.00, partner: 'Marcos Paulo', client: 'Roberto Alves', payment: 'Cartão Débito', status: 'Concluída' },
])

// ── Dynamic KPIs (Reacts instantly if a transaction is refunded) ──
const totalRevenue = computed(() => {
  const base = 7500.00
  const txSum = transactions.value
    .filter(t => t.status === 'Concluída')
    .reduce((acc, t) => acc + t.value, 0)
  return base + txSum
})

const serviceRevenue = computed(() => {
  const base = 4000.00
  const txSum = transactions.value
    .filter(t => t.type === 'Serviço' && t.status === 'Concluída')
    .reduce((acc, t) => acc + t.value, 0)
  return base + txSum
})

const productRevenue = computed(() => {
  const base = 3500.00
  const txSum = transactions.value
    .filter(t => t.type === 'Produto' && t.status === 'Concluída')
    .reduce((acc, t) => acc + t.value, 0)
  return base + txSum
})

const partnerCommissions = computed(() => {
  const base = 350.00
  const txSum = transactions.value
    .filter(t => t.status === 'Concluída')
    .reduce((acc, t) => acc + t.commission, 0)
  return base + txSum
})

const totalCutsCount = computed(() => {
  const base = 90
  const txCount = transactions.value
    .filter(t => t.type === 'Serviço' && t.status === 'Concluída')
    .length
  return base + txCount
})

const totalProductsCount = computed(() => {
  const base = 75
  const txCount = transactions.value
    .filter(t => t.type === 'Produto' && t.status === 'Concluída')
    .length
  return base + txCount
})

// KPI list object for looping in template
const stats = computed(() => [
  {
    label: 'Faturamento Total',
    value: totalRevenue.value,
    trend: '+22.1%',
    trendUp: true,
    sub: 'vs. mês anterior',
    icon: DollarSign,
    color: 'gold',
    isCurrency: true,
  },
  {
    label: 'Receita de Serviços',
    value: serviceRevenue.value,
    trend: '+14.8%',
    trendUp: true,
    sub: 'cortes e barboterapia',
    icon: Scissors,
    color: 'violet',
    isCurrency: true,
  },
  {
    label: 'Receita de Produtos',
    value: productRevenue.value,
    trend: '+18.4%',
    trendUp: true,
    sub: 'vendas no PDV',
    icon: ShoppingBag,
    color: 'orange',
    isCurrency: true,
  },
  {
    label: 'Comissão dos Parceiros',
    value: partnerCommissions.value,
    trend: '+9.3%',
    trendUp: true,
    sub: 'serviços + vendas',
    icon: Percent,
    color: 'emerald',
    isCurrency: true,
  },
  {
    label: 'Total de Cortes',
    value: totalCutsCount.value,
    trend: '+12',
    trendUp: true,
    sub: 'esta semana',
    icon: Scissors,
    color: 'sky',
    isCurrency: false,
  },
  {
    label: 'Produtos Vendidos',
    value: totalProductsCount.value,
    trend: '-3',
    trendUp: false,
    sub: 'itens no PDV',
    icon: Package,
    color: 'rose',
    isCurrency: false,
  },
])

// ── Interactive Line Chart SVG Data ──────────────────────────
const chartData = ref([
  { day: 'Seg', dayFull: 'Segunda-feira', services: 620, products: 340 },
  { day: 'Ter', dayFull: 'Terça-feira', services: 480, products: 510 },
  { day: 'Qua', dayFull: 'Quarta-feira', services: 870, products: 620 },
  { day: 'Qui', dayFull: 'Quinta-feira', services: 540, products: 280 },
  { day: 'Sex', dayFull: 'Sexta-feira', services: 920, products: 750 },
  { day: 'Sáb', dayFull: 'Sábado', services: 1100, products: 880 },
  { day: 'Dom', dayFull: 'Domingo', services: 270, products: 460 },
])

const chartMax = computed(() =>
  Math.max(...chartData.value.map(d => d.services + d.products)) * 1.15 || 2500
)

const linePoints = computed(() => {
  return chartData.value.map((d, i) => {
    // Width is 520px in coordinate space, padding is 40px (Total viewBox width is 600px)
    const x = 40 + i * (520 / 6)
    const val = d.services + d.products
    // Height is 140px in coordinate space, starts at 20px, ends at 160px (Total viewBox height is 200px)
    const y = 160 - ((val / chartMax.value) * 140)
    return { x, y, ...d }
  })
})

const linePathD = computed(() => {
  return linePoints.value.map((p, i) => (i === 0 ? 'M' : 'L') + ` ${p.x} ${p.y}`).join(' ')
})

const areaPathD = computed(() => {
  if (linePoints.value.length === 0) return ''
  const first = linePoints.value[0]
  const last = linePoints.value[linePoints.value.length - 1]
  return `${linePathD.value} L ${last.x} 160 L ${first.x} 160 Z`
})

// ── Hover Tooltip Logic ──────────────────────────────────────
const hoveredIndex = ref(null)
const tooltipX = ref(0)
const tooltipY = ref(0)
const chartContainerRef = ref(null)

function updateTooltipPos(event) {
  if (!chartContainerRef.value) return
  const rect = chartContainerRef.value.getBoundingClientRect()
  
  // Align horizontal position to cursor and keep it centered on coordinates
  tooltipX.value = event.clientX - rect.left - 95
  tooltipY.value = event.clientY - rect.top - 130
  
  // Boundaries checks to avoid overflow
  if (tooltipX.value < 10) tooltipX.value = 10
  if (tooltipX.value > rect.width - 200) tooltipX.value = rect.width - 200
  if (tooltipY.value < 10) tooltipY.value = 10
}

// ── Sales History Filters & Lógica ───────────────────────────
const searchQuery = ref('')
const selectedTypeTab = ref('Todos') // 'Todos', 'Serviço', 'Produto'
const selectedStatusFilter = ref('Todos') // 'Todos', 'Concluída', 'Estornada'
const typeTabs = ['Todos', 'Serviço', 'Produto']

const filteredTransactions = computed(() => {
  return transactions.value.filter(t => {
    const matchesSearch = 
      t.id.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      t.client.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      t.partner.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesType = 
      selectedTypeTab.value === 'Todos' || 
      t.type === selectedTypeTab.value
      
    const matchesStatus = 
      selectedStatusFilter.value === 'Todos' || 
      t.status === selectedStatusFilter.value

    return matchesSearch && matchesType && matchesStatus
  })
})

// ── Details Modal Lógica ─────────────────────────────────────
const selectedTx = ref(null)
const isModalOpen = ref(false)

function showDetails(tx) {
  selectedTx.value = tx
  isModalOpen.value = true
}

function refundTransaction() {
  if (!selectedTx.value) return
  selectedTx.value.status = 'Estornada'
  isModalOpen.value = false
}

// ── CSV Exporter ─────────────────────────────────────────────
function exportCSV() {
  let csvContent = "data:text/csv;charset=utf-8," 
    + ["ID Venda", "Data/Hora", "Descrição", "Tipo", "Parceiro", "Cliente", "Pagamento", "Valor (R$)", "Comissão (R$)", "Status"].join(",") 
    + "\n"

  filteredTransactions.value.forEach(t => {
    const row = [
      t.id,
      t.time,
      `"${t.description.replace(/"/g, '""')}"`,
      t.type,
      t.partner,
      t.client,
      t.payment,
      t.value.toFixed(2),
      t.commission.toFixed(2),
      t.status
    ].join(",")
    csvContent += row + "\n"
  })

  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", `relatorio_barbearia_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>

<template>
  <div class="dash-wrap">

    <!-- ── Welcome Banner ────────────────────────── -->
    <div class="welcome-banner">
      <div class="wb-content">
        <div class="wb-badge">
          <Sparkles size="14" />
          Painel de Gestão da Barbearia
        </div>
        <h1>Visão Geral do Negócio</h1>
        <p>Acompanhe o faturamento completo — serviços de corte, vendas no PDV, comissões de barbeiros e histórico unificado.</p>
      </div>
      <div class="wb-glow"></div>
      <div class="wb-glow wb-glow-2"></div>
    </div>

    <!-- ── KPI Grid (Fully Responsive CSS Grid) ───── -->
    <div class="stats-grid">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="stat-card"
        :class="stat.color"
      >
        <div class="stat-body">
          <p class="stat-label">{{ stat.label }}</p>
          <h2 class="stat-value">
            {{ stat.isCurrency ? fmt(stat.value) : stat.value }}
          </h2>
          <div class="stat-trend" :class="{ 'trend-down': !stat.trendUp }">
            <component :is="stat.trendUp ? TrendingUp : TrendingDown" size="12" />
            <span>{{ stat.trend }} {{ stat.sub }}</span>
          </div>
        </div>
        <div class="stat-icon-outer">
          <component :is="stat.icon" size="22" />
        </div>
      </div>
    </div>

    <!-- ── Chart + Top Partners ──────────────────── -->
    <div class="mid-grid">

      <!-- Interactive Line Chart -->
      <div class="card chart-card">
        <div class="card-header flex-between mb-4">
          <div class="flex-center gap-2">
            <TrendingUp size="18" class="text-primary" />
            <h3>Faturamento Diário (Últimos 7 Dias)</h3>
          </div>
          <div class="chart-legend hidden-mobile">
            <span class="legend-line-dot"></span><span>Faturamento Total (Cortes + Vendas)</span>
          </div>
        </div>

        <!-- Custom SVG Responsive Line Chart -->
        <div class="chart-container-relative" ref="chartContainerRef">
          <svg class="line-chart-svg" viewBox="0 0 600 200" preserveAspectRatio="none">
            <defs>
              <!-- Glowing Line Gradient -->
              <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="var(--primary)" />
                <stop offset="100%" stop-color="#7c3aed" />
              </linearGradient>
              <!-- Filled Area Gradient -->
              <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.32" />
                <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.0" />
              </linearGradient>
              <!-- Line glow filter effect -->
              <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- Horizontal grid lines -->
            <line x1="40" y1="20" x2="560" y2="20" stroke="var(--border-color)" stroke-dasharray="3 6" stroke-opacity="0.4" />
            <line x1="40" y1="66.6" x2="560" y2="66.6" stroke="var(--border-color)" stroke-dasharray="3 6" stroke-opacity="0.4" />
            <line x1="40" y1="113.3" x2="560" y2="113.3" stroke="var(--border-color)" stroke-dasharray="3 6" stroke-opacity="0.4" />
            <line x1="40" y1="160" x2="560" y2="160" stroke="var(--border-color)" stroke-width="1.5" />

            <!-- Y Axis labels -->
            <text x="32" y="24" text-anchor="end" fill="var(--text-muted)" font-size="9" font-weight="600">{{ fmtShort(chartMax) }}</text>
            <text x="32" y="70" text-anchor="end" fill="var(--text-muted)" font-size="9" font-weight="600">{{ fmtShort(chartMax * 0.66) }}</text>
            <text x="32" y="117" text-anchor="end" fill="var(--text-muted)" font-size="9" font-weight="600">{{ fmtShort(chartMax * 0.33) }}</text>
            <text x="32" y="164" text-anchor="end" fill="var(--text-muted)" font-size="9" font-weight="600">R$ 0</text>

            <!-- Filled area below line -->
            <path :d="areaPathD" fill="url(#area-grad)" />

            <!-- The continuous bezier/straight line -->
            <path :d="linePathD" fill="none" stroke="url(#line-grad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" />

            <!-- Hover Vertical Guide Line -->
            <g v-if="hoveredIndex !== null">
              <line
                :x1="linePoints[hoveredIndex].x"
                y1="16"
                :x2="linePoints[hoveredIndex].x"
                y2="160"
                stroke="var(--primary)"
                stroke-dasharray="3 4"
                stroke-width="1.5"
              />
            </g>

            <!-- Active Data Points Markers -->
            <g>
              <g v-for="(p, i) in linePoints" :key="i">
                <!-- Double circle marker visible on hover -->
                <circle
                  v-if="hoveredIndex === i"
                  :cx="p.x"
                  :cy="p.y"
                  r="10"
                  fill="var(--primary)"
                  fill-opacity="0.18"
                />
                <circle
                  :cx="p.x"
                  :cy="p.y"
                  :r="hoveredIndex === i ? 6 : 4"
                  :fill="hoveredIndex === i ? 'var(--primary)' : '#7c3aed'"
                  stroke="#ffffff"
                  stroke-width="1.5"
                  style="transition: r 0.2s, fill 0.2s;"
                />
              </g>
            </g>

            <!-- X Axis labels -->
            <g>
              <text
                v-for="(p, i) in linePoints"
                :key="i"
                :x="p.x"
                y="180"
                text-anchor="middle"
                fill="var(--text-muted)"
                font-size="10"
                font-weight="600"
              >{{ p.day }}</text>
            </g>

            <!-- CONTIGUOUS MOUSE INTERACTIVE TRIGGER COLUMNS -->
            <g class="hover-triggers">
              <rect
                v-for="(p, i) in linePoints"
                :key="i"
                :x="p.x - (520 / 14)"
                y="10"
                :width="520 / 6"
                height="160"
                fill="transparent"
                @mouseenter="hoveredIndex = i"
                @mouseleave="hoveredIndex = null"
                @mousemove="updateTooltipPos"
                style="cursor: pointer;"
              />
            </g>
          </svg>

          <!-- Gorgeous Glassmorphic Floating Tooltip -->
          <div
            v-if="hoveredIndex !== null"
            class="chart-tooltip-floating glass-card"
            :style="{ left: tooltipX + 'px', top: tooltipY + 'px' }"
          >
            <div class="tooltip-title">{{ chartData[hoveredIndex].dayFull }}</div>
            <div class="tooltip-row">
              <span class="tooltip-label">✂️ Cortes:</span>
              <span class="tooltip-value text-violet">{{ fmt(chartData[hoveredIndex].services) }}</span>
            </div>
            <div class="tooltip-row">
              <span class="tooltip-label">🧴 Produtos:</span>
              <span class="tooltip-value text-orange">{{ fmt(chartData[hoveredIndex].products) }}</span>
            </div>
            <div class="tooltip-divider"></div>
            <div class="tooltip-row highlight">
              <span class="tooltip-label font-bold">Total:</span>
              <span class="tooltip-value text-primary font-bold">{{ fmt(chartData[hoveredIndex].services + chartData[hoveredIndex].products) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Partners list -->
      <div class="card partners-card">
        <div class="card-header flex-between mb-4">
          <div class="flex-center gap-2">
            <Percent size="18" class="text-primary" />
            <h3>Top Barbeiros da Semana</h3>
          </div>
        </div>
        <div class="partners-list">
          <div class="partner-item" v-for="(p, i) in [
            { name: 'Marcos Paulo', revenue: 2840, pct: 100, avatar: 'MP' },
            { name: 'João Silva',   revenue: 2190, pct: 77,  avatar: 'JS' },
            { name: 'Ana Beatriz',  revenue: 1980, pct: 70,  avatar: 'AB' },
            { name: 'Carlos Melo',  revenue: 1230, pct: 43,  avatar: 'CM' },
          ]" :key="p.name">
            <div class="partner-rank">#{{ i+1 }}</div>
            <div class="partner-avatar">{{ p.avatar }}</div>
            <div class="partner-info">
              <span class="partner-name">{{ p.name }}</span>
              <div class="partner-bar-wrap">
                <div class="partner-bar" :style="{ width: p.pct + '%' }"></div>
              </div>
            </div>
            <div class="partner-rev">{{ fmt(p.revenue) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Complete Integrated Sales & Services History ──── -->
    <div class="card transactions-card">
      
      <!-- Filters header section -->
      <div class="card-header flex-between mb-4 border-bottom pb-3 flex-wrap gap-3">
        <div class="flex-center gap-2">
          <ShoppingBag size="18" class="text-primary" />
          <h3>Histórico Unificado de Vendas e Serviços</h3>
        </div>
        
        <!-- Action Buttons: Export & Status Filter -->
        <div class="action-buttons">
          <div class="status-select-wrapper">
            <Filter size="15" class="select-icon" />
            <select v-model="selectedStatusFilter" class="status-select">
              <option value="Todos">Todos os Status</option>
              <option value="Concluída">Concluídas</option>
              <option value="Estornada">Estornadas</option>
            </select>
          </div>

          <button @click="exportCSV" class="btn-outline-custom">
            <Download size="15" />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      <!-- Live Search & Category Tabs -->
      <div class="filter-bar flex-between mb-4 gap-3 flex-wrap">
        <!-- Search Input -->
        <div class="search-box">
          <Search size="18" class="search-icon" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Buscar por Venda ID, barbeiro, cliente ou item..." 
          />
        </div>

        <!-- Quick filter tabs -->
        <div class="filter-tabs">
          <button
            v-for="t in typeTabs"
            :key="t"
            class="filter-tab"
            :class="{ active: selectedTypeTab === t }"
            @click="selectedTypeTab = t"
          >{{ t === 'Todos' ? 'Todos' : t + 's' }}</button>
        </div>
      </div>

      <!-- Desktop Table View (Hidden on mobile) -->
      <div class="desktop-table-container">
        <table class="table-premium">
          <thead>
            <tr>
              <th>ID Venda</th>
              <th>Data/Hora</th>
              <th>Tipo</th>
              <th>Descrição do Item/Serviço</th>
              <th>Barbeiro</th>
              <th>Cliente</th>
              <th>Valor</th>
              <th class="text-right">Comissão</th>
              <th class="text-right">Status</th>
              <th class="text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in filteredTransactions" :key="t.id" class="table-row-hover">
              <td class="text-primary font-bold">{{ t.id }}</td>
              <td class="text-muted text-xs">{{ t.time }}</td>
              <td>
                <span class="type-badge" :class="t.type === 'Serviço' ? 'type-service' : 'type-product'">
                  <component :is="t.type === 'Serviço' ? Scissors : ShoppingCart" size="12" />
                  {{ t.type }}
                </span>
              </td>
              <td class="font-bold text-main">{{ t.description }}</td>
              <td class="font-semibold text-muted">{{ t.partner }}</td>
              <td class="text-muted">{{ t.client }}</td>
              <td class="font-semibold text-primary">{{ fmt(t.value) }}</td>
              <td class="text-right text-emerald font-semibold">{{ fmt(t.commission) }}</td>
              <td class="text-right">
                <span :class="['badge', t.status === 'Concluída' ? 'badge-success' : 'badge-neutral']">
                  {{ t.status }}
                </span>
              </td>
              <td class="text-center">
                <button @click="showDetails(t)" class="btn-icon-action" title="Visualizar Detalhes">
                  <Eye size="15" />
                </button>
              </td>
            </tr>
            <tr v-if="filteredTransactions.length === 0">
              <td colspan="10" class="text-center text-muted py-8">
                Nenhuma transação encontrada para os filtros atuais.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile List View (Cards - displayed on mobile devices) -->
      <div class="mobile-sales-list">
        <div 
          v-for="t in filteredTransactions" 
          :key="t.id" 
          class="mobile-sale-card"
          @click="showDetails(t)"
        >
          <div class="flex-between mb-2">
            <div class="flex items-center gap-2">
              <span class="sale-id-badge">{{ t.id }}</span>
              <span class="sale-date">{{ t.time }}</span>
            </div>
            <span :class="['badge', t.status === 'Concluída' ? 'badge-success' : 'badge-neutral']">{{ t.status }}</span>
          </div>

          <h4 class="sale-items-desc">{{ t.description }}</h4>

          <div class="flex-between mt-3 pt-2 border-top-dashed">
            <div class="text-xs text-muted flex-column">
              <span>Barbeiro: <strong>{{ t.partner }}</strong></span>
              <span>Cliente: <strong>{{ t.client }}</strong></span>
            </div>
            <div class="text-right">
              <span class="text-xs text-muted block">Total</span>
              <span class="sale-total-value">{{ fmt(t.value) }}</span>
            </div>
          </div>
          <div class="mobile-view-trigger flex-center mt-2">
            <span class="text-xs text-primary font-semibold flex items-center gap-1">
              Ver Detalhes & Estornar <ChevronRight size="12" />
            </span>
          </div>
        </div>
        <div v-if="filteredTransactions.length === 0" class="text-center text-muted py-8">
          Nenhuma transação encontrada para os filtros atuais.
        </div>
      </div>
    </div>

    <!-- Sales Detail Modal (Glassmorphic & Premium) -->
    <div class="modal-overlay" v-if="isModalOpen" @click.self="isModalOpen = false">
      <div class="modal-content glass-card">
        <div class="modal-header-custom flex-between mb-4 pb-2 border-bottom">
          <h3 class="flex items-center gap-2">
            <Tag size="18" class="text-primary" />
            <span>Detalhes da Transação {{ selectedTx.id }}</span>
          </h3>
          <button class="btn-close-modal" @click="isModalOpen = false">×</button>
        </div>
        <div class="modal-body-custom">
          <div class="info-row">
            <span class="info-label">Data e Hora:</span>
            <span class="info-val font-semibold">{{ selectedTx.time }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Tipo:</span>
            <span class="type-badge" :class="selectedTx.type === 'Serviço' ? 'type-service' : 'type-product'">
              {{ selectedTx.type }}
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">Cliente:</span>
            <span class="info-val font-semibold">{{ selectedTx.client }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Barbeiro / Parceiro:</span>
            <span class="info-val font-semibold">{{ selectedTx.partner }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Descrição:</span>
            <span class="info-val font-bold text-primary">{{ selectedTx.description }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Forma de Pagamento:</span>
            <span class="info-val font-semibold flex items-center gap-1">
              <CreditCard size="12" class="text-muted" />
              {{ selectedTx.payment }}
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">Comissão do Barbeiro:</span>
            <span class="info-val font-semibold text-emerald">{{ fmt(selectedTx.commission) }}</span>
          </div>
          <div class="info-row highlight-box mt-4">
            <span class="info-label text-lg">Total Pago:</span>
            <span class="info-val text-xl font-extrabold text-primary">{{ fmt(selectedTx.value) }}</span>
          </div>
          <div class="info-row mt-3">
            <span class="info-label">Status da Transação:</span>
            <span :class="['badge', selectedTx.status === 'Concluída' ? 'badge-success' : 'badge-neutral']">{{ selectedTx.status }}</span>
          </div>
        </div>
        <div class="modal-footer mt-5 flex-between">
          <button 
            v-if="selectedTx.status === 'Concluída'" 
            class="btn-refund flex items-center gap-1"
            @click="refundTransaction"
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
/* ── Container ─────────────────────────────────── */
.dash-wrap {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ── Welcome Banner ────────────────────────────── */
.welcome-banner {
  background: var(--gradient-dark);
  border-radius: var(--radius-lg);
  padding: 32px 36px;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(255,255,255,0.06);
}
.wb-content { position: relative; z-index: 2; max-width: 65%; }
.wb-badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(249,115,22,0.2);
  border: 1px solid rgba(249,115,22,0.4);
  color: var(--primary);
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.72rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.5px;
  margin-bottom: 12px;
}
.welcome-banner h1 { color: white; font-size: 1.9rem; margin-bottom: 8px; }
.welcome-banner p  { color: #94a3b8; font-size: 0.9rem; }
.wb-glow {
  position: absolute; top: -60%; right: -5%;
  width: 320px; height: 320px; border-radius: 50%;
  background: radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 70%);
  pointer-events: none;
}
.wb-glow-2 {
  top: 20%; right: 15%; width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%);
}

/* ── KPI Stats Grid (Fully Responsive) ─────────── */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.stat-card {
  background: white; border: 1px solid var(--border-color);
  border-radius: var(--radius-lg); padding: 22px 24px;
  display: flex; justify-content: space-between; align-items: center;
  transition: var(--transition-smooth);
  position: relative; overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.stat-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
.stat-label {
  color: var(--text-muted); font-size: 0.8rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px;
}
.stat-value { font-size: 1.7rem; font-weight: 800; color: var(--text-main); margin-bottom: 6px; }
.stat-trend {
  display: flex; align-items: center; gap: 4px;
  font-size: 0.72rem; font-weight: 600; color: var(--success);
}
.stat-trend.trend-down { color: var(--danger); }
.stat-icon-outer {
  width: 46px; height: 46px; border-radius: var(--radius-md);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: var(--transition-smooth);
}

/* Card color themes */
.stat-card.gold .stat-icon-outer   { background: rgba(234,179,8,0.1); color: rgb(234,179,8); }
.stat-card.gold:hover .stat-icon-outer { background: rgb(234,179,8); color: white; }
.stat-card.gold:hover              { border-color: rgba(234,179,8,0.4); }

.stat-card.violet .stat-icon-outer { background: rgba(124,58,237,0.1); color: #7c3aed; }
.stat-card.violet:hover .stat-icon-outer { background: #7c3aed; color: white; }
.stat-card.violet:hover            { border-color: rgba(124,58,237,0.3); }

.stat-card.orange .stat-icon-outer { background: var(--primary-light); color: var(--primary); }
.stat-card.orange:hover .stat-icon-outer { background: var(--primary); color: white; }
.stat-card.orange:hover            { border-color: rgba(249,115,22,0.4); }

.stat-card.emerald .stat-icon-outer { background: rgba(16,185,129,0.1); color: #10b981; }
.stat-card.emerald:hover .stat-icon-outer { background: #10b981; color: white; }
.stat-card.emerald:hover           { border-color: rgba(16,185,129,0.4); }

.stat-card.sky .stat-icon-outer    { background: rgba(14,165,233,0.1); color: #0ea5e9; }
.stat-card.sky:hover .stat-icon-outer { background: #0ea5e9; color: white; }
.stat-card.sky:hover               { border-color: rgba(14,165,233,0.3); }

.stat-card.rose .stat-icon-outer   { background: rgba(244,63,94,0.1); color: #f43f5e; }
.stat-card.rose:hover .stat-icon-outer { background: #f43f5e; color: white; }
.stat-card.rose:hover              { border-color: rgba(244,63,94,0.3); }

/* ── Mid Grid ──────────────────────────────────── */
.mid-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 20px;
}

/* ── Interactive Line Chart SVG ────────────────── */
.chart-card {
  overflow: visible;
}
.chart-legend {
  display: flex; align-items: center; gap: 8px;
  font-size: 0.78rem; color: var(--text-muted); font-weight: 600;
}
.legend-line-dot {
  width: 12px; height: 12px; border-radius: 50%; display: inline-block;
  background: var(--primary); border: 2.5px solid white;
  box-shadow: 0 0 0 1px var(--primary);
}
.chart-container-relative {
  position: relative;
  width: 100%;
  height: 220px;
}
.line-chart-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Glassmorphic Floating Tooltip */
.chart-tooltip-floating {
  position: absolute;
  pointer-events: none;
  padding: 12px;
  border-radius: var(--radius-md);
  z-index: 100;
  width: 195px;
  box-shadow: var(--shadow-lg);
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: left 0.1s ease-out, top 0.1s ease-out;
}
.tooltip-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.tooltip-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
  margin-bottom: 4px;
}
.tooltip-row.highlight {
  margin-bottom: 0;
  padding-top: 4px;
}
.tooltip-label {
  color: var(--text-muted);
}
.tooltip-value {
  font-weight: 700;
}
.tooltip-divider {
  height: 1px;
  background: var(--border-color);
  margin: 6px 0;
  border: none;
}
.text-violet { color: #7c3aed; }
.text-orange { color: var(--primary); }

/* ── Top Barbeiros List ────────────────────────── */
.partners-list { display: flex; flex-direction: column; gap: 16px; }
.partner-item { display: flex; align-items: center; gap: 12px; }
.partner-rank { font-size: 0.78rem; font-weight: 800; color: var(--text-muted); width: 20px; flex-shrink: 0; }
.partner-avatar {
  width: 36px; height: 36px; border-radius: var(--radius-full); flex-shrink: 0;
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: white; font-size: 0.7rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
}
.partner-info { flex: 1; }
.partner-name { font-size: 0.85rem; font-weight: 600; color: var(--text-main); display: block; margin-bottom: 5px; }
.partner-bar-wrap { height: 5px; background: var(--border-color); border-radius: 99px; overflow: hidden; }
.partner-bar { height: 100%; background: linear-gradient(90deg, var(--primary), var(--primary-hover)); border-radius: 99px; }
.partner-rev { font-size: 0.85rem; font-weight: 700; color: var(--text-main); white-space: nowrap; }

/* ── Transactions History Card & Filters ───────── */
.border-bottom { border-bottom: 1px solid var(--border-color); }
.pb-3 { padding-bottom: 12px; }
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  padding: 11px 14px 11px 42px;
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
  padding: 11px 24px 11px 36px;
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

.btn-outline-custom {
  display: flex;
  align-items: center;
  gap: 8px;
  background: white;
  border: 1px solid var(--border-color);
  padding: 11px 16px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 14px;
  color: var(--text-main);
  cursor: pointer;
  transition: var(--transition-smooth);
}
.btn-outline-custom:hover {
  background-color: #f8fafc;
  border-color: #cbd5e1;
}

.filter-tabs { display: flex; gap: 4px; }
.filter-tab {
  padding: 8px 14px; border-radius: var(--radius-sm); border: 1.5px solid var(--border-color);
  background: var(--bg-color); font-size: 0.78rem; font-weight: 600; color: var(--text-muted);
  cursor: pointer; transition: all 0.2s;
}
.filter-tab.active { border-color: var(--primary); background: var(--primary-light); color: var(--primary); }
.filter-tab:hover:not(.active) { border-color: #cbd5e1; color: var(--text-main); }

/* Table design styling */
.desktop-table-container { width: 100%; overflow-x: auto; }
.table-premium { width: 100%; border-collapse: collapse; text-align: left; }
.table-premium th, .table-premium td { padding: 14px 16px; border-bottom: 1px solid var(--border-color); font-size: 0.875rem; }
.table-premium th {
  color: var(--text-muted); font-weight: 600; background-color: #f8fafc;
  font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.5px;
}
.table-row-hover { transition: var(--transition-smooth); }
.table-row-hover:hover { background-color: #fafafa; }
.table-premium tr:last-child td { border-bottom: none; }
.text-emerald { color: var(--success); }
.text-right { text-align: right; }
.text-center { text-align: center; }

/* Type badges */
.type-badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 10px; border-radius: var(--radius-full);
  font-size: 0.72rem; font-weight: 700;
}
.type-service { background: rgba(124,58,237,0.1); color: #7c3aed; }
.type-product  { background: var(--primary-light); color: var(--primary); }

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

/* Mobile responsive sales list (cards) */
.mobile-sales-list { display: none; flex-direction: column; gap: 12px; }
.mobile-sale-card {
  background-color: #f8fafc; border: 1px solid var(--border-color);
  border-radius: var(--radius-lg); padding: 16px; cursor: pointer;
  transition: var(--transition-smooth);
}
.mobile-sale-card:hover { border-color: var(--primary); background-color: white; }
.sale-id-badge {
  background-color: var(--primary-light); color: var(--primary);
  font-weight: 700; font-size: 0.75rem; padding: 2px 8px; border-radius: var(--radius-sm);
}
.sale-date { font-size: 0.7rem; color: var(--text-muted); }
.sale-items-desc { font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-top: 8px; margin-bottom: 4px; }
.border-top-dashed { border-top: 1px dashed var(--border-color); }
.flex-column { display: flex; flex-direction: column; gap: 2px; }
.sale-total-value { font-size: 1.05rem; font-weight: 800; color: var(--primary); }
.mobile-view-trigger { border-top: 1px solid var(--border-color); padding-top: 8px; }

/* ── Modal details custom stylings ──────────────── */
.btn-close-modal {
  background: none; border: none; font-size: 1.5rem;
  color: var(--text-muted); cursor: pointer; transition: color 0.2s; font-weight: bold;
}
.btn-close-modal:hover { color: var(--danger); }
.modal-body-custom { display: flex; flex-direction: column; gap: 12px; padding: 4px 0; }
.info-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; }
.info-label { color: var(--text-muted); }
.info-val { color: var(--text-main); }
.highlight-box {
  background-color: var(--primary-light); border-radius: var(--radius-md);
  padding: 14px 16px; border: 1px solid rgba(249, 115, 22, 0.15);
}
.btn-refund {
  background-color: var(--danger-light); color: var(--danger); border: none;
  padding: 10px 14px; border-radius: var(--radius-md);
  font-size: 0.8rem; font-weight: 700; cursor: pointer;
  transition: var(--transition-smooth);
}
.btn-refund:hover { background-color: #fecaca; transform: translateY(-1px); }

/* Utilities */
.flex-between { display: flex; align-items: center; justify-content: space-between; }
.flex-center  { display: flex; align-items: center; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.text-primary { color: var(--primary); }
.text-muted { color: var(--text-muted); }
.text-xs { font-size: 0.75rem; }
.text-main { color: var(--text-main); }
.font-bold { font-weight: 700; }
.font-semibold { font-weight: 600; }
.mb-4 { margin-bottom: 16px; }
.mb-2 { margin-bottom: 8px; }
.mt-2 { margin-top: 8px; }
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }
.mt-5 { margin-top: 20px; }
.pt-2 { padding-top: 8px; }

/* ── RESPONSIVENESS MEDIA QUERIES ──────────────── */
@media (max-width: 1200px) {
  .mid-grid { grid-template-columns: 1fr; }
}
@media (max-width: 900px) {
  .welcome-banner { padding: 24px; }
  .welcome-banner h1 { font-size: 1.5rem; }
  .wb-content { max-width: 100%; }
}
@media (max-width: 768px) {
  .welcome-banner { padding: 20px; }
  .welcome-banner h1 { font-size: 1.4rem; }
  .stats-grid { grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
  
  /* Filter bar wraps elements vertically on small screens */
  .filter-bar { flex-direction: column; align-items: stretch; }
  .search-box { max-width: 100%; }
  .filter-tabs { width: 100%; justify-content: flex-start; overflow-x: auto; padding-bottom: 4px; }
  .filter-tab { flex: 1; text-align: center; }

  .card-header { flex-wrap: wrap; gap: 8px; }
  .action-buttons { width: 100%; justify-content: space-between; }
  .status-select-wrapper { flex: 1; }
  .status-select { width: 100%; }
  .btn-outline-custom { flex: 1; justify-content: center; }

  /* Hide table, show responsive card stack */
  .desktop-table-container { display: none; }
  .mobile-sales-list { display: flex; }
}
@media (max-width: 480px) {
  .stats-grid { grid-template-columns: 1fr; }
  .stat-card { padding: 16px 20px; }
  .welcome-banner h1 { font-size: 1.25rem; }
  .welcome-banner p { font-size: 0.8rem; }
}
</style>
