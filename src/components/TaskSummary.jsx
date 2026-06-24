import { useTasks } from '../context/TaskContext';

function SummaryCard({ label, count, variant }) {
  return (
    <div className={`summary-card summary-card--${variant}`}>
      <span className="summary-card__count">{count}</span>
      <span className="summary-card__label">{label}</span>
    </div>
  );
}

function TaskSummary() {
  const { tasks } = useTasks();

  const counts = tasks.reduce(
    (acc, task) => {
      if (task.status === 'Pending') acc.pending += 1;
      else if (task.status === 'In Progress') acc.inProgress += 1;
      else if (task.status === 'Completed') acc.completed += 1;
      return acc;
    },
    { pending: 0, inProgress: 0, completed: 0 }
  );

  return (
    <section className="task-summary">
      <SummaryCard label="Pending" count={counts.pending} variant="pending" />
      <SummaryCard label="In Progress" count={counts.inProgress} variant="in-progress" />
      <SummaryCard label="Completed" count={counts.completed} variant="completed" />
    </section>
  );
}

export default TaskSummary;
