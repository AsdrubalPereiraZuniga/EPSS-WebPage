import { db } from "../db";

export const measuresRepo = {
    getAll,
    getByUnit,    
    create, 
    delete: _delete
};

async function getAll() {
    return await db.Measure.findAll();
}

async function getByUnit(params) {
    
    const measure = await db.Measure.findOne({ where: { MEAS_UNIT: params.MEAS_UNIT} });

    if(!measure) throw new Error( 'La unidad de medida: ' + params.MEAS_UNIT + ' No ha sido registrada en el sistema' ); 

    return measure;
}

async function create(params) {           

    let measure = await db.Measure.findOne({ where: { MEAS_UNIT: params.MEAS_UNIT} });

    if(!measure){
        measure = await db.Measure.create(params);        
    }

    return measure;
}

async function _delete(params) {

    let measure = await db.Measure.findOne({ where: { MEAS_UNIT: params.MEAS_UNIT} });
    
    if(!measure){
        throw new Error( 'La unidad de medida: ' + params.MEAS_UNIT + ' No ha sido registrada en el sistema' ); 
    }
    
    await measure.destroy();
}