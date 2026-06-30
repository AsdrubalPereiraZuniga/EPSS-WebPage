import { NextResponse } from "next/server";
import joi from "joi";
import { petsBreedRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByName(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;        
        
        const breedData = {
            BRE_NAME: searchParams.get('BRE_NAME')
        }

        const { error } = getByName.schema.validate(breedData);
        if(error){
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }

        let breed = await petsBreedRepo.getByName(breedData);
        if(!breed){
            breed = await petsBreedRepo.create(breedData);
        }

        return NextResponse.json({ breed }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener raza: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

getByName.schema = joi.object({
    BRE_NAME: joi.string().required(),        
});