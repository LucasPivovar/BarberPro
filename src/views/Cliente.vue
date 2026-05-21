<script setup>
import { ref, computed } from 'vue'
import { Calendar, User, Scissors, Clock, ArrowRight, ArrowLeft, CheckCircle, Star, CalendarDays, Lock } from 'lucide-vue-next'

const currentStep = ref(1)
const showSuccessModal = ref(false)

const barbers = ref([
  { id: 1, name: 'João Silva', photo: 'https://i.pravatar.cc/150?u=joao', rating: '4.9', reviews: 120, specialty: 'Cortes degradê e barba clássica' },
  { id: 2, name: 'Marcos Paulo', photo: 'https://i.pravatar.cc/150?u=marcos', rating: '4.8', reviews: 85, specialty: 'Cortes modernos e design de barba' },
  { id: 3, name: 'Lucas Pereira', photo: 'https://i.pravatar.cc/150?u=lucas', rating: '5.0', reviews: 200, specialty: 'Visagismo e barba com toalha quente' },
  { id: 4, name: 'André Souza', photo: 'https://i.pravatar.cc/150?u=andre', rating: '4.7', reviews: 54, specialty: 'Cortes clássicos e infantil' }
])

const services = ref([
  { id: 1, name: 'Corte Degradê', duration: '45 min', price: 45.0, photo: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=300&q=80', desc: 'Acabamento degrade impecável nas laterais, lavagem inclusa.' },
  { id: 2, name: 'Barba Terapia', duration: '30 min', price: 35.0, photo: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&q=80', desc: 'Barba feita na navalha com óleo especial, toalha quente e massagem facial.' },
  { id: 3, name: 'Corte + Barba', duration: '1h 15min', price: 75.0, photo: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=300&q=80', desc: 'Combo completo com o corte de sua preferência mais nosso serviço de barba.' },
  { id: 4, name: 'Sobrancelha', duration: '15 min', price: 15.0, photo: 'https://images.unsplash.com/photo-1620331317312-74b88bf40907?w=300&q=80', desc: 'Design e alinhamento de sobrancelha feito com navalha ou pinça.' }
])

const timeSlots = ['09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45', '17:30', '18:15']

// Interactive Date Selector
const dates = [
  { label: 'Hoje', day: 'Ter', num: '19', dateStr: 'Terça-feira, 19 de Maio' },
  { label: 'Amanhã', day: 'Qua', num: '20', dateStr: 'Quarta-feira, 20 de Maio' },
  { day: 'Qui', num: '21', dateStr: 'Quinta-feira, 21 de Maio' },
  { day: 'Sex', num: '22', dateStr: 'Sexta-feira, 22 de Maio' },
  { day: 'Sáb', num: '23', dateStr: 'Sábado, 23 de Maio' }
]

const selectedBarber = ref(null)
const selectedService = ref(null)
const selectedTime = ref(null)
const selectedDate = ref(dates[0])

// Dynamic availability logic checking localStorage configuration per barber
const isSlotBlocked = (time) => {
  if (!selectedBarber.value) return false
  try {
    const saved = localStorage.getItem(`barber_blocked_slots_${selectedBarber.value.id}`)
    if (saved) {
      const blocked = JSON.parse(saved)
      return blocked.includes(time)
    }
  } catch (e) {
    console.error('Failed to read slots from localStorage', e)
  }
  return false
}

const canProceed = computed(() => {
  if (currentStep.value === 1) return selectedBarber.value !== null
  if (currentStep.value === 2) return selectedService.value !== null
  if (currentStep.value === 3) return selectedTime.value !== null && !isSlotBlocked(selectedTime.value)
  return true
})

const nextStep = () => {
  if (canProceed.value && currentStep.value < 4) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const confirmBooking = () => {
  showSuccessModal.value = true
}

const finishAndReset = () => {
  showSuccessModal.value = false
  currentStep.value = 1
  selectedBarber.value = null
  selectedService.value = null
  selectedTime.value = null
  selectedDate.value = dates[0]
}
</script>

<template>
  <div class="client-view container-fluid">
    <div class="card onboarding-container glass-card">
      
      <!-- Stepper Header -->
      <div class="stepper-header">
        <div class="step" :class="{ active: currentStep === 1, completed: currentStep > 1 }" @click="currentStep > 1 && (currentStep = 1)">
          <div class="step-icon"><User size="16" /></div>
          <span>Profissional</span>
        </div>
        <div class="step-line" :class="{ active: currentStep > 1 }"></div>
        <div class="step" :class="{ active: currentStep === 2, completed: currentStep > 2 }" @click="currentStep > 2 && (currentStep = 2)">
          <div class="step-icon"><Scissors size="16" /></div>
          <span>Serviço</span>
        </div>
        <div class="step-line" :class="{ active: currentStep > 2 }"></div>
        <div class="step" :class="{ active: currentStep === 3, completed: currentStep > 3 }" @click="currentStep > 3 && (currentStep = 3)">
          <div class="step-icon"><Clock size="16" /></div>
          <span>Horário</span>
        </div>
        <div class="step-line" :class="{ active: currentStep > 3 }"></div>
        <div class="step" :class="{ active: currentStep === 4 }">
          <div class="step-icon"><CheckCircle size="16" /></div>
          <span>Confirmação</span>
        </div>
      </div>

      <div class="step-content">
        <!-- Step 1: Barber -->
        <transition name="fade" mode="out-in">
          <div v-if="currentStep === 1" class="onboarding-step" key="step1">
            <h2 class="text-center mb-2 text-2xl">Escolha o Profissional</h2>
            <p class="text-center text-muted mb-8">Nossos barbeiros são especialistas altamente capacitados.</p>
            
            <div class="grid-options">
              <div 
                v-for="barber in barbers" 
                :key="barber.id" 
                class="option-card barber-card"
                :class="{ active: selectedBarber?.id === barber.id }"
                @click="selectedBarber = barber; selectedTime = null;"
              >
                <div class="avatar-wrapper">
                  <img :src="barber.photo" :alt="barber.name" class="barber-avatar" />
                  <div class="selected-checkmark" v-if="selectedBarber?.id === barber.id">
                    <CheckCircle size="18" />
                  </div>
                </div>
                <h3 class="font-bold text-lg mt-3">{{ barber.name }}</h3>
                <p class="specialty-text text-sm text-muted mt-1">{{ barber.specialty }}</p>
                <div class="rating-badge mt-3">
                  <Star size="12" class="icon-star-filled" /> <span>{{ barber.rating }}</span>
                  <span class="reviews-count">({{ barber.reviews }} avaliações)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 2: Service -->
          <div v-else-if="currentStep === 2" class="onboarding-step" key="step2">
            <h2 class="text-center mb-2 text-2xl">Qual serviço você deseja?</h2>
            <p class="text-center text-muted mb-8">Todos os serviços incluem lavagem e produtos da linha premium.</p>
            
            <div class="grid-options services-grid">
              <div 
                v-for="service in services" 
                :key="service.id" 
                class="option-card service-card"
                :class="{ active: selectedService?.id === service.id }"
                @click="selectedService = service"
              >
                <div class="service-image-wrapper">
                  <img :src="service.photo" :alt="service.name" class="service-photo" />
                  <div class="selected-checkmark absolute-checkmark" v-if="selectedService?.id === service.id">
                    <CheckCircle size="18" />
                  </div>
                </div>
                <div class="service-details">
                  <h3 class="font-bold text-lg">{{ service.name }}</h3>
                  <p class="service-desc-text text-sm text-muted mt-1">{{ service.desc }}</p>
                  <div class="flex justify-between items-center mt-4">
                    <span class="text-sm text-muted flex items-center gap-1">
                      <Clock size="14" /> {{ service.duration }}
                    </span>
                    <span class="price text-xl">R$ {{ service.price.toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 3: Time -->
          <div v-else-if="currentStep === 3" class="onboarding-step" key="step3">
            <h2 class="text-center mb-2 text-2xl">Escolha a data e o melhor horário</h2>
            <p class="text-center text-muted mb-8">Escolha entre os horários livres com {{ selectedBarber.name }}</p>
            
            <!-- Date Selector Tabs -->
            <div class="date-selector-wrapper">
              <div class="date-selector">
                <div 
                  v-for="d in dates" 
                  :key="d.num" 
                  class="date-card"
                  :class="{ active: selectedDate.num === d.num }"
                  @click="selectedDate = d"
                >
                  <span class="day-name">{{ d.day }}</span>
                  <span class="day-num">{{ d.num }}</span>
                  <span class="day-label" v-if="d.label">{{ d.label }}</span>
                  <span class="day-label-empty" v-else>&nbsp;</span>
                </div>
              </div>
            </div>

            <div class="text-center mb-6 font-medium text-main flex items-center justify-center gap-2">
              <CalendarDays size="18" class="text-primary" />
              <span>Agenda para: <strong>{{ selectedDate.dateStr }}</strong></span>
            </div>

            <div class="times-grid-large">
              <div 
                v-for="time in timeSlots" 
                :key="time" 
                class="time-box"
                :class="{ 
                  active: selectedTime === time,
                  'is-unavailable': isSlotBlocked(time)
                }"
                @click="!isSlotBlocked(time) && (selectedTime = time)"
              >
                <div class="flex items-center justify-center gap-1">
                  <span>{{ time }}</span>
                  <Lock v-if="isSlotBlocked(time)" size="11" class="lock-icon" />
                </div>
              </div>
            </div>
          </div>

          <!-- Step 4: Confirmation -->
          <div v-else-if="currentStep === 4" class="onboarding-step confirmation-step" key="step4">
            <h2 class="text-center mb-2 text-2xl">Revise o seu Agendamento</h2>
            <p class="text-center text-muted mb-8">Tudo pronto! Confira os dados antes de confirmar sua reserva.</p>
            
            <div class="summary-box">
              <div class="summary-item">
                <span class="text-muted text-sm font-semibold uppercase tracking-wider">Profissional Escolhido</span>
                <div class="flex items-center gap-3 mt-2">
                  <img :src="selectedBarber.photo" class="small-avatar" />
                  <div>
                    <strong>{{ selectedBarber.name }}</strong>
                    <div class="text-xs text-muted">{{ selectedBarber.specialty }}</div>
                  </div>
                </div>
              </div>
              <div class="divider"></div>
              <div class="summary-item">
                <span class="text-muted text-sm font-semibold uppercase tracking-wider">Serviço Solicitado</span>
                <div class="mt-2 flex justify-between items-center">
                  <div>
                    <strong>{{ selectedService.name }}</strong>
                    <div class="text-xs text-muted flex items-center gap-1 mt-1">
                      <Clock size="12" /> {{ selectedService.duration }}
                    </div>
                  </div>
                  <span class="font-bold text-main">R$ {{ selectedService.price.toFixed(2) }}</span>
                </div>
              </div>
              <div class="divider"></div>
              <div class="summary-item">
                <span class="text-muted text-sm font-semibold uppercase tracking-wider">Data e Horário</span>
                <div class="mt-2 flex items-center gap-2 text-primary font-bold">
                  <CalendarDays size="16" />
                  <span>{{ selectedDate.dateStr }} às {{ selectedTime }}</span>
                </div>
              </div>
              <div class="divider"></div>
              <div class="summary-item total-row">
                <span class="font-semibold text-muted text-md">Valor Total a Pagar</span>
                <strong class="text-primary text-3xl">R$ {{ selectedService.price.toFixed(2) }}</strong>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- Footer Actions -->
      <div class="onboarding-footer">
        <button v-if="currentStep > 1" class="btn btn-outline" @click="prevStep">
          <ArrowLeft size="16" /> Voltar
        </button>
        <div v-else></div> <!-- Spacer -->

        <button v-if="currentStep < 4" class="btn btn-primary btn-lg" :disabled="!canProceed" @click="nextStep">
          Continuar <ArrowRight size="16" />
        </button>
        <button v-else class="btn btn-success btn-lg" @click="confirmBooking">
          <CheckCircle size="16" /> Confirmar Horário
        </button>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click.self="finishAndReset">
      <div class="modal-content text-center-modal">
        <div class="modal-icon success mx-auto">
          <CheckCircle size="28" />
        </div>
        <h3 class="modal-title">Horário Confirmado com Sucesso!</h3>
        <p class="modal-body">Seu agendamento com o profissional <strong>{{ selectedBarber?.name }}</strong> para <strong>{{ selectedDate?.dateStr }} às {{ selectedTime }}</strong> foi registrado. Esperamos por você!</p>
        
        <div class="modal-summary-card mb-6">
          <div class="flex justify-between text-sm py-1 border-b-dashed">
            <span class="text-muted">Serviço:</span>
            <strong>{{ selectedService?.name }}</strong>
          </div>
          <div class="flex justify-between text-sm py-1">
            <span class="text-muted">Preço:</span>
            <strong class="text-primary">R$ {{ selectedService?.price.toFixed(2) }}</strong>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-success w-full" @click="finishAndReset">Entendido, muito obrigado</button>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.container-fluid { width: 100%; max-width: 100%; margin: 0 auto; }
.onboarding-container {
  min-height: 75vh;
  display: flex;
  flex-direction: column;
  padding: 2.5rem;
}

/* Stepper */
.stepper-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: var(--transition-smooth);
  position: relative;
}
.step-icon {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--bg-color);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border-color);
  transition: var(--transition-smooth);
}
.step.active { color: var(--primary); }
.step.active .step-icon {
  background: var(--gradient-primary);
  color: white;
  border-color: var(--primary);
  transform: scale(1.1);
  box-shadow: 0 0 0 5px var(--primary-light);
}
.step.completed .step-icon {
  background: var(--success-light);
  color: var(--success);
  border-color: var(--success);
}
.step-line {
  flex: 1;
  height: 3px;
  background: var(--border-color);
  margin: 0 1.25rem;
  margin-bottom: 24px;
  transition: var(--transition-smooth);
}
.step-line.active { background: var(--success); }

/* Content */
.step-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.onboarding-step {
  width: 100%;
  max-width: 1200px;
}

/* Options */
.grid-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  width: 100%;
}
.services-grid { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }

.option-card {
  border: 2px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  cursor: pointer;
  background: var(--surface);
  transition: var(--transition-smooth);
  position: relative;
}
.option-card:hover { 
  border-color: #cbd5e1; 
  transform: translateY(-4px); 
  box-shadow: var(--shadow-lg); 
}
.option-card.active {
  border-color: var(--primary);
  background-color: #fffaf7;
  box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.15);
}

/* Selection checkmarks */
.avatar-wrapper {
  position: relative;
  display: inline-block;
}
.selected-checkmark {
  position: absolute;
  bottom: -4px;
  right: -4px;
  background: var(--primary);
  color: white;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
  box-shadow: var(--shadow-sm);
  animation: scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes scaleIn {
  from { transform: scale(0); }
  to { transform: scale(1); }
}

/* Barber Card */
.barber-card { display: flex; flex-direction: column; align-items: center; text-align: center; }
.barber-avatar { width: 90px; height: 90px; border-radius: 50%; object-fit: cover; border: 3px solid white; box-shadow: var(--shadow-md); }
.specialty-text { font-size: 0.75rem; min-height: 36px; display: flex; align-items: center; }
.rating-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #fffbeb;
  border: 1px solid #fef3c7;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 700;
}
.icon-star-filled { color: #f59e0b; fill: #f59e0b; }
.reviews-count { font-weight: 500; color: var(--text-muted); margin-left: 2px; }

/* Service Card */
.service-card { padding: 0; display: flex; flex-direction: column; overflow: hidden; }
.service-image-wrapper { position: relative; width: 100%; height: 150px; overflow: hidden; }
.service-photo { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.service-card:hover .service-photo { transform: scale(1.05); }
.absolute-checkmark { top: 12px; right: 12px; bottom: auto; }
.service-details { padding: 1.25rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.service-desc-text { font-size: 0.8rem; line-height: 1.4; margin-top: 0.25rem; min-height: 48px; }
.price { color: var(--primary); font-weight: 800; }

/* Date Selector */
.date-selector-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
}
.date-selector {
  display: flex;
  gap: 0.75rem;
  padding: 6px;
  background: var(--bg-color);
  border-radius: var(--radius-xl);
  overflow-x: auto;
  max-width: 100%;
  border: 1px solid var(--border-color);
}
.date-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.25rem;
  min-width: 80px;
  background: transparent;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: var(--transition-smooth);
}
.date-card .day-name { font-size: 0.7rem; font-weight: 600; text-transform: uppercase; color: var(--text-muted); }
.date-card .day-num { font-size: 1.25rem; font-weight: 800; color: var(--text-main); margin: 2px 0; }
.date-card .day-label { font-size: 0.65rem; font-weight: 700; color: var(--primary); background: var(--primary-light); padding: 1px 6px; border-radius: var(--radius-sm); }
.date-card .day-label-empty { font-size: 0.65rem; }

.date-card:hover { background: rgba(255, 255, 255, 0.5); }
.date-card.active {
  background: var(--gradient-primary);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2);
}
.date-card.active .day-name { color: rgba(255,255,255,0.8); }
.date-card.active .day-num { color: white; }
.date-card.active .day-label { color: var(--primary); background: white; }

/* Times Grid */
.times-grid-large {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 0.75rem;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}
.time-box {
  padding: 0.9rem;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 700;
  text-align: center;
  font-size: 1rem;
  transition: var(--transition-smooth);
  background: var(--surface);
}
.time-box:hover { border-color: var(--primary); color: var(--primary); transform: translateY(-2px); }
.time-box.active { background: var(--gradient-primary); color: white; border-color: var(--primary); transform: scale(1.05); box-shadow: 0 4px 12px rgba(249, 115, 22, 0.2); }

.time-box.is-unavailable {
  background-color: #f1f5f9;
  border-color: #e2e8f0;
  color: #94a3b8;
  cursor: not-allowed;
  opacity: 0.65;
  text-decoration: line-through;
}
.time-box.is-unavailable:hover {
  transform: none;
  border-color: #e2e8f0;
  color: #94a3b8;
}
.lock-icon {
  color: #94a3b8;
}

/* Confirmation */
.summary-box {
  background: var(--bg-color);
  border-radius: var(--radius-lg);
  padding: 2.25rem;
  max-width: 600px;
  margin: 0 auto;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}
.summary-item { display: flex; flex-direction: column; }
.divider { height: 1px; background: var(--border-color); margin: 1.25rem 0; border-bottom: 1px dashed #cbd5e1; }
.total-row { flex-direction: row; justify-content: space-between; align-items: center; }
.small-avatar { width: 42px; height: 42px; border-radius: 50%; border: 2px solid white; box-shadow: var(--shadow-sm); }
.tracking-wider { letter-spacing: 0.05em; }

/* Success Modal Details */
.text-center-modal { text-align: center; display: flex; flex-direction: column; align-items: center; }
.border-b-dashed { border-bottom: 1px dashed var(--border-color); }
.py-1 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
.modal-summary-card {
  width: 100%;
  background: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1rem;
  text-align: left;
}

/* Footer */
.onboarding-footer {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
.btn-lg { padding: 0.9rem 2.25rem; font-size: 1.05rem; }
.btn-success { background: var(--gradient-success); color: white; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2); }
.btn-success:hover { background: #059669; transform: translateY(-2px); box-shadow: 0 6px 16px rgba(16, 185, 129, 0.35); }
.btn-outline { background: transparent; border: 1px solid var(--border-color); color: var(--text-main); }
.btn-outline:hover { background: var(--bg-color); border-color: #cbd5e1; }
.w-full { width: 100%; justify-content: center; }

/* Utilities */
.text-center { text-align: center; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-8 { margin-bottom: 2rem; }
.mt-1 { margin-top: 0.25rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-3 { margin-top: 0.75rem; }
.mt-4 { margin-top: 1rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; font-weight: 800; letter-spacing: -0.02em; }
.text-3xl { font-size: 1.85rem; line-height: 2.25rem; font-weight: 800; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-lg { font-size: 1.1rem; line-height: 1.5rem; }
.font-bold { font-weight: 700; }
.flex { display: flex; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.gap-1 { gap: 0.25rem; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.text-warning { color: var(--warning); }
.text-success { color: var(--success); }
.text-primary { color: var(--primary); }
.mx-auto { margin-left: auto; margin-right: auto; }

/* Transitions */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-enter-from { opacity: 0; transform: translateX(15px); }
.fade-leave-to { opacity: 0; transform: translateX(-15px); }

@media (max-width: 768px) {
  .onboarding-container { padding: 1.25rem; }
  .stepper-header span { display: none; }
  .step-line { margin: 0 0.5rem; margin-bottom: 0; }
  .step-icon { width: 34px; height: 34px; }
  .times-grid-large { grid-template-columns: repeat(3, 1fr); }
  .date-selector-wrapper { justify-content: flex-start; }
  .date-selector { width: 100%; }
}
</style>
