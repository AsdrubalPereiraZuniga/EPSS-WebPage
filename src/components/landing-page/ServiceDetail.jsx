import Image from 'next/image';

const ServiceDetail = ({ 
  serviceName, 
  serviceIcon, 
  serviceImage, 
  description, 
  additionalInfo = null 
}) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="flex flex-col md:flex-row items-center">
          {/* Sección izquierda - Imagen */}
          <div className="md:w-1/2 relative m-2">
            <div className="rounded-xl overflow-hidden max-w-md mx-auto">
              {/*<Image
                src={serviceImage}
                alt={serviceName}
                width={500}
                height={500}
                className="w-full h-auto object-cover"
              />*/}
            </div>
          </div>

          {/* Sección derecha - Contenido */}
          <div className="md:w-1/2 p-8">
            <div className="flex items-center mb-6">
              <Image
                src={serviceIcon}
                alt={`${serviceName} icon`}
                width={50}
                height={50}
                className="mr-4"
              />
              <h1 className="text-3xl font-bold text-[#0193bd]">{serviceName}</h1>
            </div>

            <div className="space-y-4 text-gray-600">
              <p className="text-lg">{description}</p>
              {additionalInfo && (
                <div className="mt-4">
                  {additionalInfo}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;