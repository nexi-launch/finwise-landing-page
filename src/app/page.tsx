import Hero from "@/components/Hero";
import FAQ from "@/components/FAQ";
import Benefits from "@/components/Benefits/Benefits";
import Container from "@/components/Container";
import CTA from "@/components/CTA";

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <Container>
        <div className="pt-20">
          <Benefits />
        </div>

        <FAQ />
        
        <CTA />
      </Container>
    </>
  );
};

export default HomePage;
