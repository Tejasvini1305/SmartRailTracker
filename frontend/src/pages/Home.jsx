import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main style={{ padding: "20px" }}>
        <SearchBar />
      </main>

      <Footer />
    </>
  );
}

export default Home;