const kb={
ad:{name:"Active Directory",risk:"High",causes:["DNS resolution failure between domain controllers","Time synchronization difference","RPC or firewall ports are blocked","Replication or SYSVOL issue"],checks:["Verify DNS records","Check replication status","Validate time synchronization","Review Directory Service and DFS Replication logs"],commands:["dcdiag /v","repadmin /replsummary","repadmin /showrepl","w32tm /query /status"],action:"Start with DNS and time validation. Then review replication output and event logs before forcing replication or restarting services."},
dns:{name:"DNS",risk:"High",causes:["Incorrect DNS server configuration","Missing or stale A, PTR or SRV records","Forwarder failure","Firewall or connectivity problem"],checks:["Confirm clients use internal DNS servers","Test forward and reverse lookups","Check DNS Server logs","Review forwarder reachability"],commands:["nslookup domain.local","ipconfig /all","ipconfig /flushdns","dcdiag /test:dns"],action:"Confirm that domain-joined systems use only internal DNS servers. Validate SRV records before changing application settings."},
gpo:{name:"Group Policy",risk:"Medium",causes:["GPO linked to wrong OU","Security filtering excludes the target","WMI filter mismatch","SYSVOL or client processing issue"],checks:["Review GPO link and inheritance","Check security filtering","Generate gpresult report","Review GroupPolicy operational logs"],commands:["gpupdate /force","gpresult /h C:\\Temp\\gpresult.html","rsop.msc","Get-GPResultantSetOfPolicy"],action:"Use gpresult before changing the GPO. Verify scope, filtering and inheritance."},
pam:{name:"ManageEngine PAM360",risk:"Medium",causes:["Incorrect resource or account ownership","Missing role or access control","Password verification failed","Target connectivity problem"],checks:["Validate resource mapping","Review user role","Check password operation history","Test target connectivity"],commands:["Test-NetConnection <target> -Port 443","Test-NetConnection <target> -Port 3389","nslookup <target>","Get-Service"],action:"Review PAM360 audit and password operation logs first. Confirm target reachability and permissions."},
ec:{name:"ManageEngine Endpoint Central",risk:"Medium",causes:["Agent service stopped","Distribution server communication failure","Firewall or proxy blocks ports","Device policy not refreshed"],checks:["Verify agent service","Check last contact time","Review logs","Test central server communication"],commands:["Get-Service | Where-Object {$_.Name -like '*ManageEngine*'}","Test-NetConnection <server> -Port 8020","ipconfig /all","gpupdate /force"],action:"Check last contact time and agent service status. Reinstall the agent only after verifying communication."},
ws:{name:"Windows Server",risk:"Medium",causes:["Required service stopped","Disk or memory pressure","Recent update or configuration change","Network or DNS issue"],checks:["Review System and Application logs","Check services","Validate CPU, memory and disk","Review recent changes"],commands:["Get-Service","Get-Volume","Get-ComputerInfo","Get-WinEvent -LogName System -MaxEvents 30"],action:"Collect evidence before restarting services or the server. Review logs, resource usage and recent changes."}
};

const form=document.getElementById("form");
const results=document.getElementById("results");
const fill=(id,items)=>{const el=document.getElementById(id);el.innerHTML="";items.forEach(x=>{const li=document.createElement("li");li.textContent=x;el.appendChild(li)})};

form.addEventListener("submit",e=>{
 e.preventDefault();
 const d=kb[document.getElementById("category").value];
 const p=document.getElementById("problem").value.trim();
 document.getElementById("title").textContent=`${d.name}: ${p}`;
 const risk=document.getElementById("risk");
 risk.textContent=`${d.risk} Risk`;
 risk.className=d.risk.toLowerCase();
 fill("causes",d.causes);fill("checks",d.checks);
 const c=document.getElementById("commands");c.innerHTML="";
 d.commands.forEach(x=>{const div=document.createElement("div");div.className="cmd";div.textContent=x;c.appendChild(div)});
 document.getElementById("action").textContent=d.action;
 results.classList.remove("hidden");
 results.scrollIntoView({behavior:"smooth"});
});
