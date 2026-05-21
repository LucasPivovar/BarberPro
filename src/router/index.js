import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import PDV from '../views/PDV.vue'
import Comissoes from '../views/Comissoes.vue'
import Admin from '../views/Admin.vue'
import Cliente from '../views/Cliente.vue'
import Barbeiro from '../views/Barbeiro.vue'
import Recepcionista from '../views/Recepcionista.vue'
import Configuracoes from '../views/Configuracoes.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login, meta: { title: 'Acesso' } },
  { path: '/admin', component: Admin, meta: { title: 'Parceiros & Serviços' } },
  { path: '/recepcao', component: Recepcionista, meta: { title: 'Recepção' } },
  { path: '/barbeiro', component: Barbeiro, meta: { title: 'Painel do Parceiro' } },
  { path: '/cliente', component: Cliente, meta: { title: 'Agendamento' } },
  { path: '/dashboard', component: Dashboard, meta: { title: 'Dashboard' } },
  { path: '/pdv', component: PDV, meta: { title: 'PDV - Frente de Caixa' } },
  { path: '/vendas', redirect: '/dashboard' },
  { path: '/comissoes', component: Comissoes, meta: { title: 'Minhas Comissões' } },
  { path: '/configuracoes', component: Configuracoes, meta: { title: 'Configurações' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
