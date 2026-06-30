import { NextResponse } from "next/server";
import joi from "joi";
import { petsCategoryRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByName(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const catData = {
            CAT_NAME: searchParams.get('CAT_NAME')
        }
        
        const { error } = getByName.schema.validate(catData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const category = await petsCategoryRepo.getByName(catData);
           
        return NextResponse.json({ category }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message: 'Error al obtener categoría: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

getByName.schema = joi.object({
    CAT_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),    
});