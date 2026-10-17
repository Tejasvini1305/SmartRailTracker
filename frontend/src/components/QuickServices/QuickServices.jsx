import './QuickServices.css';

function QuickServices() {
return (
<>
<section className="services">

    <h2>Quick Services</h2>

    <div className="service-container">

        <div className="service-card">
            <span>🚆</span>
            <h3>Live Train Status</h3>
            <p>Track your train in real time.</p>
        </div>

        <div className="service-card">
            <span>🔍</span>
            <h3>Search Train</h3>
            <p>Find trains between stations.</p>
        </div>

        <div className="service-card">
            <span>🎫</span>
            <h3>PNR Status</h3>
            <p>Check ticket confirmation instantly.</p>
        </div>

        <div className="service-card">
            <span>📅</span>
            <h3>Train Schedule</h3>
            <p>View complete train timetable.</p>
        </div>

    </div>

</section>

</>
);
}
export default QuickServices;