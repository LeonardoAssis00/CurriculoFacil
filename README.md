📄 Gerador de Currículo Online (MVP)

Um aplicativo web simples e funcional para criação de currículos profissionais, com pré-visualização em tempo real e exportação em PDF.

Este projeto foi desenvolvido como MVP, com foco em funcionalidade, organização de código e experiência do usuário.

🚀 Funcionalidades

✅ Preenchimento de dados pessoais

✅ Cargo desejado e resumo profissional

✅ Formação acadêmica

✅ Cursos complementares (dinâmicos)

✅ Experiência profissional com:

empresa

cargo

período trabalhado (início → fim ou atual)

descrição

✅ Pré-visualização do currículo em tempo real

✅ Download do currículo em PDF

✅ Interface responsiva (desktop e mobile)

🛠️ Tecnologias utilizadas

React

TypeScript

Tailwind CSS

Context API (gerenciamento de estado)

react-to-print (geração de PDF)

Vite

📷 Preview do projeto

### Tela principal
![Home](src/assets/imagens/curriculoFacil.png)

🧠 Estrutura do projeto
src/
 ├─ components/
 │  ├─ preview/
 │  │  └─ ResumePreview.tsx
 │  ├─ DownloadPdfButton.tsx
 │  └─ forms/
 ├─ context/
 │  ├─ ResumeContext.tsx
 │  └─ ResumeProvider.tsx
 ├─ pages/
 │  └─ Home.tsx
 ├─ types/
 │  └─ Resume.ts
 └─ App.tsx

📦 Como rodar o projeto localmente
# Clone o repositório
git clone https://github.com/seu-usuario/seu-repositorio.git

# Acesse a pasta
cd gerador-curriculo

# Instale as dependências
npm install

# Rode o projeto
npm run dev

⚠️ Observações importantes

Este projeto é um MVP funcional

Algumas melhorias visuais e ajustes estão planejados, como:

Correção da duplicação do preview em cenários específicos

Refinamento do design

Layout mais próximo de um currículo A4

Quebra automática de páginas no PDF

Essas melhorias fazem parte da evolução natural do projeto.

🎯 Objetivo do projeto

Este projeto foi criado com o objetivo de:

Consolidar conhecimentos em React + TypeScript

Praticar gerenciamento de estado com Context API

Trabalhar com componentização e formulários dinâmicos

Criar um projeto real para portfólio

👨‍💻 Autor

Leonardo Abraão Assis

Desenvolvedor Front-end em transição de carreira

Foco em React, React Native e aplicações reais

Sempre buscando evoluir e melhorar projetos existentes
