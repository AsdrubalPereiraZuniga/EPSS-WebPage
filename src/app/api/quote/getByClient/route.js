import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByClient(req) {      
    
    try {                
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const requiredData = {
            QUO_ID_CLIENT: searchParams.get('QUO_ID_CLIENT'),
            QUO_DATE: searchParams.get('QUO_DATE')
        }
        const { error } = getByClient.schema.validate(requiredData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }                
        
        const quotes = await quotesRepo.getByClient(requiredData);
                
        return NextResponse.json({ quotes }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Solicitud de citas por cliente fallida ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByClient});

// Definir el esquema para validación de los datos del JSON
getByClient.schema = joi.object({
    QUO_ID_CLIENT: joi.string().pattern(/^[1-9]\d*$/).required(),
    QUO_DATE: joi.date().required() 
});