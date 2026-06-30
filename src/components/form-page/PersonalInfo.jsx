import React from "react";

const PersonalInfo = ({ formData, handleInputChange }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-[#0193bd] mb-8">
        Ingrese su información personal
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="firstName"
          placeholder="Nombre *"
          value={formData.customerInfo.firstName}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <input
          type="text"
          name="fLastName"
          placeholder="Primer Apellido *"
          value={formData.customerInfo.fLastName}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <input
          type="text"
          name="sLastName"
          placeholder="Segundo Apellido *"
          value={formData.customerInfo.sLastName}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico *"
          value={formData.customerInfo.email}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <input
          type="text"
          name="phone"
          placeholder="Número de teléfono*"
          value={formData.customerInfo.phone}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <textarea
          name="address"
          placeholder="Dirección *"
          value={formData.customerInfo.address}
          onChange={handleInputChange}
          className="border p-4 rounded-lg md:col-span-2 text-lg"
        ></textarea>
      </div>
    </div>
  );
};

export default PersonalInfo;