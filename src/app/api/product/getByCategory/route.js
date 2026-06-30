import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import joi from 'joi';

async function getByCategory(req) {      
    
    try {        
        const url = new URL(req.url); 
        const searchParams = url.searchParams;

        const data = {
            CAT_NAME: searchParams.get('CAT_NAME')
        }
        
        const { error } = getByCategory.schema.validate(data);        
        if(error){
            return NextResponse.json({message: error.details[0].message}, {status: 400} );
        }

        const products = await productsRepo.getByCategory(data);
           
        return NextResponse.json({ products }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al buscar el producto por su tipo: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByCategory});

getByCategory.schema = joi.object({    
    CAT_NAME: joi.string().pattern(/^[a-zA-Z\s]+$/).required()
});