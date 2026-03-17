import { api } from "./api";

export const loginService = async (data) => {
    const response = await api.post("/auth/login",data)
    if(response.status === 200){
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.status;
}

export const logoutService = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

export const getCurrentUser = () => {
    const userStr = localStorage.getItem("user");
    if (!userStr || userStr === "undefined") return null;
    try {
        return JSON.parse(userStr);
    } catch {
        return null;
    }
}

export const getToken = () =>{
    const token = localStorage.getItem("token");
    if (token == "undefined") return null;
    return token;
}