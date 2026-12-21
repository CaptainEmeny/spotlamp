
//  middle man operation that says you need to be logged in before you can access the destination endpoint
export function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      error: "You must be logged in to access this page."
    });
  }

  next();
}

