import { NextResponse } from 'next/server';
import { reportQuoteRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {        

        const reports = await reportQuoteRepo.getAll();
           
        return NextResponse.json({ reports }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Obtención de reportes fallida: ' + error.message}, { status: 500 });
    }
}
export const GET = apiHandler({get: getAll});
