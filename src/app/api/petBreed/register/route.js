import { NextResponse } from "next/server";
import joi from "joi";
import { petsBreedRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const breed = await petsBreedRepo.create(body);
           
        return NextResponse.json({ breed }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al registrar raza: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

register.schema = joi.object({
    BRE_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),        
});