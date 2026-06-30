import { fetchClient } from "app/_helpers/client";

const fetch = fetchClient();

export const reportQuoteService = {
    getAll,
    getByQuote,        
    register,    
    delete: _delete
};

async function getAll( ) {
    try {
        return await fetch.get('/api/reportQuote/getAll');
    } catch (error) {
        throw new Error (error);
    }   
}

async function getByQuote(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/reportQuote/getByQuote?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function register(params) {
    try {
        return await fetch.post('/api/reportQuote/register', params);        
    } catch (error) {
        throw new Error (error);
    }    
}

async function _delete(params) {
    try {
        const query = new URLSearchParams(params).toString();
        return await fetch.delete(`/api/reportQuote/delete?${query}`);
    } catch (error) {
        throw new Error (error);
    }    
}