
import { fetchClient } from '../_helpers/client';

const fetch = fetchClient();

export const petBreedService = {        
    getByName, 
    register    
};

async function getByName(params) {
    try {

        const query = new URLSearchParams(params).toString();

        return await fetch.get(`/api/petBreed/getByName?${query}`);   
    } catch (error) {
        throw new Error (error);
    } 
}

async function register(params) {   
    try {
        
        return await fetch.post(`/api/petBreed/register`, params);
    } catch (error) {
        throw new Error (error);
    }                           
}