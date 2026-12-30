const User = require("../models/user");
const { HttpError } = require("../helpers");

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

const authentication = async (req, res, next) => {
    const { authorization = "" } = req.headers;
    const [bearer, token, ...extra] = authorization.split(" ");

    if (bearer !== "Bearer" || !token || extra.length > 0) {
        return next(HttpError(401));
    }

    if (!JWT_SECRET_KEY) {
        return next(new Error("JWT_SECRET_KEY is not configured"));
    }

    let jwtVerify;
    try {
        ({ jwtVerify } = await import("jose"));
    } catch (error) {
        return next(error);
    }

    const secret = new TextEncoder().encode(JWT_SECRET_KEY);
    let id;
    try {
        const { payload } = await jwtVerify(token, secret, {
            algorithms: ["HS256"],
        });
        id = payload.id;
    } catch {
        return next(HttpError(401));
    }

    if (typeof id !== "string" || !id) {
        return next(HttpError(401));
    }

    let user;
    try {
        user = await User.findById(id);
    } catch (error) {
        return next(error);
    }

    if (!user || !user.token || user.token !== token) {
        return next(HttpError(401));
    }

    req.user = user;
    return next();
};

module.exports = authentication;
