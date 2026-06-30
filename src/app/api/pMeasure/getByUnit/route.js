import { NextResponse } from 'next/server';
import joi from 'joi';
import { measuresRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByUnit(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            MEAS_UNIT: searchParams.get('MEAS_UNIT')
        }

        const { error } = getByUnit.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const measure = await measuresRepo.getByUnit(data);
           
        return NextResponse.json({ measure }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de unidad de medida fallido: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByUnit});

// Definir el esquema para validación de los datos del JSON
getByUnit.schema = joi.object({        
    MEAS_UNIT: joi.string().pattern(/^[a-zA-Z]+$/).max(10).required()
});