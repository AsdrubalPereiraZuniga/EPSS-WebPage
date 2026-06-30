import TeamGrid from "../../../components/landing-page/TeamGrid";

function TeamPage() {
  return (
    <div className="container mx-auto px-8 py-12">
      <h1 className="text-center text-5xl font-bold text-[#076986] mb-12">Equipo de trabajo</h1>

      <TeamGrid />

      <div className="mt-12 text-center">
        <p className="text-lg text-[#076986]">
          Contamos con un equipo de profesionales altamente capacitados, dedicados al cuidado de su mascota.
          Nuestros especialistas en grooming se aseguran el bienestar de su mascota en cada visita.
        </p>
      </div>
    </div>
  );
}

export default TeamPage;
