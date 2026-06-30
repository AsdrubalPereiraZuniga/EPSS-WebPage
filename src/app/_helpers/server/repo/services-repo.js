import { db } from "../db";

export const servicesRepo = {
    getByPk,
    getAll,
    getByDescription,    
    create,    
    delete: _delete
};

async function getByPk(serviceIds) {
    return await db.Service.findAll({ where: { SERV_ID: serviceIds } });
}

async function getAll() {
    return await db.Service.findAll();
}

async function getByDescription(servicesDespcription) {
    
    const service = await db.Service.findAll({ where: { SERV_DESCRIPTION: servicesDespcription} });

    if(!service) throw new Error( 'El Servicio: ' + params.SERV_DESCRIPTION + ' No ha sido registrado en el sistema' ); 

    return service;
}

async function create(params) {
 
    let service = await db.Service.findOne({ where: { SERV_DESCRIPTION: params.SERV_DESCRIPTION} });

    if(!service){
        service = await db.Service.create(params);        
    }

    return service;
}

async function _delete(params) {

    let service = await db.Service.findOne({ where: { SERV_DESCRIPTION: params.SERV_DESCRIPTION} });
    
    if(!service){
        throw new Error( 'El Servicio: ' + params.SERV_DESCRIPTION + ' No ha sido registrado en el sistema' ); 
    }
    
    await service.destroy();
}