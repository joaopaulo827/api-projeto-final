
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import generosRoutes from './routes/generosRoutes.js';
import livrosRoutes from './routes/livrosRoutes.js';
import { ErroApi } from './erros.js';

const app = express();

const origensPermitidas = [
  'http://localhost:3000'
];

const configuracaoCors = {
  origin: function (origin, callback) {
    if (!origin || origensPermitidas.includes(origin)) {
      return callback(null, true);
    }

    console.log('Origem bloqueada pelo CORS:', origin);
    return callback(new Error('Origem não permitida pelo CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204
};

// CORS antes de todas as rotas
app.use(cors(configuracaoCors));

// Tratamento explícito do preflight
app.options(/.*/, cors(configuracaoCors));

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    horario: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    nome: 'API Biblioteca Digital',
    versao: '1.0.0',
    rotas: [
      'POST /api/auth/cadastro',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'GET /api/generos',
      'POST /api/generos',
      'GET /api/livros',
      'GET /api/livros/:id',
      'POST /api/livros',
      'PUT /api/livros/:id',
      'DELETE /api/livros/:id',
    ],
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/generos', generosRoutes);
app.use('/api/livros', livrosRoutes);

app.use((req, res) => {
  res.status(404).json({
    erro: `Rota ${req.method} ${req.path} não existe`
  });
});

app.use((erro, req, res, next) => {
  if (erro instanceof ErroApi) {
    return res.status(erro.status).json({
      erro: erro.message,
      detalhes: erro.detalhes
    });
  }

  if (erro.type === 'entity.parse.failed') {
    return res.status(400).json({
      erro: 'JSON inválido no corpo da requisição'
    });
  }

  if (erro.code === 'P2002') {
    return res.status(409).json({
      erro: 'Já existe um registro com esse valor'
    });
  }

  console.error(erro);

  res.status(500).json({
    erro: 'Erro interno no servidor'
  });
});

export default app;

