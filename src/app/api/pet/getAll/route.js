import { NextResponse } from 'next/server';
import { petsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {                       
                
        const pets = await petsRepo.getAll();
           
        return NextResponse.json({ pets }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener las mascotas: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAll});