import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    const p = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: p.id, role: p.role };
    next();
  } catch {
    res.status(401).json({ error: 'Não autenticado' });
  }
};

export const adminOnly = (req, res, next) =>
  req.user?.role === 'admin' ? next() : res.status(403).json({ error: 'Acesso restrito' });
