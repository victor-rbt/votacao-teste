/**
 * Configuração da página de votação.
 * Edite os textos, a lista de nomes e o provedor de envio abaixo.
 */
window.VOTACAO_CONFIG = {
  // Selo exibido acima do título
  badge: 'Votação aberta',

  // Título e subtítulo da página
  titulo: 'Escolha o nome',
  subtitulo: 'Selecione apenas uma opção abaixo e clique em confirmar.',

  // Lista de opções disponíveis para votação (seleção única)
  opcoes: [
    'Vó Aildes',
    'Tia Beth',
    'Josi',
    'Robert de Niro',
    'Kakau Palestra',
    'Tio Du Palestra',
    'Miguelitos',
    'Vito Corleone',
  ],

  // Mensagem exata enviada por e-mail e exibida na confirmação
  mensagemTemplate: (nome) => `${nome} confirmado.`,

  // Provedor de envio de e-mail: 'web3forms' (recomendado) ou 'formsubmit'
  provider: 'formsubmit',

  // Chave pública do Web3Forms (https://web3forms.com/)
  // Não expõe seu e-mail no código-fonte público do GitHub Pages.
  web3formsAccessKey: 'ef8d4476-4a41-4c50-828c-ed51df5fdcac',

  // E-mail de destino caso escolha provider: 'formsubmit'
  formsubmitEmail: 'victor.rob237@gmail.com',

  // Defina como true para testar o fluxo localmente sem enviar e-mails reais
  modoSimulacao: false,
};
