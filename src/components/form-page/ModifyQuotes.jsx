import React, {useState} from "react";
import {Card, List} from "antd"

const ModifyQuotes = ({ formData, quoteSelected, setQuoteSelected, handleQuoteSelection}) => {

    const [selectedCardIndex, setSelectedCardIndex] = useState(null);            

    const handleCardClick = (index, item) => {
        setSelectedCardIndex(index); // actualiza el indice de la carta seleccionada
        setQuoteSelected(true);
        handleQuoteSelection(item);
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-[#0193bd] mb-8 text-center">
                Seleccione su cita de interés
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
            dataSource={formData.quotesList}
            renderItem={(item, index) => {    

                const date = new Date(item.QUO_DATE);
                var hour = date.getHours().toString().padStart(2, '0');
                var minutes = date.getMinutes().toString().padStart(2, '0'); 
                var time = `${hour}:${minutes}`;
                const state = item.QUO_STATE === 'A' ? 'Activa' : 'Desactivada';

                return (
                    <List.Item>
                        <Card
                        title={`Estado: ${state}`}
                        onClick={() => handleCardClick(index, item)}                        
                        style={{
                            cursor: 'pointer',
                            transition: 'transform 0.3s, background-color 0.3s', // efecto de transicion
                            transform: selectedCardIndex === index ? 'scale(1.05)' : 'scale(1)', // aumenta tamaño al pasar el cursor
                            backgroundColor: selectedCardIndex === index ? '#076986' : 'white' // color del fondo al ser seleccionado
                        }}
                        >                           
                        <div>Fecha: {date.toLocaleDateString()}</div>
                        <div>Hora: {time}</div>                                                 
                        </Card>
                    </List.Item>
                );
            }}
        />
        </div>
    );
}

export default ModifyQuotes;