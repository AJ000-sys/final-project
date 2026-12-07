import passport from 'passport';
import { Strategy as GitHubStrategy } from 'passport-github2';
import * as User from './models/userModel.js';

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
}, async (token, tokenSecret, profile, done) => {
    try {
        // New user? If so, enter in user database
        const avatar = profile.photos && profile.photos[0] ? profile.photos[0].value : null;
        const user = await User.findOrCreate(profile.id, profile.username, avatar);
        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));