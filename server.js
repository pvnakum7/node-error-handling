const express = require('express');
const winston = require('winston');
const app = express();
const port = 3000;

// Logger setup using Winston
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({ filename: 'app.log' }),
        new winston.transports.Console()
    ]
});

// Middleware to parse JSON requests
app.use(express.json());

// Simulated Routes for Different Errors


// Health check route - Returns 200 OK
app.get('/health_check', (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Service is running",
        timestamp: new Date().toISOString()
    });
});

// 400 Bad Request
app.get('/bad-request', (req, res, next) => {
    const error = new Error('Bad Request');
    error.status = 400;
    next(error);
});

// 401 Unauthorized
app.get('/unauthorized', (req, res, next) => {
    const error = new Error('Unauthorized Access');
    error.status = 401;
    next(error);
});

// 403 Forbidden
app.get('/forbidden', (req, res, next) => {
    const error = new Error('Forbidden');
    error.status = 403;
    next(error);
});

// 404 Not Found
app.get('/not-found', (req, res, next) => {
    const error = new Error('Resource Not Found');
    error.status = 404;
    next(error);
});

// 408 Request Timeout
app.get('/timeout', (req, res, next) => {
    setTimeout(() => {
        const error = new Error('Request Timeout');
        error.status = 408;
        next(error);
    }, 5000);
});

// 500 Internal Server Error
app.get('/internal-error', (req, res, next) => {
    next(new Error('Internal Server Error'));
});

// 501 Not Implemented
app.get('/not-implemented', (req, res, next) => {
    const error = new Error('Not Implemented');
    error.status = 501;
    next(error);
});

// 502 Service Temporarily Overloaded
app.get('/service-overloaded', (req, res, next) => {
    const error = new Error('Service Temporarily Overloaded');
    error.status = 502;
    next(error);
});

// 503 Service Unavailable
app.get('/service-unavailable', (req, res, next) => {
    const error = new Error('Service Unavailable');
    error.status = 503;
    next(error);
});

// Connection Refused by Host
app.get('/connection-refused', (req, res, next) => {
    const error = new Error('Connection Refused by Host');
    error.status = 521; // Custom error code (522 is usually used for this)
    next(error);
});

// File Contains No Data
app.get('/file-empty', (req, res, next) => {
    const error = new Error('File Contains No Data');
    error.status = 204; // No Content
    next(error);
});

// Helper Application Not Found
app.get('/helper-not-found', (req, res, next) => {
    const error = new Error('Helper Application Not Found');
    error.status = 500;
    next(error);
});

// TCP Error Encountered While Sending Request to Server
app.get('/tcp-error', (req, res, next) => {
    const error = new Error('TCP Error Encountered While Sending Request to Server');
    error.status = 504; // Gateway Timeout
    next(error);
});

// Failed DNS Lookup
app.get('/dns-failed', (req, res, next) => {
    const error = new Error('Failed DNS Look-Up');
    error.status = 502;
    next(error);
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    const status = err.status || 500;
    logger.error(`${status} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
    res.status(status).json({
        status: status,
        error: err.message
    });
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
