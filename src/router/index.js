import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import PDV from '../views/PDV.vue'
import Vendas from '../views/Vendas.vue'
import Comissoes from '../views/Comissoes.vue'
import Admin from '../views/Admin.vue'
import Cliente from '../views/Cliente.vue'
import Barbeiro from '../views/Barbeiro.vue'
import Recepcionista from '../views/Recepcionista.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login, meta: { title: 'Acesso - BarberStyle' } },
  { path: '/admin', component: Admin, meta: { title: 'Gestão - Admin' } },
  { path: '/recepcao', component: Recepcionista, meta: { title: 'Recepção' } },
  { path: '/barbeiro', component: Barbeiro, meta: { title: 'Painel do Barbeiro' } },
  { path: '/cliente', component: Cliente, meta: { title: 'Agendamento' } },
  { path: '/dashboard', component: Dashboard, meta: { title: 'Dashboard' } },
  { path: '/pdv', component: PDV, meta: { title: 'PDV - Frente de Caixa' } },
  { path: '/vendas', component: Vendas, meta: { title: 'Histórico de Vendas' } },
  { path: '/comissoes', component: Comissoes, meta: { title: 'Minhas Comissões' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
