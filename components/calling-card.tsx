const STUD_COUNT = 6

export function CallingCard() {
  return (
    <main className="cc-card" aria-labelledby="name">
      <header className="cc-brick">
        <div className="cc-studs" aria-hidden="true">
          {Array.from({ length: STUD_COUNT }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <h1 id="name" className="cc-name">
          Jamie McMurtry
        </h1>
        <p className="cc-role">Student and aspiring Roblox developer</p>
      </header>
      <section className="cc-body">
        <p className="cc-about">
          I&rsquo;m a student at <strong>Grace King High School</strong> in New Orleans, LA, learning to build
          interactive experiences and games on Roblox. I&rsquo;m working through Handshake missions to build real
          projects for my portfolio.
        </p>
        <div className="cc-reach">
          <span className="cc-label" id="reach-label">
            How to reach me
          </span>
          <a className="cc-email" href="mailto:jamiemcmurtry693@gmail.com" aria-describedby="reach-label">
            <span>jamiemcmurtry693@gmail.com</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </main>
  )
}
