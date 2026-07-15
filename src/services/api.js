const API_URL = "http://localhost:3000/products";

export const getProducts = async () => {
  const res = await fetch(API_URL);
  return res.json();
};