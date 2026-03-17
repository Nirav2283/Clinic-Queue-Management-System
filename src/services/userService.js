import { api } from "./api";

export async function getAllUsersService() {
    try {
        const response = await api.get("/admin/users");
        return response.data;
    } catch (err) {
        return "Failed to fetch users: " + err.message;
    }
}

export async function addUserService(data) {
  try {
    const response = await api.post("/admin/users", data);
    return response.data;
  } catch (err) {
    console.log("Add User Error:", err.message);

  }
}