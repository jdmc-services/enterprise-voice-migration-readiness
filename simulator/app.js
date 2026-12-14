'use strict';
const el = id => document.getElementById(id);
const warning = 'SYNTHETIC EDUCATIONAL SIMULATION — No real customer information, migration activity or production authorization.';
const actions = ['Proceed', 'Proceed with conditions', 'Reduce scope', 'Defer', 'Escalate'];
const states = ['Verified', 'Incomplete', 'Failed', 'Expired', 'Unknown', 'Not applicable'];
const log = [], register = [], critical = [];
let cases, gates, checks, waves, selected, step = 0, score = 0;
let question, blocked, round, needsReview;
const sequence = [0,1,'evidence','initial','revised',2,3,4,5];

function add(parent, tag, text) {
  const item = document.createElement(tag);
  item.textContent = text;
  parent.append(item);
  return item;
}
async function read(path) {
  const r = await fetch(path);
  if (!r.ok) throw Error('Resource missing');
  return r.text();
}
async function load() {
  const bundle = await Promise.all(['decision-scenarios','readiness-gates','knowledge-checks']
    .map(name => read('data/' + name + '.json').then(JSON.parse)));
  [cases,gates,checks] = bundle;
  // The repository wave file uses unquoted fields and integer counts.
  waves = (await read('../data/waves.csv')).trim().split(/\r?\n/).slice(1).map(line => line.split(','));
  if (waves.length !== 5 || waves.some((w,i) => w[0] !== 'W'+(i+1) ||
      Number(w[3]) !== [100,1900,4000,6000,8000][i] || w[5] !== 'PLANNED_SYNTHETIC') ||
      gates.length !== 10 || checks.length !== 6 || cases.length !== 4) throw Error('Case mismatch');
  cases.forEach((c,i) => {
    if (!waves.some(w => w[0] === c.wave) || c.rounds.length !== 2) throw Error('Invalid scope');
    for (const [,exceptions,action] of c.rounds) {
      if (!actions.includes(action) || Object.entries(exceptions).some(([index,state]) =>
          !gates[index] || !states.slice(1,5).includes(state)) ||
          (Object.keys(exceptions).length && actions.indexOf(action)<2)) throw Error('Invalid decision');
    }
    el('case').add(new Option(c.wave + ' · ' + c.name,String(i)));
  });
  el('status').textContent = 'Planning baseline · 20 sites · 20,000 IDs · 0 activated · 0 approved orders. Each exercise is a separate fictional development.';
  el('start').hidden = false;
}

function architecture(panel) {
  const img = add(panel,'img','');
  img.src = 'assets/enterprise-voice-architecture.svg';
  img.alt = 'Office, queue and special services depend on the enterprise network, voice platform, session border, carrier routes and external service monitoring.';
  for (const [label,description] of [
    ['Users and access','Office devices, queues and special services have different call flows. Service owners verify continuity and identity needs.'],
    ['Network and platform','Engineering reviews WAN availability, voice quality, unified communications and identity access. A session border controller mediates signaling between voice networks.'],
    ['Providers and acceptance','Legacy and target carriers coordinate service transfer. Engineering verifies approved routes and monitoring. The service desk confirms support coverage.']
  ]) add(add(panel,'details',''),'summary',label).parentNode.append(description);
}

function dashboard(panel, index) {
  round = selected.rounds[index];
  add(panel,'p',round[0]);
  const statuses = gates.map((_,i) => round[1][i] || 'Verified');
  const count = statuses.filter(s => s === 'Verified').length;
  blocked = count !== gates.length;
  add(panel,'strong',count + '/10 verified · ' + count*10 + '% · ' +
    (blocked ? 'Hold — mandatory evidence open' : 'Evidence complete — review decision scope'));
  const list = add(panel,'ul','');
  gates.forEach((gate,i) => {
    const row = add(list,'li',gate);
    add(row,'strong',statuses[i]);
    if (statuses[i] === 'Verified') row.className = 'ok';
  });
  if (sequence[step] === 'evidence') {
    const i = statuses.findIndex(s => s !== 'Verified');
    question = ['Evidence','Classify the first unresolved requirement: ' + gates[i],states,states.indexOf(statuses[i]),20,
      'The record says ' + statuses[i] + '. All ten requirements apply here. Exclusions require documented justification.',false];
  } else {
    statuses.forEach((s,i) => register.push([index+1,gates[i],s]));
    question = [index ? 'Revised recommendation' : 'Initial recommendation',
      'What is the best recommendation for this scope?',actions,actions.indexOf(round[2]),index ? 8 : 7,round[3],false];
  }
}

function render() {
  const key = sequence[step], panel = el('panel');
  panel.replaceChildren();
  el('choices').replaceChildren();
  el('status').textContent = selected.name + ' · ' + selected.wave + ' · Decision ' + (step+1) + ' of ' + sequence.length;
  if (key === 0) architecture(panel);
  if (key === 1) {
    add(panel,'p','20 sites × 1,000 IDs each. Each site has 800 standard, 100 contact-center, 50 emergency-associated and 50 special-purpose IDs. The pilot covers only standard IDs at SITE-01.');
    const list = add(panel,'ul','');
    for (const [wave,first,last,count,weeks] of waves)
      add(list,'li',wave + ' · ' + first + ' to ' + last + ' · ' + count + ' IDs · Week ' + weeks);
  }
  if (typeof key === 'number') question = checks[key];
  else dashboard(panel,Number(key === 'revised'));
  el('heading').textContent = question[0];
  add(el('choices'),'legend',question[1]);
  question[2].forEach((choice,i) => {
    const label = add(el('choices'),'label','');
    const radio = add(label,'input','');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.required = true;
    radio.value = String(i);
    label.append(choice);
  });
  el('form').hidden = false;
  el('next').hidden = el('response').hidden = true;
  el('heading').focus();
}

el('begin').onclick = () => {
  selected = cases[el('case').value];
  el('start').hidden = true;
  el('desk').hidden = false;
  render();
};

el('form').onsubmit = event => {
  event.preventDefault();
  if (el('form').hidden) return;
  const choice = Number(new FormData(el('form')).get('answer'));
  const [title,prompt,options,correct,weight,why,mandatory] = question;
  const key = sequence[step];
  const decision = key === 'initial' || key === 'revised';
  const unsafe = decision && blocked && choice < 2;
  const passed = choice === correct && !unsafe;
  const earned = passed ? weight : 0;
  score += earned;
  needsReview = !passed && (mandatory || unsafe);
  if (needsReview) critical.push(title);
  const feedback = (passed ? 'Correct. ' : 'Recommended: ' + options[correct] + '. ') + why;
  const result = earned + '/' + weight + ' · ' + feedback;
  log.push(title + ' — ' + prompt + '\nSelected: ' + options[choice] + '\n' + result);
  el('response').textContent = (needsReview ? 'Critical finding. ' : '') + result;
  el('form').hidden = true;
  el('response').hidden = false;
  el('next').hidden = false;
  el('next').textContent = needsReview ? 'Review required action' :
    step === sequence.length-1 ? 'View decision report' : 'Continue';
  el('response').focus();
};

el('next').onclick = () => {
  if (needsReview) {
    needsReview = false;
    el('response').textContent = 'Hold progression until the accountable owner reviews this finding. ' +
      question[5] + ' Continue as an observer. Replay the exercise to clear the finding.';
    el('next').textContent = 'Continue as observer';
    el('response').focus();
    return;
  }
  if (++step < sequence.length) render();
  else finish();
};

function download(name, content, type) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content],{type}));
  link.download = 'synthetic-voice-' + name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),30000);
}

function finish() {
  const level = critical.length ? 'Remediation required' : score >= 90 ? 'Advanced readiness reasoning' :
    score >= 80 ? 'Proficient' : score >= 70 ? 'Developing' : 'Additional practice recommended';
  const summary = score + '/100 · ' + level;
  const record = [warning, 'Example Enterprise · ' + selected.wave + ' · ' + selected.name,
    summary, 'Critical findings: ' + (critical.join(', ') || 'None'),
    'Executive summary · ' + selected.rounds[1][0],
    'Recommended disposition: ' + selected.rounds[1][2] + '. ' + selected.rounds[1][3],
    'Customer owner reviews before the next window. Sponsor decides residual business risk.',
    'Evidence history', ...selected.rounds.map(([event,map],i) => 'Round ' + (i+1) + ': ' + event + '\n' +
      gates.map((g,n) => g + ' — ' + (map[n] || 'Verified')).join('\n')),
    'Decisions and feedback', ...log, 'Next practice: review missed items and repeat with a different wave.'].join('\n\n');
  const csv = [['Notice','Exercise','Wave','Round','Requirement','Status'],
    ...register.map(row => [warning,selected.name,selected.wave,...row])]
    .map(row => row.map(value => '"' + String(value).replaceAll('"','""') + '"').join(',')).join('\r\n');
  el('desk').hidden = true;
  el('result').hidden = false;
  el('score').textContent = summary;
  el('memo').textContent = record;
  el('text').onclick = () => download('decision.txt',record,'text/plain');
  el('csv').onclick = () => download('register.csv',csv,'text/csv');
  el('print').onclick = () => window.print();
  el('score').focus();
}
load().catch(() => { el('status').textContent = 'Case unavailable. Verify the supplied files and HTTP connection, then refresh.'; });
