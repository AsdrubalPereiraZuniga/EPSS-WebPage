import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function update(req) {      
    
    try { 
        const body = await req.json();        
                
        const product = await productsRepo.update(body);
           
        return NextResponse.json({ message: 'Edición de producto exitosa' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Edición de producto fallida: ' + error.message}, { status: 500 });
    }
}

export const PUT = apiHandler({put: update});