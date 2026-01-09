import './WeeklyPage.css';

const WeeklyPage = () => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <button className="print-btn" onClick={handlePrint}>Print to PDF</button>

      {/* Page 1: Weekly Planner */}
      <div className="page">
        <div className="header">
          <div className="title">The Walk</div>
          <div className="subtitle">Living God's Truth</div>
        </div>

        <div className="scripture-section">
          <div className="label">Scripture of the Week</div>
          <div className="line"></div>
          <div className="line"></div>
        </div>

        <div className="days-container">
          {days.map((day) => (
            <div key={day} className="day-row">
              <div className="day-label">{day}</div>
              <div className="day-content">
                <div>
                  <div className="label">
                    <span className="checkbox"></span> Daily Reflection
                  </div>
                  <div className="line"></div>
                  <div className="label" style={{ marginTop: '4px' }}>
                    <span className="checkbox"></span> Gratitude
                  </div>
                  <div className="line"></div>
                  <div className="label" style={{ marginTop: '4px' }}>
                    <span className="checkbox"></span> Intention
                  </div>
                  <div className="line"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Page 2: Weekly Self-Check */}
      <div className="page">
        <div className="header">
          <div className="title">The Walk</div>
          <div className="subtitle">Living God's Truth</div>
        </div>

        <div className="reflection-grid">
          <div className="label" style={{ fontSize: '16px', borderBottom: '1px solid #B8860B', paddingBottom: '5px' }}>
            Weekly Self-Check
          </div>
          
          <div className="reflection-box">
            <div className="label">How did I show up for myself this week?</div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>

          <div className="reflection-box">
            <div className="label">Would God be pleased?</div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>

          <div className="reflection-box">
            <div className="label">How did I live out the scripture this week?</div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>

          <div className="reflection-box">
            <div className="label">How can I show up for others next week?</div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
            <div className="line"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WeeklyPage;
