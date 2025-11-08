require('dotenv').config();
const { Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder } = require('discord.js');

// Configuração do cliente Discord
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

// Definição de comandos slash
const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Responde com Pong!'),

  new SlashCommandBuilder()
    .setName('ola')
    .setDescription('Saúda o usuário'),

  new SlashCommandBuilder()
    .setName('servidor')
    .setDescription('Mostra informações sobre o servidor'),

  new SlashCommandBuilder()
    .setName('usuario')
    .setDescription('Mostra informações sobre você'),
].map(command => command.toJSON());

// Registrar comandos slash
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Registrando comandos slash...');

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands },
    );

    console.log('Comandos slash registrados com sucesso!');
  } catch (error) {
    console.error('Erro ao registrar comandos:', error);
  }
})();

// Evento: Bot está pronto
client.once(Events.ClientReady, readyClient => {
  console.log(`✅ Bot online! Logado como ${readyClient.user.tag}`);
  console.log(`📊 Servindo ${readyClient.guilds.cache.size} servidor(es)`);

  // Define status do bot
  client.user.setActivity('Use /ola para começar!', { type: 'PLAYING' });
});

// Evento: Interações (comandos slash)
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  try {
    switch (commandName) {
      case 'ping':
        const ping = Date.now() - interaction.createdTimestamp;
        await interaction.reply(`🏓 Pong! Latência: ${Math.abs(ping)}ms | API: ${Math.round(client.ws.ping)}ms`);
        break;

      case 'ola':
        await interaction.reply(`👋 Olá, ${interaction.user.username}! Como posso ajudar?`);
        break;

      case 'servidor':
        await interaction.reply(
          `📊 **Informações do Servidor**\n` +
          `**Nome:** ${interaction.guild.name}\n` +
          `**Membros:** ${interaction.guild.memberCount}\n` +
          `**Criado em:** ${interaction.guild.createdAt.toLocaleDateString('pt-BR')}`
        );
        break;

      case 'usuario':
        await interaction.reply(
          `👤 **Suas Informações**\n` +
          `**Nome:** ${interaction.user.username}\n` +
          `**ID:** ${interaction.user.id}\n` +
          `**Conta criada:** ${interaction.user.createdAt.toLocaleDateString('pt-BR')}`
        );
        break;

      default:
        await interaction.reply('Comando não reconhecido!');
    }
  } catch (error) {
    console.error('Erro ao executar comando:', error);

    const errorMessage = 'Houve um erro ao executar este comando!';
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: errorMessage, ephemeral: true });
    } else {
      await interaction.reply({ content: errorMessage, ephemeral: true });
    }
  }
});

// Evento: Mensagens (opcional - responde a menções)
client.on(Events.MessageCreate, message => {
  // Ignora mensagens de bots
  if (message.author.bot) return;

  // Responde quando mencionado
  if (message.mentions.has(client.user)) {
    message.reply('👋 Olá! Use `/ola` para interagir comigo!');
  }
});

// Evento: Novo membro no servidor
client.on(Events.GuildMemberAdd, member => {
  console.log(`Novo membro: ${member.user.tag} entrou em ${member.guild.name}`);

  // Você pode enviar uma mensagem de boas-vindas aqui
  // Exemplo: member.guild.systemChannel?.send(`Bem-vindo(a) ${member}!`);
});

// Tratamento de erros
client.on(Events.Error, error => {
  console.error('Erro no cliente Discord:', error);
});

process.on('unhandledRejection', error => {
  console.error('Erro não tratado:', error);
});

// Login do bot
client.login(process.env.DISCORD_TOKEN).catch(error => {
  console.error('Erro ao fazer login:', error);
  process.exit(1);
});
