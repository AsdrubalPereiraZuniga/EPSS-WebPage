import { NextResponse } from 'next/server';
import joi from 'joi';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByPhone(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            CLI_PHONE: searchParams.get('CLI_PHONE')
        }
        
        const { error } = getByPhone.schema.validate(data);
        if(error){                                    
            return NextResponse.json({message: 'Error al obtener cliente por teléfono:' + error.details[0].message}, { status: 400 });
        }
        
        const client = await clientsRepo.getByPhone(data);
           
        return NextResponse.json({ client }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message: error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByPhone});

getByPhone.schema = joi.object({    
    CLI_PHONE: joi.string().pattern(/^[0-9]+$/).length(8).required().messages({
        'any.reuired':'El número celular del cliente es obligatorio',
        'string.pattern.base':'El número celular del cliente no debe poseer letras'
    })    
});