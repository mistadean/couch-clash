import*as H from'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
H.env.allowLocalModels=false;H.env.backends.onnx.wasm.numThreads=1;let ex,pool='mean';
const vec=async S=>{const out=[],O=[...S.keys()].sort((a,b)=>S[a].length-S[b].length);for(let i=0;i<S.length;i+=12){const I=O.slice(i,i+12),e=await ex(I.map(k=>S[k]),{pooling:pool,normalize:true}),L=e.tolist();I.forEach((k,j)=>out[k]=Float32Array.from(L[j]))}return out};
onmessage=async({data:{id,op,x}})=>{try{let r=1;if(op==='load'){pool=/bge/.test(x)?'cls':'mean';ex=await H.pipeline('feature-extraction',x,{dtype:'q8'})}else r=await vec(x);postMessage({id,r})}catch(e){postMessage({id,err:String(e)})}};
