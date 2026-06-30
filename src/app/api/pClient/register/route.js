import { NextResponse } from 'next/server';
import joi from 'joi';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();                
                
        const { error } = register.schema.validate(body);
        if(error){             
            return NextResponse.json({message: 'Error al registrar cliente:' + error.details[0].message}, { status: 400 });
        }
        
        const client = await clientsRepo.create(body);           
        return NextResponse.json({ client }, { status: 200 } );
        
    } catch (error) {                        
        return NextResponse.json({ message:'Error al registrar cliente: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

register.schema = joi.object({
    CLI_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/).required().messages({
        'any.required':'El nombre del cliente es obligatorio',
        'string.pattern.base':'El nombre del cliente no debe poseer números'
    }),
    CLI_fLASTNAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/).required().messages({
        'any.required':'El primer apellido del cliente es obligatorio',
        'string.pattern.base':'El primer apellido del cliente no debe poseer números'
    }),
    CLI_sLASTNAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/).required().messages({
        'any.required':'El segundo apellido del cliente es obligatorio',
        'string.pattern.base':'El segundo apellido del cliente no debe poseer números'
    }),
    CLI_PHONE: joi.string().pattern(/^[0-9]+$/).length(8).required().messages({
        'any.required':'El número celular del cliente es obligatorio',
        'string.pattern.base':'El número celular del cliente no debe poseer letras'
    }),
    CLI_EMAIL: joi.string().email().required().messages({
        'any.required':'El email del cliente es obligatorio',
        'string.email':'Formato del correo electrónico del cliente no válido'
    }),
    CLI_ADDRESS: joi.string().required().messages({
        'any.required':'La dirección del cliente es obligatorio'        
    })
});