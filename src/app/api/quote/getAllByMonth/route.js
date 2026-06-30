import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAllByMonth(req) {      
    
    try {        
        const url = new URL(req.url);                        
        const searchParams = url.searchParams;            
        
        const requiredData = {
            QUO_DATE: searchParams.get('QUO_DATE')            
        }        
        
        const { error } = getAllByMonth.schema.validate(requiredData);
        if(error){                                               
            
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const quotes = await quotesRepo.getAllByMonth(requiredData);
           
        return NextResponse.json({ quotes }, { status: 200 } );

    } catch (error) {                        
        return NextResponse.json({ message:'Solicitud de fechas disponibles fallida: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAllByMonth});

// Definir el esquema para validación de los datos del JSON
getAllByMonth.schema = joi.object({
    QUO_DATE: joi.date().iso().required()
});