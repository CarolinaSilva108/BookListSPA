import { createRouter, createWebHashHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import ListaLibros from '../views/ListaLibros.vue'
import DetalleLibro from '../views/DetalleLibro.vue'

const rutas = [
  {
    path: '/',
    name: 'inicio',
    component: InicioView
  },
  {
    path: '/libros',
    name: 'libros',
    component: ListaLibros
  },
  {
    path: '/libros/:id',
    name: 'detalle',
    component: DetalleLibro,
    props: true
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: rutas
})

export default router
