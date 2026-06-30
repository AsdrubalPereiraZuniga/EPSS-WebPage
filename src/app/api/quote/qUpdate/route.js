import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function update(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = update.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const quote = await quotesRepo.update(body);
           
        return NextResponse.json({ quote }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Modificación de cita fallida: ' + error.message}, { status: 500 });
    }
}

export const PUT = apiHandler({put: update});

// Definir el esquema para validación de los datos del JSON
update.schema = joi.object({
    QUO_ID: joi.number().integer().required(),    
    QUO_DATE: joi.date().required()    
});