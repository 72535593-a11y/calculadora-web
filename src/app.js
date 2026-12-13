const form=document.querySelector('#form'), result=document.querySelector('#result');
form.addEventListener('submit',e=>{e.preventDefault();try{result.textContent=String(calcular(document.querySelector('#a').valueAsNumber,document.querySelector('#b').valueAsNumber,document.querySelector('#op').value));}catch(err){result.textContent=err.message;}});
form.addEventListener('reset',()=>{result.textContent='—';});
