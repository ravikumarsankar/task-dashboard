import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import AllTasks from './pages/AllTasks';
import CompletedTasks from './pages/CompletedTasks';
import './styles/dashboard.css';

function AppLayout() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openAddModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="dashboard">
      <Header onAddClick={openAddModal} />

      <Routes>
        <Route path="/" element={<AllTasks onEdit={openEditModal} />} />
        <Route path="/completed" element={<CompletedTasks onEdit={openEditModal} />} />
      </Routes>

      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal__close"
              onClick={closeModal}
              aria-label="Close"
            >
              &times;
            </button>
            <TaskForm task={editingTask} onClose={closeModal} />
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
