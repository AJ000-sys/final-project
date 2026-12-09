import { Link } from 'react-router-dom';

export default function Header({ user, onLogout }) {
    return (
        <>
            <a className="skip-link" href="#main">Skip to main content</a>
            <header className="site-header">
                <span className="brand">FitLog</span>
                <nav>
                    <Link to="/">Dashboard</Link>
                    <Link to="/workouts/new">Log workout</Link>
                </nav>
                <div className="account">
                    {user.avatar_url && (
                        <img className="avatar" src={user.avatar_url} alt={user.username + ' avatar'} width="28" height="28" />
                    )}
                    <span className="account-email">@{user.username}</span>
                    <button className="btn btn-quiet" onClick={onLogout}>Log out</button>
                </div>
            </header>
        </>
    );
}