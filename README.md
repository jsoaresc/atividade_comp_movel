# SmartChef — Catálogo de Receitas Mobile

Aplicativo mobile para pesquisar receitas, consultar seus detalhes e salvar favoritas. O projeto integra dados da TheMealDB a recursos de IA generativa para oferecer dicas culinárias, análises nutricionais estimadas e tradução de receitas para português brasileiro.

## Funcionalidades

- **Busca de receitas por nome ou ingrediente**, com resultados apresentados em cartões com imagem e título.
- **Receita aleatória** para sugerir uma opção quando o usuário não sabe o que preparar.
- **Detalhes da receita**, incluindo ingredientes, medidas, instruções, categoria e origem culinária.
- **Favoritos persistentes**: é possível adicionar e remover receitas da lista, que fica salva localmente no dispositivo.
- **Assistentes com IA na tela de detalhes**:
  - **Dicas do Chef:** sugestões para aprimorar o prato e indicação de uma bebida para acompanhá-lo.
  - **Análise nutricional:** estimativa calórica, sugestão de atividade física e alternativa com ingredientes mais saudáveis.
  - **Tradução para PT-BR:** tradução do título, dos ingredientes e do modo de preparo, com conversão de medidas quando possível.
- **Acesso à fonte original** da receita, quando esse link é fornecido pela API.
- **Estados de carregamento e mensagens de erro** durante operações de busca e consulta.

> As respostas nutricionais são estimativas geradas por IA e não substituem a orientação de um profissional de saúde.

## Tecnologias

- **JavaScript**
- **React 19**
- **React Native 0.81**
- **Expo SDK 54**
- **React Native Paper** para componentes de navegação e interface
- **AsyncStorage** para persistência local dos favoritos
- **TheMealDB API** como fonte de receitas
- **Google Generative AI SDK** para as funcionalidades de IA

## Visão técnica

A aplicação organiza a interface em telas e componentes reutilizáveis. `App.js` mantém o estado principal — resultados da busca, receita selecionada, favoritos, filtros e carregamento — e conecta as telas aos serviços de dados.

As chamadas externas ficam separadas em módulos de serviço:

- `src/services/mealdb.js`: busca por nome e ingrediente, consulta de detalhes e seleção aleatória de receitas.
- `src/services/storage.js`: leitura e gravação dos favoritos no armazenamento local.
- `src/services/gemini.js`, `src/services/geminiNutri.js` e `src/services/geminiTranslator.js`: geração de dicas, análise nutricional e tradução.

A interface é dividida entre as telas de busca, detalhes e favoritos, com cartões de receita reutilizados nas listas. A navegação principal é feita por uma barra inferior; a tela de detalhes também trata o botão físico de voltar do Android.

## Estrutura do projeto

```text
.
├── App.js
└── src
    ├── components
    │   └── RecipeCard.js
    ├── screens
    │   ├── DetailsScreen.js
    │   ├── FavoritesScreen.js
    │   └── HomeScreen.js
    ├── services
    │   ├── gemini.js
    │   ├── geminiNutri.js
    │   ├── geminiTranslator.js
    │   ├── mealdb.js
    │   └── storage.js
    └── styles
```

## Executar localmente

### Pré-requisitos

- Node.js e npm
- Expo Go em um dispositivo ou emulador compatível
- Conexão com a internet para consultar as APIs

### Instalação

```bash
git clone https://github.com/jsoaresc/atividade_comp_movel.git
cd atividade_comp_movel
npm install
npx expo start
```

Depois, use o Expo Go para ler o QR code ou inicie um alvo disponível:

```bash
npm run android
npm run ios
npm run web
```

## Configuração da IA

Os serviços de IA importam `GEMINI_API_KEY` do módulo `src/services/keys`. Configure uma chave válida antes de usar essas funcionalidades. **Não publique chaves de API no repositório.** Para um aplicativo distribuído em produção, considere intermediar as chamadas por um backend, em vez de incorporar uma chave privada no cliente mobile.

## Observações

- A busca de receitas e os recursos de IA dependem de serviços externos e de conexão com a internet.
- Os favoritos são armazenados localmente no dispositivo; não há sincronização entre dispositivos ou conta de usuário.
- O catálogo e os detalhes das receitas são fornecidos pela TheMealDB.
