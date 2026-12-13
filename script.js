const events = [
  {id:1,name:"Web Design Workshop",date:"2027-01-18",description:"Learn modern web design principles, layout techniques, and practical UI skills in this hands-on workshop."},
  {id:2,name:"Community Music Night",date:"2027-02-06",description:"An evening of live music, local talent, and a friendly community atmosphere."},
  {id:3,name:"Tech Innovation Meetup",date:"2026-11-20",description:"Connect with technology enthusiasts and discuss ideas shaping tomorrow's digital world."},
  {id:4,name:"Creative Ideas Expo",date:"2027-03-12",description:"Explore creative projects, meet makers, and discover inspiring new approaches."}
];
const eventList=document.getElementById("eventList");
const eventForm=document.getElementById("eventForm");
const searchInput=document.getElementById("searchInput");
const formMessage=document.getElementById("formMessage");
document.getElementById("year").textContent=new Date().getFullYear();

function formatDate(dateString){
  return new Date(dateString+"T00:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
}
function renderEvents(){
  const query=searchInput.value.trim().toLowerCase();
  const sorted=[...events].sort((a,b)=>a.date.localeCompare(b.date));
  const filtered=sorted.filter(event=>event.name.toLowerCase().includes(query)||event.date.includes(query)||formatDate(event.date).toLowerCase().includes(query));
  eventList.innerHTML="";
  document.getElementById("eventCount").textContent=events.length;
  document.getElementById("emptyState").hidden=filtered.length!==0;
  filtered.forEach(event=>{
    const past=new Date(event.date+"T23:59:59")<new Date();
    const card=document.createElement("article");
    card.className="event-card"+(past?" past":"");
    card.innerHTML=`<div class="date-label">${formatDate(event.date)}</div><h4></h4><p></p><div class="card-bottom"><span class="status">${past?"Past event":"Upcoming event"}</span><button class="delete-btn" data-id="${event.id}" aria-label="Delete ${event.name}">Delete ×</button></div>`;
    card.querySelector("h4").textContent=event.name;
    card.querySelector("p").textContent=event.description;
    eventList.appendChild(card);
  });
}
eventForm.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("eventName").value.trim();
  const date=document.getElementById("eventDate").value;
  const description=document.getElementById("eventDescription").value.trim();
  if(!name||!date||!description){formMessage.textContent="Please complete all fields before adding an event.";return;}
  events.push({id:Date.now(),name,date,description});
  eventForm.reset();formMessage.textContent="Event added successfully.";renderEvents();
});
eventList.addEventListener("click",e=>{
  const button=e.target.closest(".delete-btn");if(!button)return;
  const id=Number(button.dataset.id);
  const index=events.findIndex(event=>event.id===id);
  if(index!==-1)events.splice(index,1);
  renderEvents();
});
searchInput.addEventListener("input",renderEvents);
renderEvents();
