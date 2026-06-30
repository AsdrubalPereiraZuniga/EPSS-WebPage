const DetailsFormInfo = ({ formData }) => {
    return (
      <div>
        <h2 className="text-3xl font-bold text-[#0193bd] mb-3">Detalles de Cita
         <p className="text-lg font-normal">
            A continuación se muestran los detalles de su cita agendada
          </p>
        </h2> 
        <p className="text-2xl font-bold text-[#0193bd] mb-2">
          Información del cliente        
        </p>
        <p className="text-lg font-semibold mb-1"> Nombre: {" "} 
          <span className="text-lg font-normal">          
            {formData.customerInfo.firstName} {" "} {formData.customerInfo.fLastName} {" "} 
            {formData.customerInfo.sLastName}
          </span>          
        </p>
        <p className="text-lg font-semibold mb-1"> Teléfono: {" "}
          <span className="text-lg font-normal"> {formData.customerInfo.phone} </span>
        </p>
        <p className="text-lg font-semibold mb-1"> Email: {" "}
          <span className="text-lg font-normal"> {formData.customerInfo.email} </span>
        </p>   
        <p className="text-lg font-semibold mb-3"> Dirección: {" "}
          <span className="text-lg font-normal"> {formData.customerInfo.address} </span>
        </p>  
        <p className="text-2xl font-bold text-[#0193bd] mb-2"> Información de la mascota </p>
        <p className="text-lg font-semibold mb-1"> Nombre: {" "}
          <span className="text-lg font-normal"> {formData.petInfo.name}</span>      
        </p>
        <p className="text-lg font-semibold mb-1"> Edad: {" "}
          <span className="text-lg font-normal"> {formData.petInfo.age} {" años"}</span>
        </p>        
        <p className="text-2xl font-semibold text-[#0193bd] mb-2" >
          Información de la cita
        </p>
        <p className="text-lg font-bold mb-1"> Servicios seleccionados {" "} </p>        
        <ul className="text-lg font-normal text-[#000000]  list-disc pl-10">
            {formData.services.map((service, index) => (
              <li key={index}>{service}</li>
            ))}
        </ul>
        <p className="text-lg font-bold text-[#000000] mb-2">
          Fecha y hora de la cita
        </p>
        <p className="text-lg font-normal mb-5 pl-4"> {formData.appointment.date
            ? new Date(formData.appointment.date).toLocaleDateString("es-ES")
            : "Fecha no seleccionada"}{" "}
          a las {formData.appointment.time} {" "} 
          { parseInt(formData.appointment.time) >=12 ? "pm" : "am" }
        </p>
      </div>
    );
  };
  
  export default DetailsFormInfo;
  