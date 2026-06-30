import { NextResponse } from 'next/server';
import joi from 'joi';
import { servicesXquoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {    
                  
        const url = new URL(req.url);
        const searchParams = url.searchParams;                                

        const requiredData = {
            SXQ_ID_QUOTE: searchParams.get('SQX_ID_QUOTE'),
            SXQ_ID_SERVICE: searchParams.get('SXQ_ID_SERVICE')
         };        
                        
        const { error } = _delete.schema.validate(requiredData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await servicesXquoteRepo.delete(body);
           
        return NextResponse.json({ message: 'Servicio por cita ELIMINADO' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación servicio por cita fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

// Definir el esquema para validación de los datos del JSON
_delete.schema = joi.object({
    SXQ_ID_QUOTE: joi.number().integer().required(),
    SXQ_ID_SERVICE: joi.number().integer().required()
});