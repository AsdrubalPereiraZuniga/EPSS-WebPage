import { NextResponse } from 'next/server';
import joi from 'joi';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByEmail(req) {      
    
    try {                            
        const {searchParams} = new URL(req.url);        
        const email = searchParams.get('CLI_EMAIL');                       
        
        const { error } = getByEmail.schema.validate({ CLI_EMAIL: email });
        if(error){                                    
            return NextResponse.json({message:'Email inválido: ' + error.details[0].message}, { status: 400 });
        }
        const client = await clientsRepo.getByEmail({ CLI_EMAIL: email });
           
        return NextResponse.json({ client }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener cliente por Email: ' + error.message}, { status: 500 });
    }
}
export const GET = apiHandler({get: getByEmail});

getByEmail.schema = joi.object({    
    CLI_EMAIL: joi.string().email().required(),    
});