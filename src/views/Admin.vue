<script setup>
import { ref } from 'vue'
import { Plus, Handshake, Scissors, Trash2 } from 'lucide-vue-next'

const partners = ref([
  { id: 1, name: 'João Silva', photo: 'https://i.pravatar.cc/150?u=joao' },
  { id: 2, name: 'Marcos Paulo', photo: 'https://i.pravatar.cc/150?u=marcos' }
])

const services = ref([
  { id: 1, name: 'Corte Degradê', price: 45.0, photo: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=150&q=80' },
  { id: 2, name: 'Barba Terapia', price: 35.0, photo: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=150&q=80' }
])

const newPartner = ref({ name: '', photo: '' })
const newService = ref({ name: '', price: '', photo: '' })

const addPartner = () => {
  if (newPartner.value.name) {
    partners.value.push({
      id: Date.now(),
      name: newPartner.value.name,
      photo: newPartner.value.photo || `https://i.pravatar.cc/150?u=${Date.now()}`
    })
    newPartner.value = { name: '', photo: '' }
  }
}

const removePartner = (id) => {
  partners.value = partners.value.filter(p => p.id !== id)
}

const addService = () => {
  if (newService.value.name && newService.value.price) {
    services.value.push({
      id: Date.now(),
      name: newService.value.name,
      price: parseFloat(newService.value.price),
      photo: newService.value.photo || 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=150&q=80'
    })
    newService.value = { name: '', price: '', photo: '' }
  }
}

const removeService = (id) => {
  services.value = services.value.filter(s => s.id !== id)
}
</script>

<template>
  <div class="admin-dashboard container-fluid">
    <div class="grid-responsive">
      <!-- Gerenciar Parceiros -->
      <div class="card flex flex-col h-full">
        <div class="card-header">
          <Handshake size="20" />
          <h2>Gerenciar Parceiros</h2>
        </div>

        <form @submit.prevent="addPartner" class="add-form">
          <div class="form-group">
            <input v-model="newPartner.name" type="text" class="form-control" placeholder="Nome do Parceiro" required />
          </div>
          <div class="form-group">
            <input v-model="newPartner.photo" type="url" class="form-control" placeholder="URL da Foto (opcional)" />
          </div>
          <button type="submit" class="btn btn-primary w-full">
            <Plus size="16" /> Adicionar Parceiro
          </button>
        </form>

        <div class="list-container">
          <div v-for="partner in partners" :key="partner.id" class="list-item">
            <img :src="partner.photo" :alt="partner.name" class="avatar-img" />
            <div class="item-info">
              <strong class="font-semibold">{{ partner.name }}</strong>
              <span class="partner-role">Parceiro</span>
            </div>
            <button @click="removePartner(partner.id)" class="btn-icon btn-danger-icon" aria-label="Remover">
              <Trash2 size="16" />
            </button>
          </div>
        </div>
      </div>

      <!-- Gerenciar Serviços -->
      <div class="card flex flex-col h-full">
        <div class="card-header">
          <Scissors size="20" />
          <h2>Gerenciar Serviços</h2>
        </div>

        <form @submit.prevent="addService" class="add-form">
          <div class="form-group">
            <input v-model="newService.name" type="text" class="form-control" placeholder="Nome do Serviço" required />
          </div>
          <div class="form-group">
            <input v-model="newService.price" type="number" step="0.01" class="form-control" placeholder="Preço (R$)" required />
          </div>
          <div class="form-group">
            <input v-model="newService.photo" type="url" class="form-control" placeholder="URL da Foto (opcional)" />
          </div>
          <button type="submit" class="btn btn-primary w-full">
            <Plus size="16" /> Adicionar Serviço
          </button>
        </form>

        <div class="list-container">
          <div v-for="service in services" :key="service.id" class="list-item">
            <img :src="service.photo" :alt="service.name" class="service-img" />
            <div class="item-info">
              <strong class="font-semibold">{{ service.name }}</strong>
              <span class="price">R$ {{ service.price.toFixed(2) }}</span>
            </div>
            <button @click="removeService(service.id)" class="btn-icon btn-danger-icon" aria-label="Remover">
              <Trash2 size="16" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container-fluid { width: 100%; max-width: 100%; margin: 0 auto; }
.h-full { height: 100%; }
.flex { display: flex; }
.flex-col { flex-direction: column; }
.w-full { width: 100%; justify-content: center; }

.grid-responsive {
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
}

.add-form {
  background: var(--bg-color);
  padding: 1.25rem;
  border-radius: var(--radius-md);
  margin-bottom: 1.5rem;
  border: 1px dashed var(--border-color);
}

.list-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
  flex: 1;
}

.list-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background: var(--surface);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.list-item:hover {
  border-color: var(--primary-light);
  box-shadow: var(--shadow-sm);
}

.service-img {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-sm);
  object-fit: cover;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.price {
  color: var(--primary);
  font-weight: 700;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
.partner-role {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 0.2rem;
}

@media (max-width: 768px) {
  .grid-responsive { grid-template-columns: 1fr; }
  .list-container { grid-template-columns: 1fr; }
}
</style>
