# 📚 DonaTeca Mobile

Aplicativo mobile para gerenciamento de uma biblioteca pessoal, desenvolvido com React Native, Expo e TypeScript.

O DonaTeca Mobile permite cadastrar, pesquisar, editar e excluir livros, além de registrar quais obras já foram lidas. Esta aplicação é a versão mobile do projeto DonaTeca e consome a mesma API REST utilizada pela aplicação web.

## 📱 Demonstração

➡️ [Executar o DonaTeca Mobile no Expo Snack](https://snack.expo.dev/@karen-riboli/donateca-mobile)

O projeto foi desenvolvido e testado utilizando o Expo Snack.

> A primeira consulta pode levar alguns segundos, pois o serviço responsável pela API pode precisar ser inicializado.

## ✨ Funcionalidades

- Listagem dos livros cadastrados
- Pesquisa por título ou autor
- Cadastro de novos livros
- Edição de título, autor e status de leitura
- Marcação de livros como lidos ou não lidos
- Exclusão de livros com confirmação
- Atualização da lista pelo gesto de recarregar
- Confirmação antes de sair de um formulário com alterações não salvas
- Validação dos campos obrigatórios
- Navegação entre campos pelo teclado
- Indicação visual durante operações de atualização e exclusão
- Tratamento de erros de comunicação com a API

## 🛠️ Tecnologias utilizadas

- React Native
- Expo
- Expo Snack
- TypeScript
- Expo Checkbox
- Expo Vector Icons
- React Native Safe Area Context
- API REST

## 🔗 Integração com a API

O aplicativo consome uma API REST responsável pelo armazenamento e gerenciamento dos livros.

As seguintes operações estão disponíveis:

| Método | Operação |
|---|---|
| `GET` | Buscar os livros cadastrados |
| `POST` | Adicionar um novo livro |
| `PATCH` | Atualizar os dados ou o status de leitura de um livro |
| `DELETE` | Excluir um livro |

A camada de serviço também converte o formato recebido da API para o modelo utilizado internamente pelo aplicativo.

Por exemplo, a API retorna a propriedade:

```ts
is_read
```

Enquanto os componentes do aplicativo utilizam:

```ts
isRead
```

Essa conversão fica centralizada em:

```text
services/booksApi.ts
```

Exemplo do mapeamento:

```ts
function mapApiBook(apiBook: ApiBook): Book {
  return {
    id: apiBook.id,
    title: apiBook.title,
    author: apiBook.author,
    isRead: apiBook.is_read,
  };
}
```

Dessa forma, os componentes não precisam conhecer os detalhes de implementação ou nomenclatura do backend.

## 🔗 Projetos relacionados

O DonaTeca Mobile faz parte de um projeto composto por aplicações web e mobile que compartilham a mesma API REST.

### DonaTeca Web e API

O repositório abaixo contém a versão web do DonaTeca e o backend responsável pelo gerenciamento dos livros:

➡️ [Acessar o repositório DonaTeca Web e API](https://github.com/karen-riboli/DonaTeca)

### DonaTeca Mobile

Esta versão mobile foi desenvolvida com React Native, Expo e TypeScript.

➡️ [Executar a versão mobile no Expo Snack](https://snack.expo.dev/@karen-riboli/donateca-mobile)

## 📁 Organização do projeto

```text
donateca-mobile/
├── components/
│   ├── BackButton.tsx
│   ├── BookCard.tsx
│   ├── BookForm.tsx
│   ├── Message.tsx
│   └── SearchBar.tsx
│
├── constants/
│   └── colors.ts
│
├── screens/
│   ├── AddBookScreen.tsx
│   ├── EditBookScreen.tsx
│   └── HomeScreen.tsx
│
├── services/
│   └── booksApi.ts
│
├── types/
│   └── Book.ts
│
├── utils/
│   ├── filterBooks.ts
│   └── string.ts
│
├── App.tsx
├── package.json
└── README.md
```

### Responsabilidades das pastas

- `components`: componentes visuais reutilizáveis
- `screens`: telas e coordenação dos estados da aplicação
- `services`: comunicação com a API e conversão dos dados recebidos
- `types`: tipos utilizados internamente pela aplicação
- `constants`: valores visuais compartilhados, como a paleta de cores
- `utils`: funções auxiliares e transformações puras

## 🧩 Principais componentes

### `BookCard`

Exibe as informações de cada livro e disponibiliza as ações de:

- editar;
- excluir;
- marcar como lido ou não lido.

O componente recebe o livro e as ações por propriedades, mantendo a lógica de atualização e exclusão na tela responsável pela lista.

### `BookForm`

Formulário reutilizado nas telas de adição e edição.

É responsável por:

- receber título e autor;
- controlar o status de leitura;
- validar os campos obrigatórios;
- controlar o foco entre os campos;
- impedir envios duplicados enquanto uma requisição está em andamento;
- apresentar o estado de envio ao usuário.

As telas continuam responsáveis por definir os dados iniciais, executar a operação correspondente e tratar possíveis erros.

### `Message`

Apresenta mensagens por meio de variantes visuais, como:

- mensagem padrão;
- erro;
- sucesso.

### `BackButton`

Componente reutilizável para as ações de retorno ou cancelamento nas telas de formulário.

### `SearchBar`

Campo controlado utilizado para pesquisar os livros cadastrados por título ou autor.

## 🧠 Decisões de organização

### Modelo interno separado do formato da API

A API utiliza `is_read`, enquanto o aplicativo utiliza `isRead`.

O mapeamento é realizado exclusivamente na camada de serviço. Assim, os componentes trabalham com uma nomenclatura consistente e não ficam acoplados ao formato retornado pelo backend.

### Formulário reutilizável

As telas de adição e edição compartilham o componente `BookForm`.

Cada tela continua responsável por:

- definir o estado inicial do formulário;
- realizar a requisição correspondente;
- tratar erros;
- controlar o retorno à biblioteca;
- identificar alterações não salvas;
- confirmar o descarte das alterações.

Essa divisão mantém o formulário reutilizável sem atribuir a ele responsabilidades de navegação.

### Controle individual das operações

As operações de atualização e exclusão armazenam os IDs dos livros que estão sendo processados.

Isso permite apresentar o estado de carregamento apenas no item afetado, sem bloquear toda a lista durante uma requisição.

### Funções auxiliares puras

Operações que não dependem de estados ou componentes foram separadas em funções auxiliares, como:

- filtragem dos livros;
- capitalização de títulos e nomes de autores.

### Navegação da versão atual

A navegação entre as telas é controlada por estado no componente `App`.

Essa solução foi adotada por ser suficiente para o escopo atual e para o ambiente utilizado no desenvolvimento. Uma possível evolução é substituir esse controle pelo React Navigation.

## ▶️ Como executar

### Pelo Expo Snack

A maneira recomendada de testar esta versão é pelo Expo Snack:

1. Acesse o [DonaTeca Mobile no Expo Snack](https://snack.expo.dev/@karen-riboli/donateca-mobile).
2. Aguarde a inicialização do projeto.
3. Utilize a visualização disponível no navegador ou leia o QR Code com um dispositivo compatível.
4. Aguarde a resposta da primeira consulta, pois a API hospedada pode precisar ser inicializada.

### Execução local

O projeto foi desenvolvido integralmente no Expo Snack. A execução local ainda não foi validada nesta versão.

Para preparar o projeto localmente, será necessário:

1. Ter o Node.js instalado.
2. Ter um ambiente compatível com Expo configurado.
3. Clonar este repositório.
4. Instalar as dependências indicadas no `package.json`.
5. Validar a compatibilidade das versões exportadas pelo Snack.
6. Iniciar o projeto utilizando os comandos disponíveis no projeto Expo.

## 📸 Capturas de tela

As capturas de tela do aplicativo podem ser adicionadas futuramente em uma pasta chamada:

```text
screenshots/
```

Sugestão de organização:

```text
screenshots/
├── home.png
├── add-book.png
├── edit-book.png
└── delete-confirmation.png
```

Depois de adicionar as imagens ao repositório, elas podem ser exibidas nesta seção:

<!--
### Biblioteca

![Tela da biblioteca](./screenshots/home.png)

### Cadastro de livro

![Tela de cadastro](./screenshots/add-book.png)

### Edição de livro

![Tela de edição](./screenshots/edit-book.png)

### Confirmação de exclusão

![Confirmação de exclusão](./screenshots/delete-confirmation.png)
-->

## 🚧 Possíveis evoluções

- Substituir a navegação controlada por estado pelo React Navigation
- Validar e documentar a execução local
- Adicionar testes unitários
- Adicionar testes de integração
- Melhorar os recursos de acessibilidade
- Criar ordenação por título, autor ou status de leitura
- Adicionar paginação caso a quantidade de livros aumente
- Mover a URL da API para uma configuração de ambiente
- Publicar uma versão instalável do aplicativo

## 🎯 Objetivo do projeto

O DonaTeca Mobile foi desenvolvido como parte de uma jornada de aprendizagem em React Native, após a criação da versão web do projeto.

O objetivo foi aplicar conceitos como:

- componentização;
- propriedades e estados;
- formulários controlados;
- tipagem com TypeScript;
- operações assíncronas;
- consumo de API REST;
- tratamento de erros;
- organização por responsabilidades;
- reutilização de componentes;
- integração entre aplicações web, mobile e backend.

## 👩‍💻 Autora

Desenvolvido por **Karen Ribeiro Oliveira**.

## 📄 Licença

Este projeto foi desenvolvido para fins de estudo e portfólio.

Caso queira permitir formalmente o uso, a modificação e a distribuição do código, adicione ao repositório um arquivo `LICENSE`, como a licença MIT.
