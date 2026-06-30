import { NextResponse } from 'next/server';
import joi from 'joi';
import { quotesRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        const url = new URL(req.url);
        const searchParams = url.searchParams;        
        
        const requiredData = {
            QUO_ID: searchParams.get('QUO_ID')           
        }

        const { error } = _delete.schema.validate(requiredData);
        if(error){                                    
            return NextResponse.json({ message: error.details[0].message }, { status: 400 });
        }                                    

        await quotesRepo.delete(requiredData.QUO_ID);           
        
        return NextResponse.json({ message: 'Cita anulada con éxito' }, { status: 200 });        
        
    } catch (error) {        
        return NextResponse.json({ message: 'Anulación de cita fallida: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

_delete.schema = joi.object({
    QUO_ID: joi.number().integer().required()
});