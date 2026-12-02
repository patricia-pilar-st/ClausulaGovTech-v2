/* =========================================================
   CláusulaGovTech
   Motor principal da aplicação
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------------------------------
     ELEMENTOS DA INTERFACE
     ------------------------------------------------------- */

  const screens = {
    home: document.getElementById("home-screen"),
    methodology: document.getElementById("methodology-screen"),
    analysis: document.getElementById("analysis-screen"),
    results: document.getElementById("results-screen"),
    matrix: document.getElementById("matrix-screen"),
    scenarios: document.getElementById("scenarios-screen")
  };

  const startButton = document.getElementById("start-analysis");
  const methodologyButton = document.getElementById("open-methodology");
  const brandHome = document.getElementById("brand-home");

  const questionContainer = document.getElementById("question-container");
  const previousButton = document.getElementById("previous-question");
  const nextButton = document.getElementById("next-question");

  const progressLabel = document.getElementById("progress-label");
  const progressBar = document.getElementById("progress-bar");

  const resultsContainer = document.getElementById("results-container");
const analysisSummary =
  document.getElementById("analysis-summary");

  const newAnalysisButton = document.getElementById("new-analysis");
  const editAnswersButton = document.getElementById("edit-answers");
  const printResultsButton = document.getElementById("print-results");

  const traceModal = document.getElementById("trace-modal");
  const traceContent = document.getElementById("trace-content");
  const openTraceButton = document.getElementById("open-trace");


  /* -------------------------------------------------------
     ESTADO DA APLICAÇÃO
     ------------------------------------------------------- */

  let answers = {};
  let visibleQuestions = [];
  let currentQuestionIndex = 0;
  let activatedRequirements = [];
  const engine = window.CGT_ENGINE.create(window.QUESTIONS, window.REQUIREMENTS);
  let evaluation = null;
  let reviews = {};
  let scenarioName = "";
  let modalReturnFocus = null;


  /* -------------------------------------------------------
     NAVEGAÇÃO ENTRE TELAS
     ------------------------------------------------------- */

  function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
      screen.classList.remove("active");
    });

    screens[screenName].classList.add("active");
    document.querySelectorAll("[data-screen]").forEach(b => b.setAttribute("aria-current", b.dataset.screen === screenName ? "page" : "false"));
    const heading = screens[screenName].querySelector("h1, h2");
    if(heading) { heading.tabIndex=-1; heading.focus({preventScroll:true}); }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


  function goHome() {
    showScreen("home");
  }


  brandHome.addEventListener("click", event => {
    event.preventDefault();
    goHome();
  });


  document.querySelectorAll("[data-back='home']").forEach(button => {
    button.addEventListener("click", goHome);
  });


  methodologyButton.addEventListener("click", () => {
    showScreen("methodology");
  });


  /* -------------------------------------------------------
     NOVA ANÁLISE
     ------------------------------------------------------- */

  function startNewAnalysis() {

    answers = {};
    currentQuestionIndex = 0;
    activatedRequirements = [];
    evaluation = null; reviews = {}; scenarioName = "";

    updateVisibleQuestions();

    showScreen("analysis");
    renderCurrentQuestion();
  }


  startButton.addEventListener("click", startNewAnalysis);
  newAnalysisButton.addEventListener("click", startNewAnalysis);


  /* -------------------------------------------------------
     CONDIÇÕES DAS PERGUNTAS
     ------------------------------------------------------- */

  function questionShouldAppear(question) { return engine.visible(question, answers); }

  function updateVisibleQuestions() {

    visibleQuestions = window.QUESTIONS.filter(
      questionShouldAppear
    );

    if (currentQuestionIndex >= visibleQuestions.length) {
      currentQuestionIndex =
        Math.max(0, visibleQuestions.length - 1);
    }
  }


  /* -------------------------------------------------------
     RENDERIZAÇÃO DAS PERGUNTAS
     ------------------------------------------------------- */

  function renderCurrentQuestion() {

    updateVisibleQuestions();

    const question =
      visibleQuestions[currentQuestionIndex];

    if (!question) {
      showResults();
      return;
    }

    questionContainer.innerHTML = "";


    const moduleLabel =
      document.createElement("p");

    moduleLabel.className = "eyebrow";
    moduleLabel.textContent =
      question.module;


    const title =
      document.createElement("h2");

    title.textContent =
      question.title;
    title.id="current-question-title"; title.tabIndex=-1;


    const description =
      document.createElement("p");

    description.className =
      "question-description";

    description.textContent =
      question.description;


    const options =
      document.createElement("div");

    options.className =
      "question-options";
    options.setAttribute("role", question.type === "multiple" ? "group" : "radiogroup");
    options.setAttribute("aria-labelledby", "current-question-title");


    question.options.forEach(option => {

      const label =
        document.createElement("label");

      label.className =
        "option-card";

      if (
        (Array.isArray(answers[question.id]) ? answers[question.id].includes(option.value) : answers[question.id] === option.value)
      ) {
        label.classList.add("selected");
      }


      const input =
        document.createElement("input");

      input.type = question.type === "multiple" ? "checkbox" : "radio";
      input.name = question.id;
      input.value = option.value;

      input.checked =
        (Array.isArray(answers[question.id]) ? answers[question.id].includes(option.value) : answers[question.id] === option.value);


      const content =
        document.createElement("div");

      content.className =
        "option-content";


      const strong =
        document.createElement("strong");

      strong.textContent =
        option.label;


      content.appendChild(strong);


      if (option.help) {

        const small =
          document.createElement("small");

        small.textContent =
          option.help;

        content.appendChild(small);
      }


      label.appendChild(input);
      label.appendChild(content);


      input.addEventListener("change", () => {

        if(question.type === "multiple") {
          let selected = Array.isArray(answers[question.id]) ? [...answers[question.id]] : [];
          if(option.value === "unknown") selected = input.checked ? ["unknown"] : [];
          else { selected = selected.filter(v => v !== "unknown" && v !== option.value); if(input.checked) selected.push(option.value); }
          answers[question.id] = selected;
        } else answers[question.id] = option.value;
        options.querySelectorAll("input").forEach(el => {
          el.checked = Array.isArray(answers[question.id]) ? answers[question.id].includes(el.value) : answers[question.id] === el.value;
          el.closest("label").classList.toggle("selected",el.checked);
        });
        reviews = {}; // mudanças nas respostas invalidam anotações da análise anterior
        evaluation = null;
        removeAnswersThatBecameHidden();
        updateVisibleQuestions();
        updateProgress();
      });


      options.appendChild(label);

    });


    questionContainer.appendChild(moduleLabel);
    questionContainer.appendChild(title);
    questionContainer.appendChild(description);
    questionContainer.appendChild(options);


    previousButton.style.visibility =
      currentQuestionIndex === 0
        ? "hidden"
        : "visible";


    nextButton.textContent =
      currentQuestionIndex ===
      visibleQuestions.length - 1
        ? "Ver resultados"
        : "Continuar";


    updateProgress();
    title.focus({preventScroll:true});
  }


  /* -------------------------------------------------------
     LIMPEZA DE RESPOSTAS QUE DEIXARAM DE SER APLICÁVEIS
     ------------------------------------------------------- */

  function removeAnswersThatBecameHidden() { answers = engine.normalize(answers); }

  function updateProgress() {

    nextButton.textContent = currentQuestionIndex === visibleQuestions.length - 1 ? "Ver resultados" : "Continuar";
    const total =
      visibleQuestions.length || 1;

    const current =
      currentQuestionIndex + 1;

    progressLabel.textContent =
      `Etapa ${current} de ${total}`;

    const percentage =
      (current / total) * 100;

    progressBar.style.width =
      `${percentage}%`;
  }


  /* -------------------------------------------------------
     BOTÕES ANTERIOR / CONTINUAR
     ------------------------------------------------------- */

  previousButton.addEventListener("click", () => {

    if (currentQuestionIndex > 0) {

      currentQuestionIndex--;

      renderCurrentQuestion();
    }
  });


  nextButton.addEventListener("click", () => {

    const question =
      visibleQuestions[currentQuestionIndex];

    if (!answers[question.id] || (Array.isArray(answers[question.id]) && !answers[question.id].length)) {

      showTemporaryMessage(
        "Selecione uma opção antes de continuar."
      );

      return;
    }


    updateVisibleQuestions();


    if (
      currentQuestionIndex <
      visibleQuestions.length - 1
    ) {

      currentQuestionIndex++;

      renderCurrentQuestion();

    } else {

      showResults();
    }
  });


  /* -------------------------------------------------------
     MENSAGEM DE VALIDAÇÃO
     ------------------------------------------------------- */

  function showTemporaryMessage(message) {

    let existing =
      document.querySelector(".validation-message");

    if (existing) {
      existing.remove();
    }


    const warning =
      document.createElement("div");

    warning.className =
      "validation-message";
    warning.setAttribute("role","alert");

    warning.textContent =
      message;

    warning.style.marginTop = "18px";
    warning.style.padding = "12px 14px";
    warning.style.borderRadius = "8px";
    warning.style.background = "#faf0f3";
    warning.style.color = "#6f1734";
    warning.style.fontWeight = "600";
    warning.style.fontSize = "14px";


    questionContainer.appendChild(warning);


    setTimeout(() => {
      warning.remove();
    }, 2600);
  }


  /* -------------------------------------------------------
     MOTOR DETERMINÍSTICO
     ------------------------------------------------------- */

  function evaluateRequirements() {
    evaluation = engine.evaluate(answers);
    answers = evaluation.answers;
    activatedRequirements = window.REQUIREMENTS.filter(r => evaluation.active.includes(r.id));
    return activatedRequirements;
  }
  function getPendingQuestions() {
    return window.QUESTIONS.filter(q => evaluation?.pendingQuestions.includes(q.id));
  }

  function showResults() {

  evaluateRequirements();

  renderAnalysisSummary();
  renderResults();

  showScreen("results");
}

function renderAnalysisSummary() {

  const pendingQuestions =
    getPendingQuestions();


  const answeredQuestions =
    window.QUESTIONS.filter(question => {

      return (
        questionShouldAppear(question) &&
        answers[question.id] !== undefined
      );

    });


  analysisSummary.innerHTML = "";


  const header =
    document.createElement("div");

  header.className =
    "summary-header";


  header.innerHTML = `
    <div>
      <p class="eyebrow">Resumo da análise</p>
      <h2>Características consideradas</h2>
      <p>
        Síntese das informações utilizadas para produzir
        os resultados desta análise.
      </p>
    </div>

    <span class="summary-version">
      Matriz v${escapeHTML(window.CGT_DATABASE.version)}
    </span>
  `;


  const stats =
    document.createElement("div");

  stats.className =
    "summary-stats";


  stats.innerHTML = `
    <div class="summary-stat">
      <strong>
        ${answeredQuestions.length}
      </strong>
      <span>
        respostas consideradas
      </span>
    </div>

    <div class="summary-stat">
      <strong>
        ${activatedRequirements.length}
      </strong>
      <span>
        indicações acionadas
      </span>
    </div>

    <div class="summary-stat">
      <strong>
        ${pendingQuestions.length}
      </strong>
      <span>
        questões pendentes
      </span>
    </div>
  `;


  const answerList =
    document.createElement("div");

  answerList.className =
    "summary-answers";


  answeredQuestions.forEach(question => {

    const selectedOption =
      question.options.find(
        option =>
          option.value === answers[question.id]
      );


    const row =
      document.createElement("div");

    row.className =
      "summary-answer";


    row.innerHTML = `
      <span class="summary-answer-question">
        ${escapeHTML(question.title)}
      </span>

      <span class="summary-answer-value">
        ${escapeHTML(
          engine.label(question.id, answers[question.id])
        )}
      </span>
    `;


    answerList.appendChild(row);

  });


  const scopeStatus=document.createElement("p");
  scopeStatus.className="analysis-status";
  scopeStatus.textContent=(scenarioName ? "Cenário fictício: "+scenarioName+". " : "") + statusText(evaluation.status) + " · Base 02/12/2026 · Sem conclusão de legalidade.";
  analysisSummary.appendChild(scopeStatus);
  analysisSummary.appendChild(header);
  analysisSummary.appendChild(stats);
  analysisSummary.appendChild(answerList);
}

  function statusText(status) {
    return ({triagem:'Triagem de matérias',fora_escopo:'Fora do recorte institucional',escopo_pendente:'Escopo ainda não confirmado',revisao_especifica:'Contexto exige revisão específica'})[status];
  }
  function sourceLinks(r) {
    return r.sourceIds.map(id=>{const s=window.CGT_SOURCES[id];return `<a class="source-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.title)} ↗</a>`;}).join('<br>');
  }
  function sourceLimitations(r) {
    return r.sourceIds.map(id=>window.CGT_SOURCES[id]).filter(s=>s.limitation).map(s=>`<p><strong>Limitação da fonte:</strong> ${escapeHTML(s.limitation)}</p>`).join('');
  }
  function renderResults() {
    resultsContainer.innerHTML='';
    const info=document.createElement('article'); info.className='result-card';
    if(evaluation.status!=='triagem') {
      info.innerHTML=`<p class="eyebrow">Limite da triagem</p><h3>${statusText(evaluation.status)}</h3><p>${evaluation.status==='fora_escopo'?'O caso informado está fora do SISP federal.':evaluation.status==='escopo_pendente'?'Confirme o vínculo com o SISP e o regime jurídico antes da triagem.':'Contratos existentes, processos anteriores e outros regimes dependem de regras de transição e exame próprio.'}</p><p>Nenhum requisito é apresentado como incidente. Isso não significa ausência de obrigações aplicáveis.</p><p>Consulte a matriz para conhecer o âmbito e as ressalvas de cada fonte.</p>`;
      resultsContainer.append(info);return;
    }
    if(evaluation.warnings.length) {
      info.innerHTML='<h3>Pontos de atenção</h3><ul>'+evaluation.warnings.map(w=>'<li>'+escapeHTML(w)+'</li>').join('')+'</ul>';
      resultsContainer.append(info);
    }
    if(evaluation.pendingQuestions.length || evaluation.pending.length) {
      const box=document.createElement('section');box.className='result-card pending-card';
      box.innerHTML=`<h3>Informações insuficientes</h3><p>${evaluation.pending.length} indicações têm condição ainda indeterminada. “Não sei” não equivale a “Não”.</p><ul>${getPendingQuestions().map(q=>'<li>'+escapeHTML(q.title)+'</li>').join('')}</ul><details><summary>Ver indicações pendentes (${evaluation.pending.length})</summary><ul>${window.REQUIREMENTS.filter(r=>evaluation.pending.includes(r.id)).map(r=>`<li><strong>${r.id}</strong> — ${escapeHTML(r.title)}</li>`).join('')}</ul></details>`;
      resultsContainer.append(box);
    }
    activatedRequirements.forEach(r=>{
      const card=document.createElement('article');card.className='result-card';card.dataset.requirement=r.id;
      card.innerHTML=`<div class="result-card-header"><div><p class="eyebrow">${escapeHTML(r.module)} · ${r.id}</p><h3>${escapeHTML(r.title)}</h3></div><span class="requirement-type" data-nature="${escapeHTML(r.nature)}">${escapeHTML(r.nature)}</span></div>
      <p>${escapeHTML(r.summary)}</p><div class="result-source"><strong>Dispositivo:</strong> ${escapeHTML(r.provision)}<br><strong>Materialização:</strong> ${escapeHTML(r.materialization)}<br><strong>Condição e alcance:</strong> ${escapeHTML(r.conditionNote)}</div>
      <details class="requirement-details"><summary>Fundamento, fontes e revisão humana</summary><p><strong>Fundamento:</strong> ${escapeHTML(r.explanation)}</p><p><strong>Regra:</strong> ${escapeHTML(engine.describe(r.rule))}</p><p><strong>Revisão humana:</strong> ${escapeHTML(r.humanReview)}</p><p><strong>Evidência sugerida:</strong> ${escapeHTML(r.evidence)}</p><p><strong>Âmbito:</strong> ${escapeHTML(r.scope)}</p><p><strong>Vigência/versão:</strong> ${escapeHTML(r.validity)}</p>${sourceLimitations(r)}${sourceLinks(r)}</details>
      <details class="review-box"><summary>Anotar revisão deste ponto</summary><p>Registro local de apoio. Não atesta conformidade. Mudanças nas respostas apagam as anotações; exporte antes de revisar. Não inclua nomes, credenciais ou dados sigilosos.</p><label for="review-${r.id}">Justificativa, instrumento e função responsável</label><textarea id="review-${r.id}" maxlength="3000" rows="3" placeholder="Registre a análise humana e a evidência a conferir."></textarea><p class="review-print" data-review="${r.id}"></p></details>`;
      const area=card.querySelector('textarea');area.value=reviews[r.id]?.note||'';
      area.addEventListener('input',()=>{reviews[r.id]={note:area.value};card.querySelector('.review-print').textContent=area.value;});
      resultsContainer.append(card);
    });
  }
  function traceTree(t) {
    if(t.condicoes) return `<li><strong>${t.operador}</strong> — ${stateLabel(t.estado)}<ul>${t.condicoes.map(traceTree).join('')}</ul></li>`;
    return `<li>${escapeHTML(t.pergunta)} <strong>${escapeHTML(t.resposta)}</strong> → ${stateLabel(t.estado)}</li>`;
  }
  function stateLabel(s) {return ({acionado:'Condição satisfeita',pendente:'Indeterminada',nao_acionado:'Não acionada pelas respostas'})[s];}
  function renderTrace() {
    traceContent.innerHTML=`<p>${statusText(evaluation.status)} · Matriz ${window.CGT_DATABASE.version} · Base 02/12/2026</p><p>“Não acionada” descreve a regra desta matriz; não é declaração de inaplicabilidade jurídica. Os operadores E/OU permanecem explícitos.</p>`;
    evaluation.rows.forEach(row=>{
      const r=window.REQUIREMENTS.find(r=>r.id===row.id);
      const el=document.createElement('details');el.className='trace-item';
      el.innerHTML=`<summary>${r.id} — ${escapeHTML(r.title)} — ${stateLabel(row.state)}</summary><p>${escapeHTML(r.provision)}</p><ul class="trace-tree">${traceTree(row.trace)}</ul>${sourceLinks(r)}`;
      traceContent.append(el);
    });
  }


  /* -------------------------------------------------------
     MODAL DO RASTRO
     ------------------------------------------------------- */

  openTraceButton.addEventListener("click", () => {

    renderTrace();
    modalReturnFocus=document.activeElement;
    document.querySelector("main").inert=true;
    document.querySelector("header").inert=true;
    document.querySelector("footer").inert=true;

    traceModal.classList.add("open");
    traceModal.setAttribute(
      "aria-hidden",
      "false"
    );
    traceModal.querySelector(".modal-close").focus();
  });


  function closeTrace() {
    traceModal.classList.remove("open"); traceModal.setAttribute("aria-hidden","true");
    ["main","header","footer"].forEach(x => document.querySelector(x).inert=false);
    modalReturnFocus?.focus();
  }
  document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click",closeTrace));
  document.addEventListener("keydown",event => {
    if(!traceModal.classList.contains("open")) return;
    if(event.key==="Escape") closeTrace();
    if(event.key==="Tab") {
      const nodes=[...traceModal.querySelectorAll('button, a[href], input, textarea, select, summary')].filter(e=>e.offsetParent!==null);
      const first=nodes[0],last=nodes[nodes.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });

  /* -------------------------------------------------------
     REVISAR RESPOSTAS
     ------------------------------------------------------- */

  editAnswersButton.addEventListener("click", () => {

    updateVisibleQuestions();

    currentQuestionIndex = 0;

    showScreen("analysis");

    renderCurrentQuestion();
  });


  /* -------------------------------------------------------
     IMPRESSÃO / PDF
     ------------------------------------------------------- */

  let printDetails = [];
  window.addEventListener("beforeprint", () => {
    printDetails = [...document.querySelectorAll(".screen.active details")].map(el => [el, el.open]);
    printDetails.forEach(([el]) => { el.open = true; });
    document.querySelectorAll(".review-print").forEach(el => { el.textContent = reviews[el.dataset.review]?.note || "Sem anotação."; });
  });
  window.addEventListener("afterprint", () => {
    printDetails.forEach(([el, open]) => { el.open = open; });
    printDetails = [];
  });
  printResultsButton.addEventListener("click", () => {

    document.querySelectorAll(".review-print").forEach(el => el.textContent = reviews[el.dataset.review]?.note || "Sem anotação.");
    window.print();
  });


  /* -------------------------------------------------------
     SEGURANÇA BÁSICA DE TEXTO
     ------------------------------------------------------- */

  function escapeHTML(value) {

    if (
      value === null ||
      value === undefined
    ) {
      return "";
    }


    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function download(name,content,type='text/plain;charset=utf-8') {
    const url=URL.createObjectURL(new Blob([content],{type}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function csvCell(v) {
    let text=String(v??'');if(/^[=+@\-]/.test(text))text="'"+text;
    return '"'+text.replaceAll('"','""')+'"';
  }
  function exportMatrix() {
    const keys=['id','title','nature','provision','scope','validity','conditionNote','materialization','summary','humanReview'];
    const header=['ID','Tema','Natureza','Dispositivo','Âmbito','Vigência / versão','Condição e ressalvas','Materialização','Requisito','Revisão humana','Regra determinística','Fontes oficiais','Referência documental','Limitações'];
    const rows=window.REQUIREMENTS.map(r=>[...keys.map(k=>r[k]),engine.describe(r.rule),r.sourceIds.map(id=>window.CGT_SOURCES[id].url).join(' | '),r.sourceIds.map(id=>window.CGT_SOURCES[id].verification).join(' | '),r.sourceIds.map(id=>window.CGT_SOURCES[id].limitation).filter(Boolean).join(' | ')]);
    download('Matriz_Requisitos_ClausulaGovTech.csv','\ufeff'+[header,...rows].map(row=>row.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');
  }
  function renderMatrix() {
    const term=document.getElementById('matrix-search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const nature=document.getElementById('matrix-nature').value;
    const rows=window.REQUIREMENTS.filter(r=>(!nature||r.nature===nature)&&JSON.stringify(r).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(term));
    document.getElementById('matrix-count').textContent=`${rows.length} de ${window.REQUIREMENTS.length} indicações na matriz`;
    document.getElementById('matrix-body').innerHTML=rows.map(r=>`<tr><th scope="row">${r.id}<br>${escapeHTML(r.title)}</th><td>${escapeHTML(r.nature)}</td><td>${escapeHTML(r.provision)}<br>${sourceLinks(r)}</td><td>${escapeHTML(r.conditionNote)}<details><summary>Condição completa</summary><p>${escapeHTML(engine.describe(r.rule))}</p><p>${escapeHTML(r.explanation)}</p><p><strong>Revisão:</strong> ${escapeHTML(r.humanReview)}</p></details></td><td>${escapeHTML(r.materialization)}</td></tr>`).join('');
  }
  document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen)));
  document.getElementById('matrix-search').addEventListener('input',renderMatrix);
  document.getElementById('matrix-nature').addEventListener('change',renderMatrix);
  document.getElementById('export-matrix').addEventListener('click',exportMatrix);
  document.getElementById('export-analysis').addEventListener('click',()=>{
    if(!evaluation)return;
    const payload={produto:'CláusulaGovTech',versao:window.CGT_DATABASE.version,dataBase:'2026-12-02',exportadoEm:new Date().toISOString(),cenarioFicticio:scenarioName||null,limite:window.CGT_DATABASE.disclaimer,avaliacao:evaluation,revisoes:reviews,requisitos:activatedRequirements,fontes:window.CGT_SOURCES};
    download('Analise_ClausulaGovTech.json',JSON.stringify(payload,null,2),'application/json;charset=utf-8');
  });
  document.getElementById('sources-list').innerHTML=Object.values(window.CGT_SOURCES).map(s=>`<details class="source-card"><summary>${escapeHTML(s.title)} · ${escapeHTML(s.nature)}</summary><p><strong>Âmbito:</strong> ${escapeHTML(s.scope)}</p><p><strong>Vigência/versão:</strong> ${escapeHTML(s.validity)}</p><p><strong>Referência documental:</strong> ${escapeHTML(s.verification)}</p>${s.limitation?'<p class="source-limitation"><strong>Limite:</strong> '+escapeHTML(s.limitation)+'</p>':''}<a class="source-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">Consultar fonte oficial ↗</a></details>`).join('');
  document.getElementById('scenarios-list').innerHTML=window.CGT_SCENARIOS.map(s=>`<article class="principle-card"><p class="eyebrow">Caso fictício · ${s.id}</p><h2>${escapeHTML(s.title)}</h2><p>${escapeHTML(s.description)}</p><p><strong>Observe:</strong> ${escapeHTML(s.expectation)}</p><button class="btn btn-secondary" data-scenario="${s.id}">Abrir cenário</button></article>`).join('');
  document.querySelectorAll('[data-scenario]').forEach(b=>b.addEventListener('click',()=>{
    const s=window.CGT_SCENARIOS.find(x=>x.id===b.dataset.scenario);
    answers={...s.answers};reviews={};scenarioName=s.title;currentQuestionIndex=0;showResults();
  }));
  renderMatrix();

});