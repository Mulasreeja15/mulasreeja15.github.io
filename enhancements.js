const themeButton=document.querySelector('#theme')
function applyTheme(mode){
 document.documentElement.dataset.theme=mode;
 themeButton.textContent=mode==='light'?'☾':'☀';
 themeButton.setAttribute('aria-label','Toggle theme');
 themeButton.setAttribute('title','Toggle theme');
 themeButton.setAttribute('aria-pressed',String(mode==='light'));
 try{localStorage.setItem('theme',mode)}catch{}
}
applyTheme(document.documentElement.dataset.theme==='light'?'light':'dark')
themeButton.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='light'?'dark':'light'))
const architectures={
 'marcom-ai':['MarCom AI','Multi-agent compliance workflow',[
 ['Brief','Campaign input','The campaign brief provides product, audience and channel constraints.'],
 ['Draft','Gemini','The generation workflow produces marketing copy for email, social and web channels.'],
 ['Policy check','Hybrid RAG + rules','Retrieved policy evidence and 20 deterministic rules check claims before approval.'],
 ['Review','Human approval','A reviewer can approve, reject or request changes. The workflow records the decision and audit trail.']
 ]],
 'financial-fraud-detection-mlops':['Fraud Detection','Chronological model evaluation and analyst review',[
 ['Transactions','Historical data','Chronological train, validation and held-out test windows avoid using future data for training.'],
 ['Model','XGBoost','Compare logistic regression, LightGBM and XGBoost. Select XGBoost using validation average precision.'],
 ['Score','Threshold','Translate risk scores to analyst alerts at a chosen threshold; monitor precision, recall and cost.'],
 ['Review','SHAP + MLflow','Inspect feature contributions, track experiments and evaluate input drift.']
 ]],
 'edgevision-ai':['EdgeVision','Industrial visual recognition and local inference',[
 ['Image','NEU-DET','Steel surface images supply examples of six defect types; the detector processes a square photo.'],
 ['Model','YOLO11','The detector predicts candidate defects and bounding boxes; a separate classifier predicts defect types.'],
 ['Optimize','ONNX','Export for CPU-ready inference. INT8 classifier quantization reduces size with unchanged held-out accuracy.'],
 ['Inspect','Browser','Run the detector locally, adjust confidence and inspect flagged image regions. Unfamiliar images may be missed.']
 ]],
 'regintel-ai':['RegIntel','Evidence retrieval and independent policy review',[
 ['Question','Policy text','A reviewer submits a question or proposed policy change with original source clauses.'],
 ['Retrieve','MiniLM','Semantic ranking returns the closest source clauses. Compare lexical, dense and hybrid retrieval offline.'],
 ['Validate','Review gates','Check citations, deadlines and disagreements between retrieval approaches.'],
 ['Escalate','Human decision','Route unresolved cases for human judgment rather than treating retrieval scores as proof.']
 ]],
 'multimodal-document-intelligence':['Document Intelligence','Source-grounded extraction and verification',[
 ['Document','PDF or image','Use uploaded documents or a fictional invoice. The browser demo reads page one locally.'],
 ['Extract','OCR','Extract text from the PDF layer or OCR and retain bounding-box evidence.'],
 ['Verify','Arithmetic','Compare subtotal, tax and total; flag low-confidence or inconsistent output.'],
 ['Review','Source evidence','Select extracted lines and locate them on the original page before accepting information.']
 ]]
}
const archTabs=[...document.querySelectorAll('[data-arch]')];
const flow=document.querySelector('#arch-flow'),detail=document.querySelector('#arch-detail'),archTitle=document.querySelector('#arch-title')
function setArchitecture(key){
 const [name,sub,stages]=architectures[key];archTitle.querySelector('strong').textContent=name;archTitle.querySelector('span').textContent=sub
 archTabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.arch===key)))
 flow.replaceChildren()
 function selectStage(index){
  const [label,tech,description]=stages[index]
  flow.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  detail.replaceChildren()
  const heading=document.createElement('strong');heading.textContent=label+' · '+tech;const p=document.createElement('p');p.textContent=description
  detail.append(heading,p)
 }
 stages.forEach(([label,tech],i)=>{
  const b=document.createElement('button');b.type='button';b.className='arch-node';b.setAttribute('aria-pressed','false')
  const title=document.createElement('b');title.textContent=label;const subtitle=document.createElement('span');subtitle.textContent=tech
  b.append(title,subtitle);b.addEventListener('click',()=>selectStage(i));flow.append(b)
 })
 selectStage(0)
}
archTabs.forEach(b=>b.addEventListener('click',()=>setArchitecture(b.dataset.arch)))
document.querySelectorAll('[data-architecture]').forEach(a=>a.addEventListener('click',()=>setArchitecture(a.dataset.architecture)))
setArchitecture('marcom-ai')
function showOperatingPoint(more){
 const alerts=more?93:55,caught=more?61:52;const falseAlerts=alerts-caught,missed=77-caught;
 for(const [id,val] of Object.entries({alerts,caught,false:falseAlerts,missed}))document.getElementById(id).textContent=val
 document.querySelector('#baseline').setAttribute('aria-pressed',String(!more));document.querySelector('#review-more').setAttribute('aria-pressed',String(more))
 document.querySelector('#risk-found').style.width=(caught/77*100)+'%';document.querySelector('#risk-missed').style.width=(missed/77*100)+'%'
 document.querySelector('#experiment-note').textContent=more?'Selected threshold: 61 of 77 caught (79.22% recall). 38 extra reviews, 9 more frauds and 29 extra false alerts.':'Stricter threshold: 52 of 77 caught (67.53% recall). A lower threshold increases analyst workload.'
}
document.querySelector('#baseline').addEventListener('click',()=>showOperatingPoint(false))
document.querySelector('#review-more').addEventListener('click',()=>showOperatingPoint(true))
showOperatingPoint(false)
