import { api } from "./api";

export async function addprescription(id, data) {
    try {
        const response = await api.post(`/prescriptions/${id}`, data);
        return response.data;
    } catch (err) {
        console.error("Add Prescription Error:", err.message);
        throw err;
    }
}