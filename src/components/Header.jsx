import { NavLink } from 'react-router-dom';

function Header({ onAddClick }) {
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__logo">Task Board</h1>

        <nav className="header__nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `header__link${isActive ? ' header__link--active' : ''}`
            }
            end
          >
            All Tasks
          </NavLink>
          <NavLink
            to="/completed"
            className={({ isActive }) =>
              `header__link${isActive ? ' header__link--active' : ''}`
            }
          >
            Completed
          </NavLink>
        </nav>

        <button type="button" className="btn btn--primary" onClick={onAddClick}>
          + Add Task
        </button>
      </div>
    </header>
  );
}

export default Header;
