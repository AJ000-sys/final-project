export function me(req, res) {
    res.json(req.user);
}

export function logout(req, res, next) {
    req.logout((err) => {
        if (err) return next(err);
        res.json({ message: 'Logged out' });
    });
}