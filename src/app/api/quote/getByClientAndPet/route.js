import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByClientAndPet(req) {      
    
    try {                
        const url = new URL(req.url);
        const searchParams = url.searchParams;                

        const requiredData = {
            QUO_ID_CLIENT: searchParams.get('QUO_ID_CLIENT'),
            QUO_ID_PET: searchParams.get('QUO_ID_PET')
        }
        const { error } = getByClientAndPet.schema.validate(requiredData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }                
                    
        const quotes = await quotesRepo.getByClientAndPet(requiredData);             

        return NextResponse.json({ quotes }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Solicitud de citas por cliente y mascota fallida: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByClientAndPet});

// Definir el esquema para validación de los datos del JSON
getByClientAndPet.schema = joi.object({
    QUO_ID_CLIENT: joi.number().integer().required(),
    QUO_ID_PET: joi.number().integer().required()
});