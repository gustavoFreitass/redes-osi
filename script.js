// Dados do Terminal (Comandos e Saídas Simuladas)
const terminalData = {
    '7': { cmd: "nslookup www.listifi.com.br", out: "Servidor: dns.google\nAddress:  8.8.8.8\n\nNão é resposta autoritativa:\nNome:    www.listifi.com.br\nAddress:  172.67.199.25" },
    '6': { cmd: "certutil -hashfile arquivo.txt SHA256", out: "Hash SHA256 do arquivo arquivo.txt:\n5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8\nCertUtil: -hashfile comando concluído com êxito." },
    '5': { cmd: "net session", out: "Computador             Nome de usuário      Tipo de cliente       Aberto Tempo ocioso\n------------------------------------------------------------------------------\n\\\\192.168.1.105        ADMIN                Windows               2      00:05:12\nO comando foi concluído com êxito." },
    '4': { cmd: "netstat -an | findstr ESTABLISHED", out: "  TCP    192.168.1.5:443      104.18.32.47:53245     ESTABLISHED\n  TCP    192.168.1.5:80       142.250.219.110:49211  ESTABLISHED\n  UDP    192.168.1.5:53       *.* ESTABLISHED" },
    '3': { cmd: "tracert 8.8.8.8", out: "Rastreando a rota para dns.google [8.8.8.8]\ncom no máximo 30 saltos:\n  1    <1 ms    <1 ms    <1 ms  192.168.1.1\n  2    12 ms    11 ms    14 ms  10.20.30.1\n  3    15 ms    14 ms    15 ms  8.8.8.8\nRastreamento concluído." },
    '2': { cmd: "arp -a", out: "Interface: 192.168.1.5 --- 0x4\n  Endereço IP           Endereço Físico       Tipo\n  192.168.1.1           a4-2b-b0-c1-d2-e3     dinâmico\n  192.168.1.255         ff-ff-ff-ff-ff-ff     estático" },
    '1': { cmd: "ipconfig /all (Analise do Adaptador Físico)", out: "Adaptador de Rede sem Fio Wi-Fi:\n   Estado da mídia . . . . . . . . . . . : Mídia desconectada\n   Descrição . . . . . . . . . . . . . . : Intel(R) Wi-Fi 6 AX201 160MHz\n   Endereço Físico . . . . . . . . . . . : 00-1A-2B-3C-4D-5E" }
};

// Lógica do Terminal
const layers = document.querySelectorAll('.layer');
const terminalOutput = document.getElementById('terminal-output');
let typeWriterTimeout;

layers.forEach(layer => {
    layer.addEventListener('mouseenter', () => {
        // Remover classe ativa dos outros
        layers.forEach(l => l.classList.remove('active'));
        layer.classList.add('active');
        
        const layerNum = layer.getAttribute('data-layer');
        executarComandoNoTerminal(terminalData[layerNum]);
    });
});

function executarComandoNoTerminal(data) {
    clearTimeout(typeWriterTimeout);
    terminalOutput.innerHTML = `<p>C:\\Redes> <span class="typewriter">${data.cmd}</span></p>`;
    
    typeWriterTimeout = setTimeout(() => {
        terminalOutput.innerHTML = `
            <p>C:\\Redes> ${data.cmd}</p>
            <p style="margin-top: 10px; opacity: 0.8;">${data.out.replace(/\n/g, '<br>')}</p>
            <br>
            <p>C:\\Redes> <span class="typewriter">_</span></p>
        `;
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }, 1200); // Tempo fingindo que está digitando/carregando
}

// --- LÓGICA DO QUIZ (Mesmas 50 perguntas) ---
const bancoDePerguntas = [
    { q: "Qual camada do modelo OSI é responsável pelo endereçamento lógico (IP)?", options: ["Rede", "Física", "Enlace", "Transporte"], answer: 0 },
    { q: "O comando 'ping' atua principalmente testando a conectividade em qual camada?", options: ["Sessão", "Aplicação", "Rede", "Física"], answer: 2 },
    { q: "Qual comando do Windows exibe as conexões e portas TCP/UDP abertas (Camada 4)?", options: ["ipconfig", "netstat", "tracert", "nslookup"], answer: 1 },
    { q: "Em qual camada trabalham os Switches convencionais (Baseados em MAC Address)?", options: ["Física", "Enlace de Dados", "Rede", "Transporte"], answer: 1 },
    { q: "Qual camada é responsável pela criptografia, como o SSL/TLS?", options: ["Aplicação", "Apresentação", "Sessão", "Transporte"], answer: 1 },
    { q: "O comando 'tracert' mapeia os saltos de roteamento. Roteadores operam em qual camada?", options: ["Camada 1", "Camada 2", "Camada 3", "Camada 4"], answer: 2 },
    { q: "O HTTP, protocolo de navegação web, atua em qual camada?", options: ["Aplicação", "Apresentação", "Rede", "Enlace"], answer: 0 },
    { q: "Qual comando usamos para consultar servidores DNS diretamente no Windows?", options: ["arp -a", "netstat", "nslookup", "ping"], answer: 2 },
    { q: "O comando 'arp -a' mostra a tabela ARP que resolve IP para endereços MAC. O MAC pertence a qual camada?", options: ["Rede", "Física", "Enlace de Dados", "Sessão"], answer: 2 },
    { q: "TCP e UDP são protocolos de qual camada do modelo OSI?", options: ["Transporte", "Rede", "Sessão", "Apresentação"], answer: 0 },
    { q: "Hubs e repetidores, que apenas repassam sinais elétricos, operam em qual camada?", options: ["Enlace", "Física", "Rede", "Transporte"], answer: 1 },
    { q: "A segmentação de dados e o controle de fluxo ponta a ponta ocorrem em qual camada?", options: ["Aplicação", "Transporte", "Sessão", "Física"], answer: 1 },
    { q: "Qual camada traduz o formato dos dados entre a rede e o aplicativo (ex: ASCII, JPEG)?", options: ["Sessão", "Aplicação", "Apresentação", "Enlace"], answer: 2 },
    { q: "O que o comando 'ipconfig' exibe principalmente?", options: ["Portas ativas", "Configurações da Camada de Rede (IP)", "Tabela MAC", "Rotas BGP"], answer: 1 },
    { q: "O estabelecimento, manutenção e encerramento de diálogos ocorre na camada de:", options: ["Sessão", "Apresentação", "Transporte", "Física"], answer: 0 },
    { q: "Qual das opções NÃO é uma camada do modelo OSI?", options: ["Sessão", "Internet", "Apresentação", "Enlace de Dados"], answer: 1 },
    { q: "O modelo OSI possui quantas camadas?", options: ["4", "5", "7", "9"], answer: 2 },
    { q: "Qual protocolo é um exemplo da Camada 7 (Aplicação)?", options: ["IP", "TCP", "FTP", "Ethernet"], answer: 2 },
    { q: "Qual comando é útil para verificar se você obteve um endereço IP do servidor DHCP?", options: ["ipconfig", "nslookup", "tracert", "netstat"], answer: 0 },
    { q: "Frames (Quadros) são a Unidade de Dados de Protocolo (PDU) de qual camada?", options: ["Física", "Enlace", "Rede", "Transporte"], answer: 1 },
    { q: "Pacotes são a Unidade de Dados de Protocolo (PDU) de qual camada?", options: ["Rede", "Transporte", "Sessão", "Enlace"], answer: 0 },
    { q: "Segmentos são a Unidade de Dados de Protocolo (PDU) de qual camada?", options: ["Aplicação", "Rede", "Transporte", "Física"], answer: 2 },
    { q: "A detecção de erros via FCS (Frame Check Sequence) geralmente ocorre na camada:", options: ["Física", "Enlace de Dados", "Sessão", "Aplicação"], answer: 1 },
    { q: "A qual camada pertencem os cabos de fibra óptica e de par trançado?", options: ["Física", "Rede", "Transporte", "Enlace"], answer: 0 },
    { q: "O protocolo ICMP, utilizado pelo comando Ping, reside em qual camada?", options: ["Camada 2", "Camada 3", "Camada 4", "Camada 7"], answer: 1 },
    { q: "Qual camada é responsável pelo roteamento do melhor caminho?", options: ["Enlace", "Física", "Transporte", "Rede"], answer: 3 },
    { q: "Em uma comunicação, qual é a primeira camada a processar os dados recebidos no destino?", options: ["Aplicação", "Física", "Rede", "Apresentação"], answer: 1 },
    { q: "Ao enviar um e-mail (SMTP), qual camada o usuário/software interage primeiro?", options: ["Transporte", "Sessão", "Apresentação", "Aplicação"], answer: 3 },
    { q: "Se houver um problema no cabo de rede, qual camada do OSI falhou?", options: ["Camada 1", "Camada 2", "Camada 3", "Camada 7"], answer: 0 },
    { q: "Qual comando Windows eu uso para ver a rota exata (saltos) até o google.com?", options: ["ping", "tracert", "route print", "nslookup"], answer: 1 },
    { q: "O NetBIOS atua predominantemente em qual camada do modelo OSI?", options: ["Física", "Rede", "Sessão", "Aplicação"], answer: 2 },
    { q: "Qual dessas PDUs pertence à camada física?", options: ["Bits", "Frames", "Pacotes", "Dados"], answer: 0 },
    { q: "A compressão de um arquivo de vídeo para streaming é função da camada de:", options: ["Transporte", "Apresentação", "Sessão", "Rede"], answer: 1 },
    { q: "Endereços IP lógicos são características da camada:", options: ["2", "3", "4", "5"], answer: 1 },
    { q: "O comando 'netstat -r' ou 'route print' exibe a tabela de roteamento. Isso se relaciona à camada:", options: ["Enlace", "Rede", "Sessão", "Aplicação"], answer: 1 },
    { q: "Qual protocolo da camada de Transporte garante a entrega sem perdas (orientado a conexão)?", options: ["UDP", "IP", "TCP", "ICMP"], answer: 2 },
    { q: "Qual protocolo da camada de Transporte foca em velocidade, sem garantir entrega (ex: streaming)?", options: ["TCP", "HTTP", "FTP", "UDP"], answer: 3 },
    { q: "CSMA/CD e CSMA/CA são protocolos de contenção de qual camada?", options: ["Física", "Enlace de Dados", "Rede", "Transporte"], answer: 1 },
    { q: "O comando 'ipconfig /flushdns' limpa o cache de resolução de nomes da camada de:", options: ["Aplicação", "Transporte", "Rede", "Enlace"], answer: 0 },
    { q: "Qual comando revela o endereço físico (MAC) da sua própria placa de rede no Windows?", options: ["ipconfig /all", "netstat", "ping", "tracert"], answer: 0 },
    { q: "O encapsulamento dos dados vai de qual camada para qual camada durante a transmissão (envio)?", options: ["1 para 7", "7 para 1", "Independente", "4 para 2"], answer: 1 },
    { q: "Qual camada lida com a topologia lógica da rede e esquemas de endereçamento hierárquico?", options: ["Rede", "Enlace", "Transporte", "Sessão"], answer: 0 },
    { q: "A conversão de EBCDIC para ASCII ocorre em qual camada do OSI?", options: ["Apresentação", "Aplicação", "Sessão", "Enlace"], answer: 0 },
    { q: "Um Ponto de Acesso Wireless (AP) operando em ponte foca em qual camada?", options: ["Rede", "Enlace de Dados", "Sessão", "Apresentação"], answer: 1 },
    { q: "O comando 'nslookup' interage principalmente com qual serviço da camada de aplicação?", options: ["DHCP", "DNS", "FTP", "HTTP"], answer: 1 },
    { q: "Portas lógicas (ex: 80 para HTTP, 443 para HTTPS) são endereçamentos usados na camada de:", options: ["Rede", "Transporte", "Sessão", "Apresentação"], answer: 1 },
    { q: "O modelo OSI é uma referência teórica. Na prática, a internet usa qual pilha de protocolos?", options: ["IPX/SPX", "AppleTalk", "TCP/IP", "NetBEUI"], answer: 2 },
    { q: "Firewalls de inspeção de estado atuam principalmente monitorando portas e conexões em qual camada?", options: ["Física", "Transporte", "Apresentação", "Enlace"], answer: 1 },
    { q: "Qual comando você usaria para saber se um servidor específico está respondendo na rede local?", options: ["ping", "netstat", "ipconfig /release", "arp -d"], answer: 0 },
    { q: "Qual camada fornece a interface direta para o programa de e-mail do usuário?", options: ["Sessão", "Apresentação", "Aplicação", "Transporte"], answer: 2 }
];

const modal = document.getElementById('quiz-modal');
const openBtn = document.getElementById('open-modal-btn');
const closeBtn = document.getElementById('close-modal-btn');
const quizIntro = document.getElementById('quiz-intro');
const quizGame = document.getElementById('quiz-game');
const quizFeedback = document.getElementById('quiz-feedback');

openBtn.addEventListener('click', () => { modal.classList.add('show'); resetQuizUI(); });
closeBtn.addEventListener('click', () => modal.classList.remove('show'));
window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });

let perguntasSelecionadas = [];
let perguntaAtualIndex = 0;
const TOTAL_PERGUNTAS_QUIZ = 10;

function embaralhar(array) {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

document.getElementById('start-quiz-btn').addEventListener('click', iniciarQuiz);
document.getElementById('restart-quiz-btn').addEventListener('click', resetQuizUI);

function resetQuizUI() {
    quizIntro.style.display = 'block'; quizGame.style.display = 'none'; quizFeedback.style.display = 'none';
}

function iniciarQuiz() {
    perguntasSelecionadas = embaralhar(bancoDePerguntas).slice(0, TOTAL_PERGUNTAS_QUIZ);
    perguntaAtualIndex = 0;
    quizIntro.style.display = 'none'; quizFeedback.style.display = 'none'; quizGame.style.display = 'block';
    carregarPergunta();
}

function carregarPergunta() {
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    
    const perguntaAtual = perguntasSelecionadas[perguntaAtualIndex];
    const porcentagem = ((perguntaAtualIndex) / TOTAL_PERGUNTAS_QUIZ) * 100;
    
    progressFill.style.width = `${porcentagem}%`;
    progressText.innerText = `Processando: ${perguntaAtualIndex + 1}/${TOTAL_PERGUNTAS_QUIZ}`;
    questionText.innerText = perguntaAtual.q;
    optionsContainer.innerHTML = ''; 
    
    perguntaAtual.options.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn'; btn.innerText = opcao;
        btn.onclick = () => verificarResposta(index);
        optionsContainer.appendChild(btn);
    });
}

function verificarResposta(indiceEscolhido) {
    const perguntaAtual = perguntasSelecionadas[perguntaAtualIndex];
    if (indiceEscolhido === perguntaAtual.answer) {
        perguntaAtualIndex++;
        if (perguntaAtualIndex < TOTAL_PERGUNTAS_QUIZ) { carregarPergunta(); } 
        else { mostrarFeedback(true); }
    } else { mostrarFeedback(false); }
}

function mostrarFeedback(venceu) {
    quizGame.style.display = 'none'; quizFeedback.style.display = 'block';
    const title = document.getElementById('feedback-title');
    const message = document.getElementById('feedback-message');
    
    if (venceu) {
        title.innerText = "SISTEMA COMPROMETIDO (VITÓRIA)";
        title.style.color = "#27c93f";
        message.innerText = "Excelente trabalho. Você passou ileso por todas as barreiras do modelo OSI.";
    } else {
        title.innerText = "ACESSO NEGADO";
        title.style.color = "#ff5f56";
        message.innerText = "Falha crítica na resposta. Conexão encerrada. Reinicie o sistema e tente novamente.";
    }
}