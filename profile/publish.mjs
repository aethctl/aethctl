import { execFileSync } from "node:child_process";
import { Buffer } from "node:buffer";
const args=new Set(process.argv.slice(2));
if(!["--once","--watch","--off"].some(x=>args.has(x))){console.log("Usage: node profile/publish.mjs --once | --watch | --off");process.exit(0);}
const watch=args.has("--watch"),off=args.has("--off");
const run=(cmd,opts)=>execFileSync(cmd,opts,{encoding:"utf8",timeout:25000}).trim();
const short=s=>[...String(s||"")].slice(0,95).join("");
function read(name){
 try{
  const status=run("playerctl",["-p",name,"status"]);
  if(!["Playing","Paused"].includes(status))return null;
  const values=run("playerctl",["-p",name,"metadata","--format","{{title}}\u001f{{artist}}\u001f{{mpris:trackid}}"]).split("\u001f");
  if(!values[0]||!values[1])return null;
  const id=values[2]||"";
  const provider=name==="spotify"?"Spotify":/SPOTIFY_/i.test(id)?"Spotify":/YOUTUBE_MUSIC_/i.test(id)?"YouTube Music":/SOUNDCLOUD_/i.test(id)?"SoundCloud":/LOCAL_/i.test(id)?"Local":"";
  return {status:status.toLowerCase(),title:short(values[0]),artist:short(values[1]),source:name==="valen"?"Valen":"Spotify",provider};
 }catch{return null;}
}
function pick(){if(off)return {status:"idle"};const all=[read("valen"),read("spotify")].filter(Boolean);return all.find(x=>x.status==="playing")||all[0]||{status:"idle"};}
function publish(status){
 const path="repos/aethctl/aethctl/contents/profile/now.json",branch="listening-status";
 const item=JSON.parse(run("gh",["api",path+"?ref="+branch]));
 const prev=JSON.parse(Buffer.from(item.content.replace(/\s/g,""),"base64").toString("utf8"));
 const keys=["status","title","artist","source","provider"];
 if(keys.every(k=>(prev[k]||"")===(status[k]||"")))return;
 status.updatedAt=new Date().toISOString();
 run("gh",["api","--method","PUT",path,"-f","branch="+branch,"-f","sha="+item.sha,"-f","message=chore: update public listening activity","-f","content="+Buffer.from(JSON.stringify(status,null,2)+"\n").toString("base64")]);
}
if(!off){try{run("playerctl",["--version"]);}catch{console.error("playerctl missing. Install it before publishing.");process.exit(1);}}
const tick=()=>{try{publish(pick());}catch(e){console.error(e.message);if(!watch)process.exitCode=1;}};
tick();if(watch)setInterval(tick,20000);
