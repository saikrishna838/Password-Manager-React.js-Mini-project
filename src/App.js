// App.js
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './App.css'

const logoUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png'
const websiteImgUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png'
const usernameImgUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png'
const passwordImgUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png'
const managerImgUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png'
const searchImgUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png'
const noPasswordsUrl =
  'https://assets.ccbp.in/frontend/react-js/no-passwords-img.png'
const starsUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png'
const deleteUrl =
  'https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png'

class App extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    passwordsList: [],
    showPasswords: false,
    searchInput: '',
  }

  onChangeWebsite = event => this.setState({website: event.target.value})
  onChangeUsername = event => this.setState({username: event.target.value})
  onChangePassword = event => this.setState({password: event.target.value})
  onChangeSearch = event => this.setState({searchInput: event.target.value})
  toggleShowPasswords = () =>
    this.setState(prev => ({showPasswords: !prev.showPasswords}))

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    if (website && username && password) {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }
      this.setState(prev => ({
        passwordsList: [...prev.passwordsList, newPassword],
        website: '',
        username: '',
        password: '',
      }))
    }
  }

  onDeletePassword = id => {
    this.setState(prev => ({
      passwordsList: prev.passwordsList.filter(p => p.id !== id),
    }))
  }

  renderPasswords = () => {
    const {passwordsList, searchInput, showPasswords} = this.state
    const filteredList = passwordsList.filter(p =>
      p.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    if (filteredList.length === 0) {
      return (
        <div className="no-passwords-container">
          <img
            src={noPasswordsUrl}
            alt="no passwords"
            className="no-passwords-img"
          />
          <p>No Passwords</p>
        </div>
      )
    }

    return (
      <ul className="passwords-list">
        {filteredList.map(p => (
          <li key={p.id} className="password-item">
            <p>{p.website}</p>
            <p>{p.username}</p>
            {showPasswords ? (
              <p>{p.password}</p>
            ) : (
              <img src={starsUrl} alt="stars" className="stars-img" />
            )}
            <button
              data-testid="delete"
              onClick={() => this.onDeletePassword(p.id)}
              className="delete-btn"
            >
              <img src={deleteUrl} alt="delete" className="delete-icon" />
            </button>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      showPasswords,
      searchInput,
    } = this.state

    return (
      <div className="app-container">
        <img src={logoUrl} alt="app logo" className="logo" />

        <div className="form-container">
          <form className="form" onSubmit={this.onAddPassword}>
            <h1>Add New Password</h1>

            <div className="input-group">
              <img src={websiteImgUrl} alt="website" />
              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={this.onChangeWebsite}
              />
            </div>

            <div className="input-group">
              <img src={usernameImgUrl} alt="username" />
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={this.onChangeUsername}
              />
            </div>

            <div className="input-group">
              <img src={passwordImgUrl} alt="password" />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={this.onChangePassword}
              />
            </div>

            <button type="submit">Add</button>
          </form>

          <img
            src={managerImgUrl}
            alt="password manager"
            className="side-img"
          />
        </div>

        <div className="passwords-section">
          <div className="search-and-count">
            <h1>Your Passwords</h1>
            <p>{passwordsList.length}</p>
            <div className="search-box">
              <img src={searchImgUrl} alt="search" />
              <input
                type="search"
                value={searchInput}
                onChange={this.onChangeSearch}
              />
            </div>
          </div>

          <div className="show-passwords">
            <input
              type="checkbox"
              id="showPasswords"
              checked={showPasswords}
              onChange={this.toggleShowPasswords}
            />
            <label htmlFor="showPasswords">Show passwords</label>
          </div>

          {this.renderPasswords()}
        </div>
      </div>
    )
  }
}

export default App
