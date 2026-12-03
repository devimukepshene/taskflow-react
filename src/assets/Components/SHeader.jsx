
function SHeader({ searchTerm, setSearchTerm }) {
  return (
    <header className="header">

      <div className="header-left">
        <div className="brand-icon">T</div>

        <div className="brand-details">
          <h2>TaskFlow</h2>
          <span>Project Management</span>
        </div>
      </div>

      <div className="header-right">

        <div className="search-box">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="profile">
          <div className="profile-avatar">D</div>

          <div className="profile-details">
            <strong>Developer</strong>
            <span>Workspace</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default SHeader;
