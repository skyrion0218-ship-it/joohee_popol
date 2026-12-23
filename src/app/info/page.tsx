import * as profile from "./profile";
import styles from "./info.module.css";

const sections = [
  { title: "Education", label: "학력", rows: profile.education,
    icon: "M2 8l10-5 10 5-10 5z M6 10v6q6 5 12 0v-6 M22 8v8" },
  { title: "Certificates", label: "자격증", rows: profile.certificates,
    icon: "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M8 15l-1 7 5-3 5 3-1-7 M9 9l2 2 4-4" },
  { title: "Awards", label: "수상", rows: profile.awards,
    icon: "M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 15v6 M7 21h10" },
  { title: "Languages", label: "어학", rows: profile.languages,
    icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20" },
];

export default function Info() {
  const timeline = [...profile.experience].sort((a, b) => b.date.localeCompare(a.date, "ko", { numeric: true }));
  return (
    <div className={styles.sky}>
      <div className={styles.profile}>
        <div className={styles.about}>
          <div>
            <small>✱ About Me</small>
            <h1>{profile.name}<span className="blue">.</span></h1>
            <p>{profile.about}</p>
          </div>
          <div className="cloud" aria-hidden="true" />
        </div>

        <div className={styles.grid}>
          {sections.filter(section => section.rows.length > 0).map(section => (
            <section className={styles.card} key={section.title}>
              <h2>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                  <path d={section.icon} />
                </svg>
                {section.title} <span>{section.label}</span>
              </h2>
              {section.rows.map(row => (
                <div key={row.title + row.date} className={styles.record}>
                  <strong>{row.title}</strong>
                  <span>{row.date}</span>
                  <p>{row.detail}</p>
                </div>
              ))}
            </section>
          ))}
        </div>

        {profile.skills.length > 0 && (
          <section className={styles.block}>
            <h2>Tech Stack <span>기술 스택</span></h2>
            <ul className={styles.skills}>
              {profile.skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        )}

        {timeline.length > 0 && (
          <section className={styles.block}>
            <h2>Experience <span>연도별 경험</span></h2>
            <ol className={styles.timeline}>
              {timeline.map(item => (
                <li key={item.date + item.title}>
                  <b>{item.date}</b>
                  <div><strong>{item.title}</strong></div>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
