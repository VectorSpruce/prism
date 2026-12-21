// Run with node test.cjs. Uses only the Node.js standard library.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const src=html.split('<script id="engine">')[1].split('</script>')[0];
const {parse,review,header,example,rules,types}=vm.runInNewContext(src+'\n;({parse,review,header,example,rules,types})');
const groups=parse(example);
assert.equal(groups.size,2);
assert.equal(review(groups.get('A01 / PC-07')).map(c=>c.status).join('|'),'Supported|Unresolved|Supported|Unresolved|Unresolved');
const conflict=review(groups.get('A02 / PC-08'))[4];
assert.equal(conflict.status,'Conflict');
assert.equal(conflict.supports[0],'E07');
assert.equal(conflict.counters[0],'E08');
assert.equal(parse('\uFEFF'+example.replaceAll('\n','\r\n')).size,2);
assert.equal(parse(example+'\nF09,A01,PC-08,firewall_deny').size,3);
assert.equal(fs.readFileSync(__dirname+'/example.csv','utf8').trim(),example);
for(const type of types){
 const rows=parse(header+'\na,X,Y,'+type).get('X / Y');
 review(rows).forEach((c,i)=>assert.equal(c.status,type===rules[i][1]?'Supported':type===rules[i][2]?'Contrary evidence':'Unresolved'));
}
for(const bad of ['','bad','a,x,,mail_delivered','a,x,y,unknown','<tag>,x,y,mail_delivered','a,x,y,scanner_fetch\na,x,y,mail_delivered']){
 assert.throws(()=>parse(header+'\n'+bad));
}
assert.throws(()=>parse('A'.repeat(500001)));
assert.throws(()=>parse(header+'\n'+Array.from({length:2001},(_,i)=>i+',X,Y,mail_delivered').join('\n')));
const timed=header+',utc\na,A,H,scanner_fetch,2026-02-01T12:00:03Z\nb,A,H,proxy_request,2026-02-01T12:00:00Z';
const ordered=parse(timed).get('A / H');
assert.equal(ordered[0].id,'b');
assert.equal(ordered[0].line,3);
assert.throws(()=>parse(timed.replace('02-01','02-31')));
assert.throws(()=>parse(timed.replace('03Z','03')));
assert.throws(()=>parse(timed.replace(',utc','')));
assert.equal(review(parse(example+'\nE09,A01,PC-07,endpoint_execution').get('A01 / PC-07')).filter(c=>c.status==='Supported').length,3);
console.log('PASS: UTC ordering, training exercise, event matrix, evidence references, conflicts, scope isolation, sample and invalid input');
