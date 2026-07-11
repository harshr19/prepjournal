import api from './api';

export const getInterviews = async (params = {}) => {
  const { data } = await api.get('/interviews', { params });
  return data.data;
};

export const getInterview = async (id) => {
  const { data } = await api.get(`/interviews/${id}`);
  return data.data.interview;
};

export const createInterview = async (payload) => {
  const { data } = await api.post('/interviews', payload);
  return data.data.interview;
};

export const updateInterview = async (id, payload) => {
  const { data } = await api.put(`/interviews/${id}`, payload);
  return data.data.interview;
};

export const deleteInterview = async (id) => {
  const { data } = await api.delete(`/interviews/${id}`);
  return data.data;
};

export const searchInterviews = async (q) => {
  const { data } = await api.get('/interviews/search', { params: { q } });
  return data.data.interviews;
};
