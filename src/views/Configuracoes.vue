<script setup>
import { ref, onMounted, watch } from 'vue'
import { Palette, RotateCcw, Save, CheckCircle, Building2, Paintbrush } from 'lucide-vue-next'

// ── Defaults ────────────────────────────────────────────────
const DEFAULT_CONFIG = {
  brandName: 'BarberStyle',
  brandTagline: 'Sistema de Gestão',
  logoUrl: '',
  primaryColor: '#f97316',
  primaryHover: '#ea580c',
  primaryLight: '#ffedd5',
  sidebarBg: '#0f172a',
}

// ── Palettes ─────────────────────────────────────────────────
const palettes = [
  { label: 'Laranja (Padrão)',  primary: '#f97316', hover: '#ea580c', light: '#ffedd5', sidebar: '#0f172a' },
  { label: 'Roxo / Premium',    primary: '#7c3aed', hover: '#6d28d9', light: '#ede9fe', sidebar: '#1e1b4b' },
  { label: 'Azul / Confiança',  primary: '#2563eb', hover: '#1d4ed8', light: '#dbeafe', sidebar: '#0c1a3a' },
  { label: 'Verde / Saúde',     primary: '#059669', hover: '#047857', light: '#d1fae5', sidebar: '#052e16' },
  { label: 'Rosa / Beleza',     primary: '#db2777', hover: '#be185d', light: '#fce7f3', sidebar: '#2d0a1e' },
  { label: 'Âmbar / Elegância', primary: '#d97706', hover: '#b45309', light: '#fef3c7', sidebar: '#1c1007' },
]

// ── State ────────────────────────────────────────────────────
const config = ref({ ...DEFAULT_CONFIG })
const saved = ref(false)
const logoPreviewUrl = ref('')

// ── Helpers ──────────────────────────────────────────────────
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function sidebarActiveBg(hex) {
  return hexToRgba(hex, 0.15)
}

// ── Apply CSS vars ───────────────────────────────────────────
function applyTheme(cfg) {
  const root = document.documentElement
  root.style.setProperty('--primary', cfg.primaryColor)
  root.style.setProperty('--primary-hover', cfg.primaryHover)
  root.style.setProperty('--primary-light', cfg.primaryLight)
  root.style.setProperty('--sidebar-bg', cfg.sidebarBg)
  root.style.setProperty('--sidebar-active-bg', hexToRgba(cfg.primaryColor, 0.12))
  root.style.setProperty('--sidebar-active-text', cfg.primaryColor)
}

// ── Persistence ──────────────────────────────────────────────
function saveConfig() {
  localStorage.setItem('sassConfig', JSON.stringify(config.value))
  applyTheme(config.value)
  window.dispatchEvent(new CustomEvent('sass-config-updated', { detail: config.value }))
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}

function loadConfig() {
  const stored = localStorage.getItem('sassConfig')
  if (stored) config.value = { ...DEFAULT_CONFIG, ...JSON.parse(stored) }
  applyTheme(config.value)
  logoPreviewUrl.value = config.value.logoUrl || ''
}

function resetConfig() {
  config.value = { ...DEFAULT_CONFIG }
  saveConfig()
  logoPreviewUrl.value = ''
}

function applyPalette(palette) {
  config.value.primaryColor = palette.primary
  config.value.primaryHover = palette.hover
  config.value.primaryLight = palette.light
  config.value.sidebarBg    = palette.sidebar
  applyTheme(config.value)
}

watch(() => config.value.logoUrl, (v) => { logoPreviewUrl.value = v || '' })
watch(() => config.value.primaryColor, () => applyTheme(config.value))
watch(() => config.value.sidebarBg, () => applyTheme(config.value))

onMounted(loadConfig)
</script>

<template>
  <div class="config-container">

    <!-- Banner -->
    <div class="config-banner">
      <div class="banner-inner">
        <div class="banner-icon"><Paintbrush size="26" /></div>
        <div>
          <h1>Personalização do Sistema</h1>
          <p>Adapte a identidade visual e o nome do seu estabelecimento. As configurações são salvas localmente.</p>
        </div>
      </div>
    </div>

    <div class="config-grid">

      <!-- ── IDENTIDADE VISUAL ─────────────────── -->
      <div class="card config-card">
        <div class="card-header">
          <Building2 size="20" />
          <h2>Identidade Visual</h2>
        </div>

        <div class="form-group">
          <label class="form-label">Nome do Estabelecimento</label>
          <input v-model="config.brandName" type="text" class="form-control" placeholder="Ex: Studio Prime, Salão da Ana..." />
        </div>

        <div class="form-group">
          <label class="form-label">Subtítulo / Tagline</label>
          <input v-model="config.brandTagline" type="text" class="form-control" placeholder="Ex: Sistema de Gestão, Salão & Estética..." />
        </div>

        <div class="form-group">
          <label class="form-label">URL do Logotipo</label>
          <input v-model="config.logoUrl" type="url" class="form-control" placeholder="https://seusite.com/logo.png" />
          <p class="field-hint">Cole a URL de uma imagem (PNG, SVG, JPG). Deixe vazio para usar a letra inicial.</p>
        </div>

        <!-- Logo Preview -->
        <div class="preview-box">
          <div class="preview-label">Pré-visualização da Marca</div>
          <div class="brand-preview-row">
            <div class="brand-preview-logo" :style="{ background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryHover})` }">
              <img v-if="logoPreviewUrl" :src="logoPreviewUrl" alt="Logo" class="logo-img-preview" />
              <span v-else>{{ (config.brandName || 'B').charAt(0).toUpperCase() }}</span>
            </div>
            <div class="brand-preview-text">
              <span class="brand-preview-name">{{ config.brandName || 'BarberStyle' }}</span>
              <span class="brand-preview-tagline">{{ config.brandTagline || 'Sistema de Gestão' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ── PALETA DE CORES ──────────────────── -->
      <div class="card config-card">
        <div class="card-header">
          <Palette size="20" />
          <h2>Paleta de Cores</h2>
        </div>

        <div class="section-label">Temas Predefinidos</div>
        <div class="palettes-grid">
          <button
            v-for="palette in palettes"
            :key="palette.label"
            class="palette-btn"
            :class="{ active: config.primaryColor === palette.primary }"
            @click="applyPalette(palette)"
            :title="palette.label"
          >
            <span class="palette-dot" :style="{ background: palette.primary }"></span>
            <span class="palette-name">{{ palette.label }}</span>
            <span v-if="config.primaryColor === palette.primary" class="palette-check">✓</span>
          </button>
        </div>

        <div class="divider-or">Ou personalize manualmente</div>

        <div class="color-fields">
          <div class="form-group">
            <label class="form-label">Cor Principal</label>
            <div class="color-input-wrap">
              <input type="color" v-model="config.primaryColor" class="color-picker" />
              <input type="text" v-model="config.primaryColor" class="form-control color-text" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Cor Hover</label>
            <div class="color-input-wrap">
              <input type="color" v-model="config.primaryHover" class="color-picker" />
              <input type="text" v-model="config.primaryHover" class="form-control color-text" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Cor Clara</label>
            <div class="color-input-wrap">
              <input type="color" v-model="config.primaryLight" class="color-picker" />
              <input type="text" v-model="config.primaryLight" class="form-control color-text" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Fundo Sidebar</label>
            <div class="color-input-wrap">
              <input type="color" v-model="config.sidebarBg" class="color-picker" />
              <input type="text" v-model="config.sidebarBg" class="form-control color-text" />
            </div>
          </div>
        </div>

        <!-- Sidebar Preview -->
        <div class="preview-box">
          <div class="preview-label">Pré-visualização da Sidebar</div>
          <div class="sp-box" :style="{ background: config.sidebarBg }">
            <div class="sp-brand">
              <div class="sp-logo" :style="{ background: `linear-gradient(135deg, ${config.primaryColor}, ${config.primaryHover})` }">
                <img v-if="logoPreviewUrl" :src="logoPreviewUrl" alt="Logo" class="sp-logo-img" />
                <span v-else>{{ (config.brandName || 'B').charAt(0) }}</span>
              </div>
              <div class="sp-brand-text">
                <span class="sp-name">{{ config.brandName || 'Studio' }}</span>
                <span class="sp-tag">{{ config.brandTagline || 'Gestão' }}</span>
              </div>
            </div>
            <div class="sp-items">
              <div class="sp-item sp-active" :style="{ background: sidebarActiveBg(config.primaryColor), color: config.primaryColor }">
                <span class="sp-dot" :style="{ background: config.primaryColor }"></span>
                Dashboard
              </div>
              <div class="sp-item">Agendamento</div>
              <div class="sp-item">PDV (Caixa)</div>
              <div class="sp-item">Configurações</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions-bar">
      <button class="btn btn-reset" @click="resetConfig">
        <RotateCcw size="16" /> Restaurar Padrão
      </button>
      <button class="btn btn-primary btn-save" @click="saveConfig" :class="{ 'is-saved': saved }">
        <component :is="saved ? CheckCircle : Save" size="16" />
        {{ saved ? 'Salvo com sucesso!' : 'Salvar Configurações' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.config-container {
  display: flex; flex-direction: column; gap: 24px;
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Banner */
.config-banner {
  background: var(--gradient-dark);
  border-radius: var(--radius-lg);
  padding: 28px 32px;
  border: 1px solid rgba(255,255,255,0.06);
}
.banner-inner { display: flex; align-items: center; gap: 1.25rem; }
.banner-icon {
  width: 54px; height: 54px; border-radius: var(--radius-md); flex-shrink: 0;
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  display: flex; align-items: center; justify-content: center; color: white;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
}
.config-banner h1 { color: white; font-size: 1.45rem; margin-bottom: 5px; }
.config-banner p  { color: #94a3b8; font-size: 0.875rem; }

/* Grid */
.config-grid {
  display: grid; gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
}
.config-card { display: flex; flex-direction: column; }

/* Section label */
.section-label {
  font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px;
  color: var(--text-muted); font-weight: 700; margin-bottom: 10px;
}

/* Preview box */
.preview-box {
  border: 1px dashed var(--border-color); border-radius: var(--radius-md);
  padding: 16px; background: var(--bg-color); margin-top: 8px;
}
.preview-label {
  font-size: 0.68rem; text-transform: uppercase; letter-spacing: 1px;
  color: var(--text-muted); font-weight: 700; margin-bottom: 12px;
}

/* Brand Preview */
.brand-preview-row { display: flex; align-items: center; gap: 12px; }
.brand-preview-logo {
  width: 44px; height: 44px; border-radius: var(--radius-sm); flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  color: white; font-weight: 800; font-size: 1.1rem; overflow: hidden;
}
.logo-img-preview { width: 100%; height: 100%; object-fit: cover; }
.brand-preview-text { display: flex; flex-direction: column; }
.brand-preview-name { font-size: 1rem; font-weight: 800; color: var(--text-main); line-height: 1.2; }
.brand-preview-tagline {
  font-size: 0.62rem; color: var(--text-muted);
  text-transform: uppercase; letter-spacing: 0.8px; margin-top: 2px;
}

/* Palettes */
.palettes-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 8px; margin-bottom: 20px;
}
.palette-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px;
  border: 1.5px solid var(--border-color); border-radius: var(--radius-sm);
  background: var(--surface); cursor: pointer;
  font-size: 0.75rem; font-weight: 600; color: var(--text-main);
  transition: all 0.2s; text-align: left; position: relative;
}
.palette-btn:hover { border-color: #cbd5e1; transform: translateY(-1px); box-shadow: var(--shadow-sm); }
.palette-btn.active { border-color: var(--primary); background: var(--primary-light); color: var(--primary); }
.palette-dot { width: 18px; height: 18px; border-radius: 50%; flex-shrink: 0; box-shadow: 0 2px 4px rgba(0,0,0,0.15); }
.palette-name { flex: 1; }
.palette-check { font-weight: 800; }

.divider-or {
  font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px;
  color: var(--text-muted); font-weight: 700; margin-bottom: 16px;
  display: flex; align-items: center; gap: 10px;
}
.divider-or::before, .divider-or::after {
  content: ''; flex: 1; height: 1px; background: var(--border-color);
}

/* Color Fields */
.color-fields {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 12px; margin-bottom: 20px;
}
.color-input-wrap { display: flex; align-items: center; gap: 8px; }
.color-picker {
  width: 44px; height: 44px; border: 2px solid var(--border-color);
  border-radius: var(--radius-sm); cursor: pointer; padding: 2px;
  background: transparent; flex-shrink: 0;
}
.color-text { flex: 1; font-family: monospace; font-size: 0.85rem; }

/* Sidebar Preview */
.sp-box { border-radius: var(--radius-sm); padding: 16px; }
.sp-brand {
  display: flex; align-items: center; gap: 10px;
  padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.07); margin-bottom: 12px;
}
.sp-logo {
  width: 34px; height: 34px; border-radius: 7px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  color: white; font-weight: 800; font-size: 0.9rem; overflow: hidden;
}
.sp-logo-img { width: 100%; height: 100%; object-fit: cover; }
.sp-brand-text { display: flex; flex-direction: column; }
.sp-name { font-size: 0.85rem; font-weight: 800; color: white; line-height: 1.1; }
.sp-tag { font-size: 0.55rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.8px; margin-top: 2px; }
.sp-items { display: flex; flex-direction: column; gap: 4px; }
.sp-item {
  padding: 8px 10px; border-radius: 6px;
  font-size: 0.78rem; font-weight: 500; color: #94a3b8;
  display: flex; align-items: center; gap: 8px;
}
.sp-active { font-weight: 700; }
.sp-dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }

/* Field hint */
.field-hint { font-size: 0.72rem; color: var(--text-muted); margin-top: 6px; line-height: 1.4; }

/* Actions */
.actions-bar {
  display: flex; justify-content: flex-end; gap: 12px;
  padding: 20px; background: var(--surface);
  border-radius: var(--radius-lg); border: 1px solid var(--border-color);
}
.btn-reset {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 0.85rem 1.5rem; border-radius: var(--radius-md);
  background: var(--bg-color); border: 1.5px solid var(--border-color);
  color: var(--text-muted); font-size: 0.875rem; font-weight: 600;
  cursor: pointer; transition: all 0.2s;
}
.btn-reset:hover { border-color: #94a3b8; color: var(--text-main); }
.btn-save { min-width: 200px; }
.btn-save.is-saved { background: linear-gradient(135deg, #10b981, #059669); }

@media (max-width: 900px) {
  .config-grid { grid-template-columns: 1fr; }
  .palettes-grid { grid-template-columns: repeat(2, 1fr); }
  .color-fields { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .actions-bar { flex-direction: column; }
  .btn-save, .btn-reset { width: 100%; justify-content: center; }
  .banner-inner { flex-direction: column; text-align: center; }
}
</style>
