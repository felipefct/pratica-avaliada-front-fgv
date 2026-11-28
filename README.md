Fundação Getulio Vargas (FGV)

Disciplina: Desenvolvimento Web Frontend

Avaliação: PA2 – Prática Avaliada (Semana 7)

Aluno: Felipe Faria de Carvalho Tavares

📋 Resumo do Projeto

Este repositório contém a resolução completa da Prática Avaliada – Semana 7, desenvolvida utilizando Vue 3 com Vite. O projeto reúne, em uma única aplicação modular, os quatro pilares abordados na disciplina:

Roteamento com Vue Router (/, /produtos, /produtos/:id, /sobre):

Implementação de navegação declarativa com <router-link> (com destaque automático da rota ativa) e navegação programática via useRouter().

Configuração de rota dinâmica para detalhes de produtos e guarda de rota (beforeEnter) validando IDs permitidos apenas entre 1 e 10.

Consumo de APIs com Axios e JSON Server:

Criação de camada de serviço isolada (usuarioService.js) utilizando Axios.

Componente CRUD (UsuariosCrud.vue) para listagem e cadastro de usuários integrados a uma API REST simulada com json-server, incluindo tratamento de erros e indicadores de carregamento (loading).

Gerenciamento de Estado Global com Pinia:

Implementação da store contadorStore.js com estado reativo, getters (valorDobrado e parOuImpar) e actions (incrementar, decrementar, resetar).

Compartilhamento de estado em tempo real entre dois componentes distintos (ContadorA.vue e ContadorB.vue) com persistência automática no localStorage.

Testes Unitários e de Componentes com Vitest:

Desenvolvimento de funções utilitárias (somar e validarEmail) e do componente CalculadoraEmail.vue.

Cobertura de testes automatizados unitários (funcoes.spec.js) e de montagem/interação de componente (CalculadoraEmail.spec.js) com Vitest e Vue Test Utils.