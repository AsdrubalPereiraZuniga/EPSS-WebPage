const TableSkeletonLoader = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-8">
      {/* Título Skeleton */}
      <div className="flex flex-col justify-between items-start mb-4 animate-pulse">
        <div className="bg-gray-300 h-10 w-64 rounded mb-2"></div>
        <div className="bg-gray-300 h-6 w-96 rounded mt-2"></div>
      </div>

      {/* Contenedor de la tabla */}
      <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-4 animate-pulse">
        {/* Botones de acciones */}
        <div className="flex justify-end mb-4 space-x-4">
          <button
            className="border-2 border-green-500 bg-green-100 px-4 py-2 rounded-md font-bold h-10 w-24"
          ></button>
          <button
            className="border-2 border-[#f7d33b] bg-yellow-100 px-4 py-2 rounded-md font-bold h-10 w-24"
          ></button>
          <button
            className="border-2 border-[#dd5353] bg-red-100 px-4 py-2 rounded-md font-bold h-10 w-24"
          ></button>
        </div>

        <div>
          {/* Skeleton barra de búsqueda */}
          <div className="mb-4">
            <div className="bg-gray-200 h-10 w-64 rounded"></div>
          </div>
          <div className="overflow-auto" style={{ height: "300px" }}>
            <table className="w-full">
              <thead>
                <tr className="text-left">
                  <th className="py-2 px-4"></th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-8 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-24 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-16 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-20 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-28 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-16 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-20 rounded"></div>
                  </th>
                  <th className="py-2 px-4">
                    <div className="bg-gray-300 h-6 w-16 rounded"></div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="border-t">
                    <td className="py-4 px-4">
                      <div className="bg-gray-300 h-4 w-4 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-8 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-24 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-16 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-full rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-full rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-16 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-20 rounded"></div>
                    </td>
                    <td className="py-2 px-4">
                      <div className="bg-gray-300 h-6 w-16 rounded"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Paginación */}
      <div className="flex justify-center items-center mt-4 space-x-2">
        <div className="h-8 w-8 bg-gray-300 rounded"></div>
        <div className="h-8 w-8 bg-gray-300 rounded"></div>
        <div className="h-8 w-8 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default TableSkeletonLoader;