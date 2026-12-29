import {readFileSync} from 'node:fs'
import {Script,runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
{
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const run=runInNewContext(script.split('const el=id')[0]+';transform')
assert.equal(run('A b\na  B\n\nc'), 'A b\nc')
assert.equal(run('a b a b',1),'')
assert.equal(run('A b\na b',1),'2\ta b')
console.log('Passed index.html')
}