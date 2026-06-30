import { NextResponse } from "next/server";
import { apiHandler } from "app/_helpers/server/api";
import joi from 'joi';
import { servicesRepo } from "app/_helpers/server/repo";

async function getByPk(req) {

    try {
        const body = await req.json();        

        const { error } = getByPk.schema.validate(body);
        if(error){
            return NextResponse.json({ message: error.details[0].message }, { status: 400});
        }

        const serviceIds = body.services.map(service => service.SERV_ID);         
        
        const services = await servicesRepo.getByPk(serviceIds);
        
        return NextResponse.json({ message: services }, {status: 200});

    } catch (error) {
        return NextResponse.json({ message: 'Error al obtener los servicios por ID: ' + 
            error.message }, { status: 500 });
    }   
}
export const POST = apiHandler({ post: getByPk });

getByPk.schema = joi.object({
    services: joi.array().items(
        joi.object({
            SERV_ID: joi.number().integer().required()
        })                
    ).required()
});