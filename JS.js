// Adiciona compatibilidade de clique/toque para os cartões táticos em dispositivos móveis
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Evita virar o cartão se o utilizador clicar diretamente no link externo
      if (e.target.tagName === 'A') return;
      
      this.classList.toggle('is-flipped');
    });
  });
});