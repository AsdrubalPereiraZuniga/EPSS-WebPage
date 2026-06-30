import { db } from "../db";

export const petsBreedRepo = {
    getAll,
    getByName,        
    create,    
    delete: _delete
};

async function getAll() {
    return await db.PetBreed.findAll();
}

async function getByName(params) {
    
    const breed = await db.PetBreed.findOne({ where: { BRE_NAME: params.BRE_NAME} });    
    
    if(!breed){
        throw new Error ('Raza con el nombre: ' + params.BRE_NAME + ' NO registrada en el sistema');
    }
    return breed;
}

async function create(params) {              

    let breed = await db.PetBreed.findOne({ where: { BRE_NAME: params.BRE_NAME } });

    if(!breed){
        breed = await db.PetBreed.create(params);        
    }

    return breed;
}

async function _delete(params) {

    let breed = await db.PetBreed.findOne({ where: { BRE_NAME: params.BRE_NAME } });
    
    if(!breed){
        throw new Error( 'Raza con el nombre: ' + params.BRE_NAME + ' NO ha sido registada en el sistema' );
    }
    
    await breed.destroy();
}