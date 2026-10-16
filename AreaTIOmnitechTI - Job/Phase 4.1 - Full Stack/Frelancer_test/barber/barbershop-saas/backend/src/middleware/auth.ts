import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '@/config/env';
import { AppError } from './errorHandler';

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new AppError(401, 'Token não fornecido', 'NO_TOKEN');
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as {
      userId: string;
      userRole: string;
    };

    req.userId = decoded.userId;
    req.userRole = decoded.userRole;

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        error: 'Token inválido',
        code: 'INVALID_TOKEN',
      });
    }
    next(error);
  }
};

export const authorize = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({
        error: 'Acesso negado',
        code: 'FORBIDDEN',
      });
    }
    next();
  };
};

export const refreshTokenMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const refreshToken = req.body.refreshToken;

    if (!refreshToken) {
      throw new AppError(401, 'Refresh token não fornecido', 'NO_REFRESH_TOKEN');
    }

    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as {
      userId: string;
      userRole: string;
    };

    req.userId = decoded.userId;
    req.userRole = decoded.userRole;

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        error: 'Refresh token expirado',
        code: 'REFRESH_TOKEN_EXPIRED',
      });
    }
    next(error);
  }
};
