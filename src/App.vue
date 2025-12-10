<template>
  <div id="app">
    <NavBarComponents/>
    <router-view/>
  </div>
</template>

<script>
  import NavBarComponents from './components/NavBarComponents.vue';

  export default {
    name: 'App',
    components: {
      NavBarComponents,
    }
  }
</script>