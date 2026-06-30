import { NextResponse } from 'next/server';
import joi from 'joi';
import { reportQuoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            RQUO_ID_QUOTE: searchParams.get('RQUO_ID_QUOTE')
        }
        
        const { error } = _delete.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        await reportQuoteRepo.delete(data);
           
        return NextResponse.json({message: 'Reporte de cita ELIMINADO con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación de reporte de cita fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

// Definir el esquema para validación de los datos del JSON
_delete.schema = joi.object({
    RQUO_ID_QUOTE: joi.string().pattern(/^[1-9]\d*$/).required()    
});
