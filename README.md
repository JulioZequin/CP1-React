# CP1- React 📋

Aplicativo mobile de gerenciamento de tarefas desenvolvido com React Native, Expo e TypeScript.

🎥 Video Apresentação do App: https://youtu.be/7vMNWVUIp00

---

## 👥 Integrantes

* Italo Caliari Silva- RM554758
* Júlio César Ruiz Zequin- RM554676    


---

## 📱 Sobre o Projeto

O CP1- React é um app mobile completo de gerenciamento de tarefas que permite ao usuário visualizar, cadastrar, editar, remover e filtrar tarefas, com persistência local, consumo de API e navegação profissional.

---

## 🚀 Tecnologias Utilizadas

- **React Native** — desenvolvimento mobile
- **Expo** — plataforma e ferramentas
- **TypeScript** — tipagem estática (sem uso de `any`)
- **React Navigation** — navegação Stack + Bottom Tabs
- **AsyncStorage** — persistência local de dados
- **Context API** — gerenciamento de estado global
- **Fetch API** — consumo de API externa (DummyJSON)

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos
- Node.js instalado
- Expo Go instalado no celular (ou emulador Android/iOS)

### Passo a passo

```bash
# 1. Clone ou extraia o projeto
cd CP1-React

# 2. Instale as dependências
npm install

# 3. Inicie o projeto
npx expo start
```

Escaneie o QR Code com o app **Expo Go** no celular.

---

## 👤 Usuários de Teste

| Usuário | Senha | Perfil |
|---------|-------|--------|
| `admin` | `123` | Admin  |
| `user`  | `123` | Usuário Comum |

---

---

## ✅ Funcionalidades

- [x] Login com validação e redirecionamento por perfil
- [x] Persistência de sessão com AsyncStorage
- [x] CRUD completo de tarefas (criar, listar, editar, excluir)
- [x] Filtro por status (todas, pendente, em andamento, concluída)
- [x] Tema dark/light persistido
- [x] Preferência de tratamento (Sr./Sra./Srta.)
- [x] Frase motivacional consumida da API DummyJSON
- [x] Categorias de tarefas consumidas da API DummyJSON
- [x] Context API (AuthContext, TaskContext, ThemeContext)
- [x] Hook customizado `useTasks`
- [x] Navegação Stack + Bottom Tabs
- [x] TypeScript sem `any`
- [x] Empty state, loading e confirmação de exclusão

