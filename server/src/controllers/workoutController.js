import * as workouts from '../models/workoutModel.js';

function validate(body) {
    if (!body.title || !body.title.trim()) return 'Title is required';
    if (!body.type) return 'Type is required';
    if (!Number.isInteger(Number(body.duration_min)) || Number(body.duration_min) <= 0) {
        return 'Duration must be a positive whole number';
    }
    if (!body.workout_date) return 'Date is required';
    return null;
}

export async function list(req, res, next) {
    try {
        res.json(await workouts.getAll(req.user.id, req.query.type));
    } catch (err) {
        next(err);
    }
}

export async function getOne(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
        const workout = await workouts.find(id, req.user.id);
        if (!workout) return res.status(404).json({ error: 'Workout not found' });
        res.json(workout);
    } catch (err) {
        next(err);
    }
}

export async function create(req, res, next) {
    try {
        const error = validate(req.body);
        if (error) return res.status(400).json({ error });
        res.status(201).json(await workouts.create(req.user.id, req.body));
    } catch (err) {
        next(err);
    }
}

export async function update(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
        const error = validate(req.body);
        if (error) return res.status(400).json({ error });
        const workout = await workouts.update(id, req.user.id, req.body);
        if (!workout) return res.status(404).json({ error: 'Workout not found' });
        res.json(workout);
    } catch (err) {
        next(err);
    }
}

export async function remove(req, res, next) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
        const deleted = await workouts.remove(id, req.user.id);
        if (!deleted) return res.status(404).json({ error: 'Workout not found' });
        res.status(204).end();
    } catch (err) {
        next(err);
    }
}