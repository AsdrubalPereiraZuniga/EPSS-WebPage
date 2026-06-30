import { fetchClient } from "../_helpers/client";

const fetch = fetchClient();

export const productTypeService = {
    register,
    getByName,
    delete: _delete
};

async function register(params) {
    try {
        return await fetch.post('/api/productType/register', params);        
    } catch (error) {
        throw new Error (error);
    }
}

async function getByName(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return fetch.get(`/api/productType/getByName?${query}`);
    } catch (error) {
        throw new Error(error);
    }   
}

async function _delete(params) {
    try {
        const query = URLSearchParams(params).toString();
        return fetch.delete(`/api/productType/detele${query}`);
    } catch (error) {
        throw new Error(error);        
    }
}