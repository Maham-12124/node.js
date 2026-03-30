const errorHandler = (err, req, res, next) => {
    // Agar status code set nahi hai to 500 (Internal Server Error) use karein
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    res.status(statusCode).json({
        message: err.message,
        // Sirf development mode mein error stack dikhana (security ke liye)
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { errorHandler };