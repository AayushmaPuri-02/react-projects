import JobCard from "./JobCard";

export default function JobList({ list }) {
    if (list.length === 0) {
        return (
            <div className="empty-state">
                <h2>No job opportunities available.</h2>
                <p>Please check back later.</p>
            </div>
        );
    }
    return (
        <>
            {list.map((item) => (
                <JobCard
                    info={item}
                    key={item.id}
                />
            ))}
        </>
    );
}