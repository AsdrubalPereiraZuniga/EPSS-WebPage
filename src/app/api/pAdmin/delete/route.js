import { NextResponse } from 'next/server';
import joi from 'joi';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url); 
        const searchParams = url.searchParams;

        const data = {
            ADM_NAME: searchParams.get('ADM_NAME')
        }
        const { error } = _delete.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        await adminsRepo.delete(data);                        
        
        return NextResponse.json({message: 'Administrador ELIMINADO correctamente' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al eliminar un administrador ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

_delete.schema = joi.object({
    ADM_NAME: joi.string().required()    
});