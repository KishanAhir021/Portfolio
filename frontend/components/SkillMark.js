const logoBySkill={
  'JavaScript':'javascript','Java':'java','C':'c','HTML':'html5','CSS':'css3','React':'react','Tailwind':'tailwind','Bootstrap':'bootstrap','Vite':'vite',
  'Spring':'spring','Node.js':'nodejs','PostgreSQL':'postgresql','MySQL':'mysql','MongoDB':'mongodb','Hibernate':'hibernate',
  'GitHub':'github','Git':'git','VS Code':'vscode','IntelliJ':'intellij','Claude':'claude','ChatGPT':'chatgpt','Gemini':'gemini','Antigravity':'antigravity'
};
const shortBySkill={Maven:'MVN','REST':'API','LiveKit':'LK',Deepgram:'DG',Gemini:'✦',Murf:'M',GNews:'N',OOP:'OOP',Data:'DS',DBMS:'DB',Operating:'OS'};
function getLogo(name){return Object.keys(logoBySkill).sort((a,b)=>b.length-a.length).find(key=>name.toLowerCase().startsWith(key.toLowerCase()));}
export default function SkillMark({name}){
  const logo=getLogo(name),short=Object.keys(shortBySkill).find(key=>name.toLowerCase().startsWith(key.toLowerCase()));
  if(logo)return <img className="skill-mark-logo" src={`/logos/${logoBySkill[logo]}.svg`} alt="" width="48" height="48" loading="lazy"/>;
  return <span className="skill-mark" aria-hidden="true">{short?shortBySkill[short]:name.slice(0,2).toUpperCase()}</span>;
}
