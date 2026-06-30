import { NextResponse } from 'next/server';
import { apiHandler } from '../../../_helpers/server/api';
import { brevoRepo } from '../../../_helpers/server/repo';

async function confirmBrevo(req) {      
    
    try {        
        const body = await req.json();                                                                                             
                
        await brevoRepo.confirm(body);      

        return NextResponse.json({ message:'Correo enviado'}, { status: 200 });
    } catch (error) {                        
        return NextResponse.json({ message:'Error al enviar el correo: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: confirmBrevo});