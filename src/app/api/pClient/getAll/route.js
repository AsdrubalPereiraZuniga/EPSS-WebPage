import { NextResponse } from 'next/server';
import { clientsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {                                
        const clients = await clientsRepo.getAll();
           
        return NextResponse.json({ clients }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener clientes: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAll});