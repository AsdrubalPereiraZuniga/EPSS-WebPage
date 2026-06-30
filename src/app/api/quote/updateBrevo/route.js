import { NextResponse } from 'next/server';
import { apiHandler } from '../../../_helpers/server/api';
import { brevoRepo } from '../../../_helpers/server/repo';

async function updateBrevo(req) {      
    
    try {        
        const body = await req.json();                                                                                                     
        
        await brevoRepo.update(body);

        return NextResponse.json({ message:'Correo de modificación de cita enviado'}, { status: 200 });
    } catch (error) {                        
        return NextResponse.json({ message:'Error al enviar el correo: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: updateBrevo});