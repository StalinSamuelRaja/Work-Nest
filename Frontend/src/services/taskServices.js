import API from "./api";

export const getTasks = async (params) => {
  const response = await API.get("tasks/mytasks", { params });
  return response.data;
};

export const createTask = async (data) => {
  const response = await API.post("/tasks", data);
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await API.delete(`/tasks/${id}`);
  return response.data;
};

export const updateTask = async (id, data) => {
  const response = await API.put(`/tasks/${id}`, data);
  return response.data;
};
