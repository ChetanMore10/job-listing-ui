const JobCard = ({ job, search }) => {
    const highlight = (text) => {
        if (!search) return text;
        const regex = new RegExp(`(${search})`, "gi");
        return text.split(regex).map((part, i) =>
            part.toLowerCase() === search.toLowerCase() ? (
                <span key={i} className="bg-yellow-200">{part}</span>
            ) : (
                part
            )
        );
    };

    return (
        <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold text-blue-600">
                {highlight(job.title)}
            </h2>
            <p className="text-gray-600">{job.company}</p>

            <div className="flex justify-between mt-2 text-sm">
                <span className="text-gray-500">{job.location}</span>
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    {job.type}
                </span>
            </div>
        </div>
    );
};

export default JobCard;
