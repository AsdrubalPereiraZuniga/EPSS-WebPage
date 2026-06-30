import { NextResponse } from 'next/server';
import joi from 'joi';
import { measuresRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const measure = await measuresRepo.create(body);
           
        return NextResponse.json({ measure }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Registro de unidad de medida fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({        
    MEAS_UNIT: joi.string().pattern(/^[a-zA-Z]+$/).max(10).required()
});