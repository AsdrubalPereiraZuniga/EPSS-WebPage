import { useState, useEffect, useMemo } from 'react';

const PetInfo = ({ formData, handleInputChange }) => {
  const [breedOptions, setBreedOptions] = useState([]);
  const [isBreedDisabled, setIsBreedDisabled] = useState(true);
  const [isSizeDisabled, setIsSizeDisabled] = useState(true);
  const [sizeOptions, setSizeOptions] = useState([]);

  const dogBreeds = useMemo(() => ({
    Pequeño: [
      "Yorkshire Terrier", "Chihuahua", "Pomerania", "Pug", "Shih Tzu",
      "French Poodle", "Maltés", "Schnauzer Miniatura", "Beagle", "Dachshund", "Otro"
    ],
    Mediano: [
      "Bulldog Francés", "Cocker Spaniel", "Border Collie", "Husky Siberiano",
      "Golden Retriever", "Labrador Retriever", "Pastor Alemán", "Pitbull", "Boxer", "Chow Chow", "Otro"
    ],
    Grande: [
      "Rottweiler", "Pastor Belga", "San Bernardo", "Gran Danés", "Dóberman",
      "Mastín Napolitano", "Alaskan Malamute", "Bernés de la Montaña", "Terranova", "Pastor Alemán", "Otro"
    ]
  }), []);

  const catBreeds = useMemo(() => ({
    "Pelo Corto": [
      "Siamés", "Gato Doméstico de Pelo Corto", "Bengalí", "Azul Ruso",
      "British Shorthair", "Sphynx", "Burmés", "Otro"
    ],
    "Pelo Mediano": [
      "Ragdoll", "American Wirehair", "Chartreux", "Korat", "Scottish Fold", "Otro"
    ],
    "Pelo Largo": [
      "Angora Turco", "Bosque de Noruega", "Himalayo", "Persa", "Maine Coon",
      "Siberiano", "Birmano", "Otro"
    ]
  }), []);

  useEffect(() => {
    if (formData.petInfo.category) {
      setSizeOptions(
        formData.petInfo.category === "Canino"
          ? [
              { value: "Pequeño", label: "Pequeño" },
              { value: "Mediano", label: "Mediano" },
              { value: "Grande", label: "Grande" }
            ]
          : [
              { value: "Pelo Corto", label: "Pelo Corto" },
              { value: "Pelo Mediano", label: "Pelo Mediano" },
              { value: "Pelo Largo", label: "Pelo Largo" }
            ]
      );
      setIsSizeDisabled(false);
    } else {
      setSizeOptions([]);
      setIsSizeDisabled(true);
    }
  
    handleInputChange({ target: { name: 'size', value: '' } });
    handleInputChange({ target: { name: 'breed', value: '' } });
    setBreedOptions([]);
    setIsBreedDisabled(true);
  }, [formData.petInfo.category, handleInputChange]);

  useEffect(() => {
    handleInputChange({ target: { name: 'breed', value: '' } });
  
    if (formData.petInfo.category && formData.petInfo.size) {
      const breeds = formData.petInfo.category === "Canino" 
        ? dogBreeds[formData.petInfo.size] || []
        : catBreeds[formData.petInfo.size] || [];
  
      setBreedOptions(breeds);
      setIsBreedDisabled(false);
    } else {
      setBreedOptions([]);
      setIsBreedDisabled(true);
    }
  }, [formData.petInfo.category, formData.petInfo.size, dogBreeds, catBreeds, handleInputChange]);

  return (
    <div>
      <h2 className="text-3xl font-bold text-[#0193bd] mb-8">
        Ingrese la información de su mascota
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="name"
          placeholder="Nombre *"
          value={formData.petInfo.name}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        />
        <input
          type="number"
          name="age"
          placeholder="Edad (Años) *"
          value={formData.petInfo.age}
          onChange={(e) => {
            const value = e.target.value;
            if (value >= 0) {
              handleInputChange(e);
            }
          }}
          className="border p-4 rounded-lg text-lg"
        />
        <select
          name="gender"
          value={formData.petInfo.gender}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        >
          <option value="">Género *</option>
          <option value="Macho">Macho</option>
          <option value="Hembra">Hembra</option>
        </select>
        <select
          name="category"
          value={formData.petInfo.category}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
        >
          <option value="">Categoría *</option>
          <option value="Canino">Canino</option>
          <option value="Felino">Felino</option>
        </select>
        <select
          name="size"
          value={formData.petInfo.size}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
          disabled={isSizeDisabled}
        >
          <option value="">
            {formData.petInfo.category === "Canino" ? "Tamaño *" : 
             formData.petInfo.category === "Felino" ? "Tipo de Pelo *" : 
             "Tamaño *"}
          </option>
          {sizeOptions.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          name="breed"
          value={formData.petInfo.breed}
          onChange={handleInputChange}
          className="border p-4 rounded-lg text-lg"
          disabled={isBreedDisabled}
        >
          <option value="">Raza *</option>
          {breedOptions.map((breed, index) => (
            <option key={index} value={breed}>{breed}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PetInfo;