import { NextResponse } from 'next/server';
import joi from 'joi';
import { productsTypeRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            PTY_NAME: searchParams.get('PTY_NAME')
        }
        
        const { error } = _delete.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        await productsTypeRepo.delete(data);
           
        return NextResponse.json({message: 'Tipo de producto ELIMINADO con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de tipo de producto fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

// Definir el esquema para validación de los datos del JSON
_delete.schema = joi.object({
    PTY_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),    
});