
import { fetchClient } from '../_helpers/client';

const fetch = fetchClient();

export const quoteService = {
    getAll,     
    getAllByMonth,
    getByClient,  // client and date
    getByClientAndPet,
    qUpdate,
    register, 
    confirmBrevo,
    cancelBrevo,  
    updateBrevo,     
    delete: _delete
};

async function getAll(params) {
    try {                
        const query = new URLSearchParams(params).toString();
        return await fetch.get(`/api/quote/getAll?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function getAllByMonth(params) {
    try {        
        const query = new URLSearchParams(params).toString();        
        return await fetch.get(`/api/quote/getAllByMonth?${query}`);
    } catch (error) {
        throw new Error (error);
    }    
}

async function getByClient(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/quote/getByClient?${query}`);   
    } catch (error) {
        throw new Error (error);
    } 
}

async function getByClientAndPet(params) {
    try {
        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/quote/getByClientAndPet?${query}`);
    } catch (error) {
        throw new Error (error);
    }
}

async function qUpdate(params) {
    try {
        return await fetch.put('/api/quote/qUpdate', params);
    } catch (error) {
        throw new Error (error);
    }    
}

async function register(params) {   
    try {        
        
        return await fetch.post(`/api/quote/register`, params);
    } catch (error) {        
        throw new Error (error);
    }                           
}

async function confirmBrevo(params) {   
    try {        
        
        return await fetch.post(`/api/quote/sendBrevo`, params);
    } catch (error) {        
        throw new Error (error);
    }                           
}

async function updateBrevo(params) {   
    try {        
        
        return await fetch.post(`/api/quote/updateBrevo`, params);
    } catch (error) {        
        throw new Error (error);
    }                           
}

async function cancelBrevo(params) {   
    try {        
        
        return await fetch.post(`/api/quote/cancelBrevo`, params);
    } catch (error) {        
        throw new Error (error);
    }                           
}

async function _delete(params) {
    try {

        const query = new URLSearchParams(params).toString();
        
        return await fetch.delete(`/api/quote/delete?${query}`);        
    } catch (error) {
        throw new Error (error);
    }    
}