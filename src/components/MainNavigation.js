import { NavLink } from 'react-router-dom';

import classes from './MainNavigation.module.css';

function MainNavigation() {
  return (
    <header className={classes.header}>
      <nav>
        <ul className={classes.list}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
              // style={({ isActive }) => ({
              //   textAlign: isActive ? 'center' : 'left',
              // })}
            >
              Home
            </NavLink>
          </li>
          {/* <li>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Products
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Posts
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tictoc"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Tic toc
            </NavLink>
          </li> */}
          {/* <li>
            <NavLink
              to="/searchperson"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Search Person
            </NavLink>
          </li> */}
          {/* <li>
            <NavLink
              to="/listitems"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Item List of Check box
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/itemselect"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Item for single select
            </NavLink>
          </li> */}
          <li>
            <NavLink
              to="/multistateform"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              {' '}
              MultiState Form
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/filtersearch"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              {' '}
              select serach
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/categorywisefilter"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              {' '}
              category wise product filter
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/tabforms"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              {' '}
              Tab Forms Practice
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/pagination"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Pagination
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/virtualizedList"
              className={({ isActive }) =>
                isActive ? classes.active : undefined
              }
            >
              Virtualized List
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default MainNavigation;
