function validateUser(req, res, next) {
    const { name, email, age } = req.body;
    if (!name || name.trim().length < 2) {
        return res.status(400).json({
            success: false,
            message: 'Name is required and must be at least 2 characters long' });
    }
    if (!email || !email.includes('@')) {
        return res.status(400).json({ 
            success: false,
            message: 'Valid email is required' });
    }
    if (!age || age < 1 || age > 120) {
        return res.status(400).json({ 
            success: false,
            message: 'Age is required and must be between 1 and 120' });
    }
    next();
}

module.exports = validateUser;