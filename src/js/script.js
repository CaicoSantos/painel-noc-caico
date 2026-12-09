var INCIDENTS = [
    { id: "INC-001", ini: "16/11 05:43", sev: "P1", ativo: "Link MPLS Principal - Matriz SP", cat: "Link / Operadora", status: "Resolvido", resp: "Ana Silva", tempo: "0h45", causa: "Rompimento de fibra na rota da operadora Vivo; failover SD-WAN ativado em 3 min." },
    { id: "INC-002", ini: "17/11 03:56", sev: "P2", ativo: "Cluster Firewall Edge Palo Alto", cat: "Segurança", status: "Resolvido", resp: "Carlos Souza", tempo: "2h15", causa: "Pico de sessões simultâneas após regra de inspeção SSL; ajuste de perfil aplicado." },
    { id: "INC-003", ini: "18/11 02:09", sev: "P3", ativo: "Switch Acesso Bloco B - 3º Andar", cat: "Rede", status: "Resolvido", resp: "Mariana Costa", tempo: "1h35", causa: "Loop na porta Gi1/0/24 isolado automaticamente pelo Spanning Tree / BPDU Guard." },
    { id: "INC-004", ini: "19/11 00:22", sev: "P1", ativo: "Banco de Dados Produção PostgreSQL", cat: "Servidor / DB", status: "Resolvido", resp: "Rafael Lima", tempo: "1h05", causa: "Lock em tabela crítica durante rotina batch noturna; query encerrada e índice ajustado." },
    { id: "INC-005", ini: "19/11 06:35", sev: "P4", ativo: "Sensor Temperatura Sala Cofre 02", cat: "Infra / Energia", status: "Resolvido", resp: "João Pedro", tempo: "3h00", causa: "Falso positivo por oscilação na leitura SNMP; agente reiniciado." },
    { id: "INC-006", ini: "20/11 04:48", sev: "P2", ativo: "VPN Site-to-Site Filial Rio de Janeiro", cat: "Rede", status: "Resolvido", resp: "Ana Silva", tempo: "1h50", causa: "Queda do túnel IPsec após troca de chave IKEv2; parâmetros sincronizados." },
    { id: "INC-007", ini: "21/11 03:01", sev: "P1", ativo: "Gateway de Pagamentos API Externo", cat: "Cloud / Aplicação", status: "Resolvido", resp: "Lucas Ferreira", tempo: "0h50", causa: "Timeout na integração com adquirente; chaveamento para rota secundária." },
    { id: "INC-008", ini: "22/11 01:14", sev: "P3", ativo: "Controladora Wi-Fi Corporativa", cat: "Rede", status: "Resolvido", resp: "Mariana Costa", tempo: "2h30", causa: "Falha na autenticação RADIUS de visitantes; serviço NPS reiniciado." },
    { id: "INC-009", ini: "22/11 23:27", sev: "P2", ativo: "Nobreak Principal Datacenter Local", cat: "Infra / Energia", status: "Resolvido", resp: "João Pedro", tempo: "1h25", causa: "Transferência para banco de baterias devido a queda da concessionária; gerador assumiu." },
    { id: "INC-010", ini: "23/11 05:40", sev: "P3", ativo: "Servidor de Arquivos SMB - Filial MG", cat: "Servidor / DB", status: "Resolvido", resp: "Rafael Lima", tempo: "3h30", causa: "Volume atingiu 98% de ocupação; limpeza de snapshots antigos realizada." },
    { id: "INC-011", ini: "24/11 03:53", sev: "P1", ativo: "Link Dedicado Internet - Data Center", cat: "Link / Operadora", status: "Resolvido", resp: "Carlos Souza", tempo: "3h15", slaBreach: true, causa: "Degradação severa de pacotes (35% loss) no backbone Claro; protocolo aberto e normalizado." },
    { id: "INC-012", ini: "25/11 02:06", sev: "P4", ativo: "Agente Zabbix - Host Web-04", cat: "Monitoramento", status: "Resolvido", resp: "João Pedro", tempo: "1h10", causa: "Serviço zabbix-agent2 parado após atualização de pacote Linux." },
    { id: "INC-013", ini: "26/11 00:19", sev: "P2", ativo: "Balanceador de Carga AWS ALB", cat: "Cloud / Aplicação", status: "Resolvido", resp: "Lucas Ferreira", tempo: "1h30", causa: "Health check falhando em 2 instâncias EC2 por esgotamento de memória JVM." },
    { id: "INC-014", ini: "26/11 21:32", sev: "P3", ativo: "Switch Core Stack - Membro 02", cat: "Rede", status: "Resolvido", resp: "Ana Silva", tempo: "5h20", causa: "Alarme de fonte redundante B com falha; chamado de RMA aberto com fabricante." },
    { id: "INC-015", ini: "27/11 04:45", sev: "P1", ativo: "DNS Interno Active Directory", cat: "Servidor / DB", status: "Resolvido", resp: "Rafael Lima", tempo: "0h40", causa: "Falha na replicação de zona DNS entre controladores de domínio." },
    { id: "INC-016", ini: "28/11 02:58", sev: "P2", ativo: "Proxy Web Corporativo", cat: "Segurança", status: "Resolvido", resp: "Carlos Souza", tempo: "2h05", causa: "Lentidão na navegação por saturação de cache em disco; expurgo executado." },
    { id: "INC-017", ini: "29/11 01:11", sev: "P3", ativo: "Link Contingência 4G/5G - Loja 14", cat: "Link / Operadora", status: "Resolvido", resp: "Mariana Costa", tempo: "2h40", causa: "Sinal degradado por instabilidade na torre local; modem reiniciado remotamente." },
    { id: "INC-018", ini: "29/11 23:24", sev: "P4", ativo: "Certificado SSL Portal Intranet", cat: "Segurança", status: "Resolvido", resp: "Carlos Souza", tempo: "1h00", causa: "Alerta preventivo de expiração em 7 dias; renovação e deploy concluídos." },
    { id: "INC-019", ini: "30/11 20:37", sev: "P2", ativo: "Cluster Kubernetes - Namespace ERP", cat: "Cloud / Aplicação", status: "Resolvido", resp: "Lucas Ferreira", tempo: "1h45", causa: "Pods em CrashLoopBackOff por limite de CPU; HPA ajustado." },
    { id: "INC-020", ini: "01/12 03:50", sev: "P1", ativo: "Roteador Borda BGP - ASN Principal", cat: "Rede", status: "Resolvido", resp: "Ana Silva", tempo: "0h55", causa: "Flap de sessão BGP com trânsito IP; filtro de prefixos corrigido." },
    { id: "INC-021", ini: "02/12 02:03", sev: "P3", ativo: "Storage NAS Backup Diário", cat: "Servidor / DB", status: "Resolvido", resp: "Rafael Lima", tempo: "4h00", causa: "Atraso na janela de backup por gargalo na interface iSCSI." },
    { id: "INC-022", ini: "03/12 00:16", sev: "P2", ativo: "Ar-Condicionado Precisão Sala TI", cat: "Infra / Energia", status: "Resolvido", resp: "João Pedro", tempo: "2h20", causa: "Falha no compressor principal; unidade reserva acionada e manutenção acionada." },
    { id: "INC-023", ini: "03/12 22:29", sev: "P4", ativo: "Telefonia VoIP Ramais Recepção", cat: "Rede", status: "Resolvido", resp: "Mariana Costa", tempo: "1h20", causa: "VLAN de voz sem DHCP ativo na porta do switch; configuração corrigida." },
    { id: "INC-024", ini: "04/12 19:42", sev: "P1", ativo: "Plataforma E-commerce Checkout", cat: "Cloud / Aplicação", status: "Resolvido", resp: "Lucas Ferreira", tempo: "1h15", causa: "Ataque DDoS mitigado via regras WAF e rate limiting na borda." },
    { id: "INC-025", ini: "05/12 02:55", sev: "P3", ativo: "Link MPLS Filial Curitiba", cat: "Link / Operadora", status: "Resolvido", resp: "Ana Silva", tempo: "4h50", causa: "Aumento de latência (180ms); operadora realizou reencaminhamento de rota." },
    { id: "INC-026", ini: "06/12 01:08", sev: "P2", ativo: "Servidor Aplicação CRM", cat: "Servidor / DB", status: "Resolvido", resp: "Rafael Lima", tempo: "1h05", causa: "Pool de conexões esgotado; restart controlado do serviço IIS." },
    { id: "INC-027", ini: "06/12 23:21", sev: "P3", ativo: "Firewall Filial Porto Alegre", cat: "Segurança", status: "Aguardando operadora", resp: "Carlos Souza", tempo: "—", causa: "Perda de pacotes intermitente na interface WAN; aguardando técnico da operadora." },
    { id: "INC-028", ini: "07/12 20:34", sev: "P2", ativo: "Cluster Redis Cache Produção", cat: "Cloud / Aplicação", status: "Em andamento", resp: "Lucas Ferreira", tempo: "—", causa: "Alta taxa de eviction de chaves; análise de consumo de memória em curso." },
    { id: "INC-029", ini: "08/12 18:47", sev: "P1", ativo: "Link Principal Fibra - Unidade Campinas", cat: "Link / Operadora", status: "Em andamento", resp: "Ana Silva", tempo: "—", causa: "Queda total do circuito; tráfego operando pelo link backup 5G." },
    { id: "INC-030", ini: "09/12 02:00", sev: "P3", ativo: "Switch Distribuição Galpão Logístico", cat: "Rede", status: "Aberto", resp: "Mariana Costa", tempo: "—", causa: "Alarme de alta temperatura no chassi; equipe local verificando ventilação." }
];
var SEV_LABEL = { P1: "P1 Crítico", P2: "P2 Alto", P3: "P3 Médio", P4: "P4 Baixo" };
var STATUS_CLASS = { "Resolvido": "b-res", "Em andamento": "b-and", "Aguardando operadora": "b-agu", "Aberto": "b-abe" };
var tbody = document.getElementById('tbody');
var fQ = document.getElementById('f-q'), fSev = document.getElementById('f-sev'), fCat = document.getElementById('f-cat'), fStatus = document.getElementById('f-status');
var resultLine = document.getElementById('result-line'), emptyEl = document.getElementById('empty');

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function render() {
    var q = fQ.value.trim().toLowerCase(), sev = fSev.value, cat = fCat.value, st = fStatus.value;
    var rows = INCIDENTS.filter(function (it) {
        if (sev && it.sev !== sev) return false;
        if (cat && it.cat !== cat) return false;
        if (st && it.status !== st) return false;
        if (q) { var hay = (it.id + ' ' + it.ativo + ' ' + it.resp + ' ' + it.causa + ' ' + it.cat).toLowerCase(); if (hay.indexOf(q) === -1) return false; }
        return true;
    });
    tbody.innerHTML = rows.map(function (it) {
        return '<tr>'
            + '<td class="ticket">' + it.id + (it.tempo !== '—' ? '<span style="display:block;font-weight:400;color:var(--muted);font-size:12px;margin-top:2px">' + it.tempo + ' de duração</span>' : '') + (it.slaBreach ? '<span class="sla-flag">SLA estourado</span>' : '') + '</td>'
            + '<td class="date">' + it.ini + '</td>'
            + '<td><span class="badge b-' + it.sev.toLowerCase() + '">' + SEV_LABEL[it.sev] + '</span></td>'
            + '<td class="ativo">' + esc(it.ativo) + '</td>'
            + '<td>' + esc(it.cat) + '</td>'
            + '<td><span class="badge ' + STATUS_CLASS[it.status] + '">' + it.status + '</span></td>'
            + '<td class="resp">' + esc(it.resp) + '</td>'
            + '<td class="causa">' + esc(it.causa) + '</td>'
            + '</tr>';
    }).join('');
    emptyEl.className = rows.length ? 'empty' : 'empty show';
    resultLine.innerHTML = 'Mostrando <b>' + rows.length + '</b> de <b>30</b> incidentes' + ((sev || cat || st || q) ? ' com os filtros aplicados.' : ' — lista completa, do mais antigo ao mais recente.');
}
function clearFilters() { fQ.value = ''; fSev.value = ''; fCat.value = ''; fStatus.value = ''; render(); }
[fQ, fSev, fCat, fStatus].forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
document.getElementById('btn-clear').addEventListener('click', clearFilters);
render();