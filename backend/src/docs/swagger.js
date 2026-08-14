import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Academia API', version: '2.0.0', description: 'API completa para gerenciamento de academia.' },
    servers: [{ url: 'http://localhost:3001', description: 'Desenvolvimento' }],
    components: {
      securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
      schemas: {
        Usuario: { type: 'object', properties: { id: { type: 'integer' }, nome: { type: 'string' }, email: { type: 'string' }, perfil: { type: 'string' } } },
        Plano: { type: 'object', required: ['nome','duracao','preco'], properties: { id:{type:'integer'}, nome:{type:'string'}, duracao:{type:'integer'}, preco:{type:'number'} } },
        Aluno: { type: 'object', required: ['nome','email','planoId'], properties: { id:{type:'integer'}, nome:{type:'string'}, email:{type:'string'}, telefone:{type:'string'}, status:{type:'string'}, planoId:{type:'integer'} } },
        Instrutor: { type: 'object', required: ['nome','especialidade'], properties: { id:{type:'integer'}, nome:{type:'string'}, especialidade:{type:'string'}, telefone:{type:'string'} } },
        Treino: { type:'object', required:['nome','alunoId','instrutorId'], properties:{id:{type:'integer'},nome:{type:'string'},objetivo:{type:'string'},alunoId:{type:'integer'},instrutorId:{type:'integer'}} },
        Frequencia: { type:'object', required:['alunoId','horario'], properties:{id:{type:'integer'},alunoId:{type:'integer'},data:{type:'string',format:'date-time'},horario:{type:'string'}} }
      }
    }
  },
  apis: ['./src/docs/swaggerRoutes.js']
};
const swaggerSpec = swaggerJSDoc(options);
export function setupSwagger(app) { app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); }
