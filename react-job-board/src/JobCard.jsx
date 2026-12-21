import './JobCard.css';

export default function JobCard({ info }) {
    const skills = info.skills;

    const badgeClass =
        info.type === "Internship" ? "internship" :
        info.type === "Full-time" ? "full-time" :
        info.type === "Part-time" ? "part-time" :
        "";

    return (
        <div className="job-card">
            <div className="job-header">
                <div>
                    <span className="company-name">
                        {info.company}
                    </span>

                    <h2 className="job-title">
                        {info.title}
                    </h2>
                </div>

                <div className="badge-container">
                    <span className={`badge ${badgeClass}`}>
                        {info.type}
                    </span>

                    {info.isfeatured && (
                        <span className="featured-badge">
                            Featured
                        </span>
                    )}
                </div>
            </div>

            <p className="job-location">{info.location}</p>

            <div className="skill-container">
                {skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                        {skill}
                    </span>
                ))}
            </div>

            <button className="apply-btn">Apply now</button>
        </div>
    );
}