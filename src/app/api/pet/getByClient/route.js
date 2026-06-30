import { NextResponse } from 'next/server';
import joi from 'joi';
import { petsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByClient(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const dataRequired = {
            CLI_ID: searchParams.get('CLI_ID')            
        }
        
        const { error } = getByClient.schema.validate(dataRequired);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        const pet = await petsRepo.getByClient(dataRequired);
           
        return NextResponse.json({ pet }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener mascota por cliente: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByClient});

// Definir el esquema para validación de los datos del JSON
getByClient.schema = joi.object({
    CLI_ID: joi.number().integer().required(),
});