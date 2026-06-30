import { db } from "../db";

export const reportQuoteRepo = {
    getAll,
    getByQuote,        
    create,    
    delete: _delete
};

async function getAll() {
    return await db.ReportQuote.findAll();
}

async function getByQuote(params) {
       
    let report = await db.ReportQuote.findOne({ where: { RQUO_ID_QUOTE: params.RQUO_ID_QUOTE } });       

    return report;    
}

async function create(params) {           

    let report = await db.ReportQuote.findOne({ where: { RQUO_ID_QUOTE: params.RQUO_ID_QUOTE } });

    if(!report){
        report = await db.ReportQuote.create(params);        
    }

    return report;
}

async function _delete(params) {

    let report = await db.ReportQuote.findOne({ where: { RQUO_ID_QUOTE: params.RQUO_ID_QUOTE } });
    
    if(!report){
        throw new Error( 'La cita NO tiene reportes' );
    }
    
    await report.destroy();
}