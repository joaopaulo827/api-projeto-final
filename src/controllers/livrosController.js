
import { prisma } from '../lib/prisma.js';
import { ErroApi } from '../erros.js';
import { validarLivro, lerId } from '../validacao/livroValidacao.js';

const incluir = { genero: true };

async function buscarOuFalhar(id) {
  const livro = await prisma.livro.findUnique({
    where: { id },
    include: incluir,
  });

  if (!livro) {
    throw new ErroApi(404, 'Livro não encontrado');
  }

  return livro;
}

async function conferirGenero(generoId) {
  if (generoId === undefined) return;

  const genero = await prisma.genero.findUnique({
    where: { id: generoId },
  });

  if (!genero) {
    throw new ErroApi(400, 'Dados inválidos', ['generoId não existe']);
  }
}

export async function listarLivros(req, res) {
  const livros = await prisma.livro.findMany({
    include: incluir,
    orderBy: { id: 'asc' },
  });

  res.json(livros);
}

export async function buscarPorId(req, res) {
  const livro = await buscarOuFalhar(lerId(req.params.id));
  res.json(livro);
}

export async function criar(req, res) {
  const dados = req.body ?? {};

  console.log("DADOS RECEBIDOS:", dados);
  console.log("TIPOS:", {
    titulo: typeof dados.titulo,
    autor: typeof dados.autor,
    isbn: typeof dados.isbn,
    ano: typeof dados.ano,
    disponivel: typeof dados.disponivel,
    generoId: typeof dados.generoId,
  });

  const novo = await prisma.livro.create({
    data: {
      titulo: dados.titulo,
      autor: dados.autor,
      isbn: dados.isbn,
      ano: dados.ano,
      disponivel: dados.disponivel,
      generoId: dados.generoId,
    },
    include: incluir,
  });

  res.status(201).json(novo);
}

export async function atualizar(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);

  const dados = req.body ?? {};

  validarLivro(dados, true);
  await conferirGenero(dados.generoId);

  const atualizado = await prisma.livro.update({
    where: { id },
    data: {
      titulo: dados.titulo,
      autor: dados.autor,
      isbn: dados.isbn,
      ano: dados.ano,
      disponivel: dados.disponivel,
      generoId: dados.generoId,
    },
    include: incluir,
  });

  res.json(atualizado);
}

export async function excluir(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);

  await prisma.livro.delete({ where: { id } });

  res.status(204).send();
}

export async function alterarStatus(req, res) {
  const id = lerId(req.params.id);
  await buscarOuFalhar(id);

  const { disponivel } = req.body ?? {};

  if (typeof disponivel !== 'boolean') {
    throw new ErroApi(
      400,
      'Dados inválidos',
      ['disponivel precisa ser true ou false']
    );
  }

  const atualizado = await prisma.livro.update({
    where: { id },
    data: { disponivel },
    include: incluir,
  });

  res.json(atualizado);
}
