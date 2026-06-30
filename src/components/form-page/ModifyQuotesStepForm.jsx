"use client";
import { useState, useEffect } from "react";
import { BlueLogo } from "../../../public/images";
import ModifyClientOptions from "./ModifyClientOptions";
import ServicesSelection from "./ServicesSelection";
import ModifyQuotes from "./ModifyQuotes";
import DateSelection from "./DateSelection";
import FormModifyQuoteInfo from "./FormModifyQuoteInfo";
import Image from "next/image";

import { clientService } from "app/_services";
import { quoteService } from "app/_services";
import { servicesXquoteService } from "app/_services";
import { servicesService } from "app/_services";

const steps = [
  { id: 1, title: "Información del cliente" },
  { id: 2, title: "Seleccionar cita" },
  { id: 3, title: "Seleccionar servicios" },  
  { id: 4, title: "Seleccionar fecha y hora" },
  { id: 5, title: "Confirmación" },
];

const ModifyQuoteStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [hideButtons, setHideButtons] = useState(false);
  const [formData, setFormData] = useState({
    quotesList: [], //listado de citas del cliente en la BD
    services: [],
    atHome: false,
    customerInfo: {     
      firstName: "",
      fLastName: "",
      sLastName: "",
      email: "",
      address: "",
      phone: "",
    },
    appointment: {
      id: "",
      id_pet: "",
      id_client: "",          
      date: "",
      time:""   
    },
  });

const [phoneSwitch, setPhoneSwitch] = useState(false);
const [emailSwitch, setEmialSwitch] = useState(false);
const [quoteSelected, setQuoteSelected] = useState(false);

let clientObject;
let serviceIds;

async function searchQuotes(){
  try {
    const currentDate = new Date();  // fecha actual en el navegador
    
    const quoteListData = {
      QUO_ID_CLIENT: clientObject?.client?.CLI_ID,
      QUO_DATE: currentDate             
    }                        

    const list = await quoteService.getByClient(quoteListData);        
    
    return list?.quotes;

  } catch (error) {
    isValid = false;
    alert(error.message);
  }
}

const loadQuotesList = (list) => {
  setFormData((prevData) => ({
    ...prevData,
    quotesList: list,
  }));
}

const loadClient = () => {
  setFormData({
    ...formData,
    customerInfo: {
      ...formData.customerInfo,
      firstName: clientObject?.client?.CLI_NAME,
      fLastName: clientObject?.client?.CLI_fLASTNAME,
      sLastName: clientObject?.client?.CLI_sLASTNAME,
      email: clientObject?.client?.CLI_EMAIL,
      address: clientObject?.client?.CLI_ADDRESS,
      phone: clientObject?.client?.CLI_PHONE,
    },
  });
}

const handleNext = async () => {
  let isValid = true;
  
  if (currentStep === 1) {

      if( !phoneSwitch && !emailSwitch){
        isValid = false;
        alert("Debes seleccionar e ingresar el número de teléfono o correo electrónico"); 
      }
      else if(phoneSwitch){         

        const phonePattern = /^[0-9]{8}$/;
        const enteredPhone = formData.customerInfo.phone;

        if (!phonePattern.test(enteredPhone)) {
          isValid = false;
          alert("Por favor, ingrese un número de teléfono válido (solo 8 dígitos).");
        }
        else{
          const clientPhoneData = {
            CLI_PHONE: enteredPhone
          }
          try {               
            
            clientObject = await clientService.getByPhone(clientPhoneData);                                                                                 
            loadClient();                                            
            const list = await searchQuotes();

            if(list.length === 0){
              isValid = false;
              alert("El cliente no posee citas agendadas");
            }
            else{
              loadQuotesList(list);
            }  
            
          } catch (error) {
            isValid = false;
            alert(error.message);
          }                
        }                  
      } 
      else if(emailSwitch){        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const enteredEmail = formData.customerInfo.email;

        if (!emailPattern.test(enteredEmail)) {
          isValid = false;
          alert("Por favor, ingrese un correo electrónico válido.");
        }
        else{
          const clientEmailData = {
            CLI_EMAIL: enteredEmail
          }
          try {

            clientObject = await clientService.getByEmail(clientEmailData);                                                            
            loadClient();
            const list = await searchQuotes();
             
            if(list.length === 0){
              isValid = false;
              alert("El cliente no posee citas agendadas");
            }
            else{
              loadQuotesList(list);
            }             

          } catch (error) {
            isValid = false;
            alert(error.message);
          } 
        }                       
      }
  }
  else if (currentStep === 2) {

      if(formData.quotesList.length === 0){
        isValid = false;
        alert("El cliente no posee citas agendadas");    
      }             
      else{
        if(quoteSelected){
          const {id, id_pet, id_client, date, time} = formData.appointment;                                                                 
          
          if(!id&& !id_pet && !id_client && !date && time===""){
            isValid = false;
            alert("Fecha y hora de cita inválidas");
          }
        } 
        else {
          isValid = false;
          alert("Debes seleccionar una cita para continuar");
        }
      }
  }  
  else if (currentStep === 4) {    

    const { date, time } = formData.appointment;
    if (!date || !time) {
      isValid = false;
      alert("Seleccione una fecha y hora para su cita.");
    }            
  }

  if (isValid && currentStep < steps.length) {
    setCurrentStep(currentStep + 1);
  }
};

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }; 
  
  const handleQuoteSelection = (quote) => {
    setFormData({
      ...formData,
      appointment: {
        ...formData.appointment,
        id: quote.QUO_ID,
        id_pet: quote.QUO_ID_PET,
        id_client: quote.QUO_ID_CLIENT,
        date: quote.QUO_DATE,
        time: ""
      },
    });
  };

  const handleServiceSelection = (service) => {
    setFormData({
      ...formData,
      services: formData.services.includes(service)
        ? formData.services.filter((s) => s !== service)
        : [...formData.services, service],
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (currentStep === 1) {      
      setFormData({
        ...formData,
        customerInfo: {
          ...formData.customerInfo,
          [name]: value,
        },
      });
    }    
    else if (currentStep === 4) {
      setFormData({
        ...formData,
        appointment: {
          ...formData.appointment,
          [name]: value,
        },
      });
    }
  };
  
  const handleSubmit = async () => {
    try {
      setHideButtons(true);
      setShowConfirmation(true);
      
      if(formData.services.length > 0){
        const servData = {
          services: formData.services.map(service => ({ SERV_DESCRIPTION: service }))
        };                    
        try {
          const servicesDB = await servicesService.getByNames(servData);                    
          serviceIds = await servicesDB?.services?.map(service => ({ SXQ_ID_SERVICE: service.SERV_ID })) || [];             
        } catch (error) {
          alert(error.message);
        }        
      }      
      const quoDate = new Date(formData.appointment.date);      
      const [hours, minutes] = formData.appointment.time.split(':').map(Number);
      quoDate.setHours(hours, minutes, 0, 0);  

      const quoObject = {
        QUO_ID: formData.appointment.id,
        QUO_DATE: quoDate
      }

      const quoteUpdated = await quoteService.qUpdate(quoObject);                

      if(formData.services.length>0){          
        const servicesXquoteObject = {
          services: serviceIds,
          SXQ_ID_QUOTE: formData.appointment.id
        }          
        
        await servicesXquoteService.update(servicesXquoteObject);          
      }  

      if(quoteUpdated){                              
        const customerName = formData.customerInfo.firstName+
        ' '+formData.customerInfo.fLastName+' '+formData.customerInfo.sLastName;
        
        const brevoUpdate = {                         
          clientName: customerName,
          clientEmail: formData.customerInfo.email,
          reason: 'modificación', 
          date: quoteUpdated?.quote?.QUO_DATE                                          
        }

        await quoteService.updateBrevo(brevoUpdate);
      }
      
    } catch (error) {
      setHideButtons(false);
      setShowConfirmation(false);
      alert(error.message);        
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#f4f7f6] p-4">
      {/* Barra de pasos para pantallas móviles */}
      <div className="md:hidden mb-8">
        <div className="flex justify-between space-x-2 px-4 lg:px-10">
          {steps.map((step) => (
            <div key={step.id} className="text-center">
              <div
                className={`w-8 h-8 rounded-full mx-auto mb-2 shadow-lg ${
                  step.id === currentStep || step.id < currentStep
                    ? "bg-[#0193bd] text-white"
                    : "bg-white text-gray-500"
                } flex items-center justify-center text-lg`}
              >
                {step.id}
              </div>
              {step.id === currentStep && (
                <p className="text-lg text-[#0193bd]">{step.title}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contenido del formulario */}
      <div className="md:flex w-full px-4 lg:px-10 mt-4">

        {/* Barra de pasos en pantallas grandes */}
        <div className="hidden md:flex flex-col items-start pr-8 border-r border-gray-200">
        <div className="flex justify-center w-full mb-8">
    <Image
      src={BlueLogo}
      alt="Mascotas"
      width={200}
      height={200} 
      objectFit="contain"
      className="h-auto w-auto max-w-[350px] max-h-[350px] lg:max-w-[400px] lg:max-h-[400px]"
    />
  </div>
          {steps.map((step) => (
            <div
              key={step.id}
              className={`flex items-center mb-6 ${
                step.id === currentStep || step.id < currentStep
                  ? "text-[#0193bd]"
                  : "text-gray-500"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg ${
                  step.id === currentStep || step.id < currentStep
                    ? "bg-[#0193bd] text-white"
                    : "bg-white text-gray-500"
                }`}
              >
                {step.id}
              </div>
              <p
                className={`ml-4 text-xl ${
                  step.id === currentStep || step.id < currentStep
                    ? "text-[#0193bd]"
                    : "text-gray-500"
                }`}
              >
                {step.title}
              </p>
            </div>
          ))}
        </div>

        <div className="flex-grow md:pl-8">
          {/* Renderiza los componentes según el paso actual */}
          {currentStep === 1 && (
            <ModifyClientOptions
              formData={formData}
              phoneSwitch={phoneSwitch}
              setPhoneSwitch={setPhoneSwitch}
              emailSwitch={emailSwitch}
              setEmialSwitch={setEmialSwitch}
              handleInputChange={handleInputChange}
              setFormData={setFormData}
              isHistory={false}
            />
          )}
          {currentStep === 2 && (
            <ModifyQuotes
              formData={formData}
              quoteSelected={quoteSelected}
              setQuoteSelected={setQuoteSelected}
              handleQuoteSelection={handleQuoteSelection}
            />
          )}
          {currentStep === 3 && (
            <ServicesSelection
              formData={formData}              
              handleServiceSelection={handleServiceSelection}
              setFormData={setFormData}
            />
          )}
          {currentStep === 4 && (
            <DateSelection
              formData={formData}
              handleInputChange={handleInputChange}
            />
          )}
          {currentStep === 5 && <FormModifyQuoteInfo formData={formData} showConfirmation={showConfirmation} />}

          {/* Botones de navegación */}
          <div className="flex justify-center space-x-4 mt-8">
            {currentStep > 1 && !hideButtons && (
              <button
                onClick={handleBack}
                className={`bg-[#dd5353] text-white px-6 py-3 rounded-lg text-lg`}
              >
                Atrás
              </button>
            )}            
            {currentStep < 5 && !hideButtons ? (
              <button
                onClick={handleNext}
                className="bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg"
              >
                Siguiente
              </button>
            ) : (
              !hideButtons && (
                <button
                  onClick={handleSubmit}
                  className={`bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg`}
                >
                  Confirmar
                </button>
              )
            )}
            <button
              onClick={() => (window.location.href = "/")}
              className="bg-[#dd5353] text-white px-6 py-3 rounded-lg text-lg"
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModifyQuoteStepForm;