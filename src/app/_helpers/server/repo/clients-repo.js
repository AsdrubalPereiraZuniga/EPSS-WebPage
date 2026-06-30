import { db } from "../db";
import { Op } from "sequelize";

export const clientsRepo = {
    getByPK,
    getAll,
    getOne,
    getByPhone,
    getByEmail,
    create,    
    delete: _delete
};

async function getAll() {
    return await db.Client.findAll();
}

async function getByPK(CLI_ID) {
    const client = await db.Client.findByPk(CLI_ID);

    if(!client){
        throw new Error ('Cliente con el PK: ' + CLI_ID + ' NO registrado en el sistema');
    }

    return client;
}

function normalizeString(str) {
    return str
        .normalize('NFD')                   // separa letras de tildes (e.g., á → a +  ́)
        .replace(/[\u0300-\u036f]/g, '')    // elimina las tildes
        .toLowerCase();                     // pasa a minúsculas
}

async function getOne(params) {    

    const client = await db.Client.findOne({
        where:{
            [Op.or]: [
                {CLI_PHONE: params.CLI_PHONE},
                {CLI_EMAIL: params.CLI_EMAIL}
            ]
        }
    });            
    
    if(!client){
        return null;      
    }
    else{        
        
        const verification = 
            normalizeString(client.CLI_NAME) === normalizeString(params.CLI_NAME) &&
            normalizeString(client.CLI_fLASTNAME) === normalizeString(params.CLI_fLASTNAME) &&
            normalizeString(client.CLI_sLASTNAME) === normalizeString(params.CLI_sLASTNAME) &&
            client.CLI_PHONE === params.CLI_PHONE &&
            normalizeString(client.CLI_EMAIL) === normalizeString(params.CLI_EMAIL);

        if(!verification){
            
            if(client.CLI_PHONE === params.CLI_PHONE){
                throw new Error('El número de teléfono ' + params.CLI_PHONE +' ya ha sido REGISTRADO por otro cliente!');

            } else if(normalizeString(client.CLI_EMAIL) === normalizeString(params.CLI_EMAIL)){
                throw new Error('El correo electrónico ' + params.CLI_EMAIL +' ya ha sido REGISTRADO por otro cliente!');
            }

        } else{
            return null;
        }
    }    
}

async function getByPhone(params) {
    
    const client = await db.Client.findOne({ where: { CLI_PHONE: params.CLI_PHONE } });

    if(!client) throw new Error( 'Número celular: ' + params.CLI_PHONE + ' NO ha sido registado en el sistema' ); 

    return client;
}

async function getByEmail(params) {
    
    let client = await db.Client.findOne({ where: { CLI_EMAIL: params.CLI_EMAIL} });

    if(!client){
        throw new Error( 'Cliente con el email: ' + params.CLI_EMAIL + ' NO ha sido registrado en el sistema' ); 
    }

    return client;    
}

async function create(params) {
 
    let client = await db.Client.findOne({
        where: {
            CLI_NAME: params.CLI_NAME, CLI_fLASTNAME: params.CLI_fLASTNAME, 
            CLI_sLASTNAME: params.CLI_sLASTNAME, CLI_PHONE: params.CLI_PHONE,
            CLI_EMAIL: params.CLI_EMAIL
    }});
    
    if(!client){
        client = await db.Client.create(params);        
    }

    return client;
}

async function _delete(params) {

    let client = await db.Client.findOne({ where: { CLI_ID: params.CLI_ID } });
    
    if(!client){
        throw new Error( 'Cliente con el ID: ' + params.CLI_ID + ' NO ha sido registado en el sistema' );
    }
    
    await client.destroy();
}