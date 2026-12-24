import api from "@/utils/api";

export const getApi = (url: string, params: object = {}) => {
  return api.get(url, { params });
};

export const postApi = (url: string, data: object = {}) => {
  return api.post(url, data);
};

export const putApi = (url: string, data: object = {}) => {
  return api.put(url, data);
};

export const deleteApi = (url: string, data?: object) => {
  return data ? api.delete(url, { data }) : api.delete(url);
};