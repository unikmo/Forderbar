import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const terms=readFileSync(new URL('../agb/index.html',import.meta.url),'utf8');
test('homepage and draft terms agree on zero cost and full principal; preview stated',()=>{
 assert.match(page,/Große Konzerne\.<br>Viele leere Versprechen\.<br><em>Wir holen dein Geld zurück\.<\/em>/);
 assert.match(page,/100 % Auszahlung für dich, 0 € Kosten/);
 assert.match(page,/Fall kostenlos prüfen/); assert.match(page,/Noch im Aufbau/);
 assert.doesNotMatch(page,/10 % darüber|abzüglich unserer Erfolgsprovision|Keine Erfolgsprovision\.<\/h2>/);
 assert.match(terms,/0 €.*unabhängig von Höhe und Erfolg/);assert.match(terms,/100 % des eingezogenen Hauptforderungsbetrags/);assert.match(terms,/rechtliche Prüfung und Freigabe erforderlich/);
});
test('CTA routes to local synthetic questionnaire and shows zero cost outcome',()=>{
 const handlers={},active={},result={scrollIntoView(){}}; const val={category:'retail',amount:'200',evidence:'good',company:'known',priorDemand:'no'};
 const doc={getElementById(id){if(id==='claimResult')return result;return {value:val[id],addEventListener(name,fn){handlers[id]=fn},classList:{toggle(cls,v){active[id]=v}},scrollIntoView(){}}}};
 const ctx={document:doc,window:{addEventListener(){},scrollTo(){}},location:{hash:'#fall-pruefen'},requestAnimationFrame(f){f()}};
 vm.runInNewContext(page.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);assert.equal(active['fall-pruefen'],true);assert.equal(active.start,false);handlers.claimForm({preventDefault(){}});assert.match(result.innerHTML,/0 € Kosten, 100 %/);assert.match(result.innerHTML,/Keine Fallanlage, keine Speicherung, kein Versand, kein Inkassomandat/);
});
