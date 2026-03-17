import { api } from "./api";

export async function bookappointmentService(data) {
  try {
   
    const newdata = {
      appointmentDate: data.appointmentDate,
      timeSlot: data.timeSlot,
    };

    const response = await api.post("/appointments", newdata);
    return response.data;
  } catch (err) {
    return err.message;
  }
}

export async function getAppointmentsService() {
  const response = await api.get("/appointments/my");
  return response.data;
}

export async function getAppointmentDetailService(id) {
  const response = await api.get(`/appointments/${id}`);
  return response.data;
}