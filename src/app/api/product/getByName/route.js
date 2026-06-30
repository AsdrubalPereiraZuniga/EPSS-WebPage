import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import joi from 'joi';

async function getByName(req) {      
    
    try {        
        const url = new URL(req.url); 
        const searchParams = url.searchParams;

        const data = {
            PRO_NAME: searchParams.get('PRO_NAME')            
        }
        
        const { error } = getByName.schema.validate(data);        
        if(error){
            return NextResponse.json({message: error.details[0].message}, {status: 400} );
        }

        const product = await productsRepo.getByName(data);
           
        return NextResponse.json({ product }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al buscar el producto por su tipo: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

getByName.schema = joi.object({    
    PRO_NAME: joi.string().required()
});