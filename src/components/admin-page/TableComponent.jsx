import { useState } from "react";

const TableComponent = ({ columns, data, selectedItems, toggleSelection }) => {

  const [searchTerm, setSearchTerm] = useState("");  
  
  const filteredData = data
    .filter( (item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {

      const isMatchA = a.name.toLowerCase().includes(searchTerm.toLowerCase());
      const isMatchB = b.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (isMatchA && !isMatchB) return -1;
      if (!isMatchA && isMatchB) return 1;
      return 0;
    });

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  
  return (
    <div>
      {/* barra de busqueda */}
      <div className="mb-4">
        <input type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Buscar por nombre"
          className="boder py-2 px-4 rounded font-semibold "
        />
      </div>
      {/* Tabla */}
      <div className="overflow-auto" style={{ height: "300px" }}>
        <table className="w-full">
          <thead>
            <tr className="text-left">
              <th className="py-2 px-4"> </th>
              {columns.map((col, index) => (
                <th key={index} className="py-2 px-4">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="py-4 px-4">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelection(item.id)}
                  />
                </td>
                {Object.values(item).map((value, i) => (
                  <td key={i} className="py-2 px-4">
                    {/* Si es un array muestra los elementos en pila */}
                    {Array.isArray(value) ? (
                      <div className="flex flex-col">
                        {value.map((v, idx) => (
                          <span key={idx} className="block">
                            {'- ' + v}
                          </span>
                        ))}
                      </div>
                    ) :(
                      value
                    ) }</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
  
export default TableComponent;
  