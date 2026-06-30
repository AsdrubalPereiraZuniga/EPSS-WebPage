import { NextResponse } from 'next/server';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function getAll(req) {      
    
    try {                
        
        const products = await productsRepo.getAll();        
          
        return NextResponse.json({ products }, { status: 200 } );

    } catch (error) {
        return NextResponse.json({ message:'Error al buscar los productos: ' + error.message}, { status: 500 });
    }
}

export const GET = apiHandler({get: getAll});