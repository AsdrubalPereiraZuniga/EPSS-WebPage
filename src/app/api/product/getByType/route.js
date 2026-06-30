import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import joi from 'joi';

async function getByType(req) {      
    
    try {        
        const url = new URL(req.url); 
        const searchParams = url.searchParams;

        const data = {
            PTY_NAME: searchParams.get('PTY_NAME')
        }
        
        const { error } = getByType.schema.validate(data);        
        if(error){
            return NextResponse.json({message: error.details[0].message}, {status: 400} );
        }

        const products = await productsRepo.getByType(data);
           
        return NextResponse.json({ products }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al buscar el producto por su tipo: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByType});

getByType.schema = joi.object({    
    PTY_NAME: joi.string().pattern(/^[a-zA-Z\s]+$/).required()
});