
import { fetchClient } from '../_helpers/client';

const fetch = fetchClient();

export const petService = {    
    getAll,
    getByPk,
    getByClient,    
    register,        
    delete: _delete
};

async function getAll() {
    try {
        return await fetch.get('/api/pet/getAll');   
    } catch (error) {
        throw new Error (error);
    }    
}

async function getByPk(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/pet/getByPk?${query}`);   
    } catch (error) {
        throw new Error (error);
    } 
}

async function getByClient(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/pet/getByClient?${query}`);   
    } catch (error) {
        throw new Error (error);
    } 
}

async function register(params) {   
    try {
        
        return await fetch.post(`/api/pet/register`, params);
    } catch (error) {
        throw new Error (error);
    }                           
}

async function _delete(params) {
    try {

        const query = new URLSearchParams(params).toString();
        
        return await fetch.delete(`/api/pet/delete?${query}`);        
    } catch (error) {
        throw new Error (error);
    }    
}