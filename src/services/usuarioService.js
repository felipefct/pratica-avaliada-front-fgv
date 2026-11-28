import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000'
})

export default {
  listar() {
    return api.get('/usuarios')
  },
  adicionar(usuario) {
    return api.post('/usuarios', usuario)
  }
}