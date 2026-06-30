import { NextResponse } from 'next/server';
import joi from 'joi';
import { reportQuoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import { message } from 'antd';

async function register(req) {      
    
    try {        
        const body = await req.json();                
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        await reportQuoteRepo.create(body);
           
        return NextResponse.json({ message: 'Reporte de cita registrado con éxito'}, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Registro de reporte de cita fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({
    RQUO_ID_QUOTE: joi.number().integer().required(),
    RQUO_REFERENCES: joi.string().pattern(/^[a-zA-Z0-9/_:.-]+$/).required(),
    RQUO_OBSERVATIONS: joi.string().required()    
});
