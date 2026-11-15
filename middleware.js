export function inputCleaner(req, res, next) {
    if (req.body && req.body.username) {
        req.body.username = req.body.username.toLowerCase();
    }
    if (req.body && req.body.comment) {
        // Strip HTML tags using a regular expression
        req.body.comment = req.body.comment.replace(/<[^>]*>?/gm, '');
    }
    next();
}

export function inputValidator(req, res, next) {
    if (req.body && req.body.username && req.body.username.length >= 3) {
        next();
    } else {
        res.redirect('/form?error=Username must be at least 3 characters.');
    }
}
