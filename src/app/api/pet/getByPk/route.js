import { NextResponse } from 'next/server';
import joi from 'joi';
import { petsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByPk(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const dataRequired = {
            PET_ID: searchParams.get('PET_ID')           
        }        
        
        const { error } = getByPk.schema.validate(dataRequired);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }

        const pet = await petsRepo.getByPK(dataRequired.PET_ID);                               
           
        return NextResponse.json({ pet }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener mascota por su ID: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByPk});

getByPk.schema = joi.object({
    PET_ID: joi.number().integer().required()    
});