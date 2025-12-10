<script setup>
  import { RouterLink, useRouter } from "vue-router";
  import api from "../api/client"
  import { ref } from "vue"

  const username = ref("");
  const password = ref("");
  const router = useRouter();


  const login = async  () => {
    try {
    const res = await api.post("/auth/login", {
      username: username.value,
      password: password.value
    });

    console.log("Api response:", res.data);

    router.push("/LoginShow");
  } catch (error) {
    console.error("Login failed:", error);
    alert("Login failed.");
  }
}
</script>

<template>
  <div class="text-center  bg-gray-950 pt-5 pb-5 mt-20 ml-150 mr-150 rounded-xl shadow-lg">
    <h1 class="text-5xl font-bold text-white ">Login</h1>
    <div class="font-semiboldbold text-lg space-y-8 pt-5">
      <div class="flex justify-center">
        <input v-model="username" type="username" placeholder="Enter you username" class="bg-white border rounded-sm w-60 p-1">
      </div>
      <div class="flex justify-center">
        <input v-model="password" type="password" placeholder="Enter you password" class="bg-white border rounded-sm w-60 p-1">
      </div>
    </div> 
      <button @click="login" class="bg-green-950 hover:bg-green-800 text-white p-2 text-lg rounded-lg mt-5 mb-3">Login</button>
    <p class="text-white space">If you don't have ID</p>
    <RouterLink to="/register">
      <button class="bg-blue-950 text-white p-2 text-lg rounded-lg mt-5 mb-3">Register</button>
    </RouterLink>
  </div> 
</template>
