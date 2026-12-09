import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listWorkouts, deleteWorkout } from '../api.js';
import { formatDate, lastSevenDays } from '../dates.js';
import { TYPES } from '../workoutTypes.js';
import WeekStrip from '../components/WeekStrip.jsx';
import WeatherCard from '../components/WeatherCard.jsx';

export default function Dashboard() {
    const [all, setAll] = useState([]);
    const [shown, setShown] = useState([]);
    const [filter, setFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadWorkouts() {
        try {
            const everything = await listWorkouts('');
            setAll(everything);
            if (filter) {
                setShown(await listWorkouts(filter));
            } else {
                setShown(everything);
            }
            setError('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadWorkouts();
    }, [filter]);

    const days = lastSevenDays();
    let weekTotal = 0;
    for (const day of days) {
        for (const w of all) {
            if (w.workout_date.slice(0, 10) === day.key) day.minutes += w.duration_min;
        }
        weekTotal += day.minutes;
    }

    async function handleDelete(workout) {
        if (!window.confirm('Delete "' + workout.title + '"?')) return;
        try {
            await deleteWorkout(workout.id);
            loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="page">
            <h1 className="sr-only">Dashboard</h1>

            <div className="summary">
                <section className="card week">
                    <h2>Last 7 days</h2>
                    <p className="week-total">{weekTotal}<span> minutes</span></p>
                    <WeekStrip days={days} />
                </section>
                <WeatherCard />
            </div>

            <section className="workouts">
                <div className="section-head">
                    <h2>Your workouts</h2>
                    <div className="filter">
                        <label htmlFor="filter">Show</label>
                        <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
                            <option value="">All types</option>
                            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <Link className="btn btn-primary" to="/workouts/new">Log workout</Link>
                </div>

                {error && <p className="error-banner">{error}</p>}
                {loading && <p className="muted">Loading workouts…</p>}
                {!loading && shown.length === 0 && (
                    <p className="empty">No workouts yet. Log your first one to start your week.</p>
                )}

                <ul className="workout-list">
                    {shown.map((w) => (
                        <li key={w.id} className="workout">
                            <div className="workout-main">
                                <h3>{w.title}</h3>
                                <p className="workout-meta">
                                    <span className="tag">{w.type}</span> {w.duration_min} min · {formatDate(w.workout_date)}
                                </p>
                                {w.notes && <p className="workout-notes">{w.notes}</p>}
                            </div>
                            <div className="workout-actions">
                                <Link className="btn" to={'/workouts/' + w.id + '/edit'}>Edit</Link>
                                <button className="btn btn-danger" onClick={() => handleDelete(w)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
