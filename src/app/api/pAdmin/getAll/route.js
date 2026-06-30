import { NextResponse } from 'next/server';
import { adminsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {                
        
        const admins = await adminsRepo.getAll();                        
        
        return NextResponse.json({ admins }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al obtener administradores: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAll});