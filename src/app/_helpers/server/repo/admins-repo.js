import { db } from "../db";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from 'dotenv';
config();

export const adminsRepo = {
    authenticate,
    getAll,
    getByName,        
    create,    
    update,
    delete: _delete
};

async function authenticate({ADM_NAME, ADM_PASSWORD}) {            
    
    const admin = await db.Admin.scope('withPassword').findOne({ where: { ADM_NAME: ADM_NAME }});
    
    if(!(admin && bcrypt.compareSync(ADM_PASSWORD, admin.ADM_PASSWORD) )){
        throw new Error( 'Administrador o contraseña incorrectos' );        
    }

    //create admin token
    const token = jwt.sign({sub: admin.ADM_ID}, process.env.JWT_SECRET, {expiresIn: '7d'});

    const adminJson = admin.get();
    delete adminJson.ADM_PASSWORD;

    return {
        admin: adminJson,
        token
    };
}

async function getAll() {
    return await db.Admin.findAll();
}

async function getByName(params) {
    
    const admin = await db.Admin.findOne({ where: { ADM_NAME: params.ADM_NAME} });

    if(!admin) 
        throw new Error('Administrador con el nombre: ' + params.ADM_NAME + ' NO ha sido registado en el sistema' ); 

    return admin;
}

async function update(params) {    
    
    const admin = await db.Admin.scope('withPassword').findOne({ where: { ADM_NAME: params.ADM_NAME }});
    
    if(!(admin && bcrypt.compareSync(params.ADM_PASSWORD, admin.ADM_PASSWORD) )){
        throw new Error( 'Administrador o contraseña incorrectos' );        
    }    
    
    if(params.ADM_NEW_PASSWORD){
        params.ADM_PASSWORD = bcrypt.hashSync(params.ADM_NEW_PASSWORD, 10);
    }

    const adminData = params;    
    delete adminData.ADM_NEW_PASSWORD;    
    
    Object.assign(admin, adminData);    
    
    await admin.save();
    const adminJSON = admin.get();
    delete adminJSON.ADM_PASSWORD;        
    
    return adminJSON;
}

async function create(params) {
 
    if( await db.Admin.findOne({ where: { ADM_NAME: params.ADM_NAME } }) ){
        throw new Error('Administrador con el nombre: ' + params.ADM_NAME + ' ya registrado en el sistema');
    }        
    
    const admin = new db.Admin(params);        

    if(params.ADM_PASSWORD){
        admin.ADM_PASSWORD = bcrypt.hashSync(params.ADM_PASSWORD, 10);
    }    

    await admin.save();
    
    return admin;
}

async function _delete(params) {

    let admin = await db.Admin.findOne({ where: { ADM_NAME: params.ADM_NAME } });
    
    if(!admin){
        throw new Error( 'Administrador con el nombre: ' + params.ADM_NAME + ' NO registrado en el sistema');
    }
    
    await admin.destroy();
}