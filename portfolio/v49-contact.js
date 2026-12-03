/** Public form endpoint only. FormsList's private management credential never belongs in this module. */
export const CONTACT_ENDPOINT='https://formslist.com/f/_J6Dbz0lmViW';
const mounts=new WeakMap();
const FIELD_LIMITS=Object.freeze({name:100,email:254,message:4000});

/** HTTP success alone does not confirm that FormsList accepted the submission. */
export function classifyContactResponse(response,payload){
 if(response?.ok===true&&response.status===200&&payload?.ok===true&&typeof payload.submission_id==='string'&&payload.submission_id.trim())return 'sent';
 if(payload?.ok===false)return 'error';
 if(response&&response.status>=400&&response.status<500)return 'error';
 return 'uncertain';
}

/** Progressive enhancement: the native action/method and original form values remain intact. */
export function mountContactForm(options={}){
 const doc=options.document||globalThis.document,win=options.window||doc?.defaultView;
 const form=options.form||doc?.querySelector('form[data-contact-form]');
 if(!form||!win)return null;
 if(mounts.has(form))return mounts.get(form);
 const button=form.querySelector('[data-contact-submit]'),status=form.querySelector('[data-contact-status]')||doc.querySelector('[data-contact-status]');
 const honey=form.querySelector('[data-contact-honey]');
 const fields=Object.keys(FIELD_LIMITS).map(name=>form.elements.namedItem(name));
 const fetcher=options.fetch||win.fetch?.bind(win);
 const FormDataClass=options.FormData||win.FormData;
 const AbortControllerClass=options.AbortController||win.AbortController;
 // Without these APIs, let the browser submit the unmodified native form.
 if(!button||!status||fields.some(field=>!field||typeof field.value!=='string')||typeof fetcher!=='function'||typeof FormDataClass!=='function'||typeof AbortControllerClass!=='function')return null;
 const schedule=options.setTimeout||win.setTimeout.bind(win),unschedule=options.clearTimeout||win.clearTimeout.bind(win);
 const timeoutMs=Number.isFinite(options.timeoutMs)&&options.timeoutMs>0?options.timeoutMs:20000;
 const original={state:form.getAttribute('data-contact-state'),busy:form.getAttribute('aria-busy'),status:status.textContent,statusState:status.getAttribute('data-state')};
 const fieldAttributes=fields.map(field=>({field,required:field.required,maxLength:field.getAttribute('maxlength')}));
 const ownValidity=new Set(),listeners=[];
 let disposed=false,inflight=null,controller=null,timer=null,operation=0,lastConfirmed=null,state='idle',disabled=[];
 for(const name of Object.keys(FIELD_LIMITS)){const field=form.elements.namedItem(name);field.required=true;field.maxLength=FIELD_LIMITS[name];}
 const label=key=>form.dataset[key]||'';
 const listen=(node,type,fn)=>{node.addEventListener(type,fn);listeners.push(()=>node.removeEventListener(type,fn));};
 function show(next){
  if(disposed)return;
  state=next;form.dataset.contactState=next;status.dataset.state=next;
  status.textContent=next==='idle'?'':label(next==='pending'?'sending':next==='invalid'?'invalid':next);
 }
 function setBusy(busy){
  if(busy){
   disabled=[...form.elements].filter(node=>'disabled'in node).map(node=>({node,disabled:node.disabled}));
   for(const item of disabled)item.node.disabled=true;
   form.setAttribute('aria-busy','true');button.setAttribute('aria-busy','true');
  }else{
   for(const item of disabled)item.node.disabled=item.disabled;disabled=[];
   form.removeAttribute('aria-busy');button.removeAttribute('aria-busy');
  }
 }
 function validate(){
  for(const field of ownValidity)field.setCustomValidity('');ownValidity.clear();
  for(const [name,limit]of Object.entries(FIELD_LIMITS)){
   const field=form.elements.namedItem(name);
   if(!field.value.trim()||field.value.length>limit){field.setCustomValidity(label('invalid')||'Please complete the required fields within the indicated limits.');ownValidity.add(field);}
  }
  if(honey?.value){show('error');return false;}
  if(!form.checkValidity()){show('invalid');form.reportValidity?.();return false;}
  return true;
 }
 function configured(){return form.getAttribute('action')===CONTACT_ENDPOINT&&(form.getAttribute('method')||'get').toLowerCase()==='post';}
 function submit(){
  if(disposed)return Promise.resolve({state:'disposed'});
  if(inflight)return inflight;
  if(!configured()){show('unavailable');return Promise.resolve({state});}
  if(!validate())return Promise.resolve({state});
  // Construct the payload before disabling controls; disabled form fields are otherwise omitted.
  let payload;
  try{payload=new FormDataClass(form);}catch{show('unavailable');return Promise.resolve({state});}
  for(const name of Object.keys(FIELD_LIMITS))payload.set(name,form.elements.namedItem(name).value.trim());
  payload.set('_replyto',payload.get('email'));
  const fingerprint=JSON.stringify(Object.keys(FIELD_LIMITS).map(name=>payload.get(name)));
  if(fingerprint===lastConfirmed){show('sent');return Promise.resolve({state});}
  const version=++operation;
  controller=new AbortControllerClass();const requestController=controller;
  let timedOut=false;
  show('pending');setBusy(true);
  const timeout=new Promise((resolve,reject)=>{timer=schedule(()=>{timedOut=true;requestController.abort();reject(Error('Contact request timed out'));},timeoutMs);});
  inflight=(async()=>{
   try{
    const request=(async()=>{
     const response=await fetcher(CONTACT_ENDPOINT,{method:'POST',body:payload,headers:{Accept:'application/json'},signal:requestController.signal,credentials:'omit'});
     let body=null;try{body=await response.json();}catch{}
     return{response,body};
    })();
    const result=await Promise.race([request,timeout]);
    if(disposed||version!==operation)return{state:'disposed'};
    const next=classifyContactResponse(result.response,result.body);
    if(next==='sent')lastConfirmed=fingerprint;
    show(next);return{state:next};
   }catch{
    // An interrupted request may already have reached the service. Never retry or claim failure/success automatically.
    if(disposed||version!==operation)return{state:'disposed'};
    show('uncertain');return{state:'uncertain',timedOut};
   }finally{
    if(timer!==null){unschedule(timer);timer=null;}
    if(version===operation&&!disposed){setBusy(false);controller=null;inflight=null;}
   }
  })();
  return inflight;
 }
 listen(form,'submit',event=>{event.preventDefault();void submit();});
 listen(form,'input',event=>{
  if(ownValidity.has(event.target)){event.target.setCustomValidity('');ownValidity.delete(event.target);}
  if(!inflight&&state!=='idle')show('idle');
 });
 const api={
  submit,
  whenSettled:()=>inflight||Promise.resolve({state}),
  getState:()=>({state,pending:!!inflight,configured:configured(),disposed}),
  dispose(){
   if(disposed)return;disposed=true;operation++;
   if(timer!==null){unschedule(timer);timer=null;}controller?.abort();controller=null;inflight=null;setBusy(false);
   for(const remove of listeners)remove();for(const field of ownValidity)field.setCustomValidity('');ownValidity.clear();
   for(const item of fieldAttributes){item.field.required=item.required;if(item.maxLength===null)item.field.removeAttribute('maxlength');else item.field.setAttribute('maxlength',item.maxLength);}
   for(const [name,value]of [['data-contact-state',original.state],['aria-busy',original.busy]]){if(value===null)form.removeAttribute(name);else form.setAttribute(name,value);}
   status.textContent=original.status;if(original.statusState===null)status.removeAttribute('data-state');else status.setAttribute('data-state',original.statusState);
   mounts.delete(form);
  }
 };
 mounts.set(form,api);return api;
}

if (typeof document !== 'undefined') {
 for (const form of document.querySelectorAll('form[data-contact-form], form[data-demo-form]')) {
  mountContactForm({form});
 }
}
