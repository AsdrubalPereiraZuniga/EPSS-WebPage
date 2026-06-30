
import {fetchClient} from '../_helpers/client';

const fetch = fetchClient();

export const clientService = {    
    getAll,
    getOne,
    getByName,
    getByPhone,
    getByEmail,
    register,        
    delete: _delete
};

async function getAll() {
    try {
        return await fetch.get('/api/pClient/getAll');   
    } catch (error) {
        throw new Error (error);
    }
}

async function getOne(params) {
    try {    
        return await fetch.post(`api/pClient/getOne`, params);
    } catch (error) {
        throw new Error (error);
    }
}

async function getByName(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`api/pClient/getByName?${query}`);   
    } catch (error) {
        throw new Error (error);
    } 
}

async function getByPhone(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/pClient/getByPhone?${query}`);
    } catch (error) {
        throw new Error (error);
    }    
}

async function getByEmail(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/pClient/getByEmail?${query}`);
    } catch (error) {
        throw new Error (error);
    }    
}

async function register(params) {  
    try {
        return await fetch.post(`/api/pClient/register`, params);                                
    } catch (error) {
        throw new Error (error);                  
    }                                
}

async function _delete(params) {
    try {

        const query = new URLSearchParams(params).toString();        

        return await fetch.delete(`/api/pClient/delete?${query}`);                
    } catch (error) {
        throw new Error (error);
    }    
}