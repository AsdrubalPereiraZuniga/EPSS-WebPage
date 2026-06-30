import { NextResponse } from 'next/server';
import joi from 'joi';
import { petsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function _delete(req) {      
    
    try {        
        
        const url = new URL(req.url);
        const searchParams = url.searchParams;

        const petData = {
            PET_ID_CLIENT: searchParams.get('PET_ID_CLIENT'),
            PET_NAME: searchParams.get('PET_NAME')
        }

        const { error } = _delete.schema.validate(petData);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        await petsRepo.delete(petData);
           
        return NextResponse.json({ message: 'Paciente eliminado con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Error al eliminar el paciente: ' + error.message}, { status: 500 });
    }
}

export const DELETE = apiHandler({delete: _delete});

_delete.schema = joi.object({
    PET_ID_CLIENT: joi.number().integer().required(),    
    PET_NAME: joi.string().pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/).required(),
});