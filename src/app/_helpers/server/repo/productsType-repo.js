import { db } from "../db";

export const productsTypeRepo = {    
    getByName,    
    create,    
    delete: _delete
};

async function getByName(params) {    
    
    let type = await db.ProductType.findOne({ where: { PTY_NAME: params.PTY_NAME } });

    if(!type){
        type = await db.ProductType.create(params);
    }

    return type;    
}

async function create(params) {           

    let type = await db.ProductType.findOne({ where: { PTY_NAME: params.PTY_NAME } });

    if(!type){
        type = await db.ProductType.create(params);
    }

    return type;
}

async function _delete(params) {

    let type = await db.ProductType.findOne({ where: { PTY_NAME: params.PTY_NAME } });
    
    if(!type){
        throw new Error( 'Tipo de producto: ' + params.PTY_NAME + ' NO registrado en el sistema' );
    }
    
    await type.destroy();
}