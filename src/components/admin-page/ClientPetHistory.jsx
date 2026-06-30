import { useState } from "react";
import { Card, List } from "antd"

const ClientPetHistory = ({ formData, petSelected, setPetSelected, handlePetSelection}) => {

    const [selectedCardIndex, setSelectedCardIndex] = useState(null);            

    const handleCardClick = (index, item) => {
        setSelectedCardIndex(index); // actualiza el indice de la carta seleccionada
        setPetSelected(true);
        handlePetSelection(item);
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-[#0193bd] mb-8 text-center">
                Seleccione la mascota de su interés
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
            dataSource={formData.petsList}
            renderItem={(item, index) => {                    

                return (                    
                    <List.Item>
                        <Card
                        title={`🐶 ID: ${item.PET_ID}`}
                        onClick={() => handleCardClick(index, item)}                        
                        style={{
                            cursor: 'pointer',
                            transition: 'transform 0.3s, background-color 0.3s', // efecto de transicion
                            transform: selectedCardIndex === index ? 'scale(1.05)' : 'scale(1)', // aumenta tamaño al pasar el cursor
                            backgroundColor: selectedCardIndex === index ? '#076986' : 'white' // color del fondo al ser seleccionado
                        }}
                        >                           
                        <div className="text-lg text-black font-semibold">Mascota: {item.PET_NAME} </div>
                        <div className="text-lg text-black font-semibold">Categoría: {item.TBL_PETCATEGORY.CAT_NAME} </div>
                        <div className="text-lg text-black font-semibold">Raza: {item.TBL_PETBREED.BRE_NAME} </div>
                        </Card>
                    </List.Item>
                );
            }}
        />
        </div>
    );
}

export default ClientPetHistory;