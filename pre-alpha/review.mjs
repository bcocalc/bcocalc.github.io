import {etaFor} from './eta.mjs?v=pre-alpha29';
import {actualPopFor,calculatedPop,geometry,pipeOD,number,stepsFor,resultsFor,hotTapWarnings,pipeSourceWarning,hotTapLostDistance,familyStage,SMART_STOP_INPUTS} from './model.mjs?v=pre-alpha29';
import {HTP_INPUTS,HISTOP_INPUTS,familyWarnings,hiStopPipeOD,htpChartRow} from './families.mjs?v=pre-alpha29';

export const STAGE_TITLES={pipe:'Pipe & cutter',tap:'Hot Tap',stop:'Line Stop',smartStop:'Smart Stop',plug:'Completion Plug',htp:'HTP',hiStop:'Hi-Stop',saved:'Saved measurements',eta:'Cutting time (ETA)'};
const INPUTS={
  pipe:[['preAlphaPipeOD','Actual pipe O.D.'],['bcoPipeID','Pipe I.D.'],['bcoCutterOD','Cutter O.D.'],['bcoCutterID','Cutter I.D.']],
  tap:[['md','Measured distance (MD)'],['ld','Lost distance (LD)'],['ptc','Pilot to cutter (PTC)'],['start','Rod start'],['mt','Machine travel']],
  stop:[['lsMd','Measured distance (MD)'],['lsLd','Lost distance (LD)'],['lsTravel','Line stop travel'],['lsMachineTravel','Machine travel']],
  plug:[['cpStart','Start'],['cpJbf','Jack bolt flange (JBF)'],['cpLd','Lost distance (LD)'],['cpPt','Plug thickness (PT)']],htp:HTP_INPUTS,hiStop:HISTOP_INPUTS,smartStop:SMART_STOP_INPUTS
};
const has=value=>String(value ?? '').trim()!=='';
const manual=(state,stage)=>[true,'true'].includes(state[stage==='stop'?'lsLiManualToggle':'cpLiManualToggle']);
const valueFor=(state,key)=>key==='preAlphaPipeOD'?pipeOD(state):key==='hsPod'?hiStopPipeOD(state,number,pipeOD(state)):key==='ld'&&!has(state.ld)?hotTapLostDistance(state):state[key];
const finite=value=>Number.isFinite(number(value));

export function operationWarnings(operation,machineName='') {
  const state=operation.state, steps=stepsFor(operation), warnings=[];
  const family=familyStage(operation);
  if(family){
    const checks=familyWarnings(operation,family,number,geometry(state));
    if(family==='htp'&&htpChartRow(state)){const eta=etaFor(operation,machineName);if(eta.issue)checks.push({stage:'htp',code:'htp-eta',message:eta.issue,kind:'warning'});}
    return checks;
  }
  const add=(stage,code,message,kind='warning',fields)=>warnings.push({stage,code,message,kind,...(fields?{fields}:{})});
  if(steps.includes('saved')) {
    add('saved','unsupported','Equipment-specific calculations are not connected in this workspace. Saved values are for review only.');
    return warnings;
  }
  if(steps.includes('smartStop')) {
    for (const [key,label] of SMART_STOP_INPUTS) {
      if(!has(state[key]))add('smartStop','missing-'+key,label+' has not been entered.','missing',[key]);
      else if(!finite(state[key]))add('smartStop','invalid-'+key,label+' must be a valid number or fraction.');
    }
    add('smartStop','manual-record-only','Manual record only. No travel calculation or isolation verification.','info');
    return warnings;
  }
  const g=geometry(state);
  for(const stage of steps.filter(key=>INPUTS[key])) {
    const override=(stage==='stop'||stage==='plug')&&manual(state,stage);
    const manualKey=stage==='stop'?'lsLiManual':'cpLiManual';
    let required=stage==='pipe'?(steps.includes('tap')?['preAlphaPipeOD','bcoPipeID','bcoCutterOD']:[]):stage==='tap'?['md','ptc','start']:stage==='stop'?['lsMd','lsLd']:['cpStart','cpJbf','cpLd','cpPt'];
    if(override) required=[manualKey];
    const definitions=override?[[manualKey,'Manual lower in'],...INPUTS[stage].filter(([key])=>['lsTravel','lsMachineTravel'].includes(key))]:INPUTS[stage];
    const missing=definitions.filter(([key])=>required.includes(key)&&(key==='preAlphaPipeOD'?!Number.isFinite(g.od)&&!has(state.preAlphaPipeOD):!has(state[key])));
    if(missing.length) add(stage,'missing-inputs','Enter '+missing.map(([,label])=>label).join(', ')+'.','missing',missing.map(([key])=>key));
    for(const [key,label] of definitions) {
      const value=valueFor(state,key);
      if(has(value)&&!finite(value)&&!(key==='preAlphaPipeOD'&&Number.isNaN(value))) add(stage,'invalid-'+key,label+' must be a valid number or fraction.');
    }
    if(stage==='stop'||stage==='plug') {
      if(override) {
        const calculated=resultsFor({...operation,state:{...state,[stage==='stop'?'lsLiManualToggle':'cpLiManualToggle']:false}},stage)[0][1];
        add(stage,'manual-override','Manual lower-in override is active.'+(Number.isFinite(calculated)?' Setup-based lower in would be '+calculated.toFixed(4)+' in.':' Setup-based lower in is not available.'));
      }
      const li=resultsFor(operation,stage)[0][1];
      if(Number.isFinite(li)&&li<0) add(stage,'negative-lower-in',override?'Manual lower in is negative. Recheck the entered override.':'Lower in is negative. Recheck '+(stage==='stop'?'MD, LD, its sign, and pipe dimensions.':'Start, JBF, LD, and plug thickness.'));
    }
  }
  const pipeNeeded=steps.includes('tap')||steps.includes('stop');
  const enteredPipe=has(state.bcoPipeID)||has(state.preAlphaPipeOD)||has(state.bcoPipeOD);
  if(pipeNeeded||enteredPipe) {
    if(Number.isFinite(g.od)&&g.od<=0) add('pipe','pipe-od','Pipe O.D. must be greater than zero.');
    if(Number.isFinite(g.id)&&(!(g.id>0)||g.id>=g.od)) add('pipe','pipe-id','Pipe I.D. must be greater than zero and smaller than pipe O.D.');
    if(steps.includes('stop')&&!Number.isFinite(g.wall)&&!manual(state,'stop')) add('stop','pipe-geometry','Pipe O.D. and I.D. are needed to calculate line-stop wall thickness.');
  }
  if(has(state.preAlphaPipeOD)&&!finite(state.preAlphaPipeOD)) add('pipe','invalid-pipe-od','Actual pipe O.D. must be a valid number or fraction.');
  if(steps.includes('tap')) {
    if(Number.isFinite(g.cutter)&&(g.cutter<=0||g.cutter>g.id)) add('pipe','cutter-od','Cutter O.D. must be greater than zero and no larger than pipe I.D.');
    const cid=number(state.bcoCutterID);
    if(has(state.bcoCutterID)&&Number.isFinite(cid)&&(cid<=0||cid>=g.cutter||cid>g.id)) add('pipe','cutter-id','Cutter I.D. must be greater than zero, smaller than cutter O.D., and no larger than pipe I.D.');
    for(const warning of hotTapWarnings(operation)) warnings.push({...warning,stage:'tap',kind:'warning'});
    if(number(state.ptc)<0) add('tap','negative-ptc','PTC cannot be negative. Recheck the pilot-to-cutter measurement.');
    if(!has(state.mt)) add('tap','travel-unchecked','Machine travel is not entered; Hot Tap travel has not been checked.','info');
    else if(finite(state.mt)&&number(state.mt)<=0) add('tap','invalid-mt','Machine travel must be greater than zero to check the travel limit.');
    if(resultsFor(operation,'tap').find(([label])=>label==='Lower in')[1]<0) add('tap','negative-lower-in',actualPopFor(operation)!==null?'Lower in is negative. Recheck actual POP and Rod start.':'Lower in is negative. Recheck MD, LD, and its sign.');
    if(actualPopFor(operation)!==null)add('tap','actual-pop-active','Actual POP '+actualPopFor(operation).toFixed(4)+' in is applied. Downstream Hot Tap results use it until reset.','info');
    if(has(state.htActualPop)) add('tap','actual-pop-retained','Saved actual POP is retained but is not applied in this workspace. It does not activate the new actual POP control.','info');
  }
  if(steps.includes('stop')) {
    const travel=number(state.lsTravel),machine=number(state.lsMachineTravel);
    if(Number.isFinite(travel)&&Number.isFinite(machine)&&travel>machine) add('stop','machine-travel','Line Stop travel exceeds machine travel by '+(travel-machine).toFixed(4)+' in.');
    if(!has(state.lsTravel)||!has(state.lsMachineTravel)) add('stop','travel-unchecked','Optional Line Stop travel check is incomplete; travel margin has not been checked.','info');
    if(travel<0) add('stop','negative-travel','Line Stop travel cannot be negative.');
    if(has(state.lsMachineTravel)&&Number.isFinite(machine)&&machine<=0) add('stop','invalid-machine-travel','Machine travel must be greater than zero to check the travel limit.');
    const change=pipeSourceWarning(operation);if(change)warnings.push(change);
  }
  if(steps.includes('tap')){
    const eta=etaFor(operation,machineName),configured=['etaMachine','etaCutterSize','etaRpmOverride'].some(key=>has(state[key]));
    if(configured&&eta.issue)add('eta','eta-input',eta.issue);
    else if(!eta.issue&&eta.manual)add('eta','eta-manual','Manual RPM override is active for ETA. Verify the speed and cutting conditions.');
    else if(!eta.issue&&eta.match.basis==='nearest')add('eta','eta-nearest','ETA uses the nearest charted cutter size because this size is outside the selected RPM chart. Confirm the equipment speed chart.');
    if(has(state.etaBco)&&number(state.etaBco)!==eta.distance)add('eta','eta-distance-source','Saved ETA distance '+String(state.etaBco)+' is retained but not used. The estimate follows current Pipe & cutter BCO.','info');
  }
  return warnings;
}

export function reviewSections(operation) {
  const state=operation.state;
  return stepsFor(operation).filter(stage=>INPUTS[stage]).map(stage=>{
    const override=(stage==='stop'||stage==='plug')&&manual(state,stage);
    const manualKey=stage==='stop'?'lsLiManual':'cpLiManual';
    const inputs=INPUTS[stage].filter(([key])=>!(stage==='pipe'&&familyStage(operation)==='hiStop'&&['bcoCutterOD','bcoCutterID'].includes(key))).map(([key,label])=>{
      let value=valueFor(state,key), note='';
      if(key==='ld'||key==='lsLd')note=state[key==='ld'?'ldSign':'lsLdSign']==='-'?'Subtract (-)':'Add (+)';
      if(key==='htpLd'||key==='hsLd')note=state[key==='htpLd'?'htpLdSign':'hsLdSign']==='-'?'Subtract (-)':'Add (+)';
      return {key,label,value,note};
    });
    if(stage==='stop')inputs.push({key:'pipe-source-od',label:'Pipe O.D.',value:pipeOD(state),note:'From Pipe & cutter; not a separate input'});
    if(stage==='hiStop')inputs.push({key:'pipe-source-od',label:'Hi-Stop POD',value:pipeOD(state),note:'Actual O.D. from Pipe & cutter, matching the disabled legacy POD field'});
    const retained=!override&&['stop','plug'].includes(stage)&&has(state[manualKey])
      ? [{key:manualKey,label:'Inactive saved manual lower in',value:state[manualKey]}] : [];
    if(stage==='stop'&&operation.retiredLineStopOD)retained.push({key:'previous-pipe-od',label:'Archived Line Stop O.D. (not used)',value:operation.retiredLineStopOD.value});
    if(stage==='hiStop'&&has(state.hsPod))retained.push({key:'hsPod',label:'Saved Hi-Stop POD (not used)',value:state.hsPod});
    if(stage==='tap'&&actualPopFor(operation)!==null){inputs.push({key:'applied-actual-pop',label:'Applied actual POP',value:actualPopFor(operation),note:'Used for downstream Hot Tap calculations until reset'},{key:'calculated-pop',label:'Calculated POP',value:calculatedPop(operation),note:'Retained setup calculation'});}
    return {stage,title:STAGE_TITLES[stage],mode:stage==='smartStop'?'Manually recorded':stage==='tap'&&actualPopFor(operation)!==null?'Applied actual POP':override?'Manual override':'Calculated from setup',
      results:resultsFor(operation,stage),inputs,retained,override};
  });
}
