<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  Scissors,
  User,
  Users,
  Calendar,
  UserCog,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  ChevronLeft
} from 'lucide-vue-next'

const router = useRouter()
const authMode = ref('login') // 'login', 'register', '2fa'
const targetRoute = ref('/cliente') // Where to redirect after 2FA
const selectedRole = ref('cliente')

// Login form
const email = ref('')
const password = ref('')
const showPassword = ref(false)

// Register form
const regName = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regConfirm = ref('')

// 2FA form
const twoFaCode = ref(['', '', '', '', '', ''])

// UI states
const isLoading = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const roles = [
  { id: 'cliente', name: 'Cliente', description: 'Agendar serviços e horários', icon: User, route: '/cliente', defaultEmail: 'cliente@barberstyle.com' },
  { id: 'barbeiro', name: 'Barbeiro', description: 'Gerenciar minha agenda', icon: Calendar, route: '/barbeiro', defaultEmail: 'barbeiro@barberstyle.com' },
  { id: 'recepcao', name: 'Recepção', description: 'Controle de agendamentos', icon: Users, route: '/recepcao', defaultEmail: 'recepcao@barberstyle.com' },
  { id: 'admin', name: 'Administrador', description: 'Gestão geral e financeiro', icon: UserCog, route: '/admin', defaultEmail: 'admin@barberstyle.com' }
]

const selectRole = (roleId) => {
  selectedRole.value = roleId
  const role = roles.find(r => r.id === roleId)
  if (role) {
    email.value = role.defaultEmail
    password.value = '123456'
    targetRoute.value = role.route
  }
}

onMounted(() => {
  selectRole('cliente')
})

const showToast = (message, type = 'success') => {
  toastMessage.value = message
  toastType.value = type
  setTimeout(() => { toastMessage.value = '' }, 3000)
}

const handleLogin = () => {
  if (!email.value || !password.value) {
    showToast('Por favor, preencha todos os campos.', 'error')
    return
  }
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    showToast('Credenciais validadas. Código de segurança enviado!', 'success')
    authMode.value = '2fa'
  }, 1000)
}

const handleRegister = () => {
  if (!regName.value || !regEmail.value || !regPassword.value) {
    showToast('Preencha todos os campos.', 'error')
    return
  }
  if (regPassword.value !== regConfirm.value) {
    showToast('As senhas não coincidem.', 'error')
    return
  }
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    showToast('Conta criada com sucesso! Valide seu dispositivo.', 'success')
    authMode.value = '2fa'
  }, 1200)
}

const handle2FA = () => {
  const code = twoFaCode.value.join('')
  if (code.length < 6) {
    showToast('Digite o código completo de 6 dígitos.', 'error')
    return
  }
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    const activeRole = roles.find(r => r.id === selectedRole.value) || roles[0]
    showToast(`Autenticado com sucesso! Acessando portal de ${activeRole.name}...`, 'success')
    setTimeout(() => {
      router.push(targetRoute.value)
    }, 800)
  }, 1200)
}

const handle2FaInput = (index, event) => {
  const value = event.target.value
  if (value && index < 5) {
    const nextInput = document.getElementById(`2fa-${index + 1}`)
    if (nextInput) nextInput.focus()
  }
}

const handle2FaKeydown = (index, event) => {
  if (event.key === 'Backspace' && !twoFaCode.value[index] && index > 0) {
    const prevInput = document.getElementById(`2fa-${index - 1}`)
    if (prevInput) prevInput.focus()
  }
}

const switchMode = (mode) => {
  authMode.value = mode
}
</script>

<template>
  <div class="auth-wrapper">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
    <div class="glow-orb orb-3"></div>

    <div class="auth-container">
      
      <div class="auth-header">
        <div class="brand-logo-large animate-float">
          <Scissors size="32" />
        </div>
        <h1 class="brand-title">Barber<span>Style</span></h1>
        <p class="brand-tagline">Portal de Agendamento & Gestão Premium</p>
      </div>

      <div class="auth-card">
        
        <Transition name="fade-slide" mode="out-in">
          
          <!-- LOGIN VIEW -->
          <div v-if="authMode === 'login'" key="login" class="auth-view">
            <div class="role-selector-container">
              <p class="section-label">Selecione seu perfil de acesso:</p>
              <div class="roles-grid">
                <button
                  v-for="role in roles"
                  :key="role.id"
                  class="role-card"
                  :class="{ 'is-selected': selectedRole === role.id }"
                  @click="selectRole(role.id)"
                >
                  <div class="role-icon-wrapper">
                    <component :is="role.icon" size="20" />
                  </div>
                  <div class="role-details">
                    <span class="role-name">{{ role.name }}</span>
                    <span class="role-desc">{{ role.description }}</span>
                  </div>
                </button>
              </div>
            </div>

            <div class="divider"><span>Acesso ao Sistema</span></div>

            <form @submit.prevent="handleLogin" class="auth-form">
              <div class="form-group">
                <label for="email">E-mail</label>
                <div class="input-wrapper">
                  <Mail size="18" class="input-icon" />
                  <input id="email" type="email" v-model="email" placeholder="nome@exemplo.com" required />
                </div>
              </div>
              <div class="form-group">
                <label for="password">Senha</label>
                <div class="input-wrapper">
                  <Lock size="18" class="input-icon" />
                  <input id="password" :type="showPassword ? 'text' : 'password'" v-model="password" placeholder="••••••" required />
                  <button type="button" class="password-toggle" @click="showPassword = !showPassword">
                    <EyeOff v-if="showPassword" size="18" />
                    <Eye v-else size="18" />
                  </button>
                </div>
              </div>
              <button type="submit" class="submit-btn" :disabled="isLoading">
                <span v-if="!isLoading" class="btn-content">Entrar <ArrowRight size="18" class="btn-arrow" /></span>
                <span v-else class="spinner"></span>
              </button>
            </form>
            <p class="auth-switch-text">
              Não possui conta? <a href="#" @click.prevent="switchMode('register')">Registre-se agora</a>
            </p>
          </div>

          <!-- REGISTER VIEW -->
          <div v-else-if="authMode === 'register'" key="register" class="auth-view">
            <button class="back-link" @click="switchMode('login')">
              <ChevronLeft size="16" /> Voltar ao Login
            </button>
            
            <div class="auth-view-header">
              <h2>Criar Nova Conta</h2>
              <p>Junte-se à barbearia mais premium da cidade.</p>
            </div>

            <form @submit.prevent="handleRegister" class="auth-form">
              <div class="form-group">
                <label for="regName">Nome Completo</label>
                <div class="input-wrapper">
                  <User size="18" class="input-icon" />
                  <input id="regName" type="text" v-model="regName" placeholder="Seu nome" required />
                </div>
              </div>
              <div class="form-group">
                <label for="regEmail">E-mail</label>
                <div class="input-wrapper">
                  <Mail size="18" class="input-icon" />
                  <input id="regEmail" type="email" v-model="regEmail" placeholder="nome@exemplo.com" required />
                </div>
              </div>
              <div class="form-group">
                <label for="regPassword">Senha</label>
                <div class="input-wrapper">
                  <Lock size="18" class="input-icon" />
                  <input id="regPassword" :type="showPassword ? 'text' : 'password'" v-model="regPassword" placeholder="Crie uma senha forte" required />
                  <button type="button" class="password-toggle" @click="showPassword = !showPassword">
                    <EyeOff v-if="showPassword" size="18" />
                    <Eye v-else size="18" />
                  </button>
                </div>
              </div>
              <div class="form-group">
                <label for="regConfirm">Confirmar Senha</label>
                <div class="input-wrapper">
                  <ShieldCheck size="18" class="input-icon" />
                  <input id="regConfirm" :type="showPassword ? 'text' : 'password'" v-model="regConfirm" placeholder="Repita a senha" required />
                </div>
              </div>
              
              <button type="submit" class="submit-btn" :disabled="isLoading">
                <span v-if="!isLoading" class="btn-content">Cadastrar e Prosseguir <ArrowRight size="18" class="btn-arrow" /></span>
                <span v-else class="spinner"></span>
              </button>
            </form>
          </div>

          <!-- 2FA VIEW -->
          <div v-else-if="authMode === '2fa'" key="2fa" class="auth-view">
            <button class="back-link" @click="switchMode('login')">
              <ChevronLeft size="16" /> Voltar
            </button>
            
            <div class="auth-view-header center">
              <div class="security-icon-wrapper">
                <Smartphone size="36" />
              </div>
              <h2>Verificação em 2 Passos</h2>
              <p>Enviamos um código de 6 dígitos para o seu dispositivo. Insira-o abaixo para continuar.</p>
            </div>

            <form @submit.prevent="handle2FA" class="auth-form two-fa-form">
              <div class="two-fa-inputs">
                <input 
                  v-for="(digit, index) in twoFaCode" 
                  :key="index"
                  :id="'2fa-' + index"
                  type="text" 
                  maxlength="1" 
                  v-model="twoFaCode[index]"
                  @input="handle2FaInput(index, $event)"
                  @keydown="handle2FaKeydown(index, $event)"
                  class="two-fa-digit"
                  autocomplete="off"
                />
              </div>

              <button type="submit" class="submit-btn" :disabled="isLoading || twoFaCode.join('').length < 6">
                <span v-if="!isLoading" class="btn-content">Verificar e Entrar <ShieldCheck size="18" class="btn-arrow" /></span>
                <span v-else class="spinner"></span>
              </button>

              <div class="resend-code">
                <span>Não recebeu o código? </span>
                <a href="#" @click.prevent="showToast('Novo código enviado com sucesso!')">Reenviar</a>
              </div>
            </form>
          </div>

        </Transition>

      </div>
      <p class="auth-footer">© 2026 BarberStyle Premium. Todos os direitos reservados.</p>
    </div>

    <Transition name="slide-up">
      <div v-if="toastMessage" class="auth-toast" :class="toastType">
        <span class="toast-indicator"></span>
        <p>{{ toastMessage }}</p>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* ===================== AUTH WRAPPER & BACKGROUND ===================== */
.auth-wrapper {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #0b0f19;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  position: relative;
  overflow: hidden;
  padding: 2rem 1rem;
}
.glow-orb { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.15; z-index: 1; pointer-events: none; }
.orb-1 { top: -10%; left: -10%; width: 50vw; height: 50vw; background: radial-gradient(circle, #f97316, transparent); }
.orb-2 { bottom: -20%; right: -10%; width: 60vw; height: 60vw; background: radial-gradient(circle, #ea580c, transparent); }
.orb-3 { top: 30%; left: 50%; transform: translate(-50%, -50%); width: 40vw; height: 40vw; background: radial-gradient(circle, #ffd700, transparent); opacity: 0.08; }

.auth-container { width: 100%; max-width: 520px; display: flex; flex-direction: column; align-items: center; z-index: 10; }

.auth-header { text-align: center; margin-bottom: 2rem; }
.brand-logo-large { width: 72px; height: 72px; background: linear-gradient(135deg, #f97316, #ea580c); border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white; margin: 0 auto 1.25rem; box-shadow: 0 12px 30px rgba(249, 115, 22, 0.4); border: 1px solid rgba(255, 255, 255, 0.1); }
.brand-title { font-size: 2.25rem; font-weight: 900; color: white; letter-spacing: -1px; line-height: 1; }
.brand-title span { color: #f97316; }
.brand-tagline { font-size: 0.9rem; color: #94a3b8; margin-top: 0.5rem; font-weight: 500; }

.auth-card {
  width: 100%;
  background: rgba(17, 24, 39, 0.7);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 2.25rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.1);
  overflow: hidden;
  position: relative;
}

.section-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b; font-weight: 700; margin-bottom: 0.75rem; }

.roles-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.5rem; }
.role-card {
  background: rgba(30, 41, 59, 0.45); border: 1px solid rgba(255, 255, 255, 0.04); border-radius: 12px; padding: 0.75rem; display: flex; align-items: center; gap: 0.75rem; cursor: pointer; text-align: left; transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); color: #94a3b8;
}
.role-card:hover { background: rgba(255, 255, 255, 0.03); border-color: rgba(255, 255, 255, 0.1); transform: translateY(-2px); color: #f1f5f9; }
.role-card.is-selected { background: rgba(249, 115, 22, 0.08); border-color: #f97316; color: white; box-shadow: 0 0 15px rgba(249, 115, 22, 0.15); }

.role-icon-wrapper { width: 36px; height: 36px; border-radius: 8px; background: rgba(255, 255, 255, 0.05); display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background 0.25s; }
.role-card.is-selected .role-icon-wrapper { background: #f97316; color: white; }

.role-details { display: flex; flex-direction: column; overflow: hidden; }
.role-name { font-weight: 600; font-size: 0.85rem; }
.role-desc { font-size: 0.65rem; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.role-card.is-selected .role-desc { color: #cbd5e1; }

.divider { display: flex; align-items: center; text-align: center; margin: 1.5rem 0; color: #475569; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; }
.divider::before, .divider::after { content: ''; flex: 1; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.divider:not(:empty)::before { margin-right: .75em; }
.divider:not(:empty)::after { margin-left: .75em; }

/* FORMS */
.auth-form { display: flex; flex-direction: column; gap: 1.15rem; }
.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-group label { font-size: 0.8rem; font-weight: 600; color: #94a3b8; }
.input-wrapper { position: relative; display: flex; align-items: center; }
.input-icon { position: absolute; left: 1rem; color: #475569; pointer-events: none; }
.input-wrapper input {
  width: 100%; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 0.75rem 1rem 0.75rem 2.75rem; color: white; font-size: 0.9rem; transition: all 0.2s; outline: none;
}
.input-wrapper input::placeholder { color: #475569; }
.input-wrapper input:focus { border-color: #f97316; background: rgba(15, 23, 42, 0.9); box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15); }

.password-toggle { position: absolute; right: 1rem; background: none; border: none; color: #475569; cursor: pointer; padding: 4px; display: flex; align-items: center; }
.password-toggle:hover { color: #94a3b8; }

.submit-btn {
  background: linear-gradient(135deg, #f97316, #ea580c); color: white; border: none; border-radius: 12px; padding: 0.9rem; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s; display: flex; justify-content: center; align-items: center; box-shadow: 0 4px 15px rgba(249, 115, 22, 0.25); margin-top: 0.5rem; width: 100%;
}
.submit-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(249, 115, 22, 0.35); background: linear-gradient(135deg, #ea580c, #d97706); }
.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-content { display: flex; align-items: center; gap: 0.5rem; }
.btn-arrow { transition: transform 0.2s; }
.submit-btn:hover .btn-arrow { transform: translateX(3px); }

.spinner { width: 22px; height: 22px; border: 3px solid rgba(255, 255, 255, 0.25); border-top-color: white; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* VIEWS & TYPOGRAPHY */
.auth-switch-text { font-size: 0.85rem; text-align: center; color: #94a3b8; margin-top: 1.5rem; }
.auth-switch-text a { color: #f97316; font-weight: 600; text-decoration: none; transition: color 0.2s; }
.auth-switch-text a:hover { color: #ea580c; text-decoration: underline; }

.back-link { background: none; border: none; color: #94a3b8; display: flex; align-items: center; gap: 0.35rem; font-size: 0.85rem; cursor: pointer; font-weight: 600; padding: 0; margin-bottom: 1.5rem; transition: color 0.2s; }
.back-link:hover { color: white; }

.auth-view-header { margin-bottom: 1.5rem; }
.auth-view-header h2 { font-size: 1.5rem; font-weight: 800; color: white; margin-bottom: 0.35rem; }
.auth-view-header p { font-size: 0.85rem; color: #94a3b8; }
.auth-view-header.center { text-align: center; }

/* 2FA */
.security-icon-wrapper { width: 64px; height: 64px; border-radius: 50%; background: rgba(249, 115, 22, 0.1); color: #f97316; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; }
.two-fa-inputs { display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 1.5rem; }
.two-fa-digit { width: 44px; height: 54px; background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; font-size: 1.5rem; font-weight: 700; text-align: center; color: white; outline: none; transition: all 0.2s; }
.two-fa-digit:focus { border-color: #f97316; box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15); }
.resend-code { text-align: center; font-size: 0.85rem; color: #94a3b8; margin-top: 1.5rem; }
.resend-code a { color: #f97316; text-decoration: none; font-weight: 600; }

.auth-footer { font-size: 0.75rem; color: #475569; margin-top: 2rem; text-align: center; }

/* TOAST */
.auth-toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #1e293b; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 0.875rem 1.5rem; display: flex; align-items: center; gap: 0.75rem; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4); z-index: 1000; max-width: 90vw; width: max-content; }
.toast-indicator { width: 8px; height: 8px; border-radius: 50%; }
.auth-toast.success .toast-indicator { background-color: #10b981; box-shadow: 0 0 8px #10b981; }
.auth-toast.error .toast-indicator { background-color: #ef4444; box-shadow: 0 0 8px #ef4444; }
.auth-toast p { color: #e2e8f0; font-size: 0.85rem; font-weight: 500; margin: 0; }

/* ANIMATIONS */
.animate-float { animation: float 4s ease-in-out infinite; }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.slide-up-enter-active, .slide-up-leave-active { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.slide-up-enter-from, .slide-up-leave-to { transform: translate(-50%, 20px); opacity: 0; }

.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.35s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateX(20px); }
.fade-slide-leave-to { opacity: 0; transform: translateX(-20px); }

@media (max-width: 480px) {
  .roles-grid { grid-template-columns: 1fr; gap: 0.5rem; }
  .auth-card { padding: 1.5rem; }
  .two-fa-digit { width: 38px; height: 48px; font-size: 1.25rem; }
}
</style>
