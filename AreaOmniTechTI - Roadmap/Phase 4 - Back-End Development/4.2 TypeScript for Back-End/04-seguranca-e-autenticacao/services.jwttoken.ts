// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET as string;

// // Gera um token com payload mínimo (aqui só o userId)
// export function generateToken(userId: string): string {
//   return jwt.sign({ id: userId }, JWT_SECRET, {
//     expiresIn: "1h",
//   });
// }

// // Valida o token e retorna o payload (lança erro se inválido)
// export function verifyToken(token: string): { id: string } {
//   return jwt.verify(token, JWT_SECRET) as { id: string };
// }