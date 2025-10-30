// --- SUBSTITUA PELA SUA CHAVE API DO OpenWeatherMap ---
const API_KEY_WEATHER = '8533924593529f4b68a0e56b88f21fc5';

function limparResultados() {
    document.getElementById('logradouro').textContent = '...';
    document.getElementById('bairro').textContent = '...';
    document.getElementById('localidade').textContent = '...';
    document.getElementById('cidade-clima').textContent = '...';
    document.getElementById('temperatura').textContent = '...';
    document.getElementById('descricao').textContent = '...';
    document.getElementById('umidade').textContent = '...';
    document.getElementById('mensagem-erro').textContent = '';
}

async function buscarDados() {
    limparResultados();
    const cep = document.getElementById('cep').value.replace(/\D/g, ''); // Remove caracteres não numéricos

    if (cep.length !== 8) {
        document.getElementById('mensagem-erro').textContent = 'Por favor, digite um CEP válido com 8 dígitos.';
        return;
    }

    document.getElementById('mensagem-erro').textContent = 'Buscando CEP...';
    
    // 1. API Via CEP
    try {
        const url_viacep = `https://viacep.com.br/ws/${cep}/json/`;
        const respostaCep = await fetch(url_viacep);
        const dadosCep = await respostaCep.json();

        if (dadosCep.erro) {
            document.getElementById('mensagem-erro').textContent = 'CEP não encontrado.';
            return;
        }

        // Exibe o endereço
        document.getElementById('logradouro').textContent = dadosCep.logradouro;
        document.getElementById('bairro').textContent = dadosCep.bairro;
        document.getElementById('localidade').textContent = `${dadosCep.localidade}/${dadosCep.uf}`;

        const cidade = dadosCep.localidade;
        
        // 2. API OpenWeatherMap
        document.getElementById('mensagem-erro').textContent = `Buscando clima em ${cidade}...`;

        // URL da API do clima (buscando pelo nome da cidade, em português, e em graus Celsius)
        const url_weather = `https://api.openweathermap.org/data/2.5/weather?q=${cidade},br&units=metric&lang=pt_br&appid=${API_KEY_WEATHER}`;
        
        const respostaClima = await fetch(url_weather);
        const dadosClima = await respostaClima.json();
        
        if (dadosClima.cod !== 200) {
             // Tratamento de erro específico para a API do clima
             document.getElementById('mensagem-erro').textContent = `Endereço encontrado, mas falha ao buscar o clima para ${cidade}.`;
             return;
        }

        // Exibe o clima
        document.getElementById('cidade-clima').textContent = cidade;
        document.getElementById('temperatura').textContent = `${dadosClima.main.temp.toFixed(1)} °C`;
        document.getElementById('descricao').textContent = dadosClima.weather[0].description.charAt(0).toUpperCase() + dadosClima.weather[0].description.slice(1);
        document.getElementById('umidade').textContent = `${dadosClima.main.humidity}%`;

        document.getElementById('mensagem-erro').textContent = 'Busca concluída!';

    } catch (error) {
        console.error('Erro na requisição:', error);
        document.getElementById('mensagem-erro').textContent = 'Ocorreu um erro na busca. Tente novamente.';
    }
}