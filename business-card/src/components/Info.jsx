import profileImage from "../assets/profile.jpeg";

export default function Info() {
  return (
    <section className="info-container">
      <img src={profileImage} alt="profile picture" className="profile-img" />
      <h1>Ariff Haikal</h1>
      <p>Software Engineer</p>
      <div className="btn-container">
        <a href="mailto:ariffhaikalofficial@gmail.com">
          <button className="btn btn-email">
            <i class="fa-solid fa-envelope"></i> 
            Email
          </button>
        </a>
        <a
          href="https://www.linkedin.com/in/ariff-haikal-34433a238/"
          target="_blank"
        >
          <button className="btn btn-linkedin">
            <i class="fa-brands fa-linkedin"></i> 
            LinkedIn
          </button>
        </a>
        <a href="https://github.com/Ariff271001" target="_blank">
          <button class="btn btn-github">
            <i class="fa-brands fa-github"></i> 
            GitHub
          </button>
        </a>
      </div>
    </section>
  );
}
