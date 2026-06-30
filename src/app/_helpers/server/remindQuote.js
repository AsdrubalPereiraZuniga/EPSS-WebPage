import { Sequelize } from "sequelize";
import cron from 'node-cron';
import { db } from "./db.js";
import { brevoRepo } from "./repo/brevo-repo.js";

export const remindQuote = {
    checkQuotes
}

async function checkQuotes( ) {

    const currentDate = new Date();
    const tomorrowDate = new Date(currentDate);
    tomorrowDate.setDate(currentDate.getDate() + 1);    
    
    const endQuoteDate = new Date(tomorrowDate.setHours(23, 59, 59, 999));
    tomorrowDate.setHours(0, 0, 0, 0);

    if(!db.initialized){
        await db.initialize();
    }
    
    const dbQuotes = await db.Quote.findAll({ 
        where: { 
            QUO_DATE: {  
                [Sequelize.Op.between]: [tomorrowDate, endQuoteDate]
            }
        }
    });        

    const clientIds = dbQuotes.map(quote=> quote.QUO_ID_CLIENT);    
    const dbClients = await db.Client.findAll({ 
        where: {        
            CLI_ID: {
                [Sequelize.Op.in]: clientIds
            }
        },
        attributes: ['CLI_ID', 'CLI_NAME', 'CLI_FLASTNAME', 'CLI_SLASTNAME', 'CLI_EMAIL']
    });        

    dbQuotes.forEach(quote => {
        const client = dbClients.find(client => client.CLI_ID === quote.QUO_ID_CLIENT);

        if(client){                  
                  
            let completeName = client.dataValues.CLI_NAME +' '+ client.dataValues.CLI_FLASTNAME +' '+ client.dataValues.CLI_SLASTNAME;
            const brevoData = {
                clientName: completeName,
                clientEmail: client.dataValues.CLI_EMAIL,
                date: quote.QUO_DATE
            }
    
            brevoRepo.remindQuote(brevoData);
        }
    });    
}

if(cron){    
    
    // cron function to programming a runtime    
    cron.schedule('* * * * *', checkQuotes, {
        /*                 +-> week day 
                         +-> month
                       +-> month day
                     +-> hour (0 - 23)
                   +-> minute (0 - 59)
        */
        timezone: 'America/Costa_Rica' //time zone        
    });    
} else{
    console.log("CRON not initialize");
}