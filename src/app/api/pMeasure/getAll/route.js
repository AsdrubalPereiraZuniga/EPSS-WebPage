import { NextResponse } from 'next/server';
import joi from 'joi';
import { measuresRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {                

        const measures = await measuresRepo.getAll();
           
        return NextResponse.json({ measures }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de unidades de medida fallido: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAll});