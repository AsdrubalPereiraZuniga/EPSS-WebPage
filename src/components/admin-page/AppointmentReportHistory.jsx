import {useState} from "react";
import { Card, List } from 'antd';

const AppointmentReportHistory = ({ formData, reportSelected, setReportSelected, handleReportSelection }) => {

    const [selectedCardIndex, setSelectedCardIndex] = useState(null);            

    const handleCardClick = (index, item) => {
        setSelectedCardIndex(index); // actualiza el indice de la carta seleccionada
        setReportSelected(true);
        handleReportSelection(item);
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-[#0193bd] mb-8 text-center">
                Seleccione el reporte de su interés
            </h2>            
        <List
            grid={{
            gutter: 25, // espaciado entre cartas
            xs: 1, // 1 carta para la pantalla pequeña
            sm: 2, // 2 cartas media
            md: 2, // 2 cartas mediana
            lg: 3, // 3 cartas larga
            xl: 3, // cantidad de cartas por fila
            xxl: 10,
            }}
            style={{
                overflow: 'visible', // Permitir que los elementos no se corten
            }}
            dataSource={formData.historyList}
            renderItem={(item, index) => {
                return (
                    <List.Item>                        
                        <Card                            
                            title={`📅 Fecha de la cita: ${ new Date(item.QUO_DATE).toLocaleDateString() }`}
                            onClick={() => handleCardClick(index, item)}                        
                            style={{
                                cursor: 'pointer',
                                transition: 'transform 0.3s, background-color 0.3s', // efecto de transicion
                                transform: selectedCardIndex === index ? 'scale(1.05)' : 'scale(1)', // aumenta tamaño al pasar el cursor
                                backgroundColor: selectedCardIndex === index ? '#076986' : 'white', // color del fondo al ser seleccionado
                                height: "auto",
                                overflow: 'visible',
                            }}
                            styles={{
                                body: {
                                    padding: 16, // Añadir espacio interno
                                    height: "auto", // Altura del contenido ajustable
                                    overflow: "visible",
                                },
                            }}                 
                        >
                            <div>
                                <strong>Servicios aplicados: </strong>
                                <ul style={{ listStyleType: 'disc', marginLeft: '20px' }}>
                                    {item.TBL_SERVICESXQUOTEs.map((service, i) => (
                                        <li key={i}>{service.TBL_SERVICE.SERV_DESCRIPTION}</li>
                                    ))}
                                </ul>
                            </div>
                        </Card>                        
                    </List.Item>
                );
            }}
        />
        </div>
    );
}

export default AppointmentReportHistory;