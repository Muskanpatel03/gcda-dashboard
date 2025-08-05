import axios from 'axios';

const API = 'http://localhost:5000/api/dsar';

export const getAllDSARs = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const updateDSARStatus = async (id, status) => {
  const res = await axios.put(`${API}/${id}`, { status });
  return res.data;
};
