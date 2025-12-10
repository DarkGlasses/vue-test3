<script setup>
import { ref, onMounted } from "vue";

const user = ref(null);

onMounted(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    user.value = JSON.parse(storedUser);
  }
});
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white space-y-5">
    
    <h1 class="text-4xl font-bold">Welcome 🎉</h1>

    <div class="bg-gray-800 p-6 rounded-xl shadow-lg w-80 text-center">
      <p class="text-lg font-semibold mb-2">
        Register Success!
      </p>

      <div v-if="user">
        <p><strong>Username:</strong> {{ user.username }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
      </div>

      <div v-else>
        <p>Loading user info...</p>
      </div>
    </div>

    <router-link to="/" class="underline text-blue-400 hover:text-blue-300">
      Back to Login
    </router-link>
  </div>
</template>
