import { Sequelize, Op } from "sequelize";
import { db } from "../db";

export const quotesRepo = {
    getAll,
    getAllByMonth,     
    getByClient,
    getByClientAndPet,
    update,
    create,
    delete: _delete
};

async function getAll(params) {
    
    const startDate = new Date(params.QUO_DATE);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 8 );

    let quotes = await db.Quote.findAll({
        where: { 
            QUO_DATE :{
                [Op.gte]: startDate, // greater than or equal to
                [Op.lt]: endDate // less than
            },
        },
        include: [
            {
                model: db.Client,
                attributes: ["CLI_NAME", "CLI_fLASTNAME", "CLI_sLASTNAME"],
            },
            {
                model: db.Pet,
                attributes: ["PET_NAME"],
            },
            {
                model: db.ServicesXquote,
                include: [
                    {
                        model: db.Service,
                        attributes: ["SERV_DESCRIPTION"],
                    },
                ],
            },
        ],
        attributes: ['QUO_ID', 'QUO_DATE'],
    });

    return quotes;
}

async function getAllByMonth(params) {        
    
    var date = new Date(params.QUO_DATE);

    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    
    const quotesAvailable = await db.Quote.findAll({
        attributes: [ //convert date to correct time zone
            [Sequelize.literal("CONVERT_TZ(QUO_DATE, '+00:00', '-06:00')"), 'QUO_DATE'],
            'QUO_STATE'
        ],
        where:{
            [Sequelize.Op.and]: [
                Sequelize.where(Sequelize.fn('MONTH', Sequelize.col('QUO_DATE')), month),
                Sequelize.where(Sequelize.fn('YEAR', Sequelize.col('QUO_DATE')), year)
            ]
        }
    });            

    var dateObtained = quotesAvailable.map(quotes => {
        const dateObject = new Date(quotes.QUO_DATE);

        return {
            date: dateObject.toISOString().split('T')[0], // we get the date
            time: dateObject.toISOString().split('T')[1].slice(0, 5) // we get the time from th date
        };
    });            

    return dateObtained;
}

async function getByClient(params) {
       
    let quotes = await db.Quote.findAll({ where: { QUO_ID_CLIENT: params.QUO_ID_CLIENT, QUO_DATE:{
        [Op.gte]: params.QUO_DATE } // obtenemos las fechas a apartir de una fecha dada
    }});

    if(!quotes){
        throw new Error( 'El cliente no tiene citas registradas' ); 
    }    
    
    return quotes;    
}

async function getByClientAndPet(params) {
    
    const quotes = await db.Quote.findAll({ 
        where: { QUO_ID_CLIENT: params.QUO_ID_CLIENT, QUO_ID_PET: params.QUO_ID_PET },
        include: [
            {
                model: db.ReportQuote,
                attributes: ['RQUO_ID', 'RQUO_ID_QUOTE', 'RQUO_OBSERVATIONS', 'RQUO_REFERENCES'],
                required: true // appointments with associated report
            },
            {
                model: db.ServicesXquote,
                attributes: ['SXQ_ID_QUOTE', 'SXQ_ID_SERVICE'],
                required: true,
                include: [
                    {
                        model: db.Service,
                        attributes: ["SERV_DESCRIPTION"]
                    },
                ],
            },
        ],
        attributes: ['QUO_ID', 'QUO_ID_PET', 'QUO_ID_CLIENT', 'QUO_DATE',],       
        });
    
    return quotes;
}

async function update(params) {           

    let quote = await db.Quote.findOne({ where: { QUO_ID: params.QUO_ID} });

    if(!quote) throw new Error( 'Cita NO registrada en el sistema' );

    Object.assign(quote, params);

    await quote.save();    

    return quote;
}

async function create(params) {           

    let quote = await db.Quote.findOne({ where: { QUO_ID_PET: params.QUO_ID_PET, QUO_ID_CLIENT: params.QUO_ID_CLIENT, QUO_DATE: params.QUO_DATE } });

    if(!quote){
        quote = await db.Quote.create(params);        
    } else {
        throw new Error( 'Cliente y mascota con cita ya registrada en el sistema');
    }

    return quote;
}

async function _delete(quo_id) {

    let quote = await db.Quote.findOne({ where: { QUO_ID: quo_id } });
    
    if(!quote){
        throw new Error( 'La mascota no tiene citas registradas' );
    }
    
    await quote.destroy();    
}