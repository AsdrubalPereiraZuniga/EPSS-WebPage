import Image from "next/image";
import HeroSection from "./../../components/landing-page/HeroSection";
import AppointmentActions from "./../..//components/landing-page/AppointmentActions";
import ServicesGrid from "./../../components/landing-page/ServicesGrid";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <AppointmentActions></AppointmentActions>
      <ServicesGrid></ServicesGrid>      
    </div>
  );
}
