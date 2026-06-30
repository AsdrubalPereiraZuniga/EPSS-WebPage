import { NextResponse } from 'next/server';
import joi from 'joi';
import { productsTypeRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const type = await productsTypeRepo.create(body);
           
        return NextResponse.json({ type }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Registro de tipo de producto fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({
    PTY_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),    
});