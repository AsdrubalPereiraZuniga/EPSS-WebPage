'use client'
import { useEffect, useState } from "react";
import TableComponent from "./TableComponent";
import PaginationComponent from "./PaginationComponent";
import TableSkeletonLoader from './TableSkeletonLoader';
import AppointmentReportForm from './AppointmentReportForm';

import { quoteService } from 'app/_services';
import { reportQuoteService } from "app/_services";

const APPOINTMENT_PER_PAGE = 5;

const AppointmentManagement = () => {
    const [appointments, setAppointments] = useState([]);
    const [selectedAppointments, setSelectedAppointments] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);   
    const [isLoading, setIsLoading] = useState(true); 
    const [showReportForm, setShowReportForm] = useState(false);
    const [appointmentToReport, setAppointmentToReport] = useState(null);

    useEffect(() => {
        const fetchAppointment = async () => {
            try {
                const appointmentData = await quoteService.getAll({
                    'QUO_DATE': new Date().toISOString().split('T')[0] });
                
                if(appointmentData.quotes.length === 0){
                    alert('Catálogo de citas vacío');
                }
                else{
                    const mappedAppointmentData = appointmentData.quotes.map((item) => ({
                        id: item.QUO_ID,
                        name: `${item.TBL_CLIENT.CLI_NAME} ${item.TBL_CLIENT.CLI_fLASTNAME} ${item.TBL_CLIENT.CLI_sLASTNAME}`,
                        pet: item.TBL_PET.PET_NAME,
                        date: item.QUO_DATE,
                        services: item.TBL_SERVICESXQUOTEs.map(service => service.TBL_SERVICE.SERV_DESCRIPTION),
                    }));
    
                    setAppointments(mappedAppointmentData);
                }                

            } catch (error) {
                alert(error.message);
            }  
            finally{
                setIsLoading(false);
            }          
        };

        fetchAppointment();
    }, []);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center w-full h-full">
                <TableSkeletonLoader/>
            </div>
        );
    }

    const toggleAppointmentSelection = (appointmentId) => {
        setSelectedAppointments((prev) => 
            prev.includes(appointmentId)
                ? prev.filter((id) => id !== appointmentId)
                : [...prev, appointmentId]
        );
    }

    const handleCancel = async () => {
        if (selectedAppointments.length === 1) {
          try {
            const report = await reportQuoteService.getByQuote({ RQUO_ID_QUOTE: selectedAppointments[0] });
      
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAA   " + report?.report?.references);
            if (report?.report?.references) {
              await fetch("/api/deleteImg", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ imageUrl: report.report.references })
              });
            }
      
            const message = await quoteService.delete({ QUO_ID: selectedAppointments });
      
            setAppointments((prev) =>
              prev.filter((appointment) => !selectedAppointments.includes(appointment.id))
            );
            setSelectedAppointments([]);
            alert(message.message);
          } catch (error) {
            alert(error.message);
          }
        } else {
          alert("Debes seleccionar SOLO UNA cita a anular");
        }
    };

    const handleReport = async () =>{
        
        if(selectedAppointments.length === 1 ){

            const report = await reportQuoteService.getByQuote({'RQUO_ID_QUOTE': selectedAppointments[0] });

            if(report?.report === null){
                const appointment = appointments.find((p) => p.id === selectedAppointments[0]);
                setAppointmentToReport(appointment);        
                setShowReportForm(true);                
            }
            else{
                alert('La cita tiene un reporte ya registrado');
                setShowReportForm(false);
            }            
        }
        else{
            alert('Debes seleccionar SOLO UNA cita a reportar');
            setShowReportForm(false);
        }
    }

    const  totalPages = Math.ceil(appointments.length / APPOINTMENT_PER_PAGE);
    const currentAppointments = appointments.slice(
        (currentPage - 1) * APPOINTMENT_PER_PAGE,
        currentPage * APPOINTMENT_PER_PAGE
    );

    const appointmentColumns = ["ID", "Cliente", "Mascota", "Fecha y Hora", "Servicios"];

    return(
        // Contenedor principal centrado
        <div className="flex justify-center items-center w-full">
            <div className="w-full max-w-5xl px-4 mt-8">
                {/* Renderizar el formulario de reporte */}
                {showReportForm ? (
                    <AppointmentReportForm
                        appointment={appointmentToReport}
                    />
                ) : (
                    <>
                        {/* Título */ }
                        <div className="flex flex-col justify-between items-start mb-4">
                            <h1 className="text-4xl font-bold text-[#076986]"> Gestión de Citas </h1>
                            <p className="text-lg text-[#076986] mt-2">
                                Puedes anular y/o realizar el reporte de las citas seleccionando la que desee
                            </p>
                        </div>

                        {/* Contenedor de la tabla */}
                        <div className="bg-white shadow-lg border border-gray-300 rounded-lg p-4">                
                            <div className="flex justify-end items-center mb-4 space-x-4">
                                {/* Botón de hacer el reporte de la cita */}                    
                                <button
                                    onClick={handleReport}
                                    className="border-2 border-[#0193bd] text-[#0193bd] px-4 py-2 rounded-md font-bold hover:bg-[#0193bd] hover:text-white transition-all duration-300"
                                >
                                    Reporte
                                </button>

                                {/* Botón de anular cita */}
                                <button
                                    onClick={handleCancel}
                                    className="border-2 border-[#dd5353] text-[#dd5353] px-4 py-2 rounded-md font-bold hover:bg-[#dd5353] hover:text-white transition-all duration-300"
                                >
                                    Anular
                                </button>                                    
                            </div>

                            {/* Tabla de Citas */}
                            <TableComponent
                                columns={appointmentColumns}
                                data={currentAppointments}
                                selectedItems={selectedAppointments}
                                toggleSelection={toggleAppointmentSelection}
                            />

                            {/* Sistema de paginación */}
                            <PaginationComponent
                                totalPages={totalPages}
                                currentPage={currentPage}
                                onPageChange={setCurrentPage}
                            />                                
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AppointmentManagement;