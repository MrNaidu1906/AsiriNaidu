import "./Home.css";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <h1>
          Hi, I'm <span>Koyyana Asirinaidu</span>
        </h1>
        <h3>Software / Full Stack Developer</h3>
        <p>Java • Spring Boot • React • MongoDB</p>
      </div>

      <div className="home-img">
        <img
          src="https://i.postimg.cc/9XGm3x3d/profile.jpg"
          alt="Profile"
        />
      </div>
    </section>
  );
}

export default Home;
