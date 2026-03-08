// Write your code here
import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

const PasswordManager = () => {
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordsList, setPasswordsList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)

  const onAddPassword = event => {
    event.preventDefault()

    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    setPasswordsList(prev => [...prev, newPassword])
    setWebsite('')
    setUsername('')
    setPassword('')
  }

  const deletePassword = id => {
    setPasswordsList(prev => prev.filter(each => each.id !== id))
  }

  const filteredPasswords = passwordsList.filter(each =>
    each.website.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="app-container">
      {/* TOP CONTAINER */}
      <div className="password-manager-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        <div className="top-section">
          <form className="form-container" onSubmit={onAddPassword}>
            <h1 className="heading">Add New Password</h1>

            <div className="input-container">
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                />
              </div>

              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={e => setWebsite(e.target.value)}
              />
            </div>

            <div className="input-container">
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                />
              </div>

              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="input-container">
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                />
              </div>

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="add-button">
              Add
            </button>
          </form>

          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            className="manager-image"
          />
        </div>
      </div>

      {/* BOTTOM CONTAINER */}
      <div className="password-manager-container">
        <div className="passwords-header">
          <div className="title-count">
            <h1>Your Passwords</h1>
            <p className="count">{filteredPasswords.length}</p>
          </div>

          <div className="right-controls">
            <div className="search-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                placeholder="Search"
                onChange={e => setSearchInput(e.target.value)}
              />
            </div>

            <div className="checkbox-container">
              <input
                type="checkbox"
                id="showPasswords"
                onChange={e => setShowPasswords(e.target.checked)}
              />
              <label htmlFor="showPasswords">Show Passwords</label>
            </div>
          </div>
        </div>

        {filteredPasswords.length === 0 ? (
          <div className="no-passwords">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
            />
            <p>No Passwords</p>
          </div>
        ) : (
          <ul className="passwords-list">
            {filteredPasswords.map(each => (
              <PasswordItem
                key={each.id}
                passwordDetails={each}
                showPasswords={showPasswords}
                deletePassword={deletePassword}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default PasswordManager
