import { useState } from "react";
import { jobs } from "./data/jobs";
import JobCard from "./Components/JobCard";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filteredJobs = [...jobs]
    .filter((job) => job?.title?.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((job) =>
      locationFilter
        ? job?.location?.toLowerCase() === locationFilter.toLowerCase()
        : true,
    )
    .filter((job) =>
      typeFilter ? job?.type?.toLowerCase() === typeFilter.toLowerCase() : true,
    )
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">
        <input
          type="text"
          placeholder="Search by title..."
          className="p-2 border rounded-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="p-2 border rounded-md"
          onChange={(e) => setLocationFilter(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Remote">Remote</option>
          <option value="Bangalore">Bengluru</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Pune">Pune</option>
        </select>

        <select
          className="p-2 border rounded-md"
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Internship">Internship</option>
          <option value="Full-time">Full-time</option>
        </select>
      </div>

      {/* Job Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <JobCard key={job?.id} job={job} searchTerm={searchTerm} />
        ))}
      </div>
    </div>
  );
}

export default App;
