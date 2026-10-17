import './WhyChooseUs.css';
function WhyChooseUs() {
    return (
        <>
        <section className="why-us">

    <h2>Why Choose SmartRailTracker?</h2>

    <div className="why-container">

        <div className="why-card">
            <div className="icon">⚡</div>
            <h3>Real-Time Tracking</h3>
            <p>Track train locations and running status with live updates.</p>
        </div>

        <div className="why-card">
            <div className="icon">🎯</div>
            <h3>Accurate Information</h3>
            <p>Get reliable train schedules, routes, and platform details.</p>
        </div>

        <div className="why-card">
            <div className="icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Works smoothly on desktop, tablet, and mobile devices.</p>
        </div>

        <div className="why-card">
            <div className="icon">🔒</div>
            <h3>Secure & Fast</h3>
            <p>Optimized for quick searches with a clean and secure experience.</p>
        </div>

    </div>

</section>
        </>
    );
}

export default WhyChooseUs;