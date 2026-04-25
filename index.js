require('dotenv').config();
const { 
  Client, 
  GatewayIntentBits, 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle, 
  Events,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const NOME_CARGO = 'Verificado';

client.once(Events.ClientReady, () => {
  console.log(`Bot online como ${client.user.tag}`);
});

// BOTÃO DE VERIFICAÇÃO
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'verificar') {

    const cargo = interaction.guild.roles.cache.find(r => r.name === NOME_CARGO);

    if (!cargo) {
      return interaction.reply({
        content: '❌ Cargo não encontrado!',
        ephemeral: true
      });
    }

    await interaction.member.roles.add(cargo);

    // resposta pra pessoa
    await interaction.reply({
      content: '✅ Você foi verificado com sucesso!',
      ephemeral: true
    });

    // mensagem privada (DM)
    try {
      await interaction.user.send('🎉 Você foi verificado! Agora aproveite o servidor e faça novas amizades!');
    } catch {
      console.log('Não consegui mandar DM (usuário fechou)');
    }

    // mensagem no chat
   await interaction.reply({
  content: '✅ Você foi verificado com sucesso! Agora pode acessar o servidor 😎',
  ephemeral: true
});
  }
});

// COMANDO PRA ENVIAR O PAINEL
client.on(Events.MessageCreate, async message => {
  if (message.content === '!verificar') {

    const embed = new EmbedBuilder()
      .setColor('#0fb603')
      .setTitle('🔐 Sistema de Verificação')
      .setDescription(`
👋 **Seja muito bem-vindo(a)!**

Para garantir a segurança do servidor, precisamos que você se verifique.

✨ **O que acontece depois?**
• Acesso liberado a todos os canais  
• Pode conversar com a galera 💬  
• Fazer novas amizades incríveis 🤝  
• Participar de eventos e novidades 🎉  

🚀 Clique no botão abaixo para liberar seu acesso!
      `)
      .setFooter({ text: 'Clique no botão e aproveite o servidor 💚' });

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('verificar')
        .setLabel('✅ Verificar agora')
        .setStyle(ButtonStyle.Success)
    );

    message.channel.send({
      embeds: [embed],
      components:[row]
    });
  }
});

client.login(process.env.TOKEN);
