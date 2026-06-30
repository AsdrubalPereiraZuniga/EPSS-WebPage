
import { Switch } from "antd";

const ModifyClientOptions = ({phoneSwitch, setPhoneSwitch, emailSwitch, setEmialSwitch, formData, handleInputChange, isHistory, setIsHistory }) => {    
  
  const handlePhoneChange = (checked) => {               
    setPhoneSwitch(checked);   
    formData.customerInfo.email = ""; 
    setEmialSwitch(!checked);
  }

  const handleEmailChange = (checked) =>{    
    setEmialSwitch(checked);  
    formData.customerInfo.phone = "";
    setPhoneSwitch(!checked);
  }

  return (
    <div className="flex flex-col items-center space-y-5">
      { isHistory ? (
        <h2 className="text-3xl font-bold text-[#0193bd] mb-8 text-center">
          Selecciona e ingresa la información del cliente
        </h2>
      ): (
        <h2 className="text-3xl font-bold text-[#0193bd] mb-8 text-center">
          Selecciona e ingresa la información personal
        </h2>
      )}
           
      <div className="flex items-center gap-4">
        <Switch 
          checked = {phoneSwitch}
          onChange= {handlePhoneChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Número de teléfono*"
          value={formData.customerInfo.phone}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
          disabled = {!phoneSwitch}
        />
      </div>
      <div className="flex items-center gap-4">
        <Switch 
          checked = {emailSwitch}
          onChange= {handleEmailChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico *"
          value={formData.customerInfo.email}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
          disabled = {!emailSwitch}
        />
      </div>      
    </div>
  );
};

export default ModifyClientOptions;