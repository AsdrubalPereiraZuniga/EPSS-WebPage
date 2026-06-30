import { NextResponse } from 'next/server';
import joi from 'joi';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const clientData = {
            CLI_ID: searchParams.get('CLI_ID')
        }
        
        const { error } = _delete.schema.validate(clientData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await clientsRepo.delete(clientData);
           
        return NextResponse.json({ message: 'Cliente eliminado con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

_delete.schema = joi.object({
    CLI_ID: joi.number().integer().required()
});