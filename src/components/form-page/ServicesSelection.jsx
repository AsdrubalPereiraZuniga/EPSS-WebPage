const ServicesSelection = ({ formData, handleServiceSelection, setFormData }) => {
    return (
      <div>
        <h2 className="text-3xl font-bold text-[#0193bd] mb-8">
          Seleccione los servicios de su interés
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Grooming completo",
            "Corte de uñas",
            "Aplicación de tinte",
            "Baño",
            "Limpieza de oídos",
          ].map((service) => (
            <button
              key={service}
              onClick={() => handleServiceSelection(service)}
              className={`p-6 border rounded-lg flex items-center justify-between text-lg ${
                formData.services.includes(service)
                  ? "bg-[#0193bd] text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              <span>{service}</span>
            </button>
          ))}
        </div>
        <div className="mt-6">
          <label className="flex items-center text-lg">
            <input
              type="checkbox"
              checked={formData.atHome}
              onChange={() =>
                setFormData({
                  ...formData,
                  atHome: !formData.atHome,
                })
              }
            />
            <span className="ml-2">Servicio a domicilio</span>
          </label>
        </div>
      </div>
    );
  };
  
  export default ServicesSelection;
  