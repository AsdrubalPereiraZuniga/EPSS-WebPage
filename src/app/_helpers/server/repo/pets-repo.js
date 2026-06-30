import { db } from "../db";

export const petsRepo = {
    getByPK,
    getAll,
    getByName,
    getByClient,    
    create,    
    delete: _delete
};

async function getAll() {
    return await db.Pet.findAll();
}

async function getByPK(PET_ID) {    
    
    const pet = await db.Pet.findOne({
        where: { PET_ID: PET_ID },
        include: [
            {
                model: db.PetCategory,
                attributes: ['CAT_NAME'],
            },
            {
                model: db.PetBreed,
                attributes: ['BRE_NAME'],
            },
        ]
    });
    
    if(!pet){
        throw new Error("Mascota con el PK: " + PET_ID + ' NO registrada en el sistema');                
    }    
    
    return pet;
}

async function getByName(params) {
    
    const pet = await db.Pet.findAll({
        where: { PET_NAME: params.PET_NAME},
        include: [
            {
                model: db.PetCategory,
                attributes: ['CAT_NAME'],
            },
            {
                model: db.PetBreed,
                attributes: ['BRE_NAME'],
            },
        ]
    });

    if(!pet) throw new Error( 'Mascota con el nombre: ' + params.PET_NAME + ' No ha sido registrada en el sistema' ); 

    return pet;
}

async function getByClient(params) {
        
    let pets = await db.Pet.findAll({ where: { PET_ID_CLIENT: params.CLI_ID},
        include: [
            {
                model: db.PetCategory,
                attributes: ['CAT_NAME'],
            },
            {
                model: db.PetBreed,
                attributes: ['BRE_NAME'],
            },
        ]
    });

    if(!pets){
        throw new Error( 'El cliente no posee mascotas' ); 
    }
    
    return pets;    
}

async function create(params) {           

    let pet = await db.Pet.findOne({ where: { PET_ID_CLIENT: params.PET_ID_CLIENT, PET_NAME: params.PET_NAME }});

    if(!pet){
        pet = await db.Pet.create(params);        
    }

    return pet;
}

async function _delete(params) {

    let pet = await db.Pet.findOne({ where: { PET_ID_CLIENT: params.PET_ID_CLIENT, PET_NAME: params.PET_NAME }});
    
    if(!pet){
        throw new Error( 'Mascota con el nombre: ' + params.PET_NAME + ' NO ha sido registada en el sistema' );
    }
    
    await pet.destroy();
}