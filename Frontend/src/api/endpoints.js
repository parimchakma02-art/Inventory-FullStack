import { axiosInstant } from "./axiosInstant";

export const authApi = {
    register: async (payload) => {
        const res = await axiosInstant.post("v1/auth/register", payload);
        return res;
    },

    login: async (payload) => await axiosInstant.post("v1/auth/login", payload),
    me: async () => await axiosInstant.get("v1/auth/me", )
}
