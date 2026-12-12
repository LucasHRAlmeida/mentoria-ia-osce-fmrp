const STATIONS = {
  anamnese: {
    id: 'anamnese',
    tag: 'ESTAÇÃO 01 · ANAMNESE',
    title: 'Dor Torácica Aguda na Emergência',
    patientName: 'Sr. Carlos Alberto (58 anos)',
    scenario:
      'Cenário: Sala de emergência. Paciente masculino, 58 anos, chega referindo desconforto no peito iniciado há cerca de 2 horas. Conduza a anamnese dirigida, investigue sinais de alarme e fatores de risco cardiovasculares.',
    hiddenScript: [
      'Queixa principal: dor retroesternal em aperto (8/10), início há 2 horas em repouso.',
      'Irradiação e associados: irradia para membro superior esquerdo e mandíbula; sudorese fria e náusea.',
      'Antecedentes: hipertensão há 10 anos (usa losartana irregularmente), tabagista 30 maços-ano.',
      'Alergias / medicações recentes: nega alergias; nega uso de inibidores de PDE-5 (sildenafila/tadalafila).',
      'Red flags: dor típica anginosa em repouso >20 min + diaforese (suspeita de SCA; prioridade ECG <10 min).'
    ],
    opening:
      'Doutor, estou com uma dor forte no meio do peito faz umas duas horas. Começou quando eu estava sentado e não passa.',
    quickPrompts: [
      'Como é essa dor e para onde ela irradia?',
      'Teve falta de ar, suor frio ou náuseas?',
      'Tem pressão alta, diabetes ou fuma?',
      'Usa alguma medicação ou tem alergia?',
      'Usou medicação para disfunção erétil nas últimas 48h?'
    ],
    rules: [
      {
        keywords: ['irradia', 'tipo', 'como é', 'carater', 'caráter', 'intensidade', 'tempo', 'início'],
        reply:
          'É um aperto forte bem no meio do peito, nota 8 de 10. Está puxando para o braço esquerdo e um pouco para o queixo.'
      },
      {
        keywords: ['suor', 'sudorese', 'falta de ar', 'dispneia', 'nausea', 'náusea', 'sintoma'],
        reply:
          'Comecei a suar frio logo depois que a dor apertou, e estou um pouco enjoado. Falta de ar leve, mas o pior é o aperto.'
      },
      {
        keywords: ['pressao', 'pressão', 'hipertens', 'diabet', 'fuma', 'tabag', 'antecedente', 'risco', 'família'],
        reply:
          'Tenho pressão alta faz uns 10 anos, mas às vezes esqueço de tomar o remédio. Fumo um maço por dia há 30 anos. Meu pai infartou aos 60.'
      },
      {
        keywords: ['remédio', 'remedio', 'medicaç', 'medicac', 'alergia', 'losartana'],
        reply:
          'Tomo losartana 50 mg quando lembro. Não tenho alergia a nenhum remédio que eu saiba.'
      },
      {
        keywords: ['sildenafil', 'tadalafil', 'viagra', 'erétil', 'eretil', 'nitrato'],
        reply:
          'Não, doutor, não usei nenhum remédio desse tipo nos últimos dias.'
      }
    ],
    fallbackReply:
      'Desculpe, doutor, a dor está forte. Pode perguntar de forma mais direta sobre a dor, meus antecedentes ou remédios?',
    checklist: [
      {
        id: 'ana_1',
        label: 'Caracterizou a dor (qualidade, intensidade, duração e irradiação)',
        redFlag: true,
        keywords: ['irradia', 'como é', 'caráter', 'carater', 'intensidade', 'tempo', 'aperto']
      },
      {
        id: 'ana_2',
        label: 'Investigou sintomas associados / red flags (sudorese, dispneia, náuseas)',
        redFlag: true,
        keywords: ['suor', 'sudorese', 'falta de ar', 'dispneia', 'náusea', 'nausea']
      },
      {
        id: 'ana_3',
        label: 'Levantou fatores de risco cardiovasculares (HAS, tabagismo, história familiar)',
        redFlag: false,
        keywords: ['pressão', 'pressao', 'hipertens', 'fuma', 'tabag', 'diabet', 'risco', 'antecedente']
      },
      {
        id: 'ana_4',
        label: 'Verificou medicações em uso e alergias medicamentosas',
        redFlag: false,
        keywords: ['medicaç', 'medicac', 'remédio', 'remedio', 'alergia']
      },
      {
        id: 'ana_5',
        label: 'Checou contraindicação a nitratos (uso recente de inibidores de PDE-5)',
        redFlag: true,
        keywords: ['sildenafil', 'tadalafil', 'erétil', 'eretil', 'viagra', 'nitrato']
      }
    ]
  },

  exame: {
    id: 'exame',
    tag: 'ESTAÇÃO 02 · EXAME FÍSICO DIRIGIDO',
    title: 'Dispneia Progressiva e Edema',
    patientName: 'Dona Maria Helena (67 anos)',
    scenario:
      'Cenário: Box de emergência. Paciente feminina, 67 anos, com dispneia progressiva há 4 dias e ortopneia. Solicite as manobras de exame físico dirigido para liberar os achados objetivos do roteiro oculto.',
    hiddenScript: [
      'Sinais vitais: PA 158/94 mmHg, FC 108 bpm, FR 26 irpm, SpO2 90% em ar ambiente, Tax 36,6°C.',
      'Pescoço: turgência jugular patológica a 45 graus.',
      'Ausculta pulmonar: estertores crepitantes bilaterais até terço médio.',
      'Ausculta cardíaca: ritmo regular em 3 tempos (B3 audível em foco mitral), sem sopros importantes.',
      'Extremidades: edema bilateral de MMII 3+/4+ com cacifo, perfusão periférica preservada (perfil B: quente e úmido).'
    ],
    opening:
      'Estou com muita falta de ar, doutor, principalmente quando deito. Pode me examinar.',
    quickPrompts: [
      'Verificar sinais vitais e oximetria',
      'Avaliar turgência jugular a 45°',
      'Realizar ausculta pulmonar',
      'Realizar ausculta cardíaca',
      'Examinar membros inferiores e perfusão'
    ],
    rules: [
      {
        keywords: ['sinais vitais', 'vitais', 'oximetria', 'pressão', 'pressao', 'saturação', 'saturacao'],
        reply:
          '[ACHADO OBJETIVO] PA: 158/94 mmHg | FC: 108 bpm | FR: 26 irpm | SpO2: 90% em ar ambiente | Tax: 36,6°C.'
      },
      {
        keywords: ['jugular', 'pescoço', 'pescoco', 'estase'],
        reply:
          '[ACHADO OBJETIVO] Turgência jugular patológica visível a 45° bilateralmente.'
      },
      {
        keywords: ['pulmon', 'pulmão', 'pulmao', 'respirat', 'estertor'],
        reply:
          '[ACHADO OBJETIVO] Murmúrio vesicular presente, com estertores crepitantes finos bilaterais até terço médio.'
      },
      {
        keywords: ['cardíac', 'cardiac', 'coração', 'coracao', 'b3', 'sopro'],
        reply:
          '[ACHADO OBJETIVO] Bulhas normofonéticas, ritmo regular em 3 tempos com presença de B3 em foco mitral.'
      },
      {
        keywords: ['membro', 'perna', 'edema', 'cacifo', 'perfusão', 'perfusao', 'extremidade'],
        reply:
          '[ACHADO OBJETIVO] Edema de MMII bilateral 3+/4+ com sinal do cacifo. Extremidades aquecidas, TEC < 2s.'
      }
    ],
    fallbackReply:
      'Especifique a manobra de exame físico desejada (ex.: sinais vitais, ausculta pulmonar, cardíaca, jugular ou membros inferiores).',
    checklist: [
      {
        id: 'exa_1',
        label: 'Aferiu sinais vitais completos incluindo oximetria de pulso',
        redFlag: true,
        keywords: ['sinais vitais', 'vitais', 'oximetria', 'saturação', 'saturacao']
      },
      {
        id: 'exa_2',
        label: 'Pesquisou sinais de congestão sistêmica (turgência jugular a 45°)',
        redFlag: false,
        keywords: ['jugular', 'pescoço', 'pescoco', 'estase']
      },
      {
        id: 'exa_3',
        label: 'Realizou ausculta pulmonar identificando estertores crepitantes',
        redFlag: true,
        keywords: ['pulmon', 'pulmão', 'pulmao', 'estertor']
      },
      {
        id: 'exa_4',
        label: 'Realizou ausculta cardíaca (pesquisa de B3 / ritmo)',
        redFlag: false,
        keywords: ['cardíac', 'cardiac', 'coração', 'coracao', 'b3']
      },
      {
        id: 'exa_5',
        label: 'Avaliou edema de MMII e perfusão periférica (perfil hemodinâmico)',
        redFlag: true,
        keywords: ['membro', 'perna', 'edema', 'perfusão', 'perfusao', 'extremidade']
      }
    ]
  },

  spikes: {
    id: 'spikes',
    tag: 'ESTAÇÃO 03 · COMUNICAÇÃO (SPIKES)',
    title: 'Entrega de Diagnóstico Oncológico',
    patientName: 'Sr. Roberto (52 anos)',
    scenario:
      'Cenário: Consultório ambulatorial. Sr. Roberto retorna para resultado de biópsia pulmonar solicitada após nódulo suspeito. O laudo confirma adenocarcinoma de pulmão. Conduza a conversa seguindo o protocolo SPIKES.',
    hiddenScript: [
      'Percepção inicial: suspeita que possa ser algo sério, mas ainda torce para ser uma infecção.',
      'Convite: deseja saber a verdade completa, de forma clara e sem jargões.',
      'Reação emocional: fica abalado e em silêncio breve após o diagnóstico; pergunta sobre próximos passos.',
      'Objetivo pedagógico: empatia, clareza sem rodeios, acolhimento emocional e plano imediato de seguimento.'
    ],
    opening:
      'Bom dia, doutor. Vim buscar o resultado daquela biópsia do pulmão. A gente fica nervoso esperando...',
    quickPrompts: [
      'Preparar ambiente e perguntar o que ele já entende sobre o exame (S/P)',
      'Perguntar quanto detalhe ele gostaria de receber hoje (I)',
      'Comunicar o diagnóstico de forma clara e sem jargões (K)',
      'Acolher a emoção e validar o impacto da notícia (E)',
      'Alinhar próximos passos, estadiamento e suporte (S)'
    ],
    rules: [
      {
        keywords: ['ambiente', 'acompanhante', 'entende', 'sabe', 'percepção', 'percepcao', 'imagina', 's/p'],
        reply:
          'Eu sei que acharam uma mancha no pulmão e precisaram tirar um pedacinho. No fundo tenho medo que seja grave, mas torcia para ser só uma inflamação.'
      },
      {
        keywords: ['detalhe', 'gostaria de saber', 'convite', 'prefere', 'como quer'],
        reply:
          'Prefiro que o senhor me diga tudo com sinceridade, doutor. Quero entender exatamente o que eu tenho.'
      },
      {
        keywords: ['câncer', 'cancer', 'adenocarcinoma', 'maligno', 'tumor', 'diagnóstico', 'diagnostico', 'clara'],
        reply:
          'Câncer de pulmão... Nossa, eu temia ouvir isso. É um baque grande, doutor...'
      },
      {
        keywords: ['sinto muito', 'acolh', 'emoção', 'emocao', 'difícil', 'dificil', 'tempo', 'compreendo', 'validar'],
        reply:
          'Obrigado por me ouvir com calma, doutor. Fica tudo meio embaralhado na cabeça na hora.'
      },
      {
        keywords: ['próximos passos', 'proximos passos', 'estadiamento', 'oncolog', 'plano', 'seguimento', 'suporte'],
        reply:
          'Entendi. Saber que já temos exames de estadiamento e a consulta com a oncologia marcados ajuda a dar um norte.'
      }
    ],
    fallbackReply:
      'Estou ouvindo, doutor. Pode me explicar com calma o que o resultado mostrou e o que fazemos agora?',
    checklist: [
      {
        id: 'spk_1',
        label: 'Setting & Perception: garantiu privacidade e explorou a percepção prévia do paciente',
        redFlag: false,
        keywords: ['ambiente', 'entende', 'sabe', 'percepção', 'percepcao', 's/p']
      },
      {
        id: 'spk_2',
        label: 'Invitation: verificou o nível de detalhe que o paciente deseja receber',
        redFlag: false,
        keywords: ['detalhe', 'gostaria de saber', 'convite', 'prefere']
      },
      {
        id: 'spk_3',
        label: 'Knowledge: comunicou o diagnóstico de forma clara, direta e sem jargões',
        redFlag: true,
        keywords: ['câncer', 'cancer', 'adenocarcinoma', 'diagnóstico', 'diagnostico', 'clara']
      },
      {
        id: 'spk_4',
        label: 'Emotions: acolheu e validou a reação emocional com empatia',
        redFlag: true,
        keywords: ['sinto muito', 'acolh', 'emoção', 'emocao', 'difícil', 'dificil', 'validar']
      },
      {
        id: 'spk_5',
        label: 'Strategy & Summary: estabeleceu plano concreto de seguimento e estadiamento',
        redFlag: true,
        keywords: ['próximos passos', 'proximos passos', 'estadiamento', 'oncolog', 'plano', 'suporte']
      }
    ]
  }
};

let state = createDefaultState();
let activeStationId = 'anamnese';
let activeEvalView = 'checklist';

function createDefaultState() {
  const chats = {};
  Object.keys(STATIONS).forEach((id) => {
    chats[id] = [
      { role: 'patient', text: STATIONS[id].opening, ts: new Date().toISOString() }
    ];
  });
  return {
    chats,
    evaluations: {},
    history: []
  };
}

function saveState() {
  // In-memory state for V1 standalone preview; Supabase persistence in Phase 2
}

function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getPatientReply(station, userText) {
  const norm = normalize(userText);
  for (const rule of station.rules) {
    if (rule.keywords.some((kw) => norm.includes(normalize(kw)))) {
      return rule.reply;
    }
  }
  return station.fallbackReply;
}

function evaluateStation(stationId) {
  const station = STATIONS[stationId];
  const userMessages = (state.chats[stationId] || []).filter((m) => m.role === 'user');

  const items = station.checklist.map((item) => {
    const match = userMessages.find((msg) => {
      const norm = normalize(msg.text);
      return item.keywords.some((kw) => norm.includes(normalize(kw)));
    });
    return {
      id: item.id,
      label: item.label,
      red_flag: item.redFlag,
      status: match ? 'covered' : 'missed',
      evidence_excerpt: match ? match.text : null
    };
  });

  const coveredCount = items.filter((i) => i.status === 'covered').length;
  const totalCount = items.length;
  const scorePct = Math.round((coveredCount / totalCount) * 100);

  const rfItems = items.filter((i) => i.red_flag);
  const rfCovered = rfItems.filter((i) => i.status === 'covered').length;

  const payload = {
    schema_version: 'osce-judge-v1',
    station_id: station.id,
    station_title: station.title,
    evaluated_at: new Date().toISOString(),
    judge_engine: 'deterministic-rule-judge-v1 (standalone preview)',
    formative_only_notice:
      'Saída formativa para revisão de fluxo; não substitui avaliador humano.',
    score_percent: scorePct,
    items_covered: coveredCount,
    items_total: totalCount,
    red_flags_covered: rfCovered,
    red_flags_total: rfItems.length,
    checklist: items
  };

  state.evaluations[stationId] = payload;
  state.history.unshift({
    ts: payload.evaluated_at,
    stationId: station.id,
    stationTitle: station.title,
    scorePct,
    coveredCount,
    totalCount,
    rfCovered,
    rfTotal: rfItems.length
  });
  saveState();
  renderAll();
}

function renderStation() {
  const station = STATIONS[activeStationId];
  document.getElementById('activeStationTag').textContent = station.tag;
  document.getElementById('activeStationTitle').textContent = station.title;
  document.getElementById('scenarioBox').textContent = station.scenario;

  const scriptBox = document.getElementById('hiddenScriptContent');
  scriptBox.innerHTML =
    '<ul style="margin:0;padding-left:18px;">' +
    station.hiddenScript.map((line) => `<li>${line}</li>`).join('') +
    '</ul>';

  // Chat log
  const chatLog = document.getElementById('chatLog');
  const msgs = state.chats[activeStationId] || [];
  chatLog.innerHTML = msgs
    .map((m) => {
      const cls = m.role === 'user' ? 'msg-user' : 'msg-patient';
      const roleLabel = m.role === 'user' ? 'Candidato (Você)' : station.patientName;
      return `<div class="msg ${cls}"><span class="msg-role">${roleLabel}</span>${escapeHtml(m.text)}</div>`;
    })
    .join('');
  chatLog.scrollTop = chatLog.scrollHeight;

  // Quick chips
  const chipsEl = document.getElementById('quickChips');
  chipsEl.innerHTML = '';
  station.quickPrompts.forEach((prompt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = prompt;
    btn.addEventListener('click', () => sendUserMessage(prompt));
    chipsEl.appendChild(btn);
  });

  // Active card highlight & score pills
  document.querySelectorAll('.station-card').forEach((card) => {
    const id = card.dataset.station;
    card.classList.toggle('active', id === activeStationId);
    const ev = state.evaluations[id];
    const pill = document.getElementById(`pill-score-${id}`);
    if (pill) {
      pill.textContent = ev ? `${ev.score_percent}%` : 'Não avaliada';
      pill.style.color = ev ? 'var(--accent-ink)' : 'var(--ink-soft)';
    }
  });

  renderEvaluation();
}

function renderEvaluation() {
  const ev = state.evaluations[activeStationId];
  const emptyEl = document.getElementById('evalEmpty');
  const resEl = document.getElementById('evalResults');

  if (!ev) {
    emptyEl.hidden = false;
    resEl.hidden = true;
    return;
  }

  emptyEl.hidden = true;
  resEl.hidden = false;

  document.getElementById('evalScoreValue').textContent = `${ev.score_percent}%`;
  document.getElementById('evalItemsCount').textContent = `${ev.items_covered}/${ev.items_total}`;
  document.getElementById('evalRedFlags').textContent = `${ev.red_flags_covered}/${ev.red_flags_total}`;

  const listEl = document.getElementById('checklistItems');
  listEl.innerHTML = ev.checklist
    .map((item) => {
      const pass = item.status === 'covered';
      const rfTag = item.red_flag ? ' <span class="badge" style="background:#ffe4e6;color:#be123c;">Red Flag</span>' : '';
      const evidence = pass
        ? `Evidência: "${escapeHtml(item.evidence_excerpt)}"`
        : 'Não identificado no diálogo/manobras desta tentativa.';
      return `
        <li class="check-item ${pass ? 'pass' : 'miss'}">
          <div class="check-item-head">
            <span>${escapeHtml(item.label)}${rfTag}</span>
            <span class="mono-inline">${pass ? 'OK' : 'PENDENTE'}</span>
          </div>
          <div class="check-evidence">${evidence}</div>
        </li>
      `;
    })
    .join('');

  document.getElementById('jsonOutput').textContent = JSON.stringify(ev, null, 2);

  document.getElementById('evalChecklistView').hidden = activeEvalView !== 'checklist';
  document.getElementById('evalJsonView').hidden = activeEvalView !== 'json';
}

function renderDashboard() {
  const evals = Object.values(state.evaluations);
  document.getElementById('kpiCompleted').textContent = `${evals.length} / 3`;

  if (evals.length === 0) {
    document.getElementById('kpiAverage').textContent = '—';
    document.getElementById('kpiRedFlags').textContent = '—';
  } else {
    const avg = Math.round(evals.reduce((acc, e) => acc + e.score_percent, 0) / evals.length);
    const rfCov = evals.reduce((acc, e) => acc + e.red_flags_covered, 0);
    const rfTot = evals.reduce((acc, e) => acc + e.red_flags_total, 0);
    document.getElementById('kpiAverage').textContent = `${avg}%`;
    document.getElementById('kpiRedFlags').textContent = `${rfCov}/${rfTot}`;
  }

  const tbody = document.getElementById('historyTableBody');
  if (state.history.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="empty-cell">Nenhuma avaliação registrada ainda. Conclua uma estação e clique em "Avaliar estação".</td></tr>';
    return;
  }

  tbody.innerHTML = state.history
    .map((h) => {
      const time = new Date(h.ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      const statusBadge =
        h.scorePct >= 80
          ? '<span class="badge badge-teal">Adequado</span>'
          : '<span class="badge badge-neutral">Revisar</span>';
      return `
        <tr>
          <td class="mono-inline">${time}</td>
          <td><strong>${escapeHtml(h.stationTitle)}</strong></td>
          <td class="mono-inline">${h.scorePct}%</td>
          <td class="mono-inline">${h.coveredCount}/${h.totalCount}</td>
          <td class="mono-inline">${h.rfCovered}/${h.rfTotal}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    })
    .join('');
}

function renderAll() {
  renderStation();
  renderDashboard();
}

function sendUserMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  const station = STATIONS[activeStationId];
  state.chats[activeStationId].push({
    role: 'user',
    text: clean,
    ts: new Date().toISOString()
  });
  const reply = getPatientReply(station, clean);
  state.chats[activeStationId].push({
    role: 'patient',
    text: reply,
    ts: new Date().toISOString()
  });
  saveState();
  renderStation();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Event Listeners
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${target}`);
    });
  });
});

document.querySelectorAll('.station-card').forEach((card) => {
  card.addEventListener('click', () => {
    activeStationId = card.dataset.station;
    document.getElementById('hiddenScriptBox').hidden = true;
    document.getElementById('btnToggleScript').textContent = 'Ver roteiro oculto';
    renderStation();
  });
});

document.querySelectorAll('.subtab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeEvalView = btn.dataset.evalview;
    document.querySelectorAll('.subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderEvaluation();
  });
});

document.getElementById('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chatInput');
  sendUserMessage(input.value);
  input.value = '';
});

document.getElementById('btnEvaluate').addEventListener('click', () => {
  evaluateStation(activeStationId);
});

document.getElementById('btnToggleScript').addEventListener('click', () => {
  const box = document.getElementById('hiddenScriptBox');
  box.hidden = !box.hidden;
  document.getElementById('btnToggleScript').textContent = box.hidden
    ? 'Ver roteiro oculto'
    : 'Ocultar roteiro';
});

document.getElementById('btnCopyJson').addEventListener('click', async () => {
  const text = document.getElementById('jsonOutput').textContent;
  try {
    await navigator.clipboard.writeText(text);
    const btn = document.getElementById('btnCopyJson');
    btn.textContent = 'Copiado';
    setTimeout(() => {
      btn.textContent = 'Copiar JSON';
    }, 1500);
  } catch {
    // Fallback ignored
  }
});

document.getElementById('btnExportSession').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'osce-v1-sessao.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btnResetAll').addEventListener('click', () => {
  state = createDefaultState();
  saveState();
  renderAll();
});

renderAll();
