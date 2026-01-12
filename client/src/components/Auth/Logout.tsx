import axios from "axios";

export const getUser = async () => {
  const res = await axios.get("/api/get-user", { withCredentials: true });
  return res.data;
};

export const logout = async () => {
  const res = await axios.post("/api/logout", {}, { withCredentials: true });
  return res.data;
};
