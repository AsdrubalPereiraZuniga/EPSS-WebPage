import { NextResponse } from 'next/server';
import joi from 'joi';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getByName(req) {      
    
    try {
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const clientData  = {
            CLI_NAME: searchParams.get('CLI_NAME'),
            CLI_fLASTNAME: searchParams.get('CLI_fLASTNAME'),
            CLI_sLASTNAME: searchParams.get('CLI_sLASTNAME')
        }
        
        const { error } = getByName.schema.validate(clientData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }

        const client = await clientsRepo.getByName(clientData);
        
        return NextResponse.json({ client }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener cliente: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getByName});

getByName.schema = joi.object({
    CLI_NAME: joi.string().required(),
    CLI_fLASTNAME: joi.string().required(),
    CLI_sLASTNAME: joi.string().required(),    
});