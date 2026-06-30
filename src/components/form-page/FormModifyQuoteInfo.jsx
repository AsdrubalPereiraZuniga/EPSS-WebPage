const FormModifyQuoteInfo = ({ formData, showConfirmation }) => {
  return (
    <div>
      {showConfirmation && (
        <h2 className={`text-3xl font-bold text-[#0193bd] mb-5`}>
          Cita modificada de forma correcta!!
          <p className="text-lg font-normal mb-1" >
            Se enviará un correo electrónico de confirmación indicando la información de su cita
          </p>
        </h2>
      )}
      <div className="text-lg">
        <p className="text-2xl font-bold text-[#0193bd] mb-3"> 
          Información del cliente
        </p>
        <p className="text-lg font-semibold text-[#000000] mb-5">
          Nombre: {" "}
          <span className="text-lg font-normal " > 
            {formData.customerInfo.firstName} {" "} {formData.customerInfo.fLastName}{" "} 
            {formData.customerInfo.sLastName}
          </span>
        </p>
        <p className="text-3lx font-semibold text-[#000000] mb-5" > Email: {" "} 
          <span className="text-lg font-normal">
             {formData.customerInfo.email} 
          </span>
        </p>          
        <p className="text-3lx font-semibold text-[#000000] mb-5" > Teléfono: {" "}
          <span className="text-lg font-normal" > 
            {formData.customerInfo.phone} 
          </span>  
        </p>          
        <p className="text-3lx font-semibold text-[#000000] mb-5"> Dirección: {" "}
          <span className="text-lg font-normal"> 
            {formData.customerInfo.address}  
          </span>
        </p>          
      </div>       
      <h2 className="text-2xl font-bold text-[#0193bd] mb-2"> Nuevos servicios seleccionados </h2>
      <p className="text-lg mb-2"> 
      <ul className="text-lg font-normal text-[#000000]  list-disc pl-10">
        {formData.services.map((service, index) => (
          <li key={index}>{service}</li>
        ))}
      </ul> 
      </p>        
      <p className="text-lg mb-5">
        Servicio a domicilio: {formData.atHome ? "Sí" : "No"}
      </p>
      <p className="text-2xl font-bold text-[#0193bd] mb-2"> 
        Nueva fecha y hora de la cita: {" "}
      </p>        
      <p className="text-lg font-semibold text-[#000000] mb-5">
          {formData.appointment.date
          ? formData.appointment.date.toLocaleDateString("es-ES")
          : "Fecha no seleccionada"}{" - "} {formData.appointment.time} {" "} 
          { parseInt(formData.appointment.time) >=12 ? "pm" : "am"}
        </p>               
               
    </div>
  );
};

export default FormModifyQuoteInfo;