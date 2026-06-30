import { where } from "sequelize";
import { db } from "../db";

export const servicesXquoteRepo = {
    getAll,
    getByQuote,    
    create,
    update,   
    delete: _delete
};

async function getAll() {
    return await db.ServicesXquote.findAll();
}

async function getByQuote(params) {
    
    const services = await db.ServicesXquote.findAll({ 
        where: { 
            SXQ_ID_QUOTE: params.SXQ_ID_QUOTE 
        },
        include: [
            {
                model: db.Service,
                attributes: ["SERV_DESCRIPTION"],
            },
            {
                model: db.Quote,
                attributes: ["QUO_STATE"],
                include: [
                    {
                        model: db.Pet,
                        attributes: ["PET_NAME", "PET_AGE"]                        
                    }
                ]
            }
        ],
        
    });

    if(services.lenght === 0) throw new Error( 'La cita NO posee servicios registrados en el sistema' ); 

    return services;
}

async function create(params) {        
    
    let service = await db.ServicesXquote.findOne({ where: { SXQ_ID_QUOTE: params.SXQ_ID_QUOTE, SXQ_ID_SERVICE: params.SXQ_ID_SERVICE }});

    if(!service){        
        
        service = await db.ServicesXquote.create(params);        
    }

    return service;
}

async function update(params) {

    try {
        const servicesSaved = await db.ServicesXquote.findAll({ where: { SXQ_ID_QUOTE: params.SXQ_ID_QUOTE } });               

        const savedServiceIds = new Set(servicesSaved.map(service=> service.SXQ_ID_SERVICE));                

        const newServices = params.services.filter(service=> !savedServiceIds.has(service.SXQ_ID_SERVICE))
            .map(service => ({
                SXQ_ID_QUOTE: params.SXQ_ID_QUOTE,
                SXQ_ID_SERVICE: service.SXQ_ID_SERVICE
            }));
                                
        const createdServices = await db.ServicesXquote.bulkCreate(newServices);

        return createdServices;
    } catch (error) {
        throw new Error (error);
    }    
    
}

async function _delete(params) {

    let service = await db.ServicesXquote.destroy({ where: { SXQ_ID_QUOTE: params.SXQ_ID_QUOTE, SXQ_ID_SERVICE: params.SXQ_ID_SERVICE }});
    
    if(service === 0){
        throw new Error( 'Servicio por cita a eliminar NO registrado en el sistema' ); 
    }
    
    return service;
}