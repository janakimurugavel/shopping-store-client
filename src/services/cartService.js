import apiClient from './apiClient';

export async function getCartItems() {
    const response = await apiClient.get('/cart');
    return response.data.data;
}

export async function addToCart(productId, quantity = 1) {
    const response = await apiClient.post('/cart/items', { productId, quantity });
    return response.data.data;
}
export async function emailMyCart() {
    const response = await apiClient.post("/cart/email");
    return response.data;
}   