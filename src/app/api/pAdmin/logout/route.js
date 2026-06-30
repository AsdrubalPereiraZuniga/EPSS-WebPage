import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { apiHandler } from '../../../_helpers/server/api';

async function logout(req) {      
    
    try {        
        
        cookies().delete('authorization');

        return NextResponse.json({message: 'Autorización eliminada' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Eliminación de autenticación fallida: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: logout});