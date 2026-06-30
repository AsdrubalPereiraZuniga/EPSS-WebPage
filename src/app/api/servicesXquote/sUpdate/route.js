import { NextResponse } from 'next/server';
import joi from 'joi';
import { servicesXquoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function update(req) {      
    
    try {        
        const body = await req.json();                
        
        const { error } = update.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await servicesXquoteRepo.update(body);
           
        return NextResponse.json({message: 'Actualización de servicio por cita exitoso ' }, { status: 200 } );

    } catch (error) {
        return NextResponse.json({ message:'Actualización de servicio por cita fallido: ' + error.message}, { status: 500 });
    }
}

export const PUT = apiHandler({put: update});

// Definir el esquema para validación de los datos del JSON
update.schema = joi.object({
    services: joi.array().items(
        joi.object({
            SXQ_ID_SERVICE: joi.number().integer().required()
        })
    ).required(),    
    SXQ_ID_QUOTE: joi.number().integer().required()    
});