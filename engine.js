/* Motor puro de três estados. Sem rede, IA, armazenamento ou relógio na avaliação. */
(function (root) {
  'use strict';
  const T = 'acionado', F = 'nao_acionado', U = 'pendente';
  function create(questions, requirements) {
    const byId = Object.fromEntries(questions.map(q => [q.id, q]));
    function condition(rule, answers, stack = []) {
      if (!rule) return T;
      if (rule.allOf || rule.anyOf) {
        const isAll = !!rule.allOf;
        const states = (rule.allOf || rule.anyOf).map(c => condition(c, answers, stack));
        if (!states.length) return U; // falha conservadora em regra malformada
        return isAll ? (states.includes(F) ? F : states.includes(U) ? U : T)
                     : (states.includes(T) ? T : states.includes(U) ? U : F);
      }
      const q = byId[rule.questionId];
      if (!q || stack.includes(q.id)) return U;
      if (q.showIf) {
        const parent = condition(q.showIf, answers, [...stack, q.id]);
        if (parent !== T) return parent;
      }
      const answer = answers[q.id];
      if (answer === undefined || answer === 'unknown' || (Array.isArray(answer) && (!answer.length || answer.includes('unknown')))) return U;
      const values = Array.isArray(answer) ? answer : [answer];
      const expected = rule.in || [rule.equals];
      if (values.some(v => expected.includes(v))) return T;
      // Outra modalidade de software não é convertida em ausência de incidência.
      if (q.id === 'software_model' && values.includes('other')) return U;
      return F;
    }
    function visible(q, answers) { return !q.showIf || condition(q.showIf, answers) === T; }
    function normalize(input) {
      const answers = {};
      for (const q of questions) {
        const v = input[q.id], allowed = new Set(q.options.map(o => o.value));
        if (q.type === 'multiple') {
          if (!Array.isArray(v)) continue;
          const selected = q.options.map(o => o.value).filter(x => v.includes(x));
          if (selected.length) answers[q.id] = selected.includes('unknown') ? ['unknown'] : selected;
        } else if (typeof v === 'string' && allowed.has(v)) answers[q.id] = v;
      }
      // Fixed point also handles a future schema whose children precede parents.
      let changed;
      do {
        changed = false;
        for (const q of questions) if (Object.hasOwn(answers,q.id) && !visible(q,answers)) {
          delete answers[q.id]; changed = true;
        }
      } while (changed);
      return answers;
    }
    function label(qid,value) {
      const q=byId[qid];
      return (Array.isArray(value)?value:[value]).map(v=>q?.options.find(o=>o.value===v)?.label || 'Não informado').join('; ');
    }
    function describe(rule) {
      if (rule.allOf || rule.anyOf) return '('+(rule.allOf||rule.anyOf).map(describe).join(rule.allOf?' E ':' OU ')+')';
      return `${byId[rule.questionId]?.title || rule.questionId} = ${label(rule.questionId,rule.in||rule.equals)}`;
    }
    function trace(rule,answers) {
      const state=condition(rule,answers);
      if (rule.allOf || rule.anyOf) return {operador:rule.allOf?'E':'OU',estado:state,condicoes:(rule.allOf||rule.anyOf).map(c=>trace(c,answers))};
      const q=byId[rule.questionId];
      return {perguntaId:q.id,pergunta:q.title,valor:answers[q.id]??null,resposta:label(q.id,answers[q.id]),esperado:rule.in||rule.equals,estado:state};
    }
    function evaluate(input) {
      const answers=normalize(input);
      let status='triagem';
      if(answers.sisp_scope==='no') status='fora_escopo';
      else if(answers.sisp_scope!=='yes') status='escopo_pendente';
      else if(['legacy','other'].includes(answers.process_context)) status='revisao_especifica';
      else if(answers.process_context!=='current') status='escopo_pendente';
      const rows=requirements.map(r=>({id:r.id,state:status==='triagem'?condition(r.rule,answers):(status==='escopo_pendente'?U:F),trace:trace(r.rule,answers)}));
      const pendingQuestions=questions.filter(q=>visible(q,answers)&&(answers[q.id]===undefined||answers[q.id]==='unknown'||(Array.isArray(answers[q.id])&&(answers[q.id].includes('unknown')||answers[q.id].includes('other'))))).map(q=>q.id);
      const warnings=[];
      if(answers.in94_mode==='simplified') warnings.push('Dispensa por valor sem adoção integral: o resultado inclui os arts. 6º e 24 da IN nº 94 e as normas gerais selecionadas. Os modelos específicos da SGD exigem exame próprio; sua ausência nos cartões não demonstra dispensa jurídica.');
      if(answers.standard_models==='no') warnings.push('Modelo alternativo: conferir justificativa e aprovação prévia da SGD. Os requisitos dos modelos padronizados não são transpostos automaticamente.');
      if(answers.lgpd_scope==='no') warnings.push('Tratamento informado como fora do âmbito da LGPD: confirmar a exclusão e o regime específico aplicável. Não se conclui ausência de deveres de proteção de dados.');
      if(answers.ai_solution==='yes'&&answers.human_oversight==='no') warnings.push('Foi informada ausência de supervisão humana substantiva. Examinar os controles propostos e os riscos antes de adotar a solução; esta sinalização não declara ilegalidade.');
      if(answers.software_model?.includes('custom_development')&&answers.software_dev_services==='no') warnings.push('Respostas em tensão: desenvolvimento sob demanda foi selecionado, mas os serviços de desenvolvimento foram negados. Revisar o objeto; regras dependentes da confirmação dos serviços permanecem sem ativação por essa resposta.');
      return {status,answers,rows,pendingQuestions,warnings,active:rows.filter(r=>r.state===T).map(r=>r.id),pending:rows.filter(r=>r.state===U).map(r=>r.id)};
    }
    return {condition,visible,normalize,evaluate,describe,trace,label,T,F,U};
  }
  root.CGT_ENGINE={create,T,F,U};
  if(typeof module!=='undefined'&&module.exports) module.exports=root.CGT_ENGINE;
})(typeof window!=='undefined'?window:globalThis);
