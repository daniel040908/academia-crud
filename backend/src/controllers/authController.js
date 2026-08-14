import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { jwtConfig } from '../config/jwt.js';

export async function registrar(req, res, next) {
  try {
    const { nome, email, senha, perfil = 'admin' } = req.body;
    if (!nome || !email || !senha) return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios.' });
    const existe = await prisma.usuario.findUnique({ where: { email } });
    if (existe) return res.status(409).json({ erro: 'Email já cadastrado.' });
    const hash = await bcrypt.hash(senha, 10);
    const usuario = await prisma.usuario.create({ data: { nome, email, senha: hash, perfil } });
    res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil });
  } catch (err) { next(err); }
}

export async function login(req, res, next) {
  try {
    const { email, senha } = req.body;
    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario || !(await bcrypt.compare(senha || '', usuario.senha))) return res.status(401).json({ erro: 'Email ou senha inválidos.' });
    const token = jwt.sign({ id: usuario.id, nome: usuario.nome, perfil: usuario.perfil }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
    res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, perfil: usuario.perfil } });
  } catch (err) { next(err); }
}
