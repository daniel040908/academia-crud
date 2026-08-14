import { prisma } from '../config/prisma.js';

const configs = {
  planos: { model: 'plano', include: { alunos: false } },
  instrutores: { model: 'instrutor' },
  alunos: { model: 'aluno', include: { plano: true } },
  treinos: { model: 'treino', include: { aluno: true, instrutor: true } },
  frequencias: { model: 'frequencia', include: { aluno: true } }
};

function getConfig(name) { return configs[name]; }
function parseId(value) { const id = Number(value); return Number.isInteger(id) && id > 0 ? id : null; }

export function createCrud(resource) {
  const config = getConfig(resource);
  return {
    async listar(req, res, next) {
      try { res.json(await prisma[config.model].findMany({ include: config.include })); } catch (e) { next(e); }
    },
    async buscarPorId(req, res, next) {
      try {
        const id = parseId(req.params.id); if (!id) return res.status(400).json({ erro: 'ID inválido.' });
        const item = await prisma[config.model].findUnique({ where: { id }, include: config.include });
        if (!item) return res.status(404).json({ erro: 'Registro não encontrado.' });
        res.json(item);
      } catch (e) { next(e); }
    },
    async criar(req, res, next) {
      try { const item = await prisma[config.model].create({ data: normalize(resource, req.body) }); res.status(201).json(item); } catch (e) { next(e); }
    },
    async atualizar(req, res, next) {
      try {
        const id = parseId(req.params.id); if (!id) return res.status(400).json({ erro: 'ID inválido.' });
        const item = await prisma[config.model].update({ where: { id }, data: normalize(resource, req.body, true) });
        res.json(item);
      } catch (e) { next(e); }
    },
    async deletar(req, res, next) {
      try {
        const id = parseId(req.params.id); if (!id) return res.status(400).json({ erro: 'ID inválido.' });
        await prisma[config.model].delete({ where: { id } }); res.status(204).send();
      } catch (e) { next(e); }
    }
  };
}

function normalize(resource, body, partial = false) {
  const data = { ...body };
  delete data.id; delete data.criadoEm;
  if (resource === 'planos') { if (data.duracao != null) data.duracao = Number(data.duracao); if (data.preco != null) data.preco = Number(data.preco); }
  if (resource === 'alunos') { if (data.planoId != null) data.planoId = Number(data.planoId); }
  if (resource === 'treinos') { if (data.alunoId != null) data.alunoId = Number(data.alunoId); if (data.instrutorId != null) data.instrutorId = Number(data.instrutorId); }
  if (resource === 'frequencias') { if (data.alunoId != null) data.alunoId = Number(data.alunoId); if (data.data) data.data = new Date(data.data); }
  return data;
}
