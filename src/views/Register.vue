<script setup>
import { ref } from "vue";
import { useUserStore } from "../stores/userStore"; 
import { useRouter } from "vue-router";

const router = useRouter();
const userStore = useUserStore();

const username = ref("");
const password = ref("");

const goRegister = async () => {
  console.log("Sending data:", username.value, password.value);

  try {
    await userStore.register(username.value, password.value);
    router.push("/registershow");
  } catch (err) {
    console.error("Register failed:", err);
  }
};
</script>


<template>
  <div class="text-center bg-gray-950 pt-5 pb-5 mt-20 ml-150 mr-150 rounded-xl shadow-lg">
    <h1 class="text-5xl font-bold text-white">Register</h1>

    <div class="font-semibold text-lg space-y-8 pt-5">
      <div class="flex justify-center">
        <input v-model="username" type="text"
               placeholder="Enter your username"
               class="bg-white border rounded-sm w-60 p-1" />
      </div>

      <div class="flex justify-center">
        <input v-model="password" type="password"
               placeholder="Enter your password"
               class="bg-white border rounded-sm w-60 p-1" />
      </div>
    </div>

    <button @click="goRegister"
        class="bg-blue-950 hover:bg-blue-800 text-white p-2 text-lg rounded-lg mt-5 mb-3">
  Register
</button>

  </div>
</template>
