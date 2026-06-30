import { NextResponse } from 'next/server';
import joi from 'joi';
import { servicesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const service = {
            SERV_DESCRIPTION: searchParams.get('SERV_DESCRIPTION')
        }
        
        const { error } = _delete.schema.validate(service);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await servicesRepo.delete(service);
           
        return NextResponse.json({ message: 'Servicio ELIMINADO con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación de servicio fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

// Definir el esquema para validación de los datos del JSON
_delete.schema = joi.object({
    SERV_DESCRIPTION: joi.string().required(),    
});