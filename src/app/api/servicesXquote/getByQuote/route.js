import { NextResponse } from "next/server";
import { apiHandler } from "app/_helpers/server/api";
import { servicesXquoteRepo } from "app/_helpers/server/repo";
import joi from "joi";

async function getByQuote(req){

    try {
        const url = new URL(req.url);
        const searchParams = url.searchParams;  

        const data = {
            SXQ_ID_QUOTE: searchParams.get('SXQ_ID_QUOTE')
        }

        const { error } = getByQuote.schema.validate(data);
        if(error){
            return NextResponse.json({ message: error.details[0].message }, { status: 400 });
        }

        const services = await servicesXquoteRepo.getByQuote(data);        
        
        return NextResponse.json({ services }, {status: 200 }); 

    } catch (error) {
        return NextResponse.json({ message: 'Error al obtener los servicios por cita: ' + error.message }, {status: 500});
    }
};
export const GET = apiHandler({ get: getByQuote });

getByQuote.schema = joi.object({
    SXQ_ID_QUOTE: joi.number().integer().required()
});