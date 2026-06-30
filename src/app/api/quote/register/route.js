import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';
import { servicesXquoteRepo } from '../../../_helpers/server/repo';


async function register(req) {      
    
    try {        
        const body = await req.json();                
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }                

        const quote = await quotesRepo.create(body);                       
        
        const services = body.services;
        const bodyServices = {
            SXQ_ID_QUOTE: quote.QUO_ID            
        }        
        
        for(let i=0; i<services.length; i++){
            bodyServices.SXQ_ID_SERVICE = services[i].SERV_ID;            
            
            await servicesXquoteRepo.create(bodyServices);
        }                

        return NextResponse.json({ quote }, { status: 200 } );

    } catch (error) {                        
        return NextResponse.json({ message:'Registro de cita fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({
    services: joi.array().items(
        joi.object({
            SERV_ID: joi.number().integer().required()
        })
    ).required(),
    QUO_ID_PET: joi.number().integer().required(),
    QUO_ID_CLIENT: joi.number().integer().required(),
    QUO_DATE: joi.date().required(),
    QUO_STATE: joi.string().pattern(/^[A-Z]+$/).length(1).required()
});