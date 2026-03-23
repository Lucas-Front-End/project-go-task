# Go Task

Aplicacao web de gerenciamento de tarefas criada com Angular. O projeto organiza cards em um quadro Kanban com tres colunas: `A fazer`, `Fazendo` e `Concluido`.

## Funcionalidades

- criar tarefas com nome e descricao
- editar nome e descricao de tarefas existentes
- mover cards entre colunas com drag and drop
- adicionar e remover comentarios em cada tarefa
- excluir tarefas
- persistir os dados no `localStorage`

## Tecnologias

- Angular 19
- Angular CDK
- RxJS
- Tailwind CSS 4
- TypeScript

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Abra `http://localhost:4200/` no navegador.

## Scripts

- `npm start`: inicia a aplicacao em modo de desenvolvimento
- `npm run build`: gera o build de producao em `dist/project-go-task`
- `npm test`: executa os testes com Karma

## Estrutura das tarefas

Cada tarefa possui:

- `id`
- `name`
- `description`
- `comments`
- `status`

Os status disponiveis sao:

- `to-do`
- `doing`
- `done`

## Persistencia

As tarefas sao armazenadas localmente no navegador, separadas por status. Isso permite manter o quadro salvo mesmo apos recarregar a pagina.

## Build

Ultima verificacao executada:

```bash
npm run build
```

O build concluiu com sucesso.
