// 1. SOMA (Ameaças detectadas em 3 servidores)
// Requisito: Criar 3 variáveis numéricas, somar e exibir.
function calcularAmeacas() {
    let firewallAlerts = 142;
    let phishingsBloqueados = 87;
    let malwaresIsolados = 35;
    
    let totalIncidentes = firewallAlerts + phishingsBloqueados + malwaresIsolados;
    
    alert("[ALERTA SOC] Total de incidentes mitigados hoje: " + totalIncidentes);
}

// 2. MÉDIA (Tempo de resposta a incidentes - SLA)
// Requisito: Criar 3 notas (valores), calcular a média e exibir.
function calcularSLA() {
    let tempoAnalista1 = 15; // minutos
    let tempoAnalista2 = 8;
    let tempoAnalista3 = 22;
    
    let mediaResposta = (tempoAnalista1 + tempoAnalista2 + tempoAnalista3) / 3;
    
    alert("[MÉTRICA] O tempo médio de resposta do time (SLA) é de: " + mediaResposta.toFixed(2) + " minutos.");
}

// 3. COMPRAS (Aquisição de licenças de Softwares de Proteção)
// Requisito: Criar 4 valores, somar todos e exibir o total.
function custoLicencas() {
    let licencaSIEM = 1500;
    let licencaAntivirus = 450;
    let VPNCorporativa = 300;
    let PentestTool = 800;
    
    let custoTotal = licencaSIEM + licencaAntivirus + VPNCorporativa + PentestTool;
    
    alert("[ORÇAMENTO CYBER] O custo total de renovação das ferramentas é: R$ " + custoTotal);
}

// 4. SALÁRIO (Remanejar verba de um Analista de Segurança + Bônus por Bug Bounty)
// Requisito: Criar salário e bônus, calcular o salário final e exibir.
function folhaAnalista() {
    let salarioBase = 7500;
    let bonusBugBounty = 2200;
    
    let remuneracaoTotal = salarioBase + bonusBugBounty;
    
    alert("[RH INFRA] Remuneração final do Analista Sênior com bônus: R$ " + remuneracaoTotal);
}

// 5. ÁREA (Área de Escopo/Cobertura de um Data Center Retangular)
// Requisito: Criar largura e altura, calcular a área do retângulo e exibir.
function calcularScope() {
    let larguraSetor = 12; // metros
    let comprimentoSetor = 25; // metros
    
    let areaSegura = larguraSetor * comprimentoSetor;
    
    alert("[INFRAESTRUTURA] A área total do perímetro monitorado por câmeras é: " + areaSegura + " m².");
}

// 6. IDADE FUTURA (Projeção de Ataques Cibernéticos Globais)
// Requisito: Criar idade/valor atual, somar 10 e exibir o resultado.
function preverAtaques() {
    let ataquesAtuaisMilhoes = 45; 
    let projecaoFutura = ataquesAtuaisMilhoes + 10; // Projeção para daqui a 10 anos
    
    alert("[PREVISÃO TRÊS DE AMEAÇAS] Em 10 anos, a estimativa é que ocorram " + projecaoFutura + " milhões de ataques diários.");
}