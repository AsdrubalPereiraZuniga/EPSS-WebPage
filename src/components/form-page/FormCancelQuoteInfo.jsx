const FormCancelQuoteInfo = ({ formData, isCancelled }) => {
  return (
    <div>
      {isCancelled ? (
        <div>
          <h2 className="text-3xl font-bold text-[#0193bd] mb-2">
            Cita cancelada de forma correcta!!
          </h2>            
          <p className="text-lg font-normal text-[#0193bd] mb-5">
            Se enviará un correo electrónico indicando la información de su cita cancelada
          </p>
        </div>
      ) : null}
      
      <p className="text-2xl font-bold text-[#0193db] mb-3"> Información del cliente</p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> Nombre: {" "}
        <span className="text-lg font-normal mb-2"> 
          {formData.customerInfo.firstName} {" "} {formData.customerInfo.fLastName}{" "} 
          {formData.customerInfo.sLastName} 
        </span>
      </p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> Email: {" "} 
        <span className="text-lg font-normal text-[#000000] mb-2">
          {formData.customerInfo.email} 
        </span>
      </p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> Teléfono: {" "} 
        <span className="text-lg font-normal mb-2"> 
          {formData.customerInfo.phone}
        </span>
      </p>
      <p className="text-lg font-semibold text-[#000000] mb-5"> Dirección: {" "}
        <span className="text-lg font-normal">
          {formData.customerInfo.address}
        </span>
      </p>
      <p className="text-2xl font-bold text-[#0193bd] mb-3"> 
        Información de la Cita 
      </p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> 
        Fecha y hora de la cita:{" "} 
      </p>      
      <p className="text-lg font-normal mb-5"> 
      {formData.appointment.date
          ? new Date(formData.appointment.date).toLocaleDateString("es-ES")
          : "Fecha no seleccionada"}{" "}
        a las {" "}
        {formData.appointment.date
        ? new Date(formData.appointment.date).toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })
        : ""}
      </p>
      <p className="text-2xl font-bold text-[#0193bd] mb-3"> Información de la mascota </p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> Nombre: {" "}
        <span className="text-lg font-normal mb-2">
          {formData.petInfo.name}
        </span>
      </p>
      <p className="text-lg font-semibold text-[#000000] mb-2"> Edad: {" "}         
        <span className="text.lg font-normal mb-2">
          {formData.petInfo.age} {" años"}
        </span>
      </p>
      
    </div>
  );
};

export default FormCancelQuoteInfo;