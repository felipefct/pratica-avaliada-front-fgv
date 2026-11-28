<template>
  <div class="container">
    <nav class="menu">
      <router-link to="/">Home</router-link>
      <router-link to="/produtos">Produtos</router-link>
      <router-link to="/sobre">Sobre</router-link>
      <router-link to="/exercicios">Exercícios 2, 3 e 4</router-link>
    </nav>

    <main class="conteudo">
      <router-view />
    </main>
  </div>
</template>

<style>
body {
  font-family: sans-serif;
  margin: 0;
  background-color: #f4f4f9;
  color: #333;
}
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
.menu {
  display: flex;
  gap: 15px;
  background: #2c3e50;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}
.menu a {
  color: #ecf0f1;
  text-decoration: none;
  font-weight: bold;
  padding: 6px 12px;
  border-radius: 4px;
}
.menu a.router-link-active {
  background-color: #42b883;
  color: #fff;
}
.conteudo {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
</style>