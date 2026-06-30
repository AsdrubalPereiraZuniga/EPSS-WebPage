import { NextResponse } from 'next/server';
import joi from 'joi';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const admin = await adminsRepo.create(body);
           
        return NextResponse.json({ admin }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al registrar administrador: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

register.schema = joi.object({
    ADM_NAME: joi.string().required(),
    ADM_PASSWORD: joi.string().min(6).required(),
    ADM_STATE: joi.string().pattern(/^[A-Z]+$/).length(1).required()   
});