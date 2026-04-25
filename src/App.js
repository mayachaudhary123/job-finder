import "./App.css";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");

  const jobs = [
    { title: "UI/UX Designer", company: "Infosys", location: "Remote" },
    { title: "Frontend Developer", company: "TCS", location: "Mumbai" },
    { title: "React Intern", company: "Startup", location: "Work from Home" }
  ];

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ textAlign: "center", color: "#4F46E5" }}>
        Job Finder
      </h1>

      {/* SEARCH BAR */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "8px",
            border: "1px solid gray"
          }}
        />
      </div>

      {/* JOB LIST */}
      <div style={{ padding: "20px" }}>
        {filteredJobs.map((job, index) => (
          <div key={index} style={{
            background: "#f3f4f6",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px"
          }}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <button>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;