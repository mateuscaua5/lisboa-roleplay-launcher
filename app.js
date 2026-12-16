// ==================================
// LAUNCHER LISBOA ROLEPLAY
// Funcionalidades completas
// ==================================

let CONFIG_SERVIDOR;
let configuracoes = carregarConfiguracoes();

// Carregar configuração salva no navegador
function carregarConfiguracoes() {
    const salvas = localStorage.getItem('lisboa_roleplay_config');
    if (salvas) {
        return JSON.parse(salvas);
    }
    return {
        perfil: "celular_medio",
        resolucao: "auto",
        distanciaVisao: 80,
        economiaBateria: false
    };
}

function salvarConfiguracoes() {
    localStorage.setItem('lisboa_roleplay_config', JSON.stringify(configuracoes));
}

// Carregar dados do servidor
fetch('config.json')
    .then(res => res.json())
    .then(dados => {
        CONFIG_SERVIDOR = dados;
        inicializarLauncher();
    });

function inicializarLauncher() {
    // Animação de carregamento
    let progresso = 0;
    const barra = document.getElementById('barraProgresso');
    const textoP = document.getElementById('textoProgresso');
    
    const intervalo = setInterval(() => {
        progresso += Math.random() * 12;
        if (progresso >= 100) {
            progresso = 100;
            clearInterval(intervalo);
            setTimeout(() => {
                document.getElementById('telaCarregamento').classList.add('escondido');
                document.getElementById('telaPrincipal').classList.remove('escondido');
                atualizarInfoServidor();
                carregarValoresConfiguracao();
            }, 600);
        }
        barra.style.width = progresso + '%';
        textoP.textContent = Math.round(progresso) + '%';
    }, 100);

    // Exibir IP do servidor
    document.getElementById('ipExibido').textContent = 
        `LISBOA ROLEPLAY — ${CONFIG_SERVIDOR.ipServidor}:${CONFIG_SERVIDOR.portaServidor}`;
}

// Atualizar status do servidor
function atualizarInfoServidor() {
    const ponto = document.getElementById('pontoStatus');
    const texto = document.getElementById('textoStatus');
    const jogadores = document.getElementById('contagemJogadores');
    
    // Simulação de status (depois você substitui por uma API real)
    const online = true;
    const qtdJogadores = Math.floor(Math.random() * 100) + 20;
    
    if (online) {
        ponto.className = 'ponto verde';
        texto.textContent = 'ONLINE';
    } else {
        ponto.className = 'ponto verm
