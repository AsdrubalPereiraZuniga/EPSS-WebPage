import { NextResponse } from 'next/server';
import joi from 'joi';
import { servicesXquoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await servicesXquoteRepo.update(body);
           
        return NextResponse.json({ message: 'Registro de servicio por cita exitoso' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Registro de servicio por cita fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({
    SXQ_ID_QUOTE: joi.number().integer().required(),
    SXQ_ID_SERVICE: joi.number().integer().required()
});