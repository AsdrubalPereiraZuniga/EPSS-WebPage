
import FAQSection from "../../../components/landing-page/FAQSection";

function QuestionsPage() {
    return (
        <div className="container mx-auto px-8 py-12">
        <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Preguntas Frecuentes</h1>
  
        <FAQSection />
  
        <div className="mt-12 text-center">
          <p className="text-lg text-[#076986]">
            Aquí encontrarás respuestas a las preguntas más comunes sobre nuestros productos,
            servicios y políticas. Si no encuentras lo que buscas, no dudes en contactarnos.
            ¡Estamos aquí para ayudarte!
          </p>
        </div>
      </div>
    );
}
  
export default QuestionsPage;