import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import joi from 'joi';

async function _delete(req) {      
    
    try {                
        
        const url = new URL(req.url);
        const searchParams = url.searchParams;       

        const data = {
            PRO_ID: searchParams.get('PRO_ID')        
        }                      

        const { error } = _delete.schema.validate(data);
        if(error){   
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }        
        
        await productsRepo.delete(data);
           
        return NextResponse.json({ message: 'Producto eliminado con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación de producto fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

_delete.schema = joi.object({        
    PRO_ID: joi.number().integer().messages({
        'any.required': 'El ID del producto es requerido'
    })
});