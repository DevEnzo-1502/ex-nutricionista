document.addEventListener('DOMContentLoaded', () => {
  // CONFIGURAÇÃO DO WHATSAPP
  // Substitua pelo número real do consultório (DDI + DDD + Número)
  const WHATSAPP_NUMBER = "5511912930120"; 

  // 1. AÇÃO DO BOTÃO HERO: Redireciona diretamente para o WhatsApp
  const btnHeroWhatsapp = document.getElementById('btnHeroWhatsapp');
  if (btnHeroWhatsapp) {
    btnHeroWhatsapp.addEventListener('click', (event) => {
      event.preventDefault();
      const defaultUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20nutricional.`;
      window.open(defaultUrl, '_blank');
    });
  }

  // 2. MÁSCARA AUTOMÁTICA DE TELEFONE/WHATSAPP
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (event) => {
      let value = event.target.value.replace(/\D/g, '');

      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }

      event.target.value = value;
    });
  }

  // 3. AÇÃO DO FORMULÁRIO FINAL: Captura o nome e constrói a URL formatada
  const consultForm = document.getElementById('consultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (event) => {
      event.preventDefault();

      // Captura o nome e limpa espaços extras nas pontas
      const name = document.getElementById('name').value.trim();

      // Monta o texto no padrão: "Olá! Meu nome é *[Nome]*. Gostaria de agendar uma consulta nutricional."
      const rawMessage = `Olá! Meu nome é *${name}*. Gostaria de agendar uma consulta nutricional.`;

      // Aplica a codificação URI (%20 para espaços, mantendo a tag * do WhatsApp intacta)
      const encodedMessage = encodeURIComponent(rawMessage);

      // Constrói a URL final da API
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      // Abre o WhatsApp em uma nova aba
      window.open(whatsappUrl, '_blank');
    });
  }
});