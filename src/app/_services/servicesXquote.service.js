import { fetchClient } from "app/_helpers/client";

const fetch = fetchClient();

export const servicesXquoteService = {
    getByQuote,    
    register, 
    update,   
    delete: _delete
};

async function getByQuote(params) {
    try {
        const query = new URLSearchParams(params).toString();        
        return await fetch.get(`/api/servicesXquote/getByQuote?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function register(params) {
    try {
        return await fetch.post('/api/servicesXquote/register', params);
    } catch (error) {
        throw new Error (error);
    }
}

async function update(params) {
    try {        
        return await fetch.put('/api/servicesXquote/sUpdate', params);
    } catch (error) {
        throw new Error (error);
    }
}

async function _delete(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.delete(`/api/servicesXquote/delete?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}