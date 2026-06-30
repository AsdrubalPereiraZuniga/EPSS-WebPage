
import { fetchClient } from '../_helpers/client';

const fetch = fetchClient();

export const servicesService = {
    getByNames,     
    getByPk,  
    register,    
    delete: _delete
};

async function getByNames(params) {
    try {
        return await fetch.post(`/api/pService/getByNames`, params);   
    } catch (error) {
        throw new Error (error);
    }    
}

async function getByPk(params) {
    try {
        return await fetch.post(`/api/pService/getByPk`, params);   
    } catch (error) {
        throw new Error (error);
    }    
}

async function register(params) {   
    try {
        
        return await fetch.post(`/api/pService/register`, params);
    } catch (error) {
        throw new Error (error);
    }                           
}

async function _delete(params) {
    try {

        const query = new URLSearchParams(params).toString();
        
        return await fetch.delete(`/api/pService/delete?${query}`);        
    } catch (error) {
        throw new Error (error);
    }    
}