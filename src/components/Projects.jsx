import "./Projects.css";

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Optimized Hybrid Network for Medicinal Plant Classification</h3>
        <p>
          Used Xception CNN for feature extraction, PSO for dimensionality
          reduction, and SVM for classification. Built a web interface to
          display plant details and medicinal uses.
        </p>
      </div>

      <div className="project-card">
        <h3>Delivery Order Management System (Apache Kafka)</h3>
        <p>
          Developed producer and consumer microservices using Apache Kafka.
          MongoDB used to store order details and delivery status with fault
          tolerance.
        </p>
      </div>
    </section>
  );
}

export default Projects;
