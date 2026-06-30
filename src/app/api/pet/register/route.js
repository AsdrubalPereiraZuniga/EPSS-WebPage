import { NextResponse } from 'next/server';
import joi from 'joi';
import { petsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {                
        const body = await req.json();                
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const pet = await petsRepo.create(body);        
        
        return NextResponse.json({ pet }, { status: 200 } );

    } catch (error) {                        
        return NextResponse.json({ message:'Error al registrar mascota: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

register.schema = joi.object({
    PET_ID_CLIENT: joi.number().integer().required(),
    PET_ID_CATEGORY: joi.number().integer().required(),
    PET_ID_BREED: joi.number().integer().required(),
    PET_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),
    PET_GENDER: joi.string().length(1).pattern(/^[A-Z]$/).length(1).required(),
    PET_AGE: joi.number().integer().min(1).max(99).required(),
    PET_SIZE: joi.string().pattern(/^[A-Z]$/).length(1).required()
});