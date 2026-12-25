// the two small models, off the main thread
import*as H from'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
H.env.allowLocalModels=false;H.env.backends.onnx.wasm.numThreads=1;let tk,md,ex;
const nli=async P=>{const out=[];for(let i=0;i<P.length;i+=8){const b=P.slice(i,i+8),x=await tk(b.map(p=>p[0]),{text_pair:b.map(p=>p[1]),padding:true,truncation:true,max_length:200}),{logits}=await md(x);for(const r of logits.tolist()){const e=r.map(Math.exp),s=e[0]+e[1]+e[2];out.push([e[1]/s,e[0]/s])}}return out};
const vec=async S=>{const out=[],O=[...S.keys()].sort((a,b)=>S[a].length-S[b].length);for(let i=0;i<S.length;i+=12){const I=O.slice(i,i+12),e=await ex(I.map(k=>S[k].slice(0,420)),{pooling:'cls',normalize:true}),L=e.tolist();I.forEach((k,j)=>out[k]=Float32Array.from(L[j]))}return out};
onmessage=async({data:{id,op,x}})=>{try{let r=1;if(op==='load'){tk=await H.AutoTokenizer.from_pretrained(x);md=await H.AutoModelForSequenceClassification.from_pretrained(x,{dtype:'q8'});ex=await H.pipeline('feature-extraction','Xenova/bge-small-en-v1.5',{dtype:'q8'})}else r=op==='nli'?await nli(x):await vec(x);postMessage({id,r})}catch(e){postMessage({id,err:String(e)})}};
