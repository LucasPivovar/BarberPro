<script setup>
import { ref, computed } from 'vue'
import { Search, ShoppingCart, Trash2, Plus, Minus, X } from 'lucide-vue-next'

// Mock products aligned with BarberShop
const products = ref([
  { id: 1, name: 'Pomada Modeladora Efeito Matte', stock: 24, price: 45.0, category: 'Cabelo', photo: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=300&q=80' },
  { id: 2, name: 'Óleo para Barba Wood & Spice', stock: 18, price: 38.0, category: 'Barba', photo: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&q=80' },
  { id: 3, name: 'Balm Hidratante Clássico', stock: 15, price: 35.0, category: 'Barba', photo: 'https://images.unsplash.com/photo-1620331317312-74b88bf40907?w=300&q=80' },
  { id: 4, name: 'Shampoo Anticaspa & Fortificante', stock: 30, price: 49.0, category: 'Cabelo', photo: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=300&q=80' },
  { id: 5, name: 'Cera Modeladora Efeito Brilho', stock: 20, price: 42.0, category: 'Cabelo', photo: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=300&q=80' },
  { id: 6, name: 'Pente de Madeira Sândalo', stock: 40, price: 22.0, category: 'Acessórios', photo: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=300&q=80' },
  { id: 7, name: 'Navalhete Inox Clássico', stock: 10, price: 65.0, category: 'Acessórios', photo: 'https://images.unsplash.com/photo-1620331317312-74b88bf40907?w=300&q=80' },
  { id: 8, name: 'Kit Completo Barba de Respeito', stock: 8, price: 85.0, category: 'Kits', photo: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=300&q=80' }
])

const searchQuery = ref('')
const cart = ref([])
const selectedPayment = ref('Cartão')
const isCartDrawerOpen = ref(false)

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  return products.value.filter(p => 
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const addToCart = (product) => {
  const existingItem = cart.value.find(item => item.product.id === product.id)
  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity++
    } else {
      alert('Quantidade máxima em estoque atingida!')
    }
  } else {
    cart.value.push({ product, quantity: 1 })
  }
}

const updateQuantity = (item, change) => {
  const newQty = item.quantity + change
  if (newQty <= 0) {
    removeFromCart(item)
  } else if (newQty <= item.product.stock) {
    item.quantity = newQty
  } else {
    alert('Quantidade máxima em estoque atingida!')
  }
}

const removeFromCart = (item) => {
  cart.value = cart.value.filter(i => i.product.id !== item.product.id)
}

const subtotal = computed(() => {
  return cart.value.reduce((acc, item) => acc + (item.product.price * item.quantity), 0)
})

const totalItemsInCart = computed(() => {
  return cart.value.reduce((acc, item) => acc + item.quantity, 0)
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val)
}

const checkout = () => {
  if (cart.value.length === 0) {
    alert('Adicione produtos ao carrinho antes de finalizar!')
    return
  }
  alert(`Venda registrada no Caixa com sucesso via ${selectedPayment.value}! Total: ${formatCurrency(subtotal.value)}`)
  
  // Deduct stock simulation
  cart.value.forEach(item => {
    const prod = products.value.find(p => p.id === item.product.id)
    if (prod) prod.stock -= item.quantity
  })
  
  cart.value = []
  isCartDrawerOpen.value = false
}
</script>

<template>
  <div class="pdv-layout">
    <!-- Left: Products Grid -->
    <div class="products-section">
      <div class="search-bar">
        <Search size="18" class="search-icon" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Buscar cosmético capilar ou acessório..." 
        />
      </div>

      <div class="products-grid">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="product-card"
          @click="addToCart(product)"
        >
          <div class="product-image-wrapper">
            <img :src="product.photo" class="pdv-photo" :alt="product.name" />
            <span class="category-badge">{{ product.category }}</span>
          </div>
          <div class="product-info mt-2">
            <h4 class="product-name">{{ product.name }}</h4>
            <p class="product-stock text-muted text-sm">Estoque: {{ product.stock }} un</p>
            <div class="flex-between items-center mt-2">
              <p class="product-price">{{ formatCurrency(product.price) }}</p>
              <button class="btn-add-quick">
                <Plus size="14" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Desktop: Checkout Sidebar (Hidden on mobile) -->
    <div class="cart-section desktop-cart">
      <div class="client-header">
        <div class="client-avatar">👤</div>
        <div class="client-info">
          <h4>Venda Balcão</h4>
          <p>Cliente Avulso / Não identificado</p>
        </div>
      </div>

      <!-- Cart Items -->
      <div class="cart-items">
        <div v-if="cart.length === 0" class="empty-cart">
          <ShoppingCart size="42" class="empty-icon" />
          <p>Carrinho de Compras</p>
          <span>Selecione produtos ao lado para iniciar a venda.</span>
        </div>
        
        <div v-else class="cart-list">
          <div v-for="item in cart" :key="item.product.id" class="cart-item">
            <div class="item-details">
              <h4>{{ item.product.name }}</h4>
              <p class="text-xs text-muted">{{ formatCurrency(item.product.price) }} un</p>
              <p class="font-bold text-main mt-1">{{ formatCurrency(item.product.price * item.quantity) }}</p>
            </div>
            <div class="item-controls flex items-center">
              <button @click.stop="updateQuantity(item, -1)" class="control-btn">
                <Minus size="12" />
              </button>
              <span class="qty">{{ item.quantity }}</span>
              <button @click.stop="updateQuantity(item, 1)" class="control-btn">
                <Plus size="12" />
              </button>
              <button @click.stop="removeFromCart(item)" class="delete-btn">
                <Trash2 size="14" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Cart Totals & Payment -->
      <div class="cart-totals">
        <div class="payment-methods">
          <p class="payment-title">Forma de Pagamento</p>
          <div class="payment-grid">
            <button 
              :class="['pay-btn', { active: selectedPayment === 'Cartão' }]"
              @click="selectedPayment = 'Cartão'"
            >
              💳 Cartão
            </button>
            <button 
              :class="['pay-btn', { active: selectedPayment === 'Dinheiro' }]"
              @click="selectedPayment = 'Dinheiro'"
            >
              💵 Dinheiro
            </button>
            <button 
              :class="['pay-btn', { active: selectedPayment === 'PIX' }]"
              @click="selectedPayment = 'PIX'"
            >
              📱 PIX
            </button>
          </div>
        </div>

        <div class="totals-row">
          <span>Subtotal</span>
          <span>{{ formatCurrency(subtotal) }}</span>
        </div>
        <div class="totals-row total">
          <span>Total a Pagar</span>
          <span class="text-orange">{{ formatCurrency(subtotal) }}</span>
        </div>

        <button class="checkout-btn" @click="checkout" :disabled="cart.length === 0">
          Registrar Venda
        </button>
      </div>
    </div>

    <!-- Floating Action Button for Mobile Cart -->
    <button class="fab-cart-btn" @click="isCartDrawerOpen = true" v-if="totalItemsInCart > 0">
      <ShoppingCart size="24" />
      <span class="fab-badge">{{ totalItemsInCart }}</span>
    </button>

    <!-- Mobile Drawer Overlay & Content -->
    <transition name="drawer">
      <div class="cart-drawer-overlay" v-if="isCartDrawerOpen" @click.self="isCartDrawerOpen = false">
        <div class="cart-drawer-content">
          <div class="drawer-header flex-between">
            <div class="flex items-center gap-2">
              <ShoppingCart size="20" class="text-primary" />
              <h3 class="font-bold text-lg">Meu Carrinho ({{ totalItemsInCart }})</h3>
            </div>
            <button class="btn-icon" @click="isCartDrawerOpen = false">
              <X size="20" />
            </button>
          </div>

          <div class="drawer-body">
            <div class="cart-list">
              <div v-for="item in cart" :key="item.product.id" class="cart-item">
                <div class="item-details">
                  <h4>{{ item.product.name }}</h4>
                  <p class="text-xs text-muted">{{ formatCurrency(item.product.price) }} x {{ item.quantity }}</p>
                  <p class="font-bold text-main mt-1">{{ formatCurrency(item.product.price * item.quantity) }}</p>
                </div>
                <div class="item-controls flex items-center gap-2">
                  <button @click.stop="updateQuantity(item, -1)" class="control-btn">
                    <Minus size="12" />
                  </button>
                  <span class="qty">{{ item.quantity }}</span>
                  <button @click.stop="updateQuantity(item, 1)" class="control-btn">
                    <Plus size="12" />
                  </button>
                  <button @click.stop="removeFromCart(item)" class="delete-btn">
                    <Trash2 size="14" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="drawer-footer">
            <div class="payment-methods">
              <p class="payment-title">Forma de Pagamento</p>
              <div class="payment-grid">
                <button 
                  :class="['pay-btn', { active: selectedPayment === 'Cartão' }]"
                  @click="selectedPayment = 'Cartão'"
                >
                  💳 Cartão
                </button>
                <button 
                  :class="['pay-btn', { active: selectedPayment === 'Dinheiro' }]"
                  @click="selectedPayment = 'Dinheiro'"
                >
                  💵 Dinheiro
                </button>
                <button 
                  :class="['pay-btn', { active: selectedPayment === 'PIX' }]"
                  @click="selectedPayment = 'PIX'"
                >
                  📱 PIX
                </button>
              </div>
            </div>

            <div class="totals-row total">
              <span>Total a Pagar</span>
              <span class="text-orange text-xl font-bold">{{ formatCurrency(subtotal) }}</span>
            </div>

            <button class="checkout-btn mt-4" @click="checkout" :disabled="cart.length === 0">
              Finalizar e Cobrar
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.pdv-layout {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
  height: calc(100vh - 120px);
  overflow: hidden;
  position: relative;
}

.products-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
  padding-right: 8px;
}

.search-bar {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 16px;
  color: var(--text-muted);
}

.search-bar input {
  width: 100%;
  padding: 14px 14px 14px 44px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background-color: white;
  font-size: 14px;
  outline: none;
  transition: var(--transition-smooth);
}
.search-bar input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px var(--primary-light);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.product-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 16px;
  cursor: pointer;
  transition: var(--transition-smooth);
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  border-color: var(--primary);
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}

.product-image-wrapper {
  width: 100%;
  aspect-ratio: 4/3;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  overflow: hidden;
  position: relative;
}
.pdv-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.product-card:hover .pdv-photo {
  transform: scale(1.06);
}
.category-badge {
  position: absolute;
  top: 8px; left: 8px;
  background: rgba(15, 23, 42, 0.75);
  backdrop-filter: blur(4px);
  color: white;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-name {
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 4px;
  min-height: 38px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--text-main);
  line-height: 1.3;
}

.product-stock {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.product-price {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--primary);
}

.btn-add-quick {
  background: var(--primary-light);
  color: var(--primary);
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-smooth);
}
.product-card:hover .btn-add-quick {
  background: var(--primary);
  color: white;
  transform: scale(1.1);
}

/* Cart Section Desktop */
.cart-section {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  box-shadow: var(--shadow-sm);
}

.client-header {
  padding: 1.25rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #fafafa;
}

.client-avatar {
  background: var(--primary-light);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.client-info h4 {
  font-size: 14px;
  font-weight: 700;
}

.client-info p {
  font-size: 12px;
  color: var(--text-muted);
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 1.25rem;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
  text-align: center;
  padding: 1.5rem;
}

.empty-icon {
  margin-bottom: 16px;
  opacity: 0.3;
  color: var(--text-muted);
}

.empty-cart p {
  font-weight: 700;
  font-size: 1rem;
  margin-bottom: 4px;
  color: var(--text-main);
}

.empty-cart span {
  font-size: 12px;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px dashed var(--border-color);
}

.item-details h4 {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 2px;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-main);
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.control-btn {
  background: #f1f5f9;
  border: none;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}
.control-btn:hover { background: #cbd5e1; }

.qty {
  font-size: 12px;
  font-weight: 700;
  min-width: 14px;
  text-align: center;
}

.delete-btn {
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 4px;
  transition: transform 0.2s;
}
.delete-btn:hover { transform: scale(1.1); }

.cart-totals {
  padding: 1.25rem;
  border-top: 1px solid var(--border-color);
  background-color: #fafafa;
}

.payment-methods {
  margin-bottom: 16px;
}

.payment-title {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.payment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.pay-btn {
  background: white;
  border: 1px solid var(--border-color);
  padding: 8px 4px;
  border-radius: var(--radius-md);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.pay-btn.active {
  border-color: var(--primary);
  background-color: var(--primary-light);
  color: var(--primary);
  box-shadow: 0 2px 6px rgba(249, 115, 22, 0.1);
}

.totals-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 6px;
  color: var(--text-muted);
}

.totals-row.total {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-main);
  border-top: 1px dashed var(--border-color);
  padding-top: 10px;
  margin-top: 10px;
  margin-bottom: 16px;
}

.text-orange {
  color: var(--primary);
}

.checkout-btn {
  width: 100%;
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: 12px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: var(--transition-smooth);
  box-shadow: 0 4px 10px rgba(249, 115, 22, 0.2);
}

.checkout-btn:hover:not(:disabled) {
  filter: brightness(1.05);
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(249, 115, 22, 0.3);
}

.checkout-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Floating Action Button (FAB) Mobile */
.fab-cart-btn {
  display: none;
  position: fixed;
  bottom: 80px; /* Above the mobile nav */
  right: 16px;
  background: var(--gradient-primary);
  color: white;
  border: none;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(249, 115, 22, 0.4);
  z-index: 99;
}
.fab-badge {
  position: absolute;
  top: -2px; right: -2px;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  font-size: 0.7rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
}

/* Mobile Cart Drawer Overlay */
.cart-drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}

.cart-drawer-content {
  width: 100%;
  background: white;
  border-top-left-radius: var(--radius-xl);
  border-top-right-radius: var(--radius-xl);
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 -10px 30px rgba(0,0,0,0.15);
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.drawer-header {
  padding: 1.25rem;
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.drawer-body {
  padding: 1.25rem;
  overflow-y: auto;
  flex: 1;
}

.drawer-footer {
  padding: 1.25rem;
  border-top: 1px solid var(--border-color);
  background-color: #fafafa;
  flex-shrink: 0;
}

/* Transitions for Drawer */
.drawer-enter-active, .drawer-leave-active {
  transition: opacity 0.3s ease;
}
.drawer-enter-active .cart-drawer-content,
.drawer-leave-active .cart-drawer-content {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.drawer-enter-from { opacity: 0; }
.drawer-enter-from .cart-drawer-content { transform: translateY(100%); }
.drawer-leave-to { opacity: 0; }
.drawer-leave-to .cart-drawer-content { transform: translateY(100%); }

@media (max-width: 768px) {
  .pdv-layout { grid-template-columns: 1fr; height: calc(100vh - 156px); }
  .desktop-cart { display: none; }
  .fab-cart-btn { display: flex; }
  .products-section { padding-right: 0; padding-bottom: 64px; }
}
</style>
