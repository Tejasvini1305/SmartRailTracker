import Hero from "../components/Hero/Hero";
import QuickServices from "../components/QuickServices/QuickServices";
import PopularTrains from "../components/PopularTrains/PopularTrains";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Hero />
      <QuickServices />
      <PopularTrains />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;