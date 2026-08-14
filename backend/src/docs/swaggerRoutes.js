/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Autenticação]
 *     summary: Login e geração de JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email: {type: string}
 *               senha: {type: string}
 *     responses:
 *       200: {description: Login realizado}
 *       401: {description: Credenciais inválidas}
 *
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Autenticação]
 *     summary: Cadastrar usuário
 *     responses:
 *       201: {description: Usuário criado}
 *
 * @swagger
 * /api/{recurso}:
 *   get:
 *     tags: [CRUD]
 *     summary: Listar registros
 *     security: [{bearerAuth: []}]
 *     parameters:
 *       - in: path
 *         name: recurso
 *         required: true
 *         schema: {type: string, enum: [planos, alunos, instrutores, treinos, frequencias]}
 *     responses:
 *       200: {description: Lista de registros}
 *   post:
 *     tags: [CRUD]
 *     summary: Criar registro
 *     security: [{bearerAuth: []}]
 *     parameters:
 *       - in: path
 *         name: recurso
 *         required: true
 *         schema: {type: string, enum: [planos, alunos, instrutores, treinos, frequencias]}
 *     responses:
 *       201: {description: Registro criado}
 *
 * @swagger
 * /api/{recurso}/{id}:
 *   get:
 *     tags: [CRUD]
 *     summary: Buscar registro por ID
 *     security: [{bearerAuth: []}]
 *     responses: {200: {description: Registro encontrado}}
 *   put:
 *     tags: [CRUD]
 *     summary: Atualizar registro
 *     security: [{bearerAuth: []}]
 *     responses: {200: {description: Registro atualizado}}
 *   delete:
 *     tags: [CRUD]
 *     summary: Excluir registro
 *     security: [{bearerAuth: []}]
 *     responses: {204: {description: Registro excluído}}
 */
