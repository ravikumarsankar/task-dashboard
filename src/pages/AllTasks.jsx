import { useMemo, useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import TaskSummary from '../components/TaskSummary';
import StatusFilter from '../components/StatusFilter';

function AllTasks({ onEdit }) {
  const { tasks, ready } = useTasks();
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('earliest');

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (statusFilter !== 'All') {
      result = result.filter((task) => task.status === statusFilter);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.dueDate);
      const dateB = new Date(b.dueDate);
      return sortOrder === 'earliest' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [tasks, statusFilter, sortOrder]);

  if (!ready) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <main className="page">
      <TaskSummary />

      <div className="toolbar">
        <StatusFilter value={statusFilter} onChange={setStatusFilter} />

        <div className="filter-control">
          <label htmlFor="sort-order">Sort by due date</label>
          <select
            id="sort-order"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="earliest">Earliest First</option>
            <option value="latest">Latest First</option>
          </select>
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-state">No tasks found. Add one to get started.</p>
      ) : (
        <div className="task-grid">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} />
          ))}
        </div>
      )}
    </main>
  );
}

export default AllTasks;
