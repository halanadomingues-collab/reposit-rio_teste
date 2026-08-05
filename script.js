// Variável para armazenar a quantidade de curtidas
let curtidas = 0;

// Função chamada ao clicar no botão
function curtirReceita() {
  curtidas++;
  
  // Atualiza o valor no HTML
  document.getElementById('contador-curtidas').innerText = curtidas;
  
  // Efeito simples de feedback
  const botao = document.getElementById('btn-curtir');
  botao.style.transform = 'scale(1.05)';
  setTimeout(() => {
    botao.style.transform = 'scale(1)';
  }, 100);
}