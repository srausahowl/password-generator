const lengthSlider=document.getElementById('lengthSlider'),lengthVal=document.getElementById('lengthVal'),output=document.getElementById('passwordOutput'),strengthFill=document.getElementById('strengthFill'),strengthLabel=document.getElementById('strengthLabel'),historyList=document.getElementById('historyList');
let history=JSON.parse(localStorage.getItem('pwHistory')||'[]');
const chars={upper:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',lower:'abcdefghijklmnopqrstuvwxyz',nums:'0123456789',symbols:'!@#$%^&*()_+-=[]{}|;:,.<>?'};

function generate(){const len=+lengthSlider.value;let charset='',pw='';
if(document.getElementById('optUpper').checked)charset+=chars.upper;
if(document.getElementById('optLower').checked)charset+=chars.lower;
if(document.getElementById('optNums').checked)charset+=chars.nums;
if(document.getElementById('optSymbols').checked)charset+=chars.symbols;
if(!charset){output.value='Select at least one option';return}
const arr=new Uint32Array(len);crypto.getRandomValues(arr);
for(let i=0;i<len;i++)pw+=charset[arr[i]%charset.length];
output.value=pw;updateStrength(pw);addHistory(pw)}

function updateStrength(pw){let score=0;if(pw.length>=12)score++;if(pw.length>=20)score++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))score++;if(/\d/.test(pw))score++;if(/[^a-zA-Z0-9]/.test(pw))score++;
const levels=['Very Weak','Weak','Fair','Strong','Very Strong','Excellent'];
const colors=['#ef4444','#f59e0b','#eab308','#84cc16','#22c551','#10b981'];
const idx=Math.min(score,5);
strengthFill.style.width=((idx+1)/6*100)+'%';strengthFill.style.background=colors[idx];
strengthLabel.textContent=levels[idx];strengthLabel.style.color=colors[idx]}

function addHistory(pw){history.unshift(pw);if(history.length>10)history.pop();localStorage.setItem('pwHistory',JSON.stringify(history));renderHistory()}

function renderHistory(){historyList.innerHTML=history.map((p,i)=>`<div class="history-item" onclick="navigator.clipboard.writeText('${p}')"><span>${p.substring(0,30)}${p.length>30?'...':''}</span><span>📋</span></div>`).join('')}

lengthSlider.addEventListener('input',()=>{lengthVal.textContent=lengthSlider.value});
document.getElementById('generateBtn').addEventListener('click',generate);
document.getElementById('copyBtn').addEventListener('click',()=>{navigator.clipboard.writeText(output.value);document.getElementById('copyBtn').textContent='✅';setTimeout(()=>document.getElementById('copyBtn').textContent='📋',1500)});
generate();renderHistory();