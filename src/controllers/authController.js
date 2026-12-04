export async function login(req, res) {
  const { email, senha } = req.body ?? {};

  if (typeof email !== 'string' || typeof senha !== 'string') {
    throw new ErroApi(400, 'Dados inválidos', [
      'email e senha são obrigatórios'
    ]);
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email: email.trim().toLowerCase() }
  });

  if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
    throw new ErroApi(401, 'E-mail ou senha inválidos');
  }

  console.log("JWT_SECRET no LOGIN:", !!process.env.JWT_SECRET);

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    }
  });
}