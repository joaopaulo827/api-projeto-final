import jwt from 'jsonwebtoken';
import { ErroApi } from '../erros.js';

export function autenticar(req, res, next) {
  const [tipo, token] = (req.headers.authorization ?? '').split(' ');

  if (tipo !== 'Bearer' || !token) {
    console.log('JWT: token ausente ou formato inválido');
    throw new ErroApi(401, 'Token ausente ou inválido');
  }

  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET);

    req.usuario = {
      id: dados.id,
      nome: dados.nome
    };

    next();
  } catch (erro) {
    console.log('ERRO JWT:', erro.name);
    throw new ErroApi(401, 'Token ausente ou inválido');
  }
}