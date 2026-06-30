import { useState } from "react";
import AppointmentManagement from "./AppointmentManagement";

import { reportQuoteService } from "app/_services";

const AppointmentReportForm = ({ appointment }) =>{    
    const [formData, setFormData] = useState(
        appointment || {
            id: "",
            client: "",
            pet: "",
            date: "",
            observations: "",
            image: null
        }
    );

    const [isCancel, setIsCancel] = useState(false);
    const [onSave, setOnSave] = useState(false);

    const handleCancel = () => {
        setIsCancel(true);
    }    

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if(name === 'image'){
            setFormData({...formData, image: files[0] });            
        }
        else{
            setFormData({...formData, [name]: value});
        }
    };

    const handleSubmit = async () => {
        try {
          if (!formData.observations || !formData.image) {
            alert("Campos requeridos están vacíos");
            return;
          }
      
          let imageUrl = null;
      
          if (formData.image && typeof formData.image !== "string") {
            const formImage = new FormData();
            formImage.append("image", formData.image);
      
            const res = await fetch("/api/upload", {
              method: "POST",
              body: formImage,
            });
      
            const uploadResult = await res.json();
            if (!res.ok) throw new Error(uploadResult.message);
      
            imageUrl = uploadResult.url;
          }
      
          const data = {
            RQUO_ID_QUOTE: appointment.id,
            RQUO_REFERENCES: imageUrl,
            RQUO_OBSERVATIONS: formData.observations
          };
      
          const report = await reportQuoteService.register(data);
          alert(report.message);
      
          setOnSave(true);
        } catch (error) {
          alert(error.message);
        }
    };
      

  return(
    <div className="w-full max-w-5xl ml-0 mt-8">
        {/* Renderizar al menú de citas */}
        { isCancel || onSave ? (
            <AppointmentManagement/>
        ) : (
            <>
                {/* Título */}
                <div className="flex flex-col justify-between items-start mb-10">
                    <h1 className="text-4xl font-bold text-[#076986]"> Reporte de Cita </h1>
                    <p className="text-lg text-[#076986] mt-2">
                        El reporte de las citas atendidas nos proporciona un historial de los servicios aplicados 
                        a los pacientes.
                    </p>
                </div>
                <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-6">  

                    {/* Formulario */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col">
                            <p>Cliente</p>
                            <input
                                type="text"
                                name="client"
                                value={formData.name}
                                readOnly                                
                                className="border p-2 rounded-md"
                            />
                        </div>                                    
                        <div className="flex flex-col">
                            <p>Mascota</p>
                            <input 
                                type="text"
                                name="pet"
                                value={formData.pet}
                                readOnly
                                className="border p-2 rounded-md"
                            />
                        </div>
                        <div className="flex flex-col">
                            <p>ID de cita</p>
                            <input 
                                type="text"
                                name="id"
                                value={formData.id}
                                readOnly
                                className="border p-2 rounded-md"                
                            />
                        </div>
                        <div className="flex flex-col">
                            <p>Fecha y hora</p>
                            <input
                                type="text"
                                name="date"
                                value={formData.date}
                                readOnly
                                className="border p-2 rounded-md"        
                            />
                        </div> 
                        <div className="flex flex-col">
                            <input 
                                type="text"
                                name="observations"
                                placeholder="Observaciones "
                                onChange={handleChange}
                                className="border p-2 rounded-md"
                            />
                        </div>
                        <div className="flex flex-col mb-4">
                            <input
                                type="file"
                                name="image"
                                onChange={handleChange}
                                className="border p-2 rounded-md"
                            />
                        </div>                
                    </div>

                    {/* Botones */}
                    <div className="flex justify-between items-center mb-4 space-x-4">
                        <button
                            onClick={handleCancel}
                            className="border-2 border-[#dd5353] text-[#dd5353] px-4 py-2 rounded-md font-bold hover:bg-[#dd5353] hover:text-white transition-all duration-300"
                            >
                            Cancelar
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="border-2 border-green-500 text-green-500 px-4 py-2 rounded-md font-bold hover:bg-green-500 hover:text-white transition-all duration-300"
                        >
                            Guardar
                        </button>
                    </div>
                </div>
            </>
        )}
    </div>
  )
}

export default AppointmentReportForm;