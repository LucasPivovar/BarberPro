<script setup>
import { ref, computed } from 'vue'
import { CheckCircle2, Clock, Wallet, Scissors, TrendingUp, Star, Users, CalendarDays, MoreHorizontal, XCircle, AlertTriangle, Play, Lock, Unlock } from 'lucide-vue-next'

const agenda = ref([
  { id: 1, time: '09:00', client: 'Carlos Mendes', service: 'Corte Degradê', status: 'concluido', price: 45 },
  { id: 2, time: '10:00', client: 'Roberto Alves', service: 'Barba Terapia', status: 'pendente', price: 35 },
  { id: 3, time: '11:00', client: 'Felipe Santos', service: 'Corte + Barba', status: 'pendente', price: 75 },
  { id: 4, time: '14:00', client: 'Marcelo Lima', service: 'Corte Degradê', status: 'pendente', price: 45 },
  { id: 5, time: '15:30', client: 'João Paulo', service: 'Sobrancelha', status: 'pendente', price: 15 },
])

const showCancelModal = ref(false)
const targetIdToCancel = ref(null)

// Barber live status
const barberStatus = ref('Disponivel') // Disponivel, Atendimento, Pausa

const confirmCancelModal = (id) => {
  targetIdToCancel.value = id
  showCancelModal.value = true
}

const executeCancel = () => {
  if(targetIdToCancel.value !== null) {
    agenda.value = agenda.value.filter(a => a.id !== targetIdToCancel.value)
    showCancelModal.value = false
    targetIdToCancel.value = null
  }
}

const closeCancelModal = () => {
  showCancelModal.value = false
  targetIdToCancel.value = null
}

const markAsCompleted = (id) => {
  const index = agenda.value.findIndex(a => a.id === id)
  if (index !== -1) {
    agenda.value[index].status = 'concluido'
    // Automatically switch status back to 'Disponivel'
    barberStatus.value = 'Disponivel'
  }
}

const startService = (id) => {
  const index = agenda.value.findIndex(a => a.id === id)
  if (index !== -1) {
    agenda.value[index].status = 'atendimento'
    // Automatically switch status to 'Atendimento'
    barberStatus.value = 'Atendimento'
  }
}

// Standard available slots for Barber
const standardSlots = [
  '09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45', '17:30', '18:15'
]

// Blocked slots by the barber
const blockedSlots = ref([])

// Toast alert state
const toastMessage = ref('')
const showToast = ref(false)

const triggerToast = (msg) => {
  toastMessage.value = msg
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2500)
}

// Load configurations on mount
const loadBlockedSlots = () => {
  try {
    const saved = localStorage.getItem('barber_blocked_slots_1')
    if (saved) {
      blockedSlots.value = JSON.parse(saved)
    }
  } catch (e) {
    console.error('Failed to load slots from localStorage', e)
  }
}
loadBlockedSlots()

const toggleSlotAvailability = (time) => {
  if (blockedSlots.value.includes(time)) {
    // Unblock it
    blockedSlots.value = blockedSlots.value.filter(t => t !== time)
    triggerToast(`Horário ${time} liberado para agendamento!`)
  } else {
    // Block it
    blockedSlots.value.push(time)
    triggerToast(`Horário ${time} bloqueado com sucesso!`)
  }
  localStorage.setItem('barber_blocked_slots_1', JSON.stringify(blockedSlots.value))
}

// Next client computations
const nextAppointment = computed(() => agenda.value.find(a => a.status === 'pendente' || a.status === 'atendimento'))

// Stats computations
const completedCuts = computed(() => agenda.value.filter(a => a.status === 'concluido').length)
const pendingCuts = computed(() => agenda.value.filter(a => a.status === 'pendente').length)
const totalCuts = computed(() => agenda.value.length)
const totalRevenue = computed(() => agenda.value.filter(a => a.status === 'concluido').reduce((acc, curr) => acc + curr.price, 0))
const commissionAmount = computed(() => totalRevenue.value * 0.5) // 50% commission
</script>

<template>
  <div class="barber-view container-fluid">
    
    <!-- Header with status switcher -->
    <div class="barber-header-row mb-6 flex-between">
      <div class="header-text">
        <h2 class="text-2xl font-bold">Olá, João Silva! 💈</h2>
        <p class="text-muted text-sm">Gerencie seus cortes de hoje, acompanhe suas comissões e mude seu status operacional.</p>
      </div>
      
      <div class="status-switcher-card">
        <span class="text-xs text-muted font-semibold uppercase tracking-wider block mb-2">Status Operacional</span>
        <div class="status-buttons">
          <button 
            class="status-pill-btn sp-green" 
            :class="{ active: barberStatus === 'Disponivel' }"
            @click="barberStatus = 'Disponivel'"
          >
            ● Disponível
          </button>
          <button 
            class="status-pill-btn sp-red" 
            :class="{ active: barberStatus === 'Atendimento' }"
            @click="barberStatus = 'Atendimento'"
          >
            ● Em Corte
          </button>
          <button 
            class="status-pill-btn sp-yellow" 
            :class="{ active: barberStatus === 'Pausa' }"
            @click="barberStatus = 'Pausa'"
          >
            ● Pausa
          </button>
        </div>
      </div>
    </div>

    <!-- Top Stats Row -->
    <div class="stats-grid mb-8">
      <div class="stat-card">
        <div class="stat-icon bg-primary-light text-primary"><Wallet size="24" /></div>
        <div class="stat-info">
          <span class="text-muted text-sm font-semibold">Minha Comissão</span>
          <p class="text-2xl font-bold">R$ {{ commissionAmount.toFixed(2) }}</p>
          <span class="badge badge-success mt-1"><TrendingUp size="12" class="mr-1"/> 50% do total</span>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon bg-success-light text-success"><Scissors size="24" /></div>
        <div class="stat-info">
          <span class="text-muted text-sm font-semibold">Atendimentos</span>
          <p class="text-2xl font-bold">{{ completedCuts }} / {{ totalCuts }}</p>
          <span class="text-xs text-muted mt-1">{{ completedCuts }} concluído(s) • {{ pendingCuts }} na fila</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon bg-warning-light text-warning"><Star size="24" /></div>
        <div class="stat-info">
          <span class="text-muted text-sm font-semibold">Avaliação Hoje</span>
          <p class="text-2xl font-bold">4.9</p>
          <span class="text-xs text-muted mt-1">Baseado em 12 avaliações</span>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon bg-blue-light text-blue"><Users size="24" /></div>
        <div class="stat-info">
          <span class="text-muted text-sm font-semibold">Faturamento Total</span>
          <p class="text-2xl font-bold">R$ {{ totalRevenue.toFixed(2) }}</p>
          <span class="text-xs text-muted mt-1">Serviços concluídos hoje</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <!-- Left Column: Agenda -->
      <div class="main-column">
        
        <!-- Próximo Cliente Highlight -->
        <div class="next-client-card mb-6" v-if="nextAppointment" :class="{ 'is-in-progress': nextAppointment.status === 'atendimento' }">
          <div class="flex justify-between items-start">
            <div>
              <span class="badge mb-2 animate-pulse" :class="nextAppointment.status === 'atendimento' ? 'badge-danger-glow' : 'badge-warning-glow'">
                {{ nextAppointment.status === 'atendimento' ? 'Em Atendimento' : 'Próximo Cliente da Fila' }}
              </span>
              <h3 class="text-2xl font-bold text-white">{{ nextAppointment.client }}</h3>
              <p class="text-white opacity-90 mt-1">{{ nextAppointment.service }} • <strong>R$ {{ nextAppointment.price.toFixed(2) }}</strong></p>
            </div>
            <div class="time-huge">{{ nextAppointment.time }}</div>
          </div>
          <div class="mt-5 flex gap-2">
            <button 
              v-if="nextAppointment.status !== 'atendimento'"
              class="btn bg-white text-primary font-bold px-6 btn-shadow" 
              @click="startService(nextAppointment.id)"
            >
              <Play size="18" fill="var(--primary)" /> Iniciar Serviço
            </button>
            <button 
              v-else
              class="btn bg-success text-white font-bold px-6 btn-shadow"
              @click="markAsCompleted(nextAppointment.id)"
            >
              <CheckCircle2 size="18" /> Finalizar Atendimento
            </button>
            
            <button class="btn btn-outline-white" @click="confirmCancelModal(nextAppointment.id)">
              Cancelar
            </button>
          </div>
        </div>

        <div class="card h-full">
          <div class="card-header border-b pb-4 flex justify-between">
            <div class="flex items-center gap-2">
              <Clock size="20" class="text-primary" />
              <h2>Agenda Completa do Dia</h2>
            </div>
            <button class="btn-icon"><MoreHorizontal size="20" /></button>
          </div>

          <div class="agenda-list pt-4">
            <div v-if="agenda.length === 0" class="text-center text-muted p-6">
              Nenhum agendamento para hoje.
            </div>
            <div 
              v-else
              v-for="item in agenda" 
              :key="item.id" 
              class="agenda-item"
              :class="{ 
                'is-completed': item.status === 'concluido', 
                'is-next-item': item.id === nextAppointment?.id && item.status !== 'atendimento',
                'is-active-item': item.status === 'atendimento'
              }"
            >
              <div class="time-col">{{ item.time }}</div>
              <div class="info-col">
                <strong class="client-name">{{ item.client }}</strong>
                <span class="service-desc text-muted text-sm">{{ item.service }} • R$ {{ item.price.toFixed(2) }}</span>
              </div>
              <div class="action-col flex gap-2">
                <span v-if="item.status === 'concluido'" class="badge badge-success px-4 py-2">
                  <CheckCircle2 size="16" class="mr-1"/> Concluído
                </span>
                <span v-else-if="item.status === 'atendimento'" class="badge badge-warning px-4 py-2 border-blink">
                  <Play size="16" class="mr-1 animate-ping"/> Em Atendimento
                </span>
                <template v-else>
                  <button class="btn btn-outline-primary btn-sm-custom" @click="startService(item.id)">
                    Iniciar
                  </button>
                  <button class="btn-icon btn-danger-icon" title="Cancelar Agendamento" @click="confirmCancelModal(item.id)">
                    <XCircle size="20" />
                  </button>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Resumo da Semana / Insights -->
      <div class="side-column">
        
        <!-- Configuração de Disponibilidade (CADA BARBEIRO DECIDE SEUS HORARIOS) -->
        <div class="card mb-6 slot-config-card">
          <div class="card-header border-b pb-4 flex justify-between">
            <div class="flex items-center gap-2">
              <CalendarDays size="20" class="text-primary" />
              <h2>Configurar Horários</h2>
            </div>
          </div>
          <div class="pt-3">
            <p class="text-muted text-xs mb-4">
              Defina abaixo quais faixas de horário você deseja disponibilizar hoje. Toque em um horário para bloqueá-lo/desbloqueá-lo instantaneamente.
            </p>
            
            <div class="slot-grid-interactive">
              <button 
                v-for="time in standardSlots" 
                :key="time" 
                class="slot-interactive-btn"
                :class="{ 'is-blocked': blockedSlots.includes(time) }"
                @click="toggleSlotAvailability(time)"
                :title="blockedSlots.includes(time) ? 'Horário Bloqueado (Clique para Liberar)' : 'Horário Ativo (Clique para Bloquear)'"
              >
                <span class="slot-time">{{ time }}</span>
                <span class="slot-status-icon mt-1">
                  <Lock v-if="blockedSlots.includes(time)" size="12" class="text-muted" />
                  <Unlock v-else size="12" class="text-emerald" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header border-b pb-4">
            <CalendarDays size="20" class="text-primary" />
            <h2>Resumo da Semana</h2>
          </div>
          <div class="pt-4">
            <div class="flex justify-between items-center mb-4">
              <span class="text-muted">Ganhos Totais</span>
              <strong class="text-lg">R$ 845,00</strong>
            </div>
            <div class="flex justify-between items-center mb-4">
              <span class="text-muted">Cortes Realizados</span>
              <strong class="text-lg">24</strong>
            </div>
            
            <div class="mt-6">
              <h4 class="text-sm text-muted mb-3 uppercase tracking-wide">Dias mais movimentados</h4>
              <div class="bar-chart">
                <div class="bar-row">
                  <span class="day">Seg</span>
                  <div class="bar-track"><div class="bar-fill" style="width: 30%"></div></div>
                </div>
                <div class="bar-row">
                  <span class="day">Ter</span>
                  <div class="bar-track"><div class="bar-fill" style="width: 55%"></div></div>
                </div>
                <div class="bar-row">
                  <span class="day">Qua</span>
                  <div class="bar-track"><div class="bar-fill" style="width: 70%"></div></div>
                </div>
                <div class="bar-row">
                  <span class="day">Qui</span>
                  <div class="bar-track"><div class="bar-fill bg-primary" style="width: 90%"></div></div>
                </div>
                <div class="bar-row">
                  <span class="day">Sex</span>
                  <div class="bar-track"><div class="bar-fill bg-primary" style="width: 100%"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br">
          <h3 class="text-white font-bold mb-2">Meta do Mês</h3>
          <p class="text-white opacity-85 text-sm mb-4">Faltam R$ 450,00 para atingir sua meta de R$ 4.000,00 neste mês!</p>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 85%"></div>
          </div>
          <div class="text-right text-white text-xs mt-2 font-bold">85% Concluído</div>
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
        <p class="modal-body">Tem certeza que deseja cancelar este agendamento? Ele será removido permanentemente da sua agenda de hoje.</p>
        <div class="modal-footer">
          <button class="btn btn-outline" @click="closeCancelModal">Voltar</button>
          <button class="btn btn-danger-solid" @click="executeCancel">Sim, cancelar</button>
        </div>
      </div>
    </div>

    <!-- Floating Action Toast Notification (Premium UI detail) -->
    <transition name="toast-fade">
      <div v-if="showToast" class="toast-notification">
        <CheckCircle2 size="16" class="text-emerald" />
        <span>{{ toastMessage }}</span>
      </div>
    </transition>

  </div>
</template>

<style scoped>
.container-fluid { width: 100%; max-width: 100%; margin: 0 auto; }
.mb-8 { margin-bottom: 2rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-5 { margin-top: 1.25rem; }
.mt-6 { margin-top: 1.5rem; }
.pt-4 { padding-top: 1rem; }
.pb-4 { padding-bottom: 1rem; }
.mr-1 { margin-right: 0.25rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
.p-6 { padding: 1.5rem; }

.flex { display: flex; }
.justify-between { justify-content: space-between; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.gap-2 { gap: 0.5rem; }
.h-full { height: 100%; }

.text-center { text-align: center; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-lg { font-size: 1.125rem; }
.text-sm { font-size: 0.875rem; }
.text-xs { font-size: 0.75rem; }
.font-bold { font-weight: 700; }
.font-semibold { font-weight: 600; }
.uppercase { text-transform: uppercase; }
.tracking-wide { letter-spacing: 0.05em; }
.tracking-wider { letter-spacing: 0.08em; }
.border-b { border-bottom: 1px solid var(--border-color); }
.text-right { text-align: right; }
.block { display: block; }

.text-primary { color: var(--primary); }
.text-success { color: var(--success); }
.text-warning { color: var(--warning); }
.text-blue { color: #3b82f6; }
.text-white { color: white; }
.text-emerald { color: #10b981; }
.opacity-90 { opacity: 0.9; }
.opacity-85 { opacity: 0.85; }

.bg-primary-light { background: var(--primary-light); }
.bg-success-light { background: var(--success-light); }
.bg-warning-light { background: var(--warning-light); }
.bg-blue-light { background: #e0f2fe; }
.bg-primary { background: var(--primary) !important; }
.bg-white { background: white; }

.btn-outline { background: transparent; border: 1px solid var(--border-color); color: var(--text-main); }
.btn-outline:hover { background: var(--bg-color); }
.btn-outline-white { background: transparent; border: 1px solid rgba(255,255,255,0.4); color: white; }
.btn-outline-white:hover { background: rgba(255, 255, 255, 0.1); border-color: white; }
.btn-danger-solid { background: var(--danger); color: white; }
.btn-danger-solid:hover { background: #dc2626; }

/* Status Switcher Header */
.status-switcher-card {
  background: var(--surface);
  padding: 0.85rem 1.25rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}
.status-buttons {
  display: flex;
  gap: 0.5rem;
}
.status-pill-btn {
  border: 1px solid var(--border-color);
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  background: white;
  transition: var(--transition-smooth);
}
.status-pill-btn.active {
  color: white;
  border-color: transparent;
  transform: scale(1.05);
}
.sp-green { color: var(--success); }
.sp-green.active { background: var(--success); box-shadow: 0 4px 10px rgba(16, 185, 129, 0.2); }
.sp-red { color: var(--danger); }
.sp-red.active { background: var(--danger); box-shadow: 0 4px 10px rgba(239, 68, 68, 0.2); }
.sp-yellow { color: var(--warning); }
.sp-yellow.active { background: var(--warning); box-shadow: 0 4px 10px rgba(245, 158, 11, 0.2); }

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}
.stat-card {
  background: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-smooth);
}
.stat-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
.stat-icon {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Dashboard Grid */
.dashboard-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

/* Next Client Card */
.next-client-card {
  background: linear-gradient(135deg, var(--primary) 0%, #d97706 100%);
  border-radius: var(--radius-xl);
  padding: 2.25rem;
  box-shadow: 0 10px 30px -5px rgba(249, 115, 22, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition-smooth);
  position: relative;
}
.next-client-card.is-in-progress {
  background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
  box-shadow: 0 10px 30px -5px rgba(239, 68, 68, 0.4);
}
.badge-warning-glow {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.badge-danger-glow {
  background: rgba(255, 255, 255, 0.25);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.4);
}
.time-huge {
  font-size: 3.25rem;
  font-weight: 800;
  color: white;
  line-height: 1;
  text-shadow: 0 4px 12px rgba(0,0,0,0.12);
}
.animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .6; } }

.btn-shadow { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

/* Agenda List */
.agenda-list { display: flex; flex-direction: column; gap: 0.85rem; }
.agenda-item {
  display: flex;
  align-items: center;
  padding: 1.25rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  background: var(--surface);
  transition: var(--transition-smooth);
  gap: 1.5rem;
}
.agenda-item:hover { border-color: #cbd5e1; transform: translateX(2px); }
.agenda-item.is-completed { background-color: var(--bg-color); opacity: 0.65; border-color: transparent; }
.agenda-item.is-next-item { border: 2px solid var(--primary); box-shadow: 0 0 0 4px var(--primary-light); }
.agenda-item.is-active-item { border: 2px solid var(--danger); box-shadow: 0 0 0 4px var(--danger-light); }

.time-col { font-size: 1.35rem; font-weight: 800; color: var(--primary); min-width: 70px; }
.agenda-item.is-active-item .time-col { color: var(--danger); }
.info-col { flex: 1; display: flex; flex-direction: column; }
.client-name { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.25rem; }

.btn-outline-primary {
  background: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
  padding: 0.45rem 1.15rem;
  border-radius: var(--radius-md);
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-smooth);
}
.btn-outline-primary:hover { background: var(--gradient-primary); color: white; border-color: transparent; }
.btn-sm-custom { font-size: 0.8rem; }
.border-blink {
  border: 1px solid var(--warning);
}

/* Bar Chart */
.bar-chart { display: flex; flex-direction: column; gap: 0.75rem; }
.bar-row { display: flex; align-items: center; gap: 1rem; }
.day { width: 30px; font-size: 0.75rem; font-weight: 600; color: var(--text-muted); }
.bar-track { flex: 1; height: 8px; background: var(--border-color); border-radius: 4px; overflow: hidden; }
.bar-fill { height: 100%; background: #cbd5e1; border-radius: 4px; transition: width 1s ease-out; }

/* Gradient Card */
.bg-gradient-to-br {
  background: linear-gradient(to bottom right, #0f172a, #1e293b);
  border: none;
  padding: 1.75rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}
.progress-bar-bg { width: 100%; height: 6px; background: rgba(255,255,255,0.2); border-radius: 3px; overflow: hidden; }
.progress-bar-fill { height: 100%; background: var(--gradient-success); border-radius: 3px; }

/* Interactive Slots Customizer styles */
.slot-grid-interactive {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.slot-interactive-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 6px;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-smooth);
}
.slot-interactive-btn:hover {
  border-color: var(--primary);
  background-color: var(--primary-light);
  transform: translateY(-2px);
}
.slot-interactive-btn.is-blocked {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
  color: var(--text-muted);
}
.slot-interactive-btn.is-blocked:hover {
  border-color: var(--danger);
  background-color: var(--danger-light);
}
.slot-time {
  font-weight: 700;
  font-size: 0.85rem;
}
.slot-status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Toast alert notification */
.toast-notification {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #0f172a;
  color: white;
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-weight: 600;
  font-size: 0.875rem;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.toast-fade-enter-from {
  transform: translateY(20px) scale(0.9);
  opacity: 0;
}
.toast-fade-leave-to {
  transform: translateY(20px) scale(0.9);
  opacity: 0;
}

@media (max-width: 1024px) {
  .dashboard-grid { grid-template-columns: 1fr; }
  .slot-grid-interactive { grid-template-columns: repeat(4, 1fr); }
}
@media (max-width: 768px) {
  .barber-header-row { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .status-switcher-card { width: 100%; }
}
@media (max-width: 640px) {
  .agenda-item { flex-direction: column; align-items: flex-start; gap: 0.75rem; padding: 1rem; }
  .time-col { font-size: 1.15rem; }
  .action-col { width: 100%; display: flex; justify-content: flex-end; }
  .next-client-card { padding: 1.5rem; }
  .time-huge { font-size: 2.25rem; }
}
@media (max-width: 480px) {
  .slot-grid-interactive { grid-template-columns: repeat(3, 1fr); }
}
</style>
