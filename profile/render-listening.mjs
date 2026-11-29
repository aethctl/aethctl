import { readFileSync, writeFileSync } from "node:fs";
const home=new URL("./",import.meta.url);
let status;
try{status=JSON.parse(readFileSync(new URL("now.json",home),"utf8"));}catch{status={status:"idle"};}
const active=["playing","paused"].includes(status.status)&&status.title&&status.artist;
const cut=(s,n)=>[...String(s||"")].slice(0,n).join("");
const escape=s=>cut(s,75).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
for(const theme of ["dark","light"]){
 const source=readFileSync(new URL("listening-template-"+theme+".svg",home),"utf8");
 const result=source
  .replace(">OFF AIR</text>",">"+(active?status.status==="playing"?"ON AIR":"PAUSED":"OFF AIR")+"</text>")
  .replace(">NOTHING ON THE TURNTABLE</text>",">"+(active?escape(cut(status.title,30)):"NOTHING ON THE TURNTABLE")+"</text>")
  .replace(">The room is quiet.</text>",">"+(active?escape(cut(status.artist,42)):"The room is quiet.")+"</text>")
  .replace(">VALEN / SPOTIFY</text>",">"+(active?escape([status.source,status.provider].filter(Boolean).join(" / ").toUpperCase()):"VALEN / SPOTIFY")+"</text>");
 writeFileSync(new URL("listening-"+theme+".svg",home),result);
}
