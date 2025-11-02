const cron = require('node-cron');

//agendar uma tarefa para rodar a cada minuto
cron.schedule('* * * * *', () => {
    console.log('executando tarefa a cada minuto!');
});

//agendar uma tarefa para rodae todos os dias a meia-noite (00:00)
cron.schedule('0 0 * * *', () => {
    console.log('executando backup diário...');
});

//agendar uma tarefa para rodar de segunda a sexta, as 9:00 AM
cron.schedule('0 9 * * 1-5', () => {
    console.log('enviandi relatorio semanal');
}, {
    scheduled: true,
    timezone: "America/Sao_Paulo" // É importante definir o fuso horário
});