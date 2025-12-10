import { defineStore } from "pinia";
import api from "../api/client";  // ← axios.create ของคุณ

export const useUserStore = defineStore("userStore", {
  state: () => ({
    user: null,
    token: null,
  }),

  actions: {
    async register(username, password) {
      try {
        const res = await api.post("/auth/register", {
          username,
          password
        });

        console.log("REGISTER RESULT:", res.data);

        return res.data;
      } catch (err) {
        console.error("REGISTER API ERROR:", err.response?.data || err);
        throw err;
      }
    },

    async login(username, password) {
      const res = await api.post("/auth/login", {
        username,
        password
      });

      this.token = res.data.token;
      return res.data;
    }
  }
});