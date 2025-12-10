<template>
  <nav class="bg-gray-950 text-white px-6 font-bold pl-20 py-4 text-lg">
    <ul class="flex items-center gap-5">
      <li>
        <router-link 
          to="/" 
          class="hover:text-gray-300 transition"
        >
          Home
        </router-link>
      </li>
      |
      <li>
        <router-link 
          to="/login" 
          class="hover:text-gray-300 transition"
        >
          Login
        </router-link>
      </li>
      |
      <li>
        <router-link 
          to="/register" 
          class="hover:text-gray-300 transition"
        >
          Register
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'NavBarComponents'
}
</script>
