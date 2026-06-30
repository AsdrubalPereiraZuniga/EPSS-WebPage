import { NextResponse } from 'next/server';
import { apiHandler } from '../../../_helpers/server/api';
import { brevoRepo } from '../../../_helpers/server/repo';

async function cancelBrevo(req) {      
    
    try {        
        const body = await req.json();                                                                                             
                
        await brevoRepo.cancel(body);      

        return NextResponse.json({ message:'Correo de cancelación enviado'}, { status: 200 });
    } catch (error) {                        
        return NextResponse.json({ message:'Error al enviar el correo: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: cancelBrevo});