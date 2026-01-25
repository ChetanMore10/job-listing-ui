const Filters = ({
  search,
  setSearch,
  location,
  setLocation,
  type,
  setType,
  sort,
  setSort,
}) => {
  return (
    <div className="bg-white p-4 rounded shadow grid gap-4 md:grid-cols-4">
      <input
        type="text"
        placeholder="Search job title..."
        className="border p-2 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select className="border p-2 rounded" value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="Pune">Pune</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Bangalore">Bangalore</option>
      </select>

      <select className="border p-2 rounded" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <select className="border p-2 rounded" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="asc">Title A–Z</option>
        <option value="desc">Title Z–A</option>
      </select>
    </div>
  );
};

export default Filters;
