
import brevo from '@getbrevo/brevo';

export const brevoRepo = {
  confirm,
  getDateTime,  
  cancel,
  update,  
  remindQuote,
  shoppingCart  
};
  // instance
  let apiInstance = new brevo.TransactionalEmailsApi();

  // config authentic apy key
  let apiKey = apiInstance.authentications['apiKey'];
  apiKey.apiKey = process.env.API_KEY_BREVO;

  // create email trassactional object
  let sendSmtpEmail = new brevo.SendSmtpEmail();

async function confirm(params) {              
  const dateTime = getDateTime(params.date);
  
  sendSmtpEmail = {
      to: [{
          email: params.clientEmail,
          name: params.clientName
      }],
      templateId: 1,
      params: {
          title: 'Confirmación de Cita',
          clientName: params.clientName,
          clientEmail: params.clientEmail,
          reason: 'confirmación', 
          date: dateTime.date,
          hour: dateTime.time,
          pet: params.pet,
          services: params.services           
      },
      headers: {
          'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
      }
  };
  try {
    apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Email enviado');              
  } catch (error) {
    throw new Error('Error al cosumir la BREVO API confirm: ', error);                
  }    
}

async function cancel(params) {        
  const dateTime = getDateTime(params.date);
  sendSmtpEmail = {
      to: [{
          email:  params.clientEmail,
          name: params.clientName
      }],
      templateId: 2,
      params: {
          title: 'Cancelación de Cita',
          clientName: params.clientName,
          clientEmail: params.clientEmail,
          reason: 'cancelación', 
          date: dateTime.date,
          hour: dateTime.time,
          pet: params.pet
      },
      headers: {
          'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
      }
  };
  try {
    apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Email enviado');              
  } catch (error) {
    throw new Error('Error al cosumir la BREVO API cancel: ', error);                
  }    
}

async function update(params) {        
  const dateTime = getDateTime(params.date);
  sendSmtpEmail = {
      to: [{
          email:  params.clientEmail,
          name: params.clientName
      }],
      templateId: 7,
      params: {
          title: 'Modificación de Cita',
          clientName: params.clientName,
          clientEmail: params.clientEmail,
          reason: 'modificación', 
          date: dateTime.date,
          hour: dateTime.time                  
      },
      headers: {
          'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
      }
  };
  try {
    apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Email enviado');              
  } catch (error) {
    throw new Error('Error al cosumir la BREVO API update: ', error);                
  }    
}

function remindQuote(params){

  const dateTime = getDateTime(params.date);
  sendSmtpEmail = {
      to: [        
        {
          email: 'asdrubalperezu75a.z@gmail.com',
          name: params.clientName
        }
      ],
      templateId: 8,
      params: {
          title: 'Recordatorio de Cita',
          clientName: params.clientName,
          clientEmail: params.clientEmail,
          reason: 'recordatorio', 
          date: dateTime.date,
          hour: dateTime.time,
      },
      headers: {
          'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
      }
  };
  try {
    apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log('Email enviado');              
  } catch (error) {
    throw new Error('Error al cosumir la BREVO API remindQuote: ', error);                
  }    
}

function shoppingCart(params) {  
  const emails = [
    {
      to: [{
        email: params.clientEmail,
        name: params.clientName
      }],
      templateId: 4,
      params: {
        title: 'Apartado de Productos',
        clientName: params.clientName,
        clientEmail: params.clientEmail,
        products: params.products,
        total: params.total
      },
      headers: {
        'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
      }
    },
    {
      to: [{
        email: 'asdrubalperezu75a.z@gmail.com',
        name: 'Ever´s Pet Shop & Salon Web Page'
      }],
      templateId: 10,
      params: {
        title: 'Apartado de Productos',
        clientName: params.clientName,
        clientEmail: params.clientEmail,        
        products: params.products,
        total: params.total
      }
    }
  ];
  try {
    emails.forEach(emailConfig => {
      sendSmtpEmail = {
        ...emailConfig,
        headers: {
          'X-Mailin-custom': 'custom_header_1:custom_value_1|custom_header_2:custom_value_2'
        }
      };
      apiInstance.sendTransacEmail(sendSmtpEmail);
    });    
    console.log('Emails enviados');      
  } catch (error) {
    throw new Error('Error al cosumir la BREVO API shopping: ', error);                
  }    
}

function getDateTime(params) {  
  
  var quoDate = new Date(params);  
  var hour = quoDate.getHours().toString().padStart(2, '0');
  var minutes = quoDate.getMinutes().toString().padStart(2, '0');  
  var time = `${hour}:${minutes}`

  const dateTime = {
    date: quoDate.toLocaleDateString(),
    time: time
  };

  return dateTime;
}