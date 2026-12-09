import { githubLoginUrl } from '../api.js';

export default function LoginPage() {
    const failed = window.location.search.includes('error');

    return (
        <main className="auth-page" id="main">
            <div className="auth-card">
                <h1>Log in to FitLog</h1>
                <p className="muted">Log your workouts and see your week at a glance.</p>

                {failed && <p className="error-banner">GitHub login didn’t work. Please try again.</p>}

                <a className="btn btn-primary btn-block github-btn" href={githubLoginUrl}>
                    Log in with GitHub
                </a>
            </div>
        </main>
    );
}