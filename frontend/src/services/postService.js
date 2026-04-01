import api from './api';

export const getPosts = async (cursor = '') => {
  const { data } = await api.get(`/posts?cursor=${cursor}`);
  return data;
};

export const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData);
  return data;
};

export const likePost = async (postId) => {
  const { data } = await api.post(`/posts/${postId}/like`);
  return data;
};

export const addComment = async (postId, text) => {
  const { data } = await api.post(`/posts/${postId}/comment`, { text });
  return data;
};
