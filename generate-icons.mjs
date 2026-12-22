import fs from 'node:fs';import z from 'node:zlib';
fs.mkdirSync('public',{recursive:true});
let table=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function crc(b){let c=0xffffffff;for(let v of b)c=table[(c^v)&255]^(c>>>8);return(c^0xffffffff)>>>0}
function chunk(n,d){let t=Buffer.from(n),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(crc(Buffer.concat([t,d])));return Buffer.concat([l,t,d,c])}
let polys=[[[128,20],[226,75],[128,130],[30,75]],[[30,75],[128,130],[128,236],[30,181]],[[226,75],[128,130],[128,236],[226,181]],[[128,48],[182,78],[128,108],[74,78]]],colors=[[168,148,255],[98,84,237],[54,125,245],[211,202,255]];
function inside(x,y,p){let b=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let[a,c]=p[i],[d,e]=p[j];if((c>y)!=(e>y)&&x<(d-a)*(y-c)/(e-c)+a)b=!b}return b}
for(let size of [192,512]){let raw=Buffer.alloc((size*4+1)*size);for(let y=0;y<size;y++)for(let x=0;x<size;x++){let c=[22,23,38];for(let k=0;k<4;k++)if(inside(x*256/size,y*256/size,polys[k]))c=colors[k];let n=y*(size*4+1)+1+x*4;raw[n]=c[0];raw[n+1]=c[1];raw[n+2]=c[2];raw[n+3]=255}let h=Buffer.alloc(13);h.writeUInt32BE(size);h.writeUInt32BE(size,4);h[8]=8;h[9]=6;fs.writeFileSync('public/icon-'+size+'.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',z.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]))}
