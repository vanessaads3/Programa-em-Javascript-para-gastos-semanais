//Obtém elementos onde os campos de entrada serão adicionados
const inputsContainer = document.getElementById('inputsContainer');
// Obtém o elemento onde o resultado será exibido
const resultado = document.getElementById('resultado');

// Cria dinamicamente 7 campos de entrada para os dias da semana
for (let i = 1; i <= 7; i++) {
  // Cria um div para agrupar o rótulo e o campo de entrada
  const div = document.createElement('div');
  // Define a classe CSS para o grupo de entrada
  div.className = 'input-group';
  // Define o conteúdo HTML da div com um rótulo de campo numérico
  div.innerHTML = `
    <label for="dia${i}">Gasto do Dia ${i}:</label>
    <input type="number" id="dia${i}" name="dia${i}" min="0" step="0.01" required>
  `;
  // Adiciona o grupo de entrada ao container principal
  inputsContainer.appendChild(div);
}

// Adiciona um ouvinte de evento para o envio do formulário
document.getElementById('formGastos').addEventListener('submit', function(e) {
  e.preventDefault();// Impede o envio padrão do formulário

  let gastos = []; // Array para armazenar os gastos diários

  // Coleta os valores dos campos de entrada e os adiciona ao array
  for (let i = 1; i <= 7; i++) {
    const valor = parseFloat(document.getElementById(`dia${i}`).value); // Converte o valor para número decimal
    gastos.push(valor);// Adiciona o valor ao array de gastos
  }

  // Calcula o total e a média dos gastos
  const total = gastos.reduce((acc, val) => acc + val, 0);
  // Calcula a média dividindo o total pelo número de dias (7)
  const media = total / gastos.length;

  let mensagem = ''; // Mensagem a ser exibida com base na média
  // Define a mensagem com base na faixa da média de gastos
  if (media > 100) {
    mensagem = '⚠️ Sua média de gastos está alta. Considere economizar!';
  } else if (media > 50) {
    mensagem = '🧐 Gastos moderados. Fique atento ao seu orçamento.';
  } else {
    mensagem = '✅ Ótimo controle de gastos! Continue assim.';
  }

  // Exibe o resultado formatado no elemento de resultado
  resultado.innerHTML = `
    <p><strong>Total gasto na semana:</strong> R$ ${total.toFixed(2)}</p>
    <p><strong>Média diária:</strong> R$ ${media.toFixed(2)}</p>
    <p>${mensagem}</p>
  `;
});
