export async function error_handler(err, req, res, next) {
    const status_code = err.status_code || 500
    const message = err.message || "SOMETHING WENT WRONG"

    res.status(status_code).json({ success: false, message })
}