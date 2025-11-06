import React from "react";
import "../assets/css/styles.css"; // Update the path if needed

function JoviaResume() {
  return (
    <div className="resume">
      <header>
        <h1>Jovia Sijo</h1>
        <div className="contact">
          <span>
            ■ <a href="mailto:joviasijo@gmail.com">joviasijo@gmail.com</a> | ■ 9061646222
          </span>
          <span>■ Meledath Villa, New Lane Road, Thottakattukara, Aluva</span>
          <span>
            ■{" "}
            <a
              href="https://linkedin.com/in/jovia-sijo-765943274"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/jovia-sijo-765943274
            </a>
          </span>
        </div>
      </header>

      <section>
        <h2>Skills</h2>
        <h3>Technical</h3>
        <ul>
          <li>Python, Java, C, C++, Django, HTML, CSS</li>
          <li>MS Word, MS Excel, MS PowerPoint</li>
        </ul>
        <h3>Interpersonal</h3>
        <ul>
          <li>Problem-Solving</li>
          <li>Communication</li>
          <li>Time Management</li>
        </ul>
      </section>

      <section>
        <h2>Languages</h2>
        <ul>
          <li>English</li>
          <li>Malayalam</li>
        </ul>
      </section>

      <section>
        <h2>Profile</h2>
        <p>
          Currently pursuing M.Voc in Software Application Development at CUSAT, after successfully
          completing B.Voc in Software Quality Assurance & Quality Control with 86%. Possess strong
          skills in programming (Python, Java, C, C++), web development (Django), and software
          testing. Experienced through multiple internships, with proven ability to adapt quickly,
          solve problems effectively, and learn emerging technologies. Eager to apply technical
          expertise and creativity in building efficient software solutions.
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <div className="edu-item">
          <div className="edu-year">2025 - 2027</div>
          <div className="edu-body">
            <strong>Cochin University of Science and Technology (CUSAT)</strong> — M.Voc Software
            Application Development
          </div>
        </div>
        <div className="edu-item">
          <div className="edu-year">2022 - 2025</div>
          <div className="edu-body">
            <strong>St. Xavier's College for Women, Aluva</strong> — B.Voc Software Quality Assurance
            & Quality Control — 86%
          </div>
        </div>
        <div className="edu-item">
          <div className="edu-year">2021 - 2022</div>
          <div className="edu-body">
            <strong>Nirmala HSS, Aluva</strong> — Higher Secondary — 92%
          </div>
        </div>
        <div className="edu-item">
          <div className="edu-year">2020</div>
          <div className="edu-body">
            <strong>Nirmala HSS, Aluva</strong> — High School — 96%
          </div>
        </div>
      </section>

      <section>
        <h2>Internships</h2>
        <ul className="simple-list">
          <li>
            <strong>Flutter Developer Intern (2023)</strong> – Coligobrains Technology Solutions Pvt.
            Ltd., Kakkanad
          </li>
          <li>
            <strong>Product Developer Intern (2023)</strong> – Muggle Works
          </li>
          <li>
            <strong>Django Developer Intern (2024)</strong> – Kites Softwares Pvt. Ltd., Palarivattom
          </li>
          <li>
            <strong>Django Developer Intern (2024)</strong> – Nest Cyber Campus, Aluva
          </li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="project">
          <strong>Automatic Timetable Generator</strong>
          <ul>
            <li>
              Developed a web application using Django and SQLite to automate timetable generation
              for college.
            </li>
            <li>Integrated a user-friendly interface with HTML and CSS.</li>
            <li>API testing done using Postman.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default JoviaResume;
