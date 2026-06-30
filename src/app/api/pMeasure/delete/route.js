import { NextResponse } from 'next/server';
import joi from 'joi';
import { measuresRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            MEAS_UNIT: searchParams.get('MEAS_UNIT')
        }
        
        const { error } = _delete.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        await measuresRepo.delete(data);
           
        return NextResponse.json({message: 'Unidad de medidad ELIMINADA' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de unidad de medida fallido: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

// Definir el esquema para validación de los datos del JSON
_delete.schema = joi.object({        
    MEAS_UNIT: joi.string().pattern(/^[a-zA-Z]+$/).max(10).required()
});