import { db } from "../db";

export const petsCategoryRepo = {
    getAll,
    getByName,        
    create,    
    delete: _delete
};

async function getAll() {
    return await db.PetCategory.findAll();
}

async function getByName(params) {
    
    const category = await db.PetCategory.findOne({ where: { CAT_NAME: params.CAT_NAME} });

    if(!category) 
        throw new Error( 'Categoría con el nombre: ' + params.CAT_NAME + ' NO ha sido registada en el sistema' ); 

    return category;
}

async function create(params) {                

    let category = await db.PetCategory.findOne({ where: { CAT_NAME: params.CAT_NAME } });

    if(!category){
        category = await db.PetCategory.create(params);        
    }

    return category;
}

async function _delete(params) {

    let category = await db.PetCategory.findOne({ where: { CAT_NAME: params.CAT_NAME } });
    
    if(!category){
        throw new Error( 'Categoría con el nombre: ' + params.CAT_NAME + ' NO ha sido registada en el sistema' );
    }
    
    await category.destroy();
}