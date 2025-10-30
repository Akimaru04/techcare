// Sections stored in JS
const sections = {
  home: `
    <section class="home">
      <h2>Welcome to TechCare</h2>
      <p>We provide fast, affordable, and reliable computer repair services. Whether your device is running slow, infected with viruses, or needs a hardware upgrade — we’ve got you covered.</p>
    </section>
  `,
  services: `
    <section class="services">
      <h2>Our Services</h2>
      <div class="service-grid">
        <div class="service-card">
          <h3>Hardware Repair</h3>
          <img src="fix.png" alt="fix">
          <p>From laptops to desktops, we handle component replacements, upgrades, and diagnostics.</p>
        </div>
        <div class="service-card">
          <h3>Software Installation</h3>
          <img src="software.jpg" alt="software">
          <p>We install and configure operating systems, productivity tools, and custom software setups.</p>
        </div>
        <div class="service-card">
          <h3>Virus & Malware Removal</h3>
          <img src="virus.jpg" alt="virus">
          <p>Keep your system secure and clean — our experts remove malware and optimize your computer’s performance.</p>
        </div>
        <div class="service-card">
          <h3>Network Setup</h3>
          <img src="net.jpg" alt="net">
          <p>We set up Wi-Fi networks, routers, and secure connections for homes and small offices.</p>
        </div>
      </div>
    </section>
  `,
  about: `
    <section class="about-hero">
      <div class="about-container">
        <img src="dp.jpg" alt="Robin Jethro Manuel" class="about-hero-photo">
        <div class="about-text">
          <h1>Robin Jethro Manuel</h1>
          <h2>IT Student | Cybersecurity Enthusiast | Web Developer</h2>
          <p>
        As the founder and lead technician behind <strong>TechCare</strong>, I am dedicated to providing fast, affordable, and reliable computer repair and maintenance services. 
        Our mission is to keep devices running smoothly for students, professionals, and small businesses by combining technical expertise with practical solutions.
      </p>
      <p>
        I am a motivated and detail-oriented IT professional in training, passionate about cybersecurity, web development, and innovative technology solutions. 
        My experience spans web development, network security, and programming, and I am certified in Java and Web App Development. 
        At TechCare, I apply these skills to create secure, efficient, and user-friendly solutions that deliver real impact.
      </p>
      <p>
        In addition to maintaining and improving TechCare’s services, I develop personal projects that enhance my expertise, such as the 
        <strong>Time Tracker and KPI System</strong> and the <strong>DevMan Command Center</strong> (in development), 
        which help refine skills in software design, project management, and system implementation.
      </p>
          <div class="highlights-cards">
            <div class="highlight-card">
              <h3>Certifications</h3>
              <p>NC 3 Java and Web App Development</p>
            </div>
            <div class="highlight-card">
              <h3>Technical Skills</h3>
              <p>Web Development | Network Security | Programming | Hardware Troubleshooting</p>
            </div>
            <div class="highlight-card">
              <h3>Projects</h3>
              <p>Time Tracker and KPI System | DevMan Command Center (in development)</p>
            </div>
            <div class="highlight-card">
              <h3>Trainings</h3>
              <p>SC-900 Microsoft Security, Compliance and Identity Fundamentals | Python Software Programming 101</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  contact: `
    <section class="contact">
      <h2>Contact Us</h2>
      <p>Need assistance? Reach out and we’ll get back to you shortly.</p>
      <ul>
        <li><strong>📞 Phone:</strong> +63 916 468 4327</li>
        <li><strong>📧 Email:</strong> support@techcare.com</li>
        <li><strong>📍 Location:</strong> Marikina City</li>
      </ul>
    </section>
  `
};

// Display section function
function navigateTo(section) {
  const content = document.getElementById('content');
  content.classList.remove('show');

  setTimeout(() => {
    content.innerHTML = sections[section] || `<p>Section not found.</p>`;
    content.classList.add('show');
  }, 200);
}

// Default section
document.addEventListener('DOMContentLoaded', () => {
  navigateTo('home');
});
