# 🌌 Word Galaxy 2026

> Um universo de palavras espera por você.

**Word Galaxy 2026** é um puzzle de palavras de nova geração inspirado na mecânica clássica de *crossword adventures* como CodyCross, mas reconstruído com uma abordagem moderna de **design sensorial, geração procedural e arquitetura web de alto desempenho**.

O jogo combina **exploração espacial**, **desafios linguísticos** e uma interface **Candy 3D Soft** extremamente responsiva, criando uma experiência casual altamente envolvente.

---

# 🚀 A Experiência

Viaje por mundos temáticos espalhados pela galáxia.

Cada planeta esconde **mistérios linguísticos**, **cruzadinhas inteligentes** e **desafios interligados** que testam vocabulário, lógica e criatividade.

Você não apenas resolve puzzles.

Você **descobre constelações de palavras**.

---

# 🎮 Principais Mecânicas

### 🧩 Cruzadinhas Interconectadas
Cada puzzle faz parte de uma rede maior de palavras cruzadas.  
Resolver uma palavra revela pistas ocultas em outras partes do grid.

---

### 🌍 Exploração por Mundos
A galáxia é organizada em **mundos temáticos**, cada um contendo:

- 10 níveis
- palavras relacionadas ao tema
- recompensas progressivas
- desafios secretos

---

### ✨ Feedback Sensorial ("Juice")

Cada interação foi projetada para gerar satisfação imediata:

- animações de compressão
- efeitos sonoros suaves
- partículas reativas
- respostas táteis simuladas

O objetivo é que **cada toque seja recompensador**.

---

# 🧠 Inteligência Procedural

Diferente de jogos tradicionais que dependem de níveis estáticos, **Word Galaxy gera puzzles dinamicamente**.

Um motor de geração procedural calcula:

- intersecções ideais de palavras
- dificuldade progressiva
- distribuição inteligente de letras

Tudo isso acontece **em tempo real** usando Web Workers.

---

# 🛠️ Tecnologia

Word Galaxy foi construído com tecnologias modernas focadas em performance e escalabilidade.

| Camada | Tecnologia |
|------|------|
| Core | React 18 + TypeScript |
| Build | Vite |
| Estado | Zustand |
| Styling | Tailwind CSS + Design Tokens |
| Audio | Howler.js |
| Concurrency | Web Workers |

Essa arquitetura garante **animações fluidas a 60 FPS mesmo com geração procedural ativa**.

---

# 🏗️ Estrutura do Projeto
```
src/
├── components/
│ ├── game/
│ │ ├── Mascot.tsx
│ │ ├── PuzzleGrid.tsx
│ │ └── Keyboard.tsx
│ │
│ ├── ui/
│ │ └── InflatableButton.tsx
│ │
│ └── modals/
│ ├── VictoryModal.tsx
│ ├── ChestModal.tsx
│ └── GroupModal.tsx
│
├── data/
│ └── dicionario_ptbr.ts
│
├── lib/
│ └── tokens.ts
│
├── pages/
│ ├── Splash
│ ├── Home
│ ├── WorldMap
│ ├── Shop
│ └── Ranking
│
├── services/
│ └── audioController.ts
│
├── stores/
│ └── gameStore.ts
│
└── workers/
└── puzzle.worker.ts
```


# ⚡ Como Rodar

Requisitos:

- Node.js 18+

Instale dependências:

```bash
npm install
```
Rodar ambiente de desenvolvimento:
```
npm run dev
```
Gerar build de produção:
```
npm run build
```

# 🗺️ Roadmap

- ✅ Engine de cruzadinhas
- ✅ Sistema de áudio
- ✅ Persistência de progresso
- ✅ Estrutura de mundos
- 🔄 Refatoração visual Candy 3D
- 🔜 Sistema de eventos
- 🔜 Conquistas
- 🔜 Multiplayer assíncrono

# 🎨 Filosofia de Design

Word Galaxy segue uma premissa simples:

Interfaces devem parecer vivas

Isso significa:

- profundidade visual
- micro-animações constantes
- feedback imediato
- sensação física ao interagir
- A interface não é apenas funcional.
- Ela é parte da experiência do jogo.

# 🔭 Futuro do Projeto

Próximas expansões planejadas:

- novos mundos temáticos
- editor de puzzles
- geração infinita de níveis
- modo competitivo

A galáxia está apenas começando.

# 🌌 Word Galaxy

Explore. Descubra. Conecte palavras.

Desenvolvido com curiosidade, engenharia e um pouco de poeira estelar.
