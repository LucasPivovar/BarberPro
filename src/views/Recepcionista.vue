<script setup>
import { ref, computed } from 'vue'
import { Calendar as CalendarIcon, Phone, UserCheck, Clock, CheckCircle, XCircle, AlertTriangle, Search, Filter } from 'lucide-vue-next'

const appointments = ref([
  { id: 1, time: '09:00', client: 'Carlos Mendes', phone: '11 99999-9999', barber: 'João Silva', service: 'Corte Degradê', status: 'confirmado' },
  { id: 2, time: '10:00', client: 'Roberto Alves', phone: '11 88888-8888', barber: 'Marcos Paulo', service: 'Barba Terapia', status: 'aguardando' },
  { id: 3, time: '11:00', client: 'Felipe Santos', phone: '11 77777-7777', barber: 'João Silva', service: 'Corte + Barba', status: 'pendente' },
  { id: 4, time: '14:00', client: 'Marcelo Lima', phone: '11 96666-6666', barber: 'Lucas Pereira', service: 'Corte Degradê', status: 'pendente' },
  { id: 5, time: '15:30', client: 'João Paulo', phone: '11 95555-5555', barber: 'André Souza', service: 'Sobrancelha', status: 'confirmado' },
])

const showCancelModal = ref(false)
const targetIdToCancel = ref(null)

const searchQuery = ref('')
const selectedStatusFilter = ref('todos')

const confirmCancelModal = (id) => {
  targetIdToCancel.value = id
  showCancelModal.value = true
}

const executeCancel = () => {
  if(targetIdToCancel.value !== null) {
    appointments.value = appointments.value.filter(a => a.id !== targetIdToCancel.value)
    showCancelModal.value = false
    targetIdToCancel.value = null
  }
}

const closeCancelModal = () => {
  showCancelModal.value = false
  targetIdToCancel.value = null
}

const confirmPresence = (id) => {
  const index = appointments.value.findIndex(a => a.id === id)
  if (index !== -1) {
    appointments.value[index].status = 'confirmado'
  }
}

// Real-time filtering computation
const filteredAppointments = computed(() => {
  return appointments.value.filter(app => {
    const matchesSearch = 
      app.client.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      app.barber.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      app.service.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesStatus = 
      selectedStatusFilter.value === 'todos' || 
      app.status === selectedStatusFilter.value
      
    return matchesSearch && matchesStatus
  })
})

const getStatusBadgeClass = (status) => {
  if (status === 'confirmado') return 'badge-success'
  if (status === 'aguardando') return 'badge-warning'
  return 'badge-neutral'
}

const getStatusLabel = (status) => {
  if (status === 'confirmado') return 'Presença Confirmada'
  if (status === 'aguardando') return 'Aguardando Barbeiro'
  return 'Agendado'
}
</script>

<template>
  <div class="receptionist-view container-fluid">
    <div class="card h-full glass-card">
      
      <!-- Top header with controls -->
      <div class="card-header border-b pb-4 flex-between-header">
        <div class="flex items-center gap-2">
          <CalendarIcon size="24" class="text-primary" />
          <h2 class="text-xl font-bold">Painel Geral da Recepção</h2>
        </div>
        <div class="flex gap-2 header-btns">
          <button class="btn btn-outline">Agenda de Hoje</button>
          <button class="btn btn-primary"><CalendarIcon size="16"/> Escolher Data</button>
        </div>
      </div>

      <!-- Live Search and Status Filter Row -->
      <div class="filter-row mt-4">
        <div class="search-box-custom">
          <Search size="18" class="search-icon" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Buscar cliente, barbeiro ou serviço..." 
          />
        </div>

        <div class="status-tabs">
          <button 
            class="tab-btn" 
            :class="{ active: selectedStatusFilter === 'todos' }"
            @click="selectedStatusFilter = 'todos'"
          >
            Todos
          </button>
          <button 
            class="tab-btn font-success" 
            :class="{ active: selectedStatusFilter === 'confirmado' }"
            @click="selectedStatusFilter = 'confirmado'"
          >
            Confirmados
          </button>
          <button 
            class="tab-btn font-warning" 
            :class="{ active: selectedStatusFilter === 'aguardando' }"
            @click="selectedStatusFilter = 'aguardando'"
          >
            Aguardando
          </button>
          <button 
            class="tab-btn font-neutral" 
            :class="{ active: selectedStatusFilter === 'pendente' }"
            @click="selectedStatusFilter = 'pendente'"
          >
            Pendentes
          </button>
        </div>
      </div>

      <!-- Desktop Table View -->
      <div class="table-responsive pt-4">
        <table class="data-table">
          <thead>
            <tr>
              <th><Clock size="16" class="inline-mr" /> Horário</th>
              <th>Cliente / Contato</th>
              <th>Profissional / Serviço</th>
              <th>Status</th>
              <th class="text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="filteredAppointments.length === 0">
              <td colspan="5" class="text-center text-muted py-8">Nenhum agendamento encontrado para esta busca.</td>
            </tr>
            <tr v-for="app in filteredAppointments" :key="app.id">
              <td>
                <span class="font-bold text-primary text-lg">{{ app.time }}</span>
              </td>
              <td>
                <div class="flex-col">
                  <span class="font-bold text-main">{{ app.client }}</span>
                  <span class="text-sm text-muted flex items-center mt-1">
                    <Phone size="14" class="mr-1" /> {{ app.phone }}
                  </span>
                </div>
              </td>
              <td>
                <div class="flex-col">
                  <span class="text-md font-bold text-main">{{ app.barber }}</span>
                  <span class="text-sm text-muted mt-1">{{ app.service }}</span>
                </div>
              </td>
              <td>
                <span class="badge" :class="getStatusBadgeClass(app.status)">
                  {{ getStatusLabel(app.status) }}
                </span>
              </td>
              <td class="text-right">
                <div class="flex justify-end gap-2">
                  <button 
                    v-if="app.status !== 'confirmado'" 
                    class="btn-icon bg-success-light text-success" 
                    title="Confirmar Presença" 
                    @click="confirmPresence(app.id)"
                  >
                    <CheckCircle size="20" />
                  </button>
                  <button class="btn-icon btn-danger-icon" title="Cancelar Agendamento" @click="confirmCancelModal(app.id)">
                    <XCircle size="20" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Card view for mobile -->
      <div class="mobile-list hidden mt-4">
        <div v-if="filteredAppointments.length === 0" class="text-center text-muted p-6">
          Nenhum agendamento encontrado para esta busca.
        </div>
        <div v-for="app in filteredAppointments" :key="app.id + 'mob'" class="mobile-card">
          <div class="flex-between mb-2">
            <span class="font-bold text-primary text-lg">{{ app.time }}</span>
            <span class="badge" :class="getStatusBadgeClass(app.status)">{{ getStatusLabel(app.status) }}</span>
          </div>
          <div class="mb-2">
            <div class="font-bold text-lg text-main">{{ app.client }}</div>
            <div class="text-sm text-muted flex items-center mt-1"><Phone size="14" class="mr-1" /> {{ app.phone }}</div>
          </div>
          <div class="flex-between items-end mt-4 border-t pt-4">
            <div>
              <div class="font-bold text-main">{{ app.barber }}</div>
              <div class="text-sm text-muted">{{ app.service }}</div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-icon btn-danger-icon" @click="confirmCancelModal(app.id)"><XCircle size="18"/></button>
              <button v-if="app.status !== 'confirmado'" class="btn btn-icon bg-success-light text-success" @click="confirmPresence(app.id)"><CheckCircle size="18"/></button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Custom Cancel Modal -->
    <div v-if="showCancelModal" class="modal-overlay" @click.self="closeCancelModal">
      <div class="modal-content">
        <div class="modal-icon danger">
          <AlertTriangle size="24" />
        </div>
        <h3 class="modal-title">Cancelar Agendamento?</h3>
        <p class="modal-body">Atenção: Você está prestes a remover o agendamento da lista da recepção. Deseja continuar com o cancelamento?</p>
        <div class="modal-footer">
          <button class="btn btn-outline" @click="closeCancelModal">Voltar</button>
          <button class="btn btn-danger-solid" @click="executeCancel">Sim, cancelar</button>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.container-fluid { width: 100%; max-width: 100%; margin: 0 auto; }
.h-full { min-height: calc(100vh - 120px); }
.border-b { border-bottom: 1px solid var(--border-color); }
.border-t { border-top: 1px solid var(--border-color); }
.pb-4 { padding-bottom: 1rem; }
.pt-4 { padding-top: 1rem; }
.py-6 { padding-top: 1.5rem; padding-bottom: 1.5rem; }
.py-8 { padding-top: 2.5rem; padding-bottom: 2.5rem; }
.mt-1 { margin-top: 0.25rem; }
.mt-4 { margin-top: 1rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mr-1 { margin-right: 0.25rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.text-right { text-align: right; }
.text-center { text-align: center; }
.text-primary { color: var(--primary); }
.text-success { color: var(--success); }
.text-main { color: var(--text-main); }
.font-bold { font-weight: 700; }
.flex { display: flex; }
.flex-col { display: flex; flex-direction: column; }
.flex-between-header { display: flex; justify-content: space-between; align-items: center; }
.flex-between { display: flex; justify-content: space-between; align-items: center; }
.justify-end { justify-content: flex-end; }
.items-center { align-items: center; }
.items-end { align-items: flex-end; }
.gap-2 { gap: 0.5rem; }
.text-xl { font-size: 1.25rem; font-weight: 700; }
.text-lg { font-size: 1.125rem; }
.text-md { font-size: 1rem; }
.text-sm { font-size: 0.875rem; }
.bg-primary-light { background-color: var(--primary-light); }
.bg-success-light { background-color: var(--success-light); }
.inline-mr { display: inline; vertical-align: text-bottom; margin-right: 4px; }
.btn-outline { background: transparent; border: 1px solid var(--border-color); color: var(--text-main); }
.btn-outline:hover { background: var(--bg-color); }
.btn-danger-solid { background: var(--danger); color: white; }
.btn-danger-solid:hover { background: #dc2626; }

/* Filter Row style */
.filter-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.5rem;
  align-items: center;
}
.search-box-custom {
  position: relative;
  display: flex;
  align-items: center;
}
.search-icon {
  position: absolute;
  left: 14px;
  color: var(--text-muted);
}
.search-box-custom input {
  width: 100%;
  padding: 0.8rem 1rem 0.8rem 2.75rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-color);
  font-size: 0.875rem;
  outline: none;
  transition: var(--transition-smooth);
}
.search-box-custom input:focus {
  background: white;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px var(--primary-light);
}

.status-tabs {
  display: flex;
  background: var(--bg-color);
  padding: 4px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-color);
}
.tab-btn {
  border: none;
  background: transparent;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  border-radius: 6px;
  transition: var(--transition-smooth);
  color: var(--text-muted);
}
.tab-btn.active {
  background: white;
  color: var(--text-main);
  box-shadow: var(--shadow-sm);
}
.tab-btn.font-success.active { color: var(--success); }
.tab-btn.font-warning.active { color: var(--warning); }
.tab-btn.font-neutral.active { color: #475569; }

/* Table modern style */
.table-responsive {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 10px;
}

.data-table th, .data-table td {
  padding: 1.25rem 1.25rem;
  text-align: left;
}

.data-table th {
  color: var(--text-muted);
  font-weight: 700;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  background: var(--bg-color);
  padding: 0.9rem 1.25rem;
  border: none;
}
.data-table th:first-child { border-top-left-radius: var(--radius-md); border-bottom-left-radius: var(--radius-md); }
.data-table th:last-child { border-top-right-radius: var(--radius-md); border-bottom-right-radius: var(--radius-md); }

.data-table tbody tr {
  background-color: var(--surface);
  border-radius: var(--radius-lg);
  box-shadow: 0 1px 3px rgba(0,0,0,0.02);
  transition: var(--transition-smooth);
}
.data-table tbody tr:hover { 
  background-color: #fafafa;
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.data-table td {
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
.data-table td:first-child { border-left: 1px solid var(--border-color); border-top-left-radius: var(--radius-lg); border-bottom-left-radius: var(--radius-lg); }
.data-table td:last-child { border-right: 1px solid var(--border-color); border-top-right-radius: var(--radius-lg); border-bottom-right-radius: var(--radius-lg); }

/* Mobile view cards */
.mobile-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  margin-bottom: 1rem;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  transition: var(--transition-smooth);
}
.mobile-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

@media (max-width: 1024px) {
  .filter-row { grid-template-columns: 1fr; gap: 1rem; }
  .status-tabs { width: 100%; justify-content: space-around; }
  .tab-btn { flex: 1; text-align: center; }
}
@media (max-width: 768px) {
  .table-responsive { display: none; }
  .mobile-list.hidden { display: block; }
  .flex-between-header { flex-direction: column; gap: 1rem; align-items: flex-start; }
  .header-btns { width: 100%; }
  .header-btns button { flex: 1; }
}
</style>
