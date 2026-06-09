// src/Pages/Notes.jsx
import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "../index.css";

const Notes = () => {
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSem, setSelectedSem] = useState(null);

  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

  const semesters = {
    "1st Year": ["1st Semester", "2nd Semester"],
    "2nd Year": ["3rd Semester", "4th Semester"],
    "3rd Year": ["5th Semester", "6th Semester"],
    "4th Year": ["7th Semester", "8th Semester"],
  };

  const notes = {
    "1st Semester": {
      Chemistry: [
        {
          name: "Unit 1",
          link: "https://drive.google.com/file/d/1T1LWXTcoIV1o2kxqPqJ5ySjZ1f_kjxJb/view?usp=drive_link",
        },
        {
          name: "Unit 2",
          link: "https://drive.google.com/file/d/1PwhWnumM0_sZCv7avk6_edb6KdYUp3IV/view?usp=drive_link",
        },
        
        {
          name: "Unit 3",
         link: "https://drive.google.com/file/d/1Haa1y1hWO7idi_9cfCPuevSQlN6YrQXr/view?usp=drive_link",
        },
        {
          name: "Unit 4",
          link: "https://drive.google.com/file/d/1O7mj7dhKr6pcNlqNofmSLOBZfppkNmKE/view?usp=drive_link",
        }
      ],
      BEE: [
         {
          name: "Unit 1",
          link: "https://drive.google.com/file/d/1QbNCoK10UZv8Ga_1f9SEaP5_IXUe82Ha/view?usp=drive_link",
        },
        {
          name: "Unit 2",
          link: "https://drive.google.com/file/d/1c31v-ApfXTiUSWYnkDqOeoBk1DX3bKg1/view?usp=drive_link",
        },
        {
          name: "Unit 3",
          link: "https://drive.google.com/file/d/1y0fVtB8YiDW-geGBAzL-ORqKSA8L9qXd/view?usp=drive_link",
        },
        {
          name: "Unit 4",
          link: "https://drive.google.com/file/d/1foPo0qJWXwJSUaFJDMvOoN2rUCeLbv6s/view?usp=drive_link",
        }
      ],
      Math3: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      English: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
    },
    "2nd Semester": {
      SCP: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      PPS: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      Math: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      EDG: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      Biology: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
    },
    "3rd Semester": {
      DS: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      DE: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      "IT Workshop": ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      Python: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      "Probability and Statistics": ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
      OOPS: ["Unit 1", "Unit 2", "Unit 3", "Unit 4"],
    },
  };

  return (
    <>
      <Navbar />

      <section className="notes-page">
        <h1 className="notes-title">B.Tech IT Notes</h1>

        {/* YEAR SELECTION */}
        {!selectedYear && (
          <div className="notes-grid">
            {years.map((year) => (
              <div
                key={year}
                className="notes-box"
                onClick={() => setSelectedYear(year)}
              >
                {year}
              </div>
            ))}
          </div>
        )}

        {/* SEMESTER SELECTION */}
        {selectedYear && !selectedSem && (
          <>
            <button className="back-btn" onClick={() => setSelectedYear(null)}>
              ← Back
            </button>

            <div className="notes-grid">
              {semesters[selectedYear].map((sem) => (
                <div
                  key={sem}
                  className="notes-box"
                  onClick={() => setSelectedSem(sem)}
                >
                  {sem}
                </div>
              ))}
            </div>
          </>
        )}

        {/* NOTES DISPLAY */}
        {selectedSem && (
          <>
            <button className="back-btn" onClick={() => setSelectedSem(null)}>
              ← Back
            </button>

            <div className="notes-grid">
              {notes[selectedSem] &&
                Object.entries(notes[selectedSem]).map(([subject, units]) => (
                  <div key={subject} className="notes-box">
                    <h3>{subject}</h3>
                    <ul>
                      {units.map((unit, idx) => (
                        <li key={idx}>
                          {typeof unit === "string" ? (
                            unit
                          ) : (
                            <a
                              href={unit.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {unit.name}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </>
  );
};

export default Notes;