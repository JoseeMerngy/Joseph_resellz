const ADMIN_PASSWORD="1234";
const WHATSAPP_NUMBER="254140658039";
const API="https://tvbnvvcpxwvmxjxrpjqx.supabase.co/rest/v1/items";
const KEY="sb_publishable_p3k2XcIGdVzWw-zEacyXlw_GiHSzpPF";
const HEAD={"apikey":KEY,"Content-Type":"application/json","Prefer":"return=representation"};
const DEFAULT_CATS=["Phones","Shoes","Clothes","Electronics","Other"];
let items=[],photoData="",isAdmin=false,activeFilter="All",selectedCategory="Phones";
let customCats=[];
try{customCats=JSON.parse(localStorage.getItem("jr_categories")||"[]")}catch(e){}
const $=id=>document.getElementById(id);
const esc=t=>String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const money=n=>"KSh "+Number(n||0).toLocaleString();
function allCategories(){return [...new Set([...DEFAULT_CATS,...customCats,...items.map(x=>x.category).filter(Boolean)])]}
function createCategory(){
 let name=$("newCategory").value.trim().replace(/\s+/g," ");
 if(!name)return alert("Type category name first");
 name=name.charAt(0).toUpperCase()+name.slice(1);
 if(!allCategories().some(c=>c.toLowerCase()===name.toLowerCase())){customCats.push(name);localStorage.setItem("jr_categories",JSON.stringify(customCats))}
 selectedCategory=name;$("newCategory").value="";renderCategories();alert("Category ready: "+name);
}
function selectCategory(n){selectedCategory=n;renderCategories()}
function setFilter(n){activeFilter=n;render()}
function renderCategories(){
 const cats=allCategories();
 $("filterChips").innerHTML=["All",...cats].map(c=>'<button class="chip '+(activeFilter===c?"active":"")+'" onclick="setFilter(this.dataset.c)" data-c="'+esc(c)+'">'+(c==="All"?"All":esc(c))+"</button>").join("");
 $("adminChips").innerHTML=cats.map(c=>'<button class="adminChip '+(selectedCategory===c?"active":"")+'" onclick="selectCategory(this.dataset.c)" data-c="'+esc(c)+'">'+esc(c)+"</button>").join("");
 $("selectedCatText").textContent=selectedCategory;$("statCats").textContent=cats.length;
}
function openDrawer(){$("drawer").classList.add("open");$("overlay").style.display="block"}
function closeDrawer(){$("drawer").classList.remove("open");$("overlay").style.display="none"}
let taps=0,tapTime=0;
function secretAdmin(){const n=Date.now();if(n-tapTime>2000)taps=0;tapTime=n;taps++;if(taps>=5){taps=0;showPage("admin")}}
function chatJoseph(){location.href="https://api.whatsapp.com/send?phone="+WHATSAPP_NUMBER+"&text="+encodeURIComponent("Hi Joseph, I saw your shop Joseph Resells")}
function orderWhatsApp(n,p){location.href="https://api.whatsapp.com/send?phone="+WHATSAPP_NUMBER+"&text="+encodeURIComponent("Hi Joseph, I want to order: "+n+" - "+money(p)+". Is it available?")}
async function copyNumber(){await navigator.clipboard.writeText("0140658039");alert("Number copied")}
async function shareShop(){const u="https://joseemerngy.github.io/Joseph_resellz/";if(navigator.share)navigator.share({title:"Joseph Resells",text:"Joseph Resells: "+u,url:u});else{await navigator.clipboard.writeText(u);alert("Link copied")}}
function showPage(p){$("allPage").style.display=p==="all"?"block":"none";$("adminPage").style.display=p==="admin"?"block":"none";closeDrawer();if(p==="admin"){isAdmin=false;$("pass").value="";updateAdmin();renderCategories()}window.scrollTo(0,0)}
function updateAdmin(){$("loginBox").style.display=isAdmin?"none":"block";$("panel").style.display=isAdmin?"block":"none"}
function login(){if($("pass").value===ADMIN_PASSWORD){isAdmin=true;updateAdmin();render();alert("Welcome Joseph")}else alert("Wrong password")}
function logout(){isAdmin=false;updateAdmin();showPage("all")}
