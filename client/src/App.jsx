import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import Footer from "./components/Footer";
import "./styles/global.css";

function App() {
  const features = [
    {
      title: "Track Applications",
      description:
        "Keep all your job applications organized and monitor each stage of the hiring process.",
    },
    {
      title: "Build Your Profile",
      description:
        "Store your skills, education, and work experience in one convenient place.",
    },
    {
      title: "Create Cover Letters",
      description:
        "Generate customized cover-letter drafts for the jobs you want to apply for.",
    },
  ];

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="features-section" id="features">
          <div className="section-heading">
            <p className="section-label">Everything in one place</p>
            <h2>Manage your job search with confidence</h2>
            <p>
              HyreVibe helps you stay organized, prepared, and focused
              throughout your job search.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;