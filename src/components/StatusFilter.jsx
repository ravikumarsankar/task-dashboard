const FILTER_OPTIONS = ['All', 'Pending', 'In Progress', 'Completed'];

function StatusFilter({ value, onChange }) {
  return (
    <div className="filter-control">
      <label htmlFor="status-filter">Filter by status</label>
      <select
        id="status-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {FILTER_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default StatusFilter;
