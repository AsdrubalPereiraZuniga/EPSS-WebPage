import { NextResponse } from 'next/server';
import joi from 'joi';
import { productsTypeRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByName(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            PTY_NAME: searchParams.get('PTY_NAME')
        }                
        
        const { error } = getByName.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }       

        const type = await productsTypeRepo.getByName(data);
        
        return NextResponse.json({ type }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de tipo de producto fallida: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

// Definir el esquema para validación de los datos del JSON
getByName.schema = joi.object({
    PTY_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),    
});