import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProdutosView from '../views/ProdutosView.vue'
import ProdutoDetalheView from '../views/ProdutoDetalheView.vue'
import SobreView from '../views/SobreView.vue'
import ExerciciosView from '../views/ExerciciosView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/produtos', name: 'produtos', component: ProdutosView },
  {
    path: '/produtos/:id',
    name: 'produto-detalhe',
    component: ProdutoDetalheView,
    beforeEnter: (to, from, next) => {
      const id = Number(to.params.id)
      if (!isNaN(id) && id >= 1 && id <= 10) {
        next()
      } else {
        alert('ID inválido! O produto deve ter ID entre 1 e 10.')
        next('/produtos')
      }
    }
  },
  { path: '/sobre', name: 'sobre', component: SobreView },
  { path: '/exercicios', name: 'exercicios', component: ExerciciosView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router