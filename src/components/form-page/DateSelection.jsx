import { quoteService } from "app/_services";
import { useEffect, useState, useCallback, useMemo } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const DateSelection = ({ formData, handleInputChange }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());  
  const [availableDates, setAvailableDates] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [datesMapped, setDatesMapped] = useState([]);  
  const hours = useMemo(() => [
  '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'  
  ], []);
  
  useEffect(() => {
    const fetchDates = async () => {
      try {
        
        // year and month of date
        const todayDate = new Date(); 
        const todayYear = todayDate.getFullYear();
        const todayMonth = todayDate.getMonth();
        const startDay = todayDate.getDate();

        // generate all dates of the month
        const daysInMonth = new Date(todayYear, todayMonth + 1, 0).getDate();        
        
        const allMonthDates = Array.from({ length: daysInMonth - startDay + 1 }, (_, i) =>{          
          const dateMonth = new Date(todayYear, todayMonth, startDay + i);

          return dateMonth.getDay() !== 0 ? dateMonth.toISOString().split('T')[0] : null;
        }).filter(Boolean);
        
        const dateTimesObtained = await quoteService.getAllByMonth({
          'QUO_DATE': selectedDate.toISOString().split('T')[0]
        });
        
        const dateTimesMapped = dateTimesObtained.quotes.map((item) => ({
          date: new Date(item.date).toISOString().split('T')[0],
          time: item.time
        }));                        

        setDatesMapped(dateTimesMapped);               
        setAvailableDates(allMonthDates);                  

      } catch (error) {
        alert(error.message);
      }
    };
    fetchDates();
  }, [selectedDate]); 
  
  const handleAvailableTimes = useCallback((date) => { 
    const now = new Date();
    let newHoursFilter = hours;

    if(now.toDateString() === date.toDateString()){

      newHoursFilter = hours.filter(item => {
        const [hour, time] = item.split(':').map(Number);
  
        const hourDate = new Date();
        hourDate.setHours(hour, time, 0, 0);

        return hourDate >= now;
      });                
    }

    const filteredTimes = newHoursFilter.filter(item => {                                      
      return !datesMapped.some(registered => {                        
        return registered.date === date.toISOString().split('T')[0] &&
          registered.time === item;
      });
    });        
    
    setAvailableTimes(filteredTimes);
  }, [datesMapped, hours]); 
  
  useEffect(() => {
    if (datesMapped.length >= 0) {
      handleAvailableTimes(selectedDate);
    }
  }, [datesMapped, selectedDate, handleAvailableTimes]);  
    

  // Función para verificar si una fecha es disponible
  const isDateAvailable = (date) => {    
    const dateStr = date.toISOString().split('T')[0];    
    
    return availableDates.includes(dateStr);
  };

  // Manejar la selección de la fecha
  const handleDateChange = (date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(date);
      handleInputChange({ target: { name: "date", value: date } });                  
    }
  };  

  const CalendarSkeleton = () => {
    return (
      <div className="w-full max-w-sm border border-gray-300 rounded-lg shadow-lg p-4 animate-pulse">
        {/* Encabezado del mes */}
        <div className="flex justify-between items-center mb-2">
          <Skeleton height={20} width={20} baseColor="#e0e0e0" highlightColor="#f5f5f5" />
          <Skeleton height={20} width={120} baseColor="#e0e0e0" highlightColor="#f5f5f5" />
          <Skeleton height={20} width={20} baseColor="#e0e0e0" highlightColor="#f5f5f5" />
        </div>
  
        {/* Días de la semana */}
        <div className="grid grid-cols-7 gap-1 mb-2 text-center font-bold text-gray-500">
          {["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"].map((day, i) => (
            <div key={i} className="w-10">{day}</div>
          ))}
        </div>
  
        {/* Días del mes (6 filas x 7 columnas) */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 42 }).map((_, i) => (
            <Skeleton 
              key={i} height={35} width={40} 
              baseColor="#e0e0e0" 
              highlightColor="#f5f5f5"              
            />
          ))}
        </div>
      </div>
    );
  };

  const TimesSkeleton = () => {
    return (
      <div className="w-full md:w-1/2 md:ml-8 flex justify-center md:justify-start animate-pulse">
        <div>
          <Skeleton height={25} width={200} className="mb-4" />

          <div className="grid grid-cols-3 gap-2" >
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton 
                key={i} height={50} width={60}
                baseColor="#e0e0e0"
                highlightColor="#f5f5f5"                
                className="rounded-md"
              />      
            ))}
          </div>
        </div>
      </div>    
    );    
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl md:text-3xl font-bold text-[#0193bd] mb-8 text-center md:text-left">Seleccione un día y hora para su cita</h2>      
      <div className="flex flex-col md:flex-row justify-center items-center md:items-start">
        {/* Componente de calendario */}
        <div className="w-full md:w-1/2 flex justify-center mb-8 md:mb-0">
          { availableDates.length === 0 ? (
            <CalendarSkeleton/>
          ) : (
            <Calendar
              locale="es-ES"
              value={selectedDate}
              onChange={handleDateChange}
              tileDisabled={({ date, view }) => view === "month" && !isDateAvailable(date)} // Deshabilitar días no disponibles
              tileClassName={({ date, view }) => {
                if (view === "month") {
                  if (isDateAvailable(date)) {
                    return "bg-[#0193bd] bg-opacity-50 font-bold"; // Día disponible (color predeterminado)
                  }
                  if (date.toDateString() === selectedDate.toDateString()) {
                    return "bg-[#0193bd] text-white font-bold"; // Día seleccionado
                  }
                  if (date.getMonth() !== selectedDate.getMonth()) {
                    return "text-gray-400"; // Fechas fuera del mes
                  }
                }
                return null;
              }}
              className="border border-gray-300 rounded-lg shadow-lg p-4 w-full"
            />
          )}          
        </div>
        
        {/* Horarios disponibles para la fecha seleccionada */}
        <div className="w-full md:w-1/2 md:ml-8 flex justify-center md:justify-start">
          <div>
            { availableDates.length === 0 ? (
              <TimesSkeleton/>
            ) : availableTimes.length === 0 ? (
              <h3 className="text-xl font-bold text-[#dd5353] mb-4 text-center md:text-left">
                Sin horas disponibles
              </h3>
            ) : (
              <h3 className="text-xl font-bold text-[#0193bd] mb-4 text-center md:text-left">
                Horas disponibles
              </h3>
            )}
            <div className="grid grid-cols-3 gap-2">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => handleInputChange({ target: { name: "time", value: time } })}
                  className={`p-2 border rounded-md text-center ${
                    formData.appointment.time === time
                      ? "bg-[#0193bd] text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateSelection;