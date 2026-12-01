/* ===================== CONFIGURAÇÃO: troque aqui ===================== */
export const CONFIG = {
  nome: 'Caio',
  nomeCompleto: 'Caio Lemos',
  // TROCAR: número do WhatsApp com DDI + DDD, só dígitos (ex.: 5524999998888)
  whatsapp: '5500000000000',
  mensagemPadrao: 'Olá, Caio! Vim pelo site e quero saber sobre o acompanhamento de nutrição esportiva.',
  instagram: { usuario: '@caiolemos.nutri', url: 'https://instagram.com/' },
  endereco: ['Rua Cento e Cinquenta e Quatro, 68', 'Laranjal · Volta Redonda · RJ'],
  mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Cento+e+Cinquenta+e+Quatro+68+Laranjal+Volta+Redonda+RJ',

  // Placar do hero
  placar: [
    { num: 9, leg: 'anos atendendo atletas' },
    { num: 6, leg: 'modalidades no consultório' },
    { num: 2, leg: 'formatos: online e presencial' },
  ],

  // Filtros da seção Modalidades (id usado em "categoria" de cada modalidade)
  categorias: [
    { id: 'todos', nome: 'Todas' },
    { id: 'endurance', nome: 'Endurance' },
    { id: 'agua', nome: 'Aquáticos' },
    { id: 'forca', nome: 'Força' },
    { id: 'velocidade', nome: 'Velocidade' },
  ],

  // Modalidades atendidas: cada uma vira um cartão com botão de WhatsApp
  modalidades: [
    { nome: 'Corrida de rua', categoria: 'endurance', foto: 'img/corrida.webp', alt: 'Corredora em movimento numa pista de atletismo',
      foco: 'Do primeiro 5 km à maratona: energia para o longão sem desconforto no estômago.',
      pontos: ['Estratégia de gel e água por distância', 'Carboidrato na semana da prova', 'Refeição pré-treino da madrugada'] },
    { nome: 'Ciclismo', categoria: 'endurance', foto: 'img/ciclismo.webp', alt: 'Dois ciclistas pedalando numa estrada à beira-mar',
      foco: 'Pedais longos pedem plano de reposição durante o giro e recuperação no dia seguinte.',
      pontos: ['Quanto comer por hora de pedal', 'Hidratação em dias quentes', 'Recuperação entre treinos seguidos'] },
    { nome: 'Triathlon', categoria: 'endurance', foto: 'img/triathlon.webp', alt: 'Atleta nadando em águas abertas com touca azul',
      foco: 'Três esportes, uma rotina só: encaixar refeições entre natação, pedal e corrida.',
      pontos: ['Plano por tipo de dia da planilha', 'Estratégia de prova por transição', 'Treino do intestino para a prova'] },
    { nome: 'Natação', categoria: 'agua', foto: 'img/natacao.webp', alt: 'Nadador em piscina olímpica com raias',
      foco: 'Treino cedo, fome alta e pouca percepção de sede: o planejamento faz diferença.',
      pontos: ['Opções leves para antes das 6h', 'Reposição após séries longas', 'Lanches práticos na bolsa'] },
    { nome: 'Musculação', categoria: 'forca', foto: 'img/musculacao.webp', alt: 'Homem sentado em equipamento de academia entre séries',
      foco: 'Ganho de massa ou ajuste de composição com proteína bem distribuída no dia.',
      pontos: ['Distribuição de proteína por refeição', 'Marmita da semana planejada', 'Suplemento só quando fizer sentido'] },
    { nome: 'Atletismo e velocidade', categoria: 'velocidade', foto: 'img/atletismo.webp', alt: 'Atletas correndo numa pista coberta durante competição',
      foco: 'Provas curtas e treinos explosivos: energia rápida e recuperação de qualidade.',
      pontos: ['Refeição no dia de competição', 'Recuperação muscular', 'Rotina de atleta estudante'] },
  ],

  // Planos de acompanhamento (sem preço: valores vão pelo WhatsApp). "trecho" = quanto da barra de distância fica cheia.
  planos: [
    { nome: 'Largada', distancia: 'Consulta avulsa', trecho: 1 / 3, resumo: 'Para organizar a alimentação e sair com um plano pronto para começar.',
      itens: { presencial: ['Consulta completa de 60 min', 'Bioimpedância e medidas', 'Plano alimentar por tipo de dia', '1 retorno em 30 dias'],
               online: ['Videochamada de 60 min', 'Guia de medidas em casa', 'Plano alimentar por tipo de dia', '1 retorno em 30 dias'] } },
    { nome: 'Meia', distancia: 'Ciclo de 3 meses', trecho: 2 / 3, destaque: true, resumo: 'Para quem tem uma prova no horizonte e quer ajustar o plano no caminho.',
      itens: { presencial: ['Consulta completa + 3 retornos', 'Bioimpedância a cada retorno', 'Plano ajustado à fase do treino', 'Dúvidas pelo WhatsApp em horário comercial'],
               online: ['Videochamada + 3 retornos online', 'Acompanhamento de medidas em casa', 'Plano ajustado à fase do treino', 'Dúvidas pelo WhatsApp em horário comercial'] } },
    { nome: 'Maratona', distancia: 'Temporada de 6 meses', trecho: 1, resumo: 'Para atravessar uma temporada inteira, da base à prova principal.',
      itens: { presencial: ['Consulta completa + 6 retornos', 'Bioimpedância mensal', 'Estratégia de prova por escrito', 'Conversa com seu treinador, se quiser'],
               online: ['Videochamada + 6 retornos online', 'Acompanhamento mensal de medidas', 'Estratégia de prova por escrito', 'Conversa com seu treinador, se quiser'] } },
  ],

  // Seção Temporada: ênfase relativa (0 a 100) de cada fase. Exemplo ilustrativo.
  fases: [
    { nome: 'Base', semanas: 'semanas 1 a 6', carbo: 55, prot: 70, hidra: 60, recup: 50,
      texto: 'Volume crescendo aos poucos. Foco em criar rotina de refeições, bater a proteína do dia e corrigir o que falta no prato.' },
    { nome: 'Construção', semanas: 'semanas 7 a 14', carbo: 78, prot: 75, hidra: 75, recup: 72,
      texto: 'Treinos mais longos e intensos. O carboidrato acompanha os dias pesados e começa o teste da estratégia de prova nos treinos.' },
    { nome: 'Prova', semanas: 'semana da prova', carbo: 95, prot: 60, hidra: 92, recup: 64,
      texto: 'Nada de novidade no prato. Carboidrato ajustado nos dias anteriores, hidratação planejada e café da manhã de prova já testado.' },
    { nome: 'Transição', semanas: '2 a 4 semanas', carbo: 45, prot: 68, hidra: 55, recup: 90,
      texto: 'Treino mais leve e corpo se recuperando. Alimentação flexível, sono em dia e tempo para planejar a próxima temporada.' },
  ],

  // Passos de "Como funciona"
  voltas: [
    { titulo: 'Anamnese do atleta', texto: 'Conversa sobre rotina, planilha, provas do ano, sono, histórico e o que você come hoje. Peça ao seu treinador a planilha atual: ela ajuda muito.' },
    { titulo: 'Medidas e bioimpedância', texto: 'No presencial, bioimpedância e circunferências. No online, guia de medidas em casa e leitura de exames recentes.' },
    { titulo: 'Plano por tipo de dia', texto: 'Cardápio para dia de treino longo, de tiro, de força e de descanso, com estratégia de pré, durante e pós.' },
    { titulo: 'Ajuste de rota', texto: 'Retornos marcados conforme o plano escolhido e canal aberto para dúvidas do dia a dia. O plano acompanha a fase do treino.' },
  ],

  // Barra de bioimpedância (p = proporção ilustrativa)
  composicao: [
    { id: 'agua', nome: 'Água', p: 52, titulo: 'Água corporal', texto: 'Mostra como está a sua hidratação no dia da medida. Por isso o preparo importa: treino pesado, álcool ou pouca água na véspera mudam a leitura.' },
    { id: 'magra', nome: 'Massa magra', p: 26, titulo: 'Massa magra', texto: 'Músculos e órgãos. Para quem treina força, é o número que a gente acompanha de perto, junto com a distribuição de proteína no dia.' },
    { id: 'gordura', nome: 'Gordura', p: 18, titulo: 'Massa gorda', texto: 'Reserva de energia que o corpo precisa. O objetivo não é zerar nada: é encontrar a faixa saudável para a sua modalidade e para você.' },
    { id: 'ossea', nome: 'Óssea', p: 4, titulo: 'Massa óssea', texto: 'Estimativa da parte mineral. Varia pouco entre medidas, mas ajuda a conversar sobre cálcio, vitamina D e treinos de impacto.' },
  ],

  // Relatos: no site publicado, só relatos reais e autorizados por escrito (regra do CFN).
  relatos: [
    { tag: 'Corrida · 21 km', texto: 'Eu travava no quilômetro 15 em todo treino longo. Montamos a estratégia de gel e água e hoje eu sei o que comer antes, durante e depois.', nome: 'Larissa M., 34 anos' },
    { tag: 'Ciclismo · estrada', texto: 'O plano separa dia de pedal longo de dia de descanso. Parei de comer igual a semana inteira e passei a chegar inteiro no fim do giro de domingo.', nome: 'Rafael S., 41 anos' },
    { tag: 'Musculação', texto: 'Achava que precisava de cinco suplementos. Saí da consulta com uma lista curta e um cardápio que eu consigo fazer na marmita.', nome: 'Thiago P., 27 anos' },
    { tag: 'Natação master', texto: 'Treino às 6h da manhã e não conseguia comer nada antes. O Caio achou opções leves que funcionam pra mim.', nome: 'Cláudia R., 52 anos' },
    { tag: 'Triathlon · 70.3', texto: 'Ter um plano para cada fase da temporada me deu tranquilidade. Na semana da prova eu já sabia exatamente o que fazer.', nome: 'Eduardo L., 38 anos' },
  ],

  ficha: [
    ['Registro', 'Nutricionista · CRN-4 00000'],
    ['Formação', 'Nutrição'],
    ['Atende', 'A partir de 14 anos, com responsável'],
    ['Formato', 'Presencial e online'],
  ],

  duvidas: [
    ['Preciso ser atleta profissional?', 'Não. A maior parte dos pacientes é amadora: corre provas de rua, pedala no fim de semana ou treina na academia. Basta ter uma rotina de treino e vontade de organizar a alimentação em torno dela.'],
    ['Como funciona a consulta online?', 'Por videochamada, com a mesma duração da presencial. Antes, você recebe um formulário e um guia simples para tirar medidas em casa. O plano chega pelo aplicativo e as dúvidas seguem pelo WhatsApp.'],
    ['Vou precisar tomar suplemento?', 'Depende da sua rotina, dos exames e do que a comida já entrega. Quando faz sentido, a indicação vem com motivo, dose e momento de uso. Quando não faz, você economiza.'],
    ['Como me preparo para a bioimpedância?', 'Você recebe as orientações ao agendar: em geral, evitar treino intenso, álcool e cafeína nas horas anteriores e ir com a bexiga vazia. Seguir o mesmo preparo deixa as medidas comparáveis entre si.'],
    ['Atende plano de saúde?', 'O atendimento é particular. Emitimos recibo para você pedir reembolso, se o seu plano de saúde oferecer.'],
  ],

  // Horários (o dia de hoje fica marcado). dia: 0 = domingo ... 6 = sábado
  horarios: [
    { dias: [1, 2, 3, 4, 5], rotulo: 'Seg a sex', horas: '7h às 19h' },
    { dias: [6], rotulo: 'Sábado', horas: '8h às 12h' },
    { dias: [0], rotulo: 'Domingo', horas: 'Fechado' },
  ],
};
/* ==================================================================== */

export const linkWa = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || CONFIG.mensagemPadrao)}`;
