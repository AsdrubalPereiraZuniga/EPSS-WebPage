import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import joi from 'joi';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function login(req) {      
    
    try {        
        const body = await req.json();                
        
        const { error } = login.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const { admin, token } = await adminsRepo.authenticate(body);
        
        cookies().set('authorization', token, { httpOnly: true });
       
        return NextResponse.json({ message: "Inicio de sesión exitoso" }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al autenticar administrador: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: login});

login.schema = joi.object({
    ADM_NAME: joi.string().required(),
    ADM_PASSWORD: joi.string().min(6).required(),      
});