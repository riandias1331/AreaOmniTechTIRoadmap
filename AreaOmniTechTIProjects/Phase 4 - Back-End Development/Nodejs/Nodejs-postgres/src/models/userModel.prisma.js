import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
// import prisma from '../prisma/client.js'; // Import Prisma Client
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export default prisma;
const jwt_secret = process.env.JWT_SECRET;

export const getAllUsersServicePrisma = async () => {
  try {
    const users = await prisma.user.findMany();
    return users;
  } catch (error) {
    console.error('Erro ao buscar todos os usuários:', error);
    throw error;
  }
};

export const getUserByIdServicePrisma = async (id) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
    return user || null;
  } catch (error) {
    console.error(`Erro ao buscar usuário com ID ${id}:`, error);
    throw error;
  }
};

export const createUserServicePrisma = async (name, email, password) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const token = jwt.sign({ id: user.id }, jwt_secret, { expiresIn: '1h' });
    return { token, user: { id: user.id, name: user.name, email: user.email } };
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    throw error;
  }
};

export const updateUserServicePrisma = async (id, name, email) => {
  try {
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { name, email },
    });
    return user || null;
  } catch (error) {
    console.error(`Erro ao atualizar usuário com ID ${id}:`, error);
    throw error;
  }
};

export const deleteUserServicePrisma = async (id) => {
  try {
    const user = await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    return user || null;
  } catch (error) {
    console.error(`Erro ao deletar usuário com ID ${id}:`, error);
    throw error;
  }
};

export const deleteUserAllServicePrisma = async () => {
  try {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Operation not allowed in production');
    }

    const deleted = await prisma.user.deleteMany();
    return {
      count: deleted.count,
      users: [], // Prisma deleteMany doesn't return deleted records
    };
  } catch (error) {
    console.error('Erro ao deletar todos os usuários:', error);
    throw error;
  }
};