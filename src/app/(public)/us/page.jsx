import AboutUs from "../../../components/landing-page/AboutUs";

function UsPage() {
    return (
        <div className="container mx-auto px-8 py-12">
        <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Nosotros</h1>
  
        <AboutUs />
  
        <div className="mt-12 text-center">
          <p className="text-lg text-[#076986]">
            ¡Aquí te contamos sobre nosotros!
          </p>
        </div>
      </div>
    );
}
  
export default UsPage;