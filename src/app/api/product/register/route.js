import { NextResponse } from 'next/server';
import joi from 'joi';
import { productsRepo } from '../../../_helpers/server/repo';
import { apiHandler } from '../../../_helpers/server/api';

async function register(req) {      
    
    try {        
        const body = await req.json();        
        
        const { error } = register.schema.validate(body);
        if(error){                                    
            return NextResponse.json({message: error.details[0].message}, { status: 400 });
        }
        
        const product = await productsRepo.create(body);
           
        return NextResponse.json({ message: 'Producto registrado con éxito' }, { status: 200 } );

    } catch (error) {        
        return NextResponse.json({ message:'Registro de producto fallido: ' + error.message}, { status: 500 });
    }
}

export const POST = apiHandler({post: register});

// Definir el esquema para validación de los datos del JSON
register.schema = joi.object({    
    PRO_ID_CATEGORY: joi.number().integer().required().messages({
        'any.required': 'La categoria del producto es requerida'
    }),
    PRO_ID_TYPE: joi.number().integer().required().messages({
        'any.required': 'El tipo de producto es requerido'
    }),
    PRO_NAME: joi.string().required().messages({
        'any.required': 'El nombre del producto es requerido'
    }),
    PRO_DESCRIPTION: joi.string().required().messages({
        'any.required': 'La descripción del producto es requerida'
    }),
    PRO_PRICE: joi.number().precision(2).positive().required().messages({
        'any.required': 'El precio del producto es requerido',
        'number.positive': 'El precio del producto debe ser positivo',
        'number.base': 'El precio debe ser un número y no debe poseer comas o puntos'
    }),
    PRO_DETAIL: joi.string().required().messages({
        'any.required': 'El detalle del producto es requerido'
    }),
    PRO_IMAGE: joi.string().pattern(/^[a-zA-Z0-9/_:.-]+$/).required().messages({
        'any.required': 'La URL a la imagem del producto es requerida'
    }),
    PRO_STATE: joi.string().pattern(/^[A-Z]+$/).length(1).required().messages({
        'any.required': 'El estado del producto es requerido'
    })
});