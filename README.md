# Bot Insanity - Bot Discord

Bot Discord funcional com comandos básicos desenvolvido com discord.js v14.

## Funcionalidades

- ✅ Comandos Slash (/)
- ✅ Responde a menções
- ✅ Informações do servidor
- ✅ Informações do usuário
- ✅ Sistema de ping/latência
- ✅ Mensagens de boas-vindas (opcional)

## Comandos Disponíveis

- `/ping` - Mostra a latência do bot
- `/ola` - Saúda o usuário
- `/servidor` - Exibe informações do servidor
- `/usuario` - Exibe suas informações

## Pré-requisitos

- Node.js 16.9.0 ou superior
- Uma conta Discord
- Acesso ao Discord Developer Portal

## Configuração

### 1. Criar uma aplicação Discord

1. Acesse [Discord Developer Portal](https://discord.com/developers/applications)
2. Clique em "New Application"
3. Dê um nome ao seu bot e clique em "Create"
4. Vá para a aba "Bot" e clique em "Add Bot"
5. Clique em "Reset Token" e copie o token gerado (você vai precisar dele!)

### 2. Configurar permissões

Na aba "Bot", ative as seguintes **Privileged Gateway Intents**:
- ✅ Presence Intent
- ✅ Server Members Intent
- ✅ Message Content Intent

### 3. Obter o Client ID

1. Volte para a aba "General Information"
2. Copie o "Application ID" (este é o seu CLIENT_ID)

### 4. Convidar o bot para o servidor

Vá para a aba "OAuth2" > "URL Generator" e selecione:
- **Scopes:** `bot` e `applications.commands`
- **Bot Permissions:** As permissões que você deseja (recomendado: Administrator para teste)

Copie o link gerado e abra no navegador para adicionar o bot ao seu servidor.

## Instalação

1. Clone este repositório:
```bash
git clone <url-do-repositorio>
cd bot-insanity
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` e adicione suas credenciais:
```
DISCORD_TOKEN=seu_token_aqui
CLIENT_ID=seu_client_id_aqui
```

## Como Executar

### Modo de produção:
```bash
npm start
```

### Modo de desenvolvimento (com auto-reload):
```bash
npm run dev
```

Você verá a mensagem:
```
✅ Bot online! Logado como SeuBot#1234
📊 Servindo X servidor(es)
```

## Estrutura do Projeto

```
bot-insanity/
├── index.js          # Arquivo principal do bot
├── package.json      # Dependências e scripts
├── .env              # Variáveis de ambiente (não commitado)
├── .env.example      # Exemplo de variáveis de ambiente
├── .gitignore        # Arquivos ignorados pelo git
└── README.md         # Este arquivo
```

## Personalização

### Adicionar novos comandos

Edite `index.js` e adicione um novo comando no array `commands`:

```javascript
new SlashCommandBuilder()
  .setName('meucomando')
  .setDescription('Descrição do meu comando'),
```

E adicione o case correspondente no switch:

```javascript
case 'meucomando':
  await interaction.reply('Minha resposta!');
  break;
```

### Modificar o status do bot

Altere a linha em `index.js:51`:

```javascript
client.user.setActivity('Seu status aqui!', { type: 'PLAYING' });
```

Tipos disponíveis: `PLAYING`, `STREAMING`, `LISTENING`, `WATCHING`, `COMPETING`

## Solução de Problemas

### Bot não responde aos comandos

1. Verifique se o bot tem as permissões corretas
2. Certifique-se de que os **Intents** estão habilitados no Developer Portal
3. Aguarde alguns minutos após registrar os comandos (pode levar até 1 hora)

### Erro de autenticação

- Verifique se o `DISCORD_TOKEN` está correto no arquivo `.env`
- Gere um novo token se necessário

### Comandos não aparecem

- Verifique se o `CLIENT_ID` está correto
- Tente expulsar e adicionar o bot novamente com o link OAuth2 atualizado

## Contribuindo

Sinta-se à vontade para abrir issues ou pull requests!

## Licença

ISC

## Recursos Úteis

- [Discord.js Documentation](https://discord.js.org/)
- [Discord Developer Portal](https://discord.com/developers/applications)
- [Discord.js Guide](https://discordjs.guide/)
