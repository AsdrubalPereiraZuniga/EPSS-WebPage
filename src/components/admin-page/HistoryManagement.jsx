'use client'
import { clientService, quoteService } from "app/_services";
import { petService } from "app/_services";
import ModifyClientOptions from "components/form-page/ModifyClientOptions";
import { useState } from "react"
import ClientPetHistory from "./ClientPetHistory";
import AppointmentReportHistory from "./AppointmentReportHistory";
import AppointmentReportView from "./AppointmentReportView";

const HistoryManagement = () => {

    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        historyList: [],
        petsList: [],        
        customerInfo: {
            id: "",
            firstName:"",
            fLastName:"",
            sLastName:"",
            email: "",
            address: "",
            phone: ""
        },
        petInfo: {
            id: "",
            name: "",
            category:"",
            breed: ""
        },
        report: {
            id:"",            
            date:"",
            services:"",
            observations:"",
            references:""
        }
    });

    const [phoneSwitch, setPhoneSwitch] = useState(false);
    const [emailSwitch, setEmialSwitch] = useState(false);
    const [petSelected, setPetSelected] = useState(false);    
    const [reportSelected, setReportSelected] = useState(false);

    let clientObject;    

    const loadClient = () => {
        setFormData({
            ...formData,
            customerInfo: {
              ...formData.customerInfo,
              id: clientObject?.client?.CLI_ID,
              firstName: clientObject?.client?.CLI_NAME,
              fLastName: clientObject?.client?.CLI_fLASTNAME,
              sLastName: clientObject?.client?.CLI_sLASTNAME,
              email: clientObject?.client?.CLI_EMAIL,
              address: clientObject?.client?.CLI_ADDRESS,
              phone: clientObject?.client?.CLI_PHONE,
            },
        });
    }

    const loadPets = (list) => {                
        setFormData((prevData) => ({
            ...prevData,
            petsList: list,
        }));
    }

    const handlePetSelection = (pet) => {                
        setFormData({
            ...formData,
            petInfo: {
                ...formData.petInfo,
                id: pet.PET_ID,
                name: pet.PET_NAME,
                category: pet.TBL_PETCATEGORY.CAT_NAME,
                breed: pet.TBL_PETBREED.BRE_NAME
            },
        });
    }

    const handleReportSelection = (report) => {                
        setFormData({
            ...formData,
            report: {
                ...formData.report,
                id: report.TBL_REPORTQUOTE.RQUO_ID,
                date: report.QUO_DATE,
                services: report.TBL_SERVICESXQUOTEs.map(
                    service => service.TBL_SERVICE.SERV_DESCRIPTION
                ),
                observations: report.TBL_REPORTQUOTE.RQUO_OBSERVATIONS,
                references: report.TBL_REPORTQUOTE.RQUO_REFERENCES
            }
        });      
    }

    const loadHistory = (list) => {                
        setFormData((prevData) => ({
            ...prevData,
            historyList: list,
        }));
    }

    async function searchPets() {
        try {                        
            const pets = await petService.getByClient({'CLI_ID': clientObject?.client.CLI_ID});
            
            return pets?.pet;
        } catch (error) {
            alert(error.message);
        }
    }

    const handleNext = async () => {
        let isValid = true;

        if(currentStep === 1){

            if( !phoneSwitch && !emailSwitch ){ 
                isValid = false;
                alert("Debes seleccionar e ingresar el número de teléfono o correo electrónico del cliente");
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
                                                               
                        const list = await searchPets();                        
                                    
                        if(list.length === 0){
                            isValid = false;
                            alert("El cliente no posee mascotas registradas");
                        }
                        else {                                                        
                            loadPets(list);                                                        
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
                        const list = await searchPets();
                        
                        if(list.length === 0){
                            isValid = false;
                            alert("El cliente no posee mascotas registradas");
                        }
                        else{
                            loadPets(list);
                        }             

                    } catch (error) {
                        isValid = false;
                        alert(error.message);
                    } 
                }         
            }            
        }
        else if(currentStep === 2){            
            
            if(formData.petsList.length === 0){
                isValid = false;
                alert('El cliente no posee mascotas registradas');
            }
            else{
                
                if(petSelected){                                                        
                    const {id, name} = formData.petInfo;

                    if(!id&& !name){
                        isValid = false;
                        alert('ID y nombre de la mascota inválidos');
                    }
                    else{                        

                        const reports = await quoteService.getByClientAndPet({
                            'QUO_ID_CLIENT': formData.customerInfo.id,
                            'QUO_ID_PET': formData.petInfo.id
                        });                        
                        
                        if(reports.quotes.length === 0){
                            isValid = false;
                            alert('La mascota seleccionada no posee reportes');
                        }
                        else{
                            loadHistory(reports.quotes);                            
                        }
                    }                                      
                }
                else{
                    isValid = false;
                    alert('Debes seleccionar una mascota para continuar');
                }
            }
        }
        else if(currentStep === 3){

            if(!reportSelected){
                isValid = false;
                alert('Debes seleccionar un reporte');
            }
            else{
                
            }
        }
        if( isValid && currentStep < 5){
            setCurrentStep( currentStep + 1);
        }
    }    

    const handleInputChange = (e) => {                
        const { name, value } = e.target;
        if(currentStep === 1){
            setFormData({
                ...formData,
                customerInfo: {
                    ...formData.customerInfo,
                    [name]: value,
                },
            });
        }
        else if(currentStep === 2){
            setFormData({
                ...formData,
                petInfo:{
                    ...formData.petInfo,
                    [name]: value,
                },
            });
        }        
    }

    const handleBack = () => {
        if(currentStep > 1){
            setCurrentStep(currentStep - 1);
        }
    };

    return (
        <div className="w-full max-w-5xl ml-0 mt-08">
            <div className="flex flex-col justify-between items-start mb-12">
                <h1 className="text-4xl font-bold text-[#076986]"> Gestión de Historial de Citas </h1>
                <p className="text-lg text-[#076986] mt-2"> En esta sección puedes visualizar el historial de los servicios aplicados a los pacientes </p>
            </div>
            <div className="flex-grow md:pl-8">
                {/* Renderizar los componentes */ }
                { currentStep === 1 && (
                    <ModifyClientOptions
                        formData={formData}                        
                        phoneSwitch={phoneSwitch}
                        setPhoneSwitch={setPhoneSwitch}
                        emailSwitch={emailSwitch}
                        setEmialSwitch={setEmialSwitch}
                        handleInputChange={handleInputChange}
                        setFormData={setFormData}
                        isHistory={true}
                    />
                )}
                { currentStep === 2 && (
                    <ClientPetHistory
                        formData={formData}
                        petSelected={petSelected}
                        setPetSelected={setPetSelected}
                        handlePetSelection={handlePetSelection}
                    />
                )}
                { currentStep === 3 && (
                    <AppointmentReportHistory
                        formData={formData}
                        reportSelected={reportSelected}
                        setReportSelected={setReportSelected}
                        handleReportSelection={handleReportSelection}
                    />
                )}
                { currentStep === 4 && (
                    <AppointmentReportView
                        formData={formData}
                    />
                )}
            </div>
            {/* Botones de navegación */}
            {currentStep !== 4 ? (
                <div className="flex justify-center space-x-4 mt-8">
                {currentStep > 1 && (
                    <button
                    onClick={handleBack}
                    className="bg-[#dd5353] text-white px-6 py-3 rounded-lg text-lg"
                    >
                    Atrás
                    </button>
                )}
                <button
                    onClick={handleNext}
                    className="bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg"
                >
                    Siguiente
                </button>
                </div>
            ) : (
                <div className="flex justify-center mt-8">
                <button
                    onClick={() => router.push("/dashboard")}
                    className="bg-[#0193bd] text-white px-6 py-3 rounded-lg text-lg font-bold hover:bg-[#017aa0] transition-all duration-300"
                >
                    Continuar
                </button>
                </div>
            )}
        </div>                    
    )
}

export default HistoryManagement;