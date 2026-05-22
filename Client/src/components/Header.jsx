import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars } from 'react-icons/fa'
import { AiOutlineClose } from 'react-icons/ai'
import { useSelector } from 'react-redux'

const Header = () => {
  const [menu, setMenu] = useState(false)
  const user = useSelector(state => state.user)

  const closeMenu = () => setMenu(false)

  return (
    <nav>
      <div className="container nav__container">
        <Link to="/" className='nav__logo' onClick={closeMenu}>
          <h2 style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>BlogApp</h2>
        </Link>

        <ul className={`nav__menu ${menu ? 'active' : ''}`}>
          {user?._id ? (
            <>
              <li>
                <Link to={`/profile/${user._id}`} onClick={closeMenu}>{user.name}</Link>
              </li>
              <li>
                <Link to="/create" onClick={closeMenu}>Create Post</Link>
              </li>
              <li>
                <Link to="/authors" onClick={closeMenu}>Authors</Link>
              </li>
              <li>
                <Link to="/logout" onClick={closeMenu}>Logout</Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/authors" onClick={closeMenu}>Authors</Link>
              </li>
              <li>
                <Link to="/login" onClick={closeMenu}>Login</Link>
              </li>
              <li>
                <Link to="/register" onClick={closeMenu}>Register</Link>
              </li>
            </>
          )}
        </ul>

        <button
          className="nav__toggle-btn"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <AiOutlineClose /> : <FaBars />}
        </button>
      </div>
    </nav>
  )
}

export default Header
