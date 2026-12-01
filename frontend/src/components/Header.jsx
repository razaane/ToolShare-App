function Header({role}){
    return (
        <header className="app-header">
            <h2>ToolShare</h2>
            <div className="header-user">
                <span>{role}</span>
                <div className="user-avatar">U</div>
            </div>
        </header>
    )
}
export default Header