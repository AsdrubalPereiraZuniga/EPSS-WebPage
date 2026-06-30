"use client";
import { useState, useCallback } from "react";
import SelectionServices from "./ServicesSelection";
import PersonalInfo from "./PersonalInfo";
import PetInfo from "./PetInfo";
import DateSelection from "./DateSelection";
import FormInfo from "./FormInfo";
import Image from "next/image";
import { BlueLogo } from "../../../public/images";
import { clientService } from '../../app/_services';
import { petBreedService } from "../../app/_services";
import { quoteService } from "../../app/_services";
import { servicesService } from "../../app/_services";
import { petCategoryService } from "../../app/_services";
import { petService } from "../../app/_services";

const steps = [
  { id: 1, title: "Servicios a ofrecer" },
  { id: 2, title: "Información del cliente" },
  { id: 3, title: "Información de la mascota" },
  { id: 4, title: "Seleccionar fecha y hora" },
  { id: 5, title: "Confirmación" },
];

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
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
    petInfo: {
      name: "",
      age: "",
      gender: "",
      breed: "",
      size: "",
      category: "",
    },
    appointment: {
      date: "",
      time: "",
    },
  });
  

const handleNext = async () => {
  let isValid = true;

  if (currentStep === 1 && formData.services.length === 0) {
    isValid = false;
    alert("Seleccione al menos un servicio.");
  } else if (currentStep === 2) {
    const { firstName, fLastName, sLastName, email, address, phone } = formData.customerInfo;
  
    if (!firstName || !fLastName || !sLastName || !email || !address || !phone) {
      isValid = false;
      alert("Todos los campos deben estar llenos en la información del cliente.");
    }
  
    const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{8}$/;
  
    if (!namePattern.test(firstName)) {
      isValid = false;
      alert("El nombre solo debe contener letras.");
    } else if (!namePattern.test(fLastName)) {
      isValid = false;
      alert("El primer apellido solo debe contener letras.");
    } else if (!namePattern.test(sLastName)) {
      isValid = false;
      alert("El segundo apellido solo debe contener letras.");
    } else if (!emailPattern.test(email)) {
      isValid = false;
      alert("Por favor, ingrese un correo electrónico válido.");
    } else if (!phonePattern.test(phone)) {
      isValid = false;
      alert("Por favor, ingrese un número de teléfono válido (solo 8 dígitos).");
    }
    
    if(isValid){
      try {
        const customerData = {
          CLI_NAME: formData.customerInfo.firstName,
          CLI_fLASTNAME: formData.customerInfo.fLastName,
          CLI_sLASTNAME: formData.customerInfo.sLastName, 
          CLI_EMAIL: formData.customerInfo.email,
          CLI_ADDRESS: formData.customerInfo.address,
          CLI_PHONE: formData.customerInfo.phone
        }
        const currentClient = await clientService.getOne(customerData);        
        
        if(!currentClient.client){
          isValid = true;
        }
      } catch (error) {
        isValid = false;
        alert(error.message);
      }
    }
  } else if (currentStep === 3) {
    const { name, age, gender, breed, size, category } = formData.petInfo;
    if (!name || !age || !gender || !breed || !size || !category) {
      isValid = false;
      alert("Todos los campos deben estar llenos en la información de la mascota.");
    }
  } else if (currentStep === 4) {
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

  const handleServiceSelection = (service) => {
    setFormData({
      ...formData,
      services: formData.services.includes(service)
        ? formData.services.filter((s) => s !== service)
        : [...formData.services, service],
    });
  };

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
  
    if (currentStep === 2) {
      setFormData((prev) => ({
        ...prev,
        customerInfo: {
          ...prev.customerInfo,
          [name]: value,
        },
      }));
    } else if (currentStep === 3) {
      setFormData((prev) => ({
        ...prev,
        petInfo: {
          ...prev.petInfo,
          [name]: value,
        },
      }));
    } else if (currentStep === 4) {
      setFormData((prev) => ({
        ...prev,
        appointment: {
          ...prev.appointment,
          [name]: value,
        },
      }));
    }
  }, [currentStep]);  
  
    const handleSubmit = async () => {
      try {        

        //Create client
        const clientData = {
          CLI_NAME: formData.customerInfo.firstName,
          CLI_fLASTNAME: formData.customerInfo.fLastName,
          CLI_sLASTNAME: formData.customerInfo.sLastName, 
          CLI_EMAIL: formData.customerInfo.email,
          CLI_ADDRESS: formData.customerInfo.address,
          CLI_PHONE: formData.customerInfo.phone
        }
        const newClient = await clientService.register(clientData);
        const clientId = newClient?.client?.CLI_ID;
        
        //Register or find pet category and breed
        const catData = {
          CAT_NAME: formData.petInfo.category
        }
        const petCategory = await petCategoryService.getByName(catData);
        const petCategoryId = petCategory?.category?.CAT_ID;        
        
        const breedData = {
          BRE_NAME: formData.petInfo.breed
        }
        const petBreed = await petBreedService.getByName(breedData);
        const petBreedId = petBreed?.breed?.BRE_ID;        
        
        //Register pet
        const gender = formData.petInfo.gender === 'Macho' ? 'M' : 'F';
        const size = formData.petInfo.size === 'Pequeño' ? 'L' : formData.petInfo.size === 'Mediano' ? 'M' : 'B';

        const petData = {
          PET_ID_CLIENT: clientId,
          PET_ID_CATEGORY: petCategoryId,
          PET_ID_BREED: petBreedId,
          PET_NAME: formData.petInfo.name,
          PET_GENDER: gender,
          PET_AGE: formData.petInfo.age,
          PET_SIZE: size,
        };        
        
        const newPet = await petService.register(petData);
        const petId = newPet?.pet?.PET_ID;
        
        //Register quote
        const servData = {
          services: formData.services.map(service => ({ SERV_DESCRIPTION: service }))
        };

        const servicesDB = await servicesService.getByNames(servData);
        
        const serviceIds = servicesDB?.services?.map(service => ({ SERV_ID: service.SERV_ID })) || [];

        const quoDate = new Date(formData.appointment.date);      
        const [hours, minutes] = formData.appointment.time.split(':').map(Number);
        quoDate.setHours(hours, minutes, 0, 0);  

        const quoteData = {
          services: serviceIds,
          QUO_ID_CLIENT: clientId,
          QUO_ID_PET: petId,
          QUO_DATE: quoDate,
          QUO_STATE: "A",
        };
        await quoteService.register(quoteData);        
        
        const brevoServices = formData.services.map(service => ({
          name: service
        }));                   

        const customerName = clientData.CLI_NAME+' '+clientData.CLI_fLASTNAME+' '+clientData.CLI_sLASTNAME;
        const confirmData = {            
            clientEmail: clientData.CLI_EMAIL,
            clientName: customerName,            
            date: quoDate,            
            pet: petData.PET_NAME,
            services: brevoServices
        }
        await quoteService.confirmBrevo(confirmData);

        window.location.href = "/";
        alert("Cita confirmada.");
      } catch (error) {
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
            <SelectionServices
              formData={formData}
              handleServiceSelection={handleServiceSelection}
              setFormData={setFormData}
            />
          )}
          {currentStep === 2 && (
            <PersonalInfo
              formData={formData}
              handleInputChange={handleInputChange}
            />
          )}
          {currentStep === 3 && (
            <PetInfo
              formData={formData}
              handleInputChange={handleInputChange}
            />
          )}
          {currentStep === 4 && (
            <DateSelection
              formData={formData}
              handleInputChange={handleInputChange}
            />
          )}
          {currentStep === 5 && <FormInfo formData={formData} />}

          {/* Botones de navegación */}
          <div className="flex justify-center space-x-4 mt-8">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="bg-[#dd5353] text-white px-6 py-3 rounded-lg text-lg"
              >
                Atrás
              </button>
            )}
            {currentStep < steps.length ? (
              <button
                onClick={handleNext}                
                className="bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg"
              >
                Siguiente
              </button>
            ) : (
              <button
                onClick={handleSubmit}                
                className="bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg"
              >
                Confirmar
              </button>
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

export default MultiStepForm;