const TelegramBot = require('node-telegram-bot-api');

// === Configuration injected by setup script ===
const BOT_TOKEN = '8242654957:AAHtP69uxGkGS1D2EmEcTYdB-UZhmt7HCIU';
const DOMAIN = 'https://cryptoclaimers.com/';
const AFFIL_CODE = 'ifwglobal-binance id';
const ADMIN_EMAIL = 'mccallashley54@gmail.com';
// ============================================

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// /start — Welcome + Playbook
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `👋 Welcome to CryptoClaimers!\n\nDownload your Playbook here:\nhttp://${DOMAIN}:8080/playbook.pdf\n\nUse /help to see available commands.`);
});

// /affil — Affiliate registration
bot.onText(/\/affil/, (msg) => {
  bot.sendMessage(msg.chat.id, `💰 Affiliate Link:\nhttps://www.binance.com/en/register?ref=${AFFIL_CODE}`);
});

// /playbook — Direct PDF download
bot.onText(/\/playbook/, (msg) => {
  bot.sendMessage(msg.chat.id, `📄 Download your CryptoClaimers Playbook:\nhttp://${DOMAIN}:8080/playbook.pdf`);
});

// /campaign — Campaign overview
bot.onText(/\/campaign/, (msg) => {
  bot.sendMessage(msg.chat.id, `📊 90-Day Campaign Overview:\n1. Landing page & lead capture\n2. 7-step email sequence\n3. Affiliate link integration\n4. Social ad creative & funnels\n5. Telegram Bot engagement`);
});

// /help — Show available commands
bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, `ℹ️ Available Commands:\n/start - Welcome message & playbook\n/affil - Affiliate registration link\n/playbook - Download Playbook PDF\n/campaign - Campaign overview\n/contact - Admin contact info`);
});

// /contact — Admin contact
bot.onText(/\/contact/, (msg) => {
  bot.sendMessage(msg.chat.id, `📧 Contact Admin: ${ADMIN_EMAIL}`);
});

// Optional: welcome new chat members
bot.on('new_chat_members', (msg) => {
  bot.sendMessage(msg.chat.id, `Welcome to CryptoClaimers, ${msg.new_chat_member.first_name}! Use /start to get your Playbook.`);
});

// Fallback message
bot.on('message', (msg) => {
  const text = msg.text.toLowerCase();
  if (!text.startsWith('/') ) {
    bot.sendMessage(msg.chat.id, `🤖 I did not understand that. Use /help to see available commands.`);
  }
});

console.log('🤖 CryptoClaimers Bot is running...');
