import { useTasks } from '../context/TaskContext';

const STATUS_CLASS = {
  Pending: 'status--pending',
  'In Progress': 'status--in-progress',
  Completed: 'status--completed',
};

function TaskCard({ task, onEdit }) {
  const { deleteTask } = useTasks();

  const formattedDate = new Date(task.dueDate + 'T00:00:00').toLocaleDateString(
    'en-US',
    { month: 'short', day: 'numeric', year: 'numeric' }
  );

  return (
    <article className="task-card">
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span className={`status-badge ${STATUS_CLASS[task.status]}`}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-card__description">{task.description}</p>
      )}

      <p className="task-card__due">
        <span className="task-card__due-label">Due:</span> {formattedDate}
      </p>

      <div className="task-card__actions">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn--danger btn--sm"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
