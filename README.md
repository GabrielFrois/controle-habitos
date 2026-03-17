# Controle de Hábitos Diários

Aplicativo de controle de hábitos diários desenvolvido com React, Redux Toolkit e TypeScript, utilizando Material UI na interface.

## Funcionalidades

- Adicionar novos hábitos com nome e categoria
- Editar nome e categoria de hábitos existentes
- Marcar hábitos como concluídos
- Excluir hábitos individualmente
- Limpar todos os hábitos concluídos de uma vez
- Filtrar hábitos por categoria
- Barra de progresso com contagem de hábitos concluídos e pendentes

## Tecnologias

- React 19
- Redux Toolkit
- TypeScript
- Material UI v7
- Vite

## Estrutura do projeto
```
src/
├── components/
│   ├── HabitFilter.tsx   # Filtro por categoria
│   ├── HabitForm.tsx     # Formulário de cadastro
│   ├── HabitList.tsx     # Lista de hábitos com edição e exclusão
│   └── HabitStats.tsx    # Barra de progresso e contadores
├── features/
│   └── habitSlice.ts     # Slice Redux com actions e reducers
├── store/
│   └── store.ts          # Configuração da store
├── types/
│   └── habit.ts          # Interfaces TypeScript
└── App.tsx
```

## Como rodar

Clone o repositório e instale as dependências:
```bash
git clone https://github.com/GabrielFrois/controle-habitos.git
cd controle-habitos
npm install
```

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Acesse em `http://localhost:5173`.

## Estado global (Redux)

O estado é gerenciado por um único slice (`habitSlice`) com as seguintes actions:

| Action | Descrição |
|---|---|
| `addHabit` | Adiciona um novo hábito |
| `editHabit` | Edita nome e categoria de um hábito |
| `deleteHabit` | Remove um hábito pelo id |
| `toggleHabit` | Alterna o status de concluído |
| `clearCompleted` | Remove todos os hábitos concluídos |
| `setFilter` | Define o filtro de categoria ativo |

## Categorias disponíveis

- Saúde
- Estudo
- Lazer
- Geral