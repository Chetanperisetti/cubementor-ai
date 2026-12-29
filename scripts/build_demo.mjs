// Build the public, original demo knowledge base from our original lesson notes.
import fs from 'node:fs';
import vm from 'node:vm';
const lessonsFile=new URL('../dist/lessons.js',import.meta.url);
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(lessonsFile,'utf8')+'\nglobalThis.lessonData=lessons;',ctx);
const chunks=[];
for(const [i,lesson] of ctx.lessonData.entries()){
 const passages=[
   lesson.title+'. '+lesson.concept+' '+lesson.items.join(' '),
   lesson.title+'. Example: '+lesson.example+' Practice task: '+lesson.task
 ];
 if(i===1)passages.push('What is a dimension? A dimension is a collection of organized members describing one aspect of a planning model. A hierarchy groups members into parents and children. A product dimension might contain Laptop, Mobile and All Products. The members represent coordinates in a cube, and the parent consolidates related leaf members.');
 if(i===2)passages.push('What is a cube? A cube is a multidimensional structure that stores data at intersections of members. For example, select January, India, Laptop and Revenue to identify one sales cell. A view displays selected rows and columns without making another copy of the underlying cube.');
 if(i===3)passages.push('What is TurboIntegrator? TurboIntegrator is an extract, transform and load tool in TM1. A process can initialize variables, handle model structures, read rows and write target values, then finish with cleanup and reporting. Validate source columns, target dimension members and expected output.');
 if(i===5)passages.push('What are feeders? A feeder flags a rule-calculated cell for sparse consolidation. A feeder does not compute the result. When SKIPCHECK is used, missing feeder flags can omit required cells from consolidated totals, while excessive feeding can consume more resources.');
 for(const text of passages)chunks.push({id:chunks.length+1,page:i+1,label:lesson.title,unit:i+1,text});
}
fs.writeFileSync(new URL('../dist/knowledge.json',import.meta.url),JSON.stringify({name:'Original CubeMentor Learning Notes',title:'CubeMentor original TM1 notes',pages:ctx.lessonData.length,chunks,sourceType:'demo',chunkWords:160,overlapWords:30},null,2));
console.log('Created '+chunks.length+' original demo chunks.');
