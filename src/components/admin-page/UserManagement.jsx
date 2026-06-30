'use client';

import { useEffect, useState } from "react";
import TableComponent from './TableComponent';
import PaginationComponent from './PaginationComponent';
import TableSkeletonLoader from "./TableSkeletonLoader";
import { clientService } from 'app/_services';

const USERS_PER_PAGE = 5;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const usersData = await clientService.getAll();
        
        if(usersData.clients.length === 0){
          alert('Catálogo de clientes vacío!!')
        }
        else{
          const mappedUserData = usersData.clients.map((item) => ({
            id: item.CLI_ID,
            name: `${item.CLI_NAME} ${item.CLI_fLASTNAME} ${item.CLI_sLASTNAME}`,
            email: item.CLI_EMAIL,
            phone: item.CLI_PHONE,
            address: item.CLI_ADDRESS
          }));
          
          setUsers(mappedUserData);
        }  
        
      } catch (error) {
        alert("Error al Cargar los Clientes: ", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUser();
  }, []);
  
  if(isLoading) {
    return (
      <div className="flex justify-center items-center w-full h-full">
        <TableSkeletonLoader />
      </div>
    );
  }
  
  const toggleUserSelection = (userId) => {
    setSelectedUsers((prev) => 
      prev.includes(userId) 
        ? prev.filter((id) => id !== userId) 
        : [...prev, userId]
    );
  };
  
  const handleDelete = async () => {
    let deleteMessage;
    
    if(selectedUsers.length !== 0) {
      try {
        for (const userId of selectedUsers) {
          deleteMessage = await clientService.delete({ "CLI_ID": userId });
        }
        alert(deleteMessage.message);
      } catch (error) {
        alert("Error al eliminar clientes: ", error.message);
      }
      
      setUsers((prev) => prev.filter((user) => !selectedUsers.includes(user.id)));
      setSelectedUsers([]);
    } else {
      alert("Clientes no Seleccionados");
    }
  };
  
  const totalPages = Math.ceil(users.length / USERS_PER_PAGE);
  const currentUsers = users.slice(
    (currentPage - 1) * USERS_PER_PAGE,
    currentPage * USERS_PER_PAGE
  );
  
  const userColumns = ["ID", "Nombre", "Correo", "Número", "Dirección"];
  
  return (
    // Contenedor principal centrado
    <div className="flex justify-center items-center w-full">
      <div className="w-full max-w-5xl px-4 mt-8">
        {/* Título */}
        <div className="flex flex-col justify-between items-start mb-4">
          <h1 className="text-4xl font-bold text-[#076986]">Gestión de Usuarios</h1>
          <p className="text-lg text-[#076986] mt-2">
            Puede eliminar usuarios seleccionando los que desee
          </p>
        </div>
        
        {/* Contenedor de la tabla */}
        <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-4">
          {/* Botón de eliminar */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleDelete}
              className="border-2 border-[#dd5353] text-[#dd5353] px-4 py-2 rounded-md font-bold hover:bg-[#dd5353] hover:text-white transition-all duration-300"
            >
              Eliminar
            </button>
          </div>
          
          {/* Tabla de usuarios */}
          <TableComponent
            columns={userColumns}
            data={currentUsers}
            selectedItems={selectedUsers}
            toggleSelection={toggleUserSelection}
          />
          
          {/* Sistema de paginación */}
          <PaginationComponent
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
};

export default UserManagement;