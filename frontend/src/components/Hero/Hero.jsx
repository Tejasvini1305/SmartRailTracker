import './Hero.css';
function Hero() {
 return(
    <>
    <section className="hero">

        <div className="overlay">

          <h1>Track Every Journey in Real Time</h1>

          <p>
            Live Train Status • Train Search • PNR Status
          </p>

          <div className="search-box">

            <input
              type="text"
              placeholder="From Station"
            />

            <input
              type="text"
              placeholder="To Station"
            />

            <button>Search</button>

          </div>

        </div>

      </section>
      </>
 );


}
export default Hero;