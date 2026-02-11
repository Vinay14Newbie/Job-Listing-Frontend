const JobCard = ({ job, searchTerm }) => {
  const highlightText = (text) => {
    if (!searchTerm) return text;

    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedTerm})`, "gi");

    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <span key={index} className="bg-yellow-200 font-semibold">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  return (
    <div className="bg-gray-300 shadow-md rounded-xl p-5 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">{highlightText(job?.title)}</h2>
      <p className="text-gray-800">{job?.company}</p>
      <p className="text-sm text-gray-800">{job?.location}</p>
      <span className="inline-block mt-2 px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
        {job.type}
      </span>
    </div>
  );
};

export default JobCard;
