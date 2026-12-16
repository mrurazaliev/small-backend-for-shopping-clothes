export default function requireJson(req, res, next) {
  if (!req.is('application/json')) {
    return res.status(415).json({ message: 'Send Content-Type: application/json' });
  }
  next();
}
