import React from "react";
import { Descriptions, Image } from "antd";

const AppointmentReportView = ({formData}) => {

    const items = [
        {
            key: '1',
            label: 'Mascota: ',
            children: formData.petInfo.name
        },
        {
            key: '2',
            label: 'Categoría: ',
            children: formData.petInfo.category
        },
        {
            key: '3',
            label: 'Raza: ',
            children: formData.petInfo.breed
        },
        {
            key: '4',
            label: 'ID de Reporte',
            children: formData.report.id
        },
        {
            key: '5',
            label: 'Fecha de la cita: ',
            children: formData.report.date
        },
        {
            key: '6',
            label: 'Servicios aplicados',
            children: formData.report.services.join(', ')
        },
        {
            key: '7',
            label: 'Observaciones: ',
            children: formData.report.observations
        }
    ];

    return(
        <div className="max-w-[1500px]">
            <Descriptions
                title={
                    <span className="text-2xl font-bold text-[#0193bd]">
                        Detalles del Reporte Seleccionado
                    </span>}
                bordered={true}
                column={{
                    xs: 1,  // 1 columna para pantallas pequeñas
                    sm: 2,  // 2 columnas para pantallas medianas
                    md: 2,  // 2 columnas para pantallas medianas
                    lg: 2,  // 3 columnas para pantallas grandes
                    xl: 2,  // 3 columnas para pantallas extra grandes
                    xxl: 3, // 4 columnas para pantallas más grandes
                }}
                className="bg-[#f9f9f9] p-1 rounded-md gap-1"
            >
                {items.map(item => (
                    <Descriptions.Item
                        key={item.key}
                        label={
                            <span className="font-bold text-[#0193bd] text-lg">
                                {item.label}
                            </span>
                        }
                        className="text-lg"
                        >
                        <div className=" p-1 bg-white rounded-md shadow-md text-base">
                            {item.children}
                        </div>                    
                    </Descriptions.Item>
                ))}        
            </Descriptions>

            {/* Contenedor de la imagen */}
            <div className="flex justify-center mt-4">
            {formData.report.references && (
                <Image 
                    width={800}
                    src={formData.report.references}
                    alt="Imagen del reporte"
                />
                )}
            </div>
        </div>             
    );
}

export default AppointmentReportView;