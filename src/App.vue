<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  Scissors,
  UserCog,
  Users,
  Calendar,
  User,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  LayoutDashboard,
  ShoppingCart,
  BadgePercent,
  Settings,
  Handshake
} from 'lucide-vue-next'

const route = useRoute()
const pageTitle = computed(() => route.meta.title || 'SaaS Gestão')
const isAuthPage = computed(() => route.path === '/login')
const pageSubtitle = computed(() => {
  const map = {
    '/admin': 'Gerencie parceiros e serviços',
    '/recepcao': 'Controle de agendamentos e presença',
    '/barbeiro': 'Sua agenda e comissões do dia',
    '/cliente': 'Agende seu próximo horário',
    '/dashboard': 'Visão geral do faturamento e métricas',
    '/pdv': 'Frente de Caixa e Venda de Produtos',
    '/vendas': 'Histórico e auditoria de vendas',
    '/comissoes': 'Acompanhamento de comissões e metas',
    '/configuracoes': 'Personalize cores, logotipo e identidade',
  }
  return map[route.path] || 'Sistema de Gestão'
})

const isSidebarOpen = ref(false)
const toggleSidebar = () => { isSidebarOpen.value = !isSidebarOpen.value }
const closeSidebar  = () => { isSidebarOpen.value = false }

// ── Brand from localStorage ──────────────────────────────────────────
const brandName    = ref('BarberStyle')
const brandTagline = ref('Sistema de Gestão')
const logoUrl      = ref('')

function loadBrand() {
  const stored = localStorage.getItem('sassConfig')
  if (stored) {
    const cfg = JSON.parse(stored)
    brandName.value    = cfg.brandName    || 'BarberStyle'
    brandTagline.value = cfg.brandTagline || 'Sistema de Gestão'
    logoUrl.value      = cfg.logoUrl      || ''
    applyTheme(cfg)
  }
}

function applyTheme(cfg) {
  const root = document.documentElement
  if (cfg.primaryColor) root.style.setProperty('--primary', cfg.primaryColor)
  if (cfg.primaryHover) root.style.setProperty('--primary-hover', cfg.primaryHover)
  if (cfg.primaryLight) root.style.setProperty('--primary-light', cfg.primaryLight)
  if (cfg.sidebarBg)    root.style.setProperty('--sidebar-bg', cfg.sidebarBg)
  if (cfg.primaryColor) {
    const r = parseInt(cfg.primaryColor.slice(1, 3), 16)
    const g = parseInt(cfg.primaryColor.slice(3, 5), 16)
    const b = parseInt(cfg.primaryColor.slice(5, 7), 16)
    root.style.setProperty('--sidebar-active-bg', `rgba(${r},${g},${b},0.12)`)
    root.style.setProperty('--sidebar-active-text', cfg.primaryColor)
  }
}

onMounted(() => {
  loadBrand()

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) isSidebarOpen.value = false
  })

  // Listen for live config changes from Configuracoes.vue
  window.addEventListener('sass-config-updated', (e) => {
    const cfg = e.detail
    brandName.value    = cfg.brandName    || 'BarberStyle'
    brandTagline.value = cfg.brandTagline || 'Sistema de Gestão'
    logoUrl.value      = cfg.logoUrl      || ''
    applyTheme(cfg)
  })
})
</script>

<template>
  <div class="app-layout" :class="{ 'is-auth-page': isAuthPage }">
    <!-- Mobile Sidebar Overlay -->
    <div v-if="!isAuthPage" class="sidebar-overlay" :class="{ 'is-active': isSidebarOpen }" @click="closeSidebar"></div>

    <!-- Sidebar -->
    <aside v-if="!isAuthPage" class="sidebar" :class="{ 'is-open': isSidebarOpen }">

      <!-- Brand -->
      <div class="brand">
        <div class="brand-logo">
          <img v-if="logoUrl" :src="logoUrl" alt="Logo" class="brand-logo-img" />
          <Scissors v-else size="22" />
        </div>
        <div class="brand-text">
          <h2>{{ brandName.split(' ')[0] }}<span>{{ brandName.split(' ').slice(1).join(' ') || '' }}</span></h2>
          <p>{{ brandTagline }}</p>
        </div>
        <button class="mobile-close-btn" @click="closeSidebar">
          <X size="20" />
        </button>
      </div>

      <!-- Nav Menu -->
      <nav class="nav-menu">

        <!-- OPERACIONAL -->
        <p class="menu-label">Operacional</p>
        <router-link to="/cliente" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><User size="18" /></span>
          <span class="nav-text">Agendamento</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
        <router-link to="/recepcao" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><Users size="18" /></span>
          <span class="nav-text">Recepção</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
        <router-link to="/pdv" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><ShoppingCart size="18" /></span>
          <span class="nav-text">PDV (Caixa)</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>

        <!-- ADMINISTRATIVO -->
        <p class="menu-label mt-4">Administrativo</p>
        <router-link to="/dashboard" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><LayoutDashboard size="18" /></span>
          <span class="nav-text">Dashboard</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
        <router-link to="/admin" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><Handshake size="18" /></span>
          <span class="nav-text">Parceiros & Serviços</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
        <router-link to="/configuracoes" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><Settings size="18" /></span>
          <span class="nav-text">Configurações</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>

        <!-- PAINEL DO PARCEIRO -->
        <p class="menu-label mt-4">Painel do Parceiro</p>
        <router-link to="/barbeiro" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><Calendar size="18" /></span>
          <span class="nav-text">Minha Agenda</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
        <router-link to="/comissoes" class="nav-item" active-class="active" @click="closeSidebar">
          <span class="nav-icon"><BadgePercent size="18" /></span>
          <span class="nav-text">Minhas Comissões</span>
          <ChevronRight size="14" class="nav-arrow" />
        </router-link>
      </nav>

      <!-- User Profile -->
      <div class="user-profile">
        <div class="user-avatar">US</div>
        <div class="user-info">
          <p class="name">Usuário Teste</p>
          <p class="role">Alternando Perfis</p>
        </div>
        <button class="logout-icon" title="Sair">
          <LogOut size="16" />
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <header v-if="!isAuthPage" class="topbar">
        <div class="header-left">
          <button class="mobile-menu-btn" @click="toggleSidebar">
            <Menu size="22" />
          </button>
          <div class="page-header">
            <h1>{{ pageTitle }}</h1>
            <p class="page-subtitle hidden-mobile">{{ pageSubtitle }}</p>
          </div>
        </div>

        <div class="header-actions">
          <div class="search-box hidden-mobile">
            <Search size="16" class="search-icon" />
            <input type="text" placeholder="Buscar..." />
          </div>

          <button class="notif-btn">
            <Bell size="20" />
            <span class="notif-badge">3</span>
          </button>

          <div class="header-user hidden-mobile">
            <div class="header-user-text">
              <strong>Usuário Teste</strong>
              <span>Gerente Geral</span>
            </div>
            <div class="header-avatar">US</div>
          </div>
        </div>
      </header>

      <div class="page-content" :class="{ 'no-padding': isAuthPage }">
        <router-view></router-view>
      </div>
    </main>

    <!-- Mobile Bottom Navigation Bar -->
    <div v-if="!isAuthPage" class="mobile-bottom-nav">
      <router-link to="/cliente" class="mobile-nav-item" active-class="active">
        <User size="18" />
        <span>Agendar</span>
      </router-link>
      <router-link to="/recepcao" class="mobile-nav-item" active-class="active">
        <Users size="18" />
        <span>Recepção</span>
      </router-link>
      <router-link to="/barbeiro" class="mobile-nav-item" active-class="active">
        <Calendar size="18" />
        <span>Agenda</span>
      </router-link>
      <router-link to="/pdv" class="mobile-nav-item" active-class="active">
        <ShoppingCart size="18" />
        <span>PDV</span>
      </router-link>
      <button class="mobile-nav-item" @click="toggleSidebar">
        <Menu size="18" />
        <span>Mais</span>
      </button>
    </div>
  </div>
</template>

<style>
/* ===================== GLOBAL ===================== */
:root {
  --primary: #f97316;
  --primary-hover: #ea580c;
  --primary-light: #ffedd5;
  --bg-color: #f1f5f9;
  --surface: #ffffff;
  --sidebar-bg: #0f172a;
  --sidebar-text: #94a3b8;
  --sidebar-active-bg: rgba(249, 115, 22, 0.12);
  --sidebar-active-text: #f97316;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --danger: #ef4444;
  --danger-light: #fee2e2;
  --success: #10b981;
  --success-light: #d1fae5;
  --warning: #f59e0b;
  --warning-light: #fef3c7;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  --shadow-sm: 0 1px 2px 0 rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.06);
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-main);
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}

a { text-decoration: none; color: inherit; }

/* ===================== LAYOUT ===================== */
.app-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}
.app-layout.is-auth-page {
  background-color: #0b0f19;
}
.page-content.no-padding {
  padding: 0 !important;
}

/* ===================== SIDEBAR ===================== */
.sidebar-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(3px);
  z-index: 40;
  opacity: 0; pointer-events: none;
  transition: opacity 0.3s ease;
}
.sidebar-overlay.is-active { opacity: 1; pointer-events: auto; }

.sidebar {
  width: 268px;
  background: var(--sidebar-bg);
  display: flex;
  flex-direction: column;
  z-index: 50;
  transition: transform 0.3s ease, background 0.4s ease;
  flex-shrink: 0;
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 1.5rem 1.25rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.brand-logo {
  width: 40px; height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  color: white;
  box-shadow: 0 4px 12px rgba(249,115,22,0.35);
  flex-shrink: 0;
  overflow: hidden;
  transition: background 0.4s ease;
}
.brand-logo-img { width: 100%; height: 100%; object-fit: cover; }
.brand-text { flex: 1; }
.brand-text h2 {
  font-size: 1.125rem;
  font-weight: 800;
  color: white;
  line-height: 1;
  letter-spacing: -0.5px;
}
.brand-text h2 span { color: var(--primary); }
.brand-text p {
  font-size: 0.7rem;
  color: var(--sidebar-text);
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-top: 0.25rem;
}
.mobile-close-btn {
  display: none; background: none; border: none;
  color: var(--sidebar-text); cursor: pointer; padding: 4px;
}

/* Nav */
.nav-menu {
  flex: 1; padding: 1.25rem 1rem;
  display: flex; flex-direction: column; gap: 2px;
  overflow-y: auto;
}
.menu-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: #475569;
  font-weight: 700;
  margin: 0 0.5rem 0.5rem;
}
.mt-4 { margin-top: 1rem; }
.nav-item {
  display: flex; align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-sm);
  color: var(--sidebar-text);
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.2s ease;
  position: relative;
}
.nav-item:hover {
  background: rgba(255,255,255,0.05);
  color: #e2e8f0;
}
.nav-item.active {
  background: var(--sidebar-active-bg);
  color: var(--sidebar-active-text);
  font-weight: 600;
}
.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0; top: 20%; bottom: 20%;
  width: 3px;
  background: var(--primary);
  border-radius: 0 4px 4px 0;
}
.nav-icon {
  width: 28px; height: 28px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 6px;
  background: rgba(255,255,255,0.05);
  flex-shrink: 0;
  transition: background 0.2s;
}
.nav-item.active .nav-icon {
  background: rgba(249,115,22,0.2);
}
.nav-text { flex: 1; }
.nav-arrow {
  opacity: 0;
  transition: opacity 0.2s, transform 0.2s;
  color: var(--sidebar-text);
}
.nav-item:hover .nav-arrow { opacity: 0.5; transform: translateX(2px); }
.nav-item.active .nav-arrow { opacity: 0.8; }

/* User Profile */
.user-profile {
  padding: 1rem 1.25rem;
  border-top: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center; gap: 0.75rem;
}
.user-avatar {
  width: 36px; height: 36px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: white;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 0.8rem;
  flex-shrink: 0;
}
.user-info { flex: 1; overflow: hidden; }
.user-info .name {
  font-size: 0.875rem; font-weight: 600;
  color: #e2e8f0;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.user-info .role {
  font-size: 0.7rem;
  color: var(--sidebar-text);
  white-space: nowrap;
}
.logout-icon {
  background: none; border: none;
  color: var(--sidebar-text); cursor: pointer;
  padding: 6px; border-radius: 6px;
  transition: all 0.2s;
  display: flex; align-items: center;
}
.logout-icon:hover { background: rgba(255,255,255,0.08); color: #e2e8f0; }

/* ===================== MAIN ===================== */
.main-content {
  flex: 1; display: flex; flex-direction: column; overflow: hidden;
}

/* Topbar */
.topbar {
  height: 80px;
  background: var(--surface);
  border-bottom: 1px solid var(--border-color);
  display: flex; align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  flex-shrink: 0;
}

.header-left { display: flex; align-items: center; gap: 1rem; }
.mobile-menu-btn {
  display: none; background: none; border: none;
  color: var(--text-main); cursor: pointer;
  padding: 0.5rem; border-radius: 8px;
  transition: background 0.2s;
}
.mobile-menu-btn:hover { background: var(--bg-color); }

.page-header h1 {
  font-size: 1.35rem; font-weight: 800; line-height: 1.2;
  color: var(--text-main);
}
.page-subtitle {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 0.25rem;
}

.header-actions {
  display: flex; align-items: center; gap: 1.25rem;
}

/* Search */
.search-box {
  position: relative; display: flex; align-items: center;
  background: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 0 0.75rem;
  width: 220px;
  transition: all 0.2s;
}
.search-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
}
.search-icon { color: var(--text-muted); flex-shrink: 0; }
.search-box input {
  border: none; background: none; outline: none;
  padding: 0.5rem 0.5rem;
  font-size: 0.875rem; width: 100%; color: var(--text-main);
}
.search-box input::placeholder { color: #94a3b8; }

/* Notification Button */
.notif-btn {
  position: relative; background: var(--bg-color);
  border: 1px solid var(--border-color);
  width: 40px; height: 40px;
  border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: var(--text-muted);
  transition: all 0.2s;
}
.notif-btn:hover { background: white; border-color: var(--primary); color: var(--primary); }
.notif-badge {
  position: absolute; top: -6px; right: -6px;
  background: var(--primary); color: white;
  font-size: 0.6rem; font-weight: 700;
  width: 18px; height: 18px;
  display: flex; align-items: center; justify-content: center;
  border-radius: var(--radius-full);
  border: 2px solid white;
}

/* Header User */
.header-user {
  display: flex; align-items: center; gap: 0.75rem;
  padding: 0.35rem 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  background: var(--bg-color);
  cursor: pointer;
  transition: all 0.2s;
}
.header-user:hover { border-color: var(--primary-light); background: white; }
.header-user-text {
  display: flex; flex-direction: column; text-align: right;
}
.header-user-text strong { font-size: 0.85rem; font-weight: 600; }
.header-user-text span { font-size: 0.65rem; color: var(--text-muted); }
.header-avatar {
  width: 32px; height: 32px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: white; font-weight: 700; font-size: 0.8rem;
  display: flex; align-items: center; justify-content: center;
}

/* Page Content */
.page-content {
  flex: 1; padding: 2rem; overflow-y: auto;
}

/* ===================== MOBILE BOTTOM NAV ===================== */
.mobile-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0; left: 0; right: 0;
  height: 64px;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 100;
  justify-content: space-around;
  align-items: center;
  padding: 0 0.5rem;
  box-shadow: 0 -4px 16px rgba(0,0,0,0.1);
}

.mobile-nav-item {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 3px;
  color: #94a3b8;
  font-size: 0.65rem; font-weight: 600;
  text-decoration: none;
  background: none; border: none; cursor: pointer;
  flex: 1; height: 100%;
  transition: all 0.2s ease;
}
.mobile-nav-item svg { color: #94a3b8; transition: transform 0.2s ease, color 0.2s ease; }
.mobile-nav-item.active, .mobile-nav-item.active svg { color: var(--primary); }
.mobile-nav-item:active svg { transform: scale(0.85); }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 1024px) {
  .sidebar {
    position: fixed; top: 0; left: 0; bottom: 0;
    transform: translateX(-100%);
  }
  .sidebar.is-open { transform: translateX(0); }
  .mobile-close-btn { display: block; }
  .mobile-menu-btn { display: flex; }
}

@media (max-width: 768px) {
  .topbar { padding: 0 1rem; height: 72px; }
  .page-content { padding: 1rem; padding-bottom: 80px; }
  .hidden-mobile { display: none !important; }
  .mobile-bottom-nav { display: flex; }
}
</style>
