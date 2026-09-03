import { useState } from "react";
import "./App.css";

function App() {
  const [activeView, setActiveView] = useState("Overview");
  const [resume, setResume] = useState("Ravi_Kumar_Resume.pdf");
  const [job, setJob] = useState("Software Engineer Intern");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [answer, setAnswer] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "ai",
      text: "I have reviewed your resume and the Software Engineer role. What would you like to prepare today?",
    },
  ]);

  const navItems = [
    ["Overview", "⌂"],
    ["Resume & Jobs", "▣"],
    ["Skill gaps", "◈"],
    ["Mock interview", "◎"],
    ["Copilot chat", "✦"],
  ];
  const sendMessage = (text = chatInput) => {
    if (!text.trim()) return;
    setMessages((current) => [
      ...current,
      { from: "user", text },
      {
        from: "ai",
        text: "Based on your resume, prioritize system design and Docker. Your Java, React, and MongoDB projects are strong evidence for this role.",
      },
    ]);
    setChatInput("");
    setActiveView("Copilot chat");
  };
  const startInterview = () => {
    setInterviewStarted(true);
    setActiveView("Mock interview");
  };
  const handleResume = (event) => {
    const file = event.target.files?.[0];
    if (file) setResume(file.name);
  };

  const renderOverview = () => (
    <>
      <section className="hero-row">
        <div>
          <div className="eyebrow">
            THURSDAY, 20 AUGUST 2026 <span className="live-dot" /> READY TO
            PREPARE
          </div>
          <h1>Good morning, Ravi.</h1>
          <p className="hero-copy">
            Your next opportunity is closer than it looks. Here is your focused
            path to interview day.
          </p>
        </div>
        <div className="profile-chip">
          <span>RK</span>
          <div>
            <strong>Ravi Kumar</strong>
            <small>Computer Science · 3rd year</small>
          </div>
          <b>⌄</b>
        </div>
      </section>
      <section className="readiness-grid">
        <div className="readiness-card">
          <div className="card-kicker">
            PLACEMENT READINESS <span className="trend">↗ +8% this week</span>
          </div>
          <div className="readiness-number">
            74<span>%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: "74%" }} />
          </div>
          <p>
            Solid foundation. Close 2 high-impact gaps to reach interview-ready.
          </p>
        </div>
        <div className="score-card accent-coral">
          <span className="score-icon">◌</span>
          <div>
            <small>RESUME MATCH</small>
            <strong>82%</strong>
            <em>Strong match</em>
          </div>
        </div>
        <div className="score-card accent-teal">
          <span className="score-icon">⌁</span>
          <div>
            <small>TECHNICAL SKILLS</small>
            <strong>76%</strong>
            <em>Above average</em>
          </div>
        </div>
        <div className="score-card accent-amber">
          <span className="score-icon">⌁</span>
          <div>
            <small>COMMUNICATION</small>
            <strong>71%</strong>
            <em>Keep practicing</em>
          </div>
        </div>
      </section>
      <section className="section-heading">
        <div>
          <span className="section-number">01</span>
          <h2>Pick up where you left off</h2>
        </div>
        <button
          className="text-button"
          onClick={() => setActiveView("Resume & Jobs")}
        >
          View all activity →
        </button>
      </section>
      <section className="action-grid">
        <button className="action-card primary-action" onClick={startInterview}>
          <span className="action-mark">◎</span>
          <div>
            <small>RECOMMENDED NEXT</small>
            <strong>Start mock interview</strong>
            <p>12 questions · 20 min</p>
          </div>
          <b>→</b>
        </button>
        <button
          className="action-card"
          onClick={() => setActiveView("Skill gaps")}
        >
          <span className="action-mark mint">◈</span>
          <div>
            <small>YOUR ROADMAP</small>
            <strong>Close your skill gaps</strong>
            <p>3 focus areas identified</p>
          </div>
          <b>→</b>
        </button>
        <button
          className="action-card"
          onClick={() => setActiveView("Copilot chat")}
        >
          <span className="action-mark peach">✦</span>
          <div>
            <small>ASK YOUR COPILOT</small>
            <strong>Get personalized advice</strong>
            <p>Grounded in your documents</p>
          </div>
          <b>→</b>
        </button>
      </section>
      <section className="lower-grid">
        <div className="panel activity-panel">
          <div className="panel-title">
            <div>
              <span className="section-number">02</span>
              <h2>Recent activity</h2>
            </div>
            <span className="muted">This week</span>
          </div>
          <div className="activity-item">
            <span className="activity-icon coral">✓</span>
            <div>
              <strong>Resume analyzed</strong>
              <small>Software Engineer Intern · 2h ago</small>
            </div>
            <b>82%</b>
          </div>
          <div className="activity-item">
            <span className="activity-icon teal">◈</span>
            <div>
              <strong>Skill gap roadmap updated</strong>
              <small>3 skills prioritized · Yesterday</small>
            </div>
            <b>→</b>
          </div>
          <div className="activity-item">
            <span className="activity-icon amber">◎</span>
            <div>
              <strong>Mock interview completed</strong>
              <small>Java fundamentals · 2 days ago</small>
            </div>
            <b>68%</b>
          </div>
        </div>
        <div className="panel insight-panel">
          <div className="panel-title">
            <div>
              <span className="section-number">03</span>
              <h2>Copilot insight</h2>
            </div>
            <span className="sparkle">✦</span>
          </div>
          <p>
            “Your <strong>AI Interview Platform</strong> project is your
            strongest story. Prepare to explain the WebSocket architecture and
            how you handled API failures.”
          </p>
          <button
            className="outline-button"
            onClick={() =>
              sendMessage(
                "Ask me questions about my AI Interview Platform project",
              )
            }
          >
            Explore project prep <span>→</span>
          </button>
        </div>
      </section>
    </>
  );

  const renderDocuments = () => (
    <section className="content-view">
      <div className="view-intro">
        <div>
          <div className="eyebrow">DOCUMENTS & ANALYSIS</div>
          <h1>Resume & job match</h1>
          <p className="hero-copy">
            Give your Copilot the context it needs. Your documents stay private
            to your workspace.
          </p>
        </div>
        <button
          className="dark-button"
          onClick={() => document.getElementById("resume-input").click()}
        >
          ＋ Add resume
        </button>
      </div>
      <div className="document-grid">
        <div className="upload-panel">
          <div className="upload-icon">↑</div>
          <h2>Upload your resume</h2>
          <p>PDF or DOCX · max 10 MB</p>
          <label className="upload-label" htmlFor="resume-input">
            Choose file
          </label>
          <input
            id="resume-input"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResume}
          />
          <div className="file-row">
            <span>▤</span>
            <div>
              <strong>{resume}</strong>
              <small>Analyzed · 2 minutes ago</small>
            </div>
            <b>✓</b>
          </div>
        </div>
        <div className="jd-panel">
          <div className="panel-title">
            <div>
              <span className="section-number">01</span>
              <h2>Target role</h2>
            </div>
            <button className="tiny-button">Edit</button>
          </div>
          <label>
            ROLE TITLE
            <input
              value={job}
              onChange={(event) => setJob(event.target.value)}
            />
          </label>
          <label>
            COMPANY
            <input defaultValue="Northstar Labs" />
          </label>
          <label>
            JOB DESCRIPTION
            <textarea defaultValue="We are looking for a Software Engineer Intern to build reliable products with JavaScript, React, Node.js, MongoDB, REST APIs, Docker and strong data structures knowledge." />
          </label>
          <button
            className="dark-button full"
            onClick={() => setActiveView("Skill gaps")}
          >
            Run match analysis →
          </button>
        </div>
      </div>
    </section>
  );

  const renderGaps = () => (
    <section className="content-view">
      <div className="view-intro">
        <div>
          <div className="eyebrow">PERSONALIZED ROADMAP</div>
          <h1>Your skill gaps</h1>
          <p className="hero-copy">
            A clear, grounded plan built from your resume and {job}{" "}
            requirements.
          </p>
        </div>
        <button
          className="outline-button"
          onClick={() =>
            sendMessage("Create a four-week plan for my skill gaps")
          }
        >
          Ask Copilot to plan →
        </button>
      </div>
      <div className="gap-layout">
        <div className="panel gap-list">
          <div className="panel-title">
            <h2>Priority areas</h2>
            <span className="muted">3 identified</span>
          </div>
          <div className="gap-row high">
            <span className="priority-label">HIGH</span>
            <div>
              <strong>System design</strong>
              <small>No evidence found in resume</small>
            </div>
            <b>Start learning →</b>
          </div>
          <div className="gap-row medium">
            <span className="priority-label">MEDIUM</span>
            <div>
              <strong>Docker & containers</strong>
              <small>Foundational knowledge recommended</small>
            </div>
            <b>Start learning →</b>
          </div>
          <div className="gap-row medium">
            <span className="priority-label">MEDIUM</span>
            <div>
              <strong>Data structures & algorithms</strong>
              <small>68% interview score</small>
            </div>
            <b>Practice now →</b>
          </div>
          <div className="gap-row low">
            <span className="priority-label">LOW</span>
            <div>
              <strong>AWS fundamentals</strong>
              <small>Nice to have for this role</small>
            </div>
            <b>Explore →</b>
          </div>
        </div>
        <div className="panel week-plan">
          <div className="card-kicker">4-WEEK SPRINT</div>
          <h2>Build momentum</h2>
          <div className="week active">
            <span>01</span>
            <div>
              <strong>System design basics</strong>
              <small>Architecture patterns · 3 lessons</small>
            </div>
            <b>Now</b>
          </div>
          <div className="week">
            <span>02</span>
            <div>
              <strong>REST API design</strong>
              <small>Reliability & scalability</small>
            </div>
          </div>
          <div className="week">
            <span>03</span>
            <div>
              <strong>Docker essentials</strong>
              <small>Containerize a Node app</small>
            </div>
          </div>
          <div className="week">
            <span>04</span>
            <div>
              <strong>AWS fundamentals</strong>
              <small>Deploy your first service</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderInterview = () => (
    <section className="content-view">
      <div className="view-intro">
        <div>
          <div className="eyebrow">PRACTICE ROOM · {job.toUpperCase()}</div>
          <h1>Mock interview</h1>
          <p className="hero-copy">
            Questions adapt to your projects, skill gaps, and how you answer.
          </p>
        </div>
        {!interviewStarted && (
          <button className="dark-button" onClick={startInterview}>
            Begin interview →
          </button>
        )}
      </div>
      {interviewStarted ? (
        <div className="interview-room">
          <div className="interviewer">
            <div className="ai-avatar">✦</div>
            <div>
              <small>PLACEMENT COPILOT · QUESTION 01 / 12</small>
              <h2>
                How would you design authentication for a Node.js REST API?
              </h2>
              <p>
                Take a moment to structure your answer. Think about security,
                sessions, and tradeoffs.
              </p>
            </div>
          </div>
          <textarea
            className="answer-box"
            placeholder="Type your answer here..."
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
          />
          <div className="answer-footer">
            <span>{answer.length} characters</span>
            <button
              className="dark-button"
              onClick={() => {
                setAnswer("");
                alert("Answer saved. Next question unlocked!");
              }}
            >
              Submit answer →
            </button>
          </div>
        </div>
      ) : (
        <div className="interview-preview panel">
          <span className="big-symbol">◎</span>
          <h2>A focused conversation, built around you.</h2>
          <p>
            We will cover JavaScript, your AI Interview Platform project, and
            the three skills in your roadmap.
          </p>
          <div className="interview-meta">
            <span>◷ 20 min</span>
            <span>◌ 12 questions</span>
            <span>◈ Technical + behavioral</span>
          </div>
        </div>
      )}
    </section>
  );

  const renderChat = () => (
    <section className="content-view chat-view">
      <div className="view-intro">
        <div>
          <div className="eyebrow">GROUNDED AI · RESUME + JOB DESCRIPTION</div>
          <h1>Ask your Copilot</h1>
          <p className="hero-copy">
            Answers grounded in your documents, with no invented experience.
          </p>
        </div>
      </div>
      <div className="chat-shell">
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div
              className={`message ${message.from}`}
              key={`${message.from}-${index}`}
            >
              <span
                className={
                  message.from === "ai" ? "mini-avatar" : "user-avatar"
                }
              >
                {message.from === "ai" ? "✦" : "RK"}
              </span>
              <p>{message.text}</p>
            </div>
          ))}
        </div>
        <div className="suggestions">
          <button
            onClick={() => sendMessage("What should I prepare for this job?")}
          >
            What should I prepare?
          </button>
          <button
            onClick={() => sendMessage("Which project should I discuss?")}
          >
            Which project should I discuss?
          </button>
          <button onClick={() => sendMessage("Ask me five project questions")}>
            Five project questions
          </button>
        </div>
        <div className="chat-input">
          <input
            value={chatInput}
            onChange={(event) => setChatInput(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && sendMessage()}
            placeholder="Ask anything about your placement prep..."
          />
          <button onClick={() => sendMessage()}>↑</button>
        </div>
      </div>
    </section>
  );

  const view =
    activeView === "Overview"
      ? renderOverview()
      : activeView === "Resume & Jobs"
        ? renderDocuments()
        : activeView === "Skill gaps"
          ? renderGaps()
          : activeView === "Mock interview"
            ? renderInterview()
            : renderChat();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">✦</span>
          <span>
            placement
            <br />
            <b>copilot</b>
          </span>
        </div>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav>
          {navItems.map(([label, icon]) => (
            <button
              className={activeView === label ? "nav-item active" : "nav-item"}
              onClick={() => setActiveView(label)}
              key={label}
            >
              <span>{icon}</span>
              {label}
              {label === "Copilot chat" && <i>AI</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="streak">
            <span>◒</span>
            <div>
              <strong>4 day streak</strong>
              <small>Keep it going, Ravi</small>
            </div>
          </div>
          <button className="settings">⚙ Settings</button>
          <div className="user-mini">
            <span>RK</span>
            <div>
              <strong>Ravi Kumar</strong>
              <small>Free workspace</small>
            </div>
            <b>⋮</b>
          </div>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">
            ✦ <b>placement copilot</b>
          </div>
          <div className="breadcrumb">
            Workspace / <strong>{activeView}</strong>
          </div>
          <div className="top-actions">
            <button title="Notifications">♢</button>
            <button className="help-button">
              ? <span>Help center</span>
            </button>
          </div>
        </header>
        <div className="page-content">{view}</div>
      </main>
    </div>
  );
}

export default App;
