import { NextResponse } from "next/server";
import joi from "joi";
import { apiHandler } from "app/_helpers/server/api";
import { quotesRepo } from "app/_helpers/server/repo";

async function getAll(req) {

    try {
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const data = {
            QUO_DATE: searchParams.get("QUO_DATE")
        }        
        
        const { error } = getAll.schema.validate(data);
        if(error){
            return NextResponse.json({ message: error.details[0].message }, { status: 400 } );
        }
        
        const quotes = await quotesRepo.getAll(data);        
        
        return NextResponse.json({ quotes }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ message: "Solicitud de citas fallida: " + error.message }, { status: 500 })
    }   
}

export const GET = apiHandler({get: getAll});

getAll.schema = joi.object({
    QUO_DATE: joi.date().iso().required()
});