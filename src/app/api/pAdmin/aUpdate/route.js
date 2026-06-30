import { NextResponse } from 'next/server';
import joi from 'joi';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function update(req) {      
    
    try {        
        const body = await req.json();    
        
        const { error } = update.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const admin = await adminsRepo.update(body);                        
        
        return NextResponse.json({ message: 'Cambio de contraseña exitoso' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al actualizar administrador: ' + error.message}, { status: 500 });
    }
}

export const PUT = apiHandler({put: update});

update.schema = joi.object({
    ADM_NAME: joi.string().required(),
    ADM_PASSWORD: joi.string().min(6).required(),
    ADM_NEW_PASSWORD: joi.string().min(6).required()
});