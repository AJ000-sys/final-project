const API = window.location.hostname === 'localhost' ? 'http://localhost:3000' : '';

export const githubLoginUrl = API + '/api/auth/github';

async function request(path, method = 'GET', body) {
    const options = { method, credentials: 'include' };
    if (body) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = JSON.stringify(body);
    }
    const res = await fetch(API + '/api' + path, options);
    if (res.status === 204) return null;
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Something went wrong');
    return data;
}

export const getMe = () => request('/auth/me');
export const logout = () => request('/auth/logout', 'POST');
export const listWorkouts = (type) => request('/workouts' + (type ? '?type=' + encodeURIComponent(type) : ''));
export const getWorkout = (id) => request('/workouts/' + id);
export const createWorkout = (workout) => request('/workouts', 'POST', workout);
export const updateWorkout = (id, workout) => request('/workouts/' + id, 'PUT', workout);
export const deleteWorkout = (id) => request('/workouts/' + id, 'DELETE');