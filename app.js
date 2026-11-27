const starter = [
 {name:"Pack de recetas extra",edition:"Bedrock",kind:"Addon",description:"Ejemplo de recurso para probar la biblioteca.",url:null},
 {name:"Datapack de bienvenida",edition:"Java",kind:"Datapack",description:"Ejemplo de datapack para organizar tus descargas.",url:null}
];
let mods = [...starter];
const $ = id => document.getElementById(id);
function render(){
 const q=$("search").value.toLowerCase(), ed=$("edition").value, kind=$("kind").value;
 const visible=mods.filter(m=>(m.name.toLowerCase().includes(q))&&(ed==="all"||m.edition===ed)&&(kind==="all"||m.kind===kind));
 $("mods").innerHTML=visible.length?visible.map((m,i)=>`<article class="mod-card"><span class="tag">${m.edition} · ${m.kind}</span><h3>${escapeHtml(m.name)}</h3><p>${escapeHtml(m.description||"Recurso de la comunidad.")}</p>${m.url?`<a class="download" href="${m.url}" download="${escapeHtml(m.filename)}">Descargar archivo ↓</a>`:'<span class="hint">Ejemplo de tarjeta · archivo no incluido</span>'}</article>`).join(""):'<p>No hay resultados. Prueba otra búsqueda o añade un archivo.</p>';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
["search","edition","kind"].forEach(id=>$(id).addEventListener("input",render));
const dlg=$("uploadDialog");
$("uploadOpen").onclick=$("uploadOpen2").onclick=()=>dlg.showModal();
$("uploadForm").addEventListener("submit",e=>{
 e.preventDefault();
 const f=$("fileInput").files[0]; if(!f)return;
 const url=URL.createObjectURL(f);
 mods.unshift({name:$("fileName").value,edition:$("fileEdition").value,kind:$("fileKind").value,description:"Archivo añadido desde este navegador.",url,filename:f.name});
 dlg.close(); e.target.reset(); render();
});
render();