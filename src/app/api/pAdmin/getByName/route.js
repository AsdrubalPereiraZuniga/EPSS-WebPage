import { NextResponse } from 'next/server';
import joi from 'joi';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByName(req) {      
    
    try {        
        const url = new URL(req.url); 
        const searchParams = url.searchParams;

        const data = {
            ADM_NAME: searchParams.get('ADM_NAME')
        }
        const { error } = getByName.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const admin = await adminsRepo.getByName(data);                        
        
        return NextResponse.json({ admin }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener administrador por nombre: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

getByName.schema = joi.object({
    ADM_NAME: joi.string().required()    
});