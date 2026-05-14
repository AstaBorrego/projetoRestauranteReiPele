// Função para carregar o cabeçalho
async function loadHeader() {
    try {
        const response = await fetch('header.html'); // Busca o arquivo
        const data = await response.text(); // Converte para texto/html
        document.getElementById('header-placeholder').innerHTML = data;
    } catch (error) {
        console.error('Erro ao carregar o cabeçalho:', error);
    }
}

// Executa a função ao carregar a página
window.onload = loadHeader;


window.onload = function() {
    const form = document.querySelector('.form-contato');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o recarregamento da página

        
    });
}