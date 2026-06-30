import { fetchClient } from "../_helpers/client";

const fetch = fetchClient();

export const productService = {
    getAll,
    getByName,
    getByCategory,
    getByType,
    getByCategoryAndType,
    update,
    register,
    shoppingCart,
    delete: _delete
};

async function getAll( ) {
    try {        
        return await fetch.get('/api/product/getAll');
    } catch (error) {
        throw new Error (error);
    }
}

async function getByName(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/product/getByName?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function getByCategory(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/product/getByCategory?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function getByType(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/product/getByType?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function getByCategoryAndType(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/product/getByCategoryAndType?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function update(params) {
    try {
        return await fetch.put('/api/product/pUpdate', params);
    } catch (error) {
        throw new Error (error);
    }
}

async function register(params) {
    try {
        return await fetch.post('/api/product/register', params);
    } catch (error) {
        throw new Error (error);
    }
}

async function shoppingCart(params) {   
    try {        
        
        return await fetch.post(`/api/product/shoppingCart`, params);
    } catch (error) {        
        throw new Error (error);
    }                           
}

async function _delete(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.delete(`/api/product/delete?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}