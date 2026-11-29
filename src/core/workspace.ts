import {parseConfig,type PublisherConfig} from "./config";
export type Workspace={config:PublisherConfig|null; sampleApproved:boolean};
export const initialWorkspace:Workspace={config:null,sampleApproved:false};
export function configure(input:unknown):Workspace{return {config:parseConfig(input),sampleApproved:false}}
export function approveSample(w:Workspace):Workspace{if(!w.config)throw new Error("Configure a property first");return {...w,sampleApproved:true}}
export function loadWorkspace(raw:string|null):Workspace{try{if(!raw)return initialWorkspace;const x=JSON.parse(raw);return x.config?{config:parseConfig(x.config),sampleApproved:x.sampleApproved===true}:initialWorkspace}catch{return initialWorkspace}}
