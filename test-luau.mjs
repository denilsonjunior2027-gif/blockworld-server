import {LuauState} from 'luau-web';
let state=await LuauState.createAsync({bwColor:(n,c)=>console.log('color',n,c)});
let fn=state.loadstring('local n: number = 3; for i = 1,n do bwColor("Part", "#ff88cc") end; return n','test',true);
console.log('result',await fn());state.destroy();
