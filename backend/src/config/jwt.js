import 'dotenv/config';
export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'desenvolvimento-troque-esta-chave',
  expiresIn: '8h'
};
