import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getWorkout, createWorkout, updateWorkout } from '../api.js';
import { toKey } from '../dates.js';
import { TYPES } from '../workoutTypes.js';

export default function WorkoutForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        title: '',
        type: 'Run',
        duration_min: '',
        workout_date: toKey(new Date()),
        notes: '',
    });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState('');
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!isEdit) return;
        getWorkout(id)
            .then((w) => setForm({
                title: w.title,
                type: w.type,
                duration_min: String(w.duration_min),
                workout_date: w.workout_date.slice(0, 10),
                notes: w.notes || '',
            }))
            .catch((err) => setServerError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function validate() {
        const found = {};
        if (!form.title.trim()) found.title = 'Enter a title, like "Morning run".';
        const mins = Number(form.duration_min);
        if (!Number.isInteger(mins) || mins <= 0) found.duration_min = 'Enter the duration as a whole number of minutes.';
        if (!form.workout_date) found.workout_date = 'Choose a date.';
        return found;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setServerError('');
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        setSaving(true);
        const workout = { ...form, duration_min: Number(form.duration_min) };
        try {
            if (isEdit) {
                await updateWorkout(id, workout);
            } else {
                await createWorkout(workout);
            }
            window.location.href = '/';
        } catch (err) {
            setServerError(err.message);
            setSaving(false);
        }
    }

    if (loading) return <p className="page-status">Loading workout…</p>;

    return (
        <div className="page narrow">
            <h1>{isEdit ? 'Edit workout' : 'Log a workout'}</h1>
            {serverError && <p className="error-banner">{serverError}</p>}

            <form onSubmit={handleSubmit} noValidate className="card form-card">
                <div className="field">
                    <label htmlFor="title">Title</label>
                    <input id="title" name="title" value={form.title} onChange={handleChange} />
                    {errors.title && <p className="error-text">{errors.title}</p>}
                </div>

                <div className="field-row">
                    <div className="field">
                        <label htmlFor="type">Type</label>
                        <select id="type" name="type" value={form.type} onChange={handleChange}>
                            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div className="field">
                        <label htmlFor="duration">Duration (minutes)</label>
                        <input id="duration" name="duration_min" type="number" min="1" value={form.duration_min} onChange={handleChange} />
                        {errors.duration_min && <p className="error-text">{errors.duration_min}</p>}
                    </div>
                    <div className="field">
                        <label htmlFor="date">Date</label>
                        <input id="date" name="workout_date" type="date" value={form.workout_date} onChange={handleChange} />
                        {errors.workout_date && <p className="error-text">{errors.workout_date}</p>}
                    </div>
                </div>

                <div className="field">
                    <label htmlFor="notes">Notes (optional)</label>
                    <textarea id="notes" name="notes" rows="4" value={form.notes} onChange={handleChange} />
                </div>

                <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={saving}>
                        {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Save workout'}
                    </button>
                    <Link className="btn" to="/">Cancel</Link>
                </div>
            </form>
        </div>
    );
}