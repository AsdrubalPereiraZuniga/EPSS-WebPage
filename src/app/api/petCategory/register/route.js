import { NextResponse } from "next/server";
import joi from "joi";
import { petsCategoryRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await petsCategoryRepo.create(body);
           
        return NextResponse.json({ message: 'Registro de categoría exitoso' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message: 'Error al registrar categoría: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

register.schema = joi.object({
    CAT_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),    
});