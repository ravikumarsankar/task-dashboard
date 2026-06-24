import { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import TaskSummary from '../components/TaskSummary';

function CompletedTasks({ onEdit }) {
  const { tasks, ready } = useTasks();

  const completedTasks = useMemo(
    () =>
      tasks
        .filter((task) => task.status === 'Completed')
        .sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate)),
    [tasks]
  );

  if (!ready) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <main className="page">
      <TaskSummary />

      <h2 className="page__heading">Completed Tasks</h2>

      {completedTasks.length === 0 ? (
        <p className="empty-state">No completed tasks yet.</p>
      ) : (
        <div className="task-grid">
          {completedTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEdit} />
          ))}
        </div>
      )}
    </main>
  );
}

export default CompletedTasks;
