import { NextResponse } from 'next/server';
import joi from 'joi';
import { reportQuoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByQuote(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            RQUO_ID_QUOTE: searchParams.get('RQUO_ID_QUOTE')
        }
        
        const { error } = getByQuote.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const report = await reportQuoteRepo.getByQuote(data);
           
        return NextResponse.json({ report }, { status: 200 } );

    } catch (error) {
        return NextResponse.json({ message:'Solicitud de historial fallida: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByQuote});

// Definir el esquema para validación de los datos del JSON
getByQuote.schema = joi.object({
    RQUO_ID_QUOTE: joi.number().integer().required()    
});
