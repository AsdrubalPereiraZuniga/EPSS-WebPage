import { NextResponse } from 'next/server';
import joi from 'joi';
import { servicesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByNames(req) {      
    
    try {        
        const body = await req.json();                
        
        const { error } = getByNames.schema.validate(body);
        if(error){                                                        
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
                         
        const servicesDespcription = body.services.map(service => service.SERV_DESCRIPTION);        
        
        const services = await servicesRepo.getByDescription(servicesDespcription);                
        
        return NextResponse.json({ services }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Consulta de servicios fallida: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: getByNames});

// Definir el esquema para validación de los datos del JSON
getByNames.schema = joi.object({
    services: joi.array().items(
        joi.object({
            SERV_DESCRIPTION: joi.string().required()
        })
    ).required()
});