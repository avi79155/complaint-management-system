import heroBg from "../assets/5453-scaled.webp";
import about from "../assets/about.webp";

function Home() {
  const userName = localStorage.getItem("currentUser");

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(
            rgba(255, 4, 4, 0.2),
            rgba(236, 15, 15, 0.7)
          ), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
        }}
      >
        <div className="overlay d-flex justify-content-center align-items-center h-100">
          <div className="container text-center text-white">
            {userName && (
              <h4 className="text-warning mb-3">
                Welcome, {userName} 👋
              </h4>
            )}

            <h1 className="display-2 fw-bold">
              Complaint Management System
            </h1>

            <p className="lead mt-3">
              Report. Track. Resolve.
              <br />
              A Smarter Way to Manage Complaints.
            </p>

            <div className="mt-4">
              <a
                href="/add-complaint"
                className="btn btn-warning btn-lg me-3"
              >
                Raise Complaint
              </a>

              <a
                href="/my-complaints"
                className="btn btn-outline-light btn-lg"
              >
                Track Complaints
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold text-danger">
              About Us
            </h2>

            <p className="lead">
              We provide a smart and transparent
              platform where users can register
              complaints, track progress in real
              time, and receive faster resolutions.
            </p>

            <p>
              Our mission is to improve communication
              between users and administrators,
              ensuring every complaint is handled
              efficiently and professionally.
            </p>
          </div>

          <div className="col-md-6">
            <img
              src={about}
              alt="About"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="container py-5">
        <div className="row text-center">
          <div className="col-md-3">
            <h1 className="text-danger fw-bold">
              1000+
            </h1>
            <p>Complaints Registered</p>
          </div>

          <div className="col-md-3">
            <h1 className="text-warning fw-bold">
              850+
            </h1>
            <p>Issues Resolved</p>
          </div>

          <div className="col-md-3">
            <h1 className="text-danger fw-bold">
              98%
            </h1>
            <p>User Satisfaction</p>
          </div>

          <div className="col-md-3">
            <h1 className="text-warning fw-bold">
              24/7
            </h1>
            <p>Support Available</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5">
        <h2 className="text-center fw-bold text-danger mb-5">
          Why Choose Us?
        </h2>

        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h4>📝 Easy Reporting</h4>
              <p>
                Submit complaints quickly and
                easily with a simple interface.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h4>📊 Real-Time Tracking</h4>
              <p>
                Monitor complaint progress and
                receive instant updates.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h4>⚡ Fast Resolution</h4>
              <p>
                Efficient complaint management
                and quick issue resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <h5>Complaint Management System</h5>

        <p>
          Report • Track • Resolve
        </p>

        <p className="mb-0">
          © 2026 All Rights Reserved
        </p>
      </footer>
    </>
  );
}

export default Home;