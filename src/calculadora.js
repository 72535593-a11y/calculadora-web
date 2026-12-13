(function(root){
function calcular(a,b,op){
 if(typeof a !== 'number' || typeof b !== 'number' || !Number.isFinite(a)||!Number.isFinite(b)) throw Error('Ingrese números válidos');
 let r;
 switch(op){case '+':r=a+b;break;case '-':r=a-b;break;case '*':r=a*b;break;case '/':if(b===0)throw Error('No se puede dividir entre cero');r=a/b;break;default:throw Error('Operación inválida');}
 if(!Number.isFinite(r))throw Error('Resultado fuera de rango');return r;
}
if(typeof module!=='undefined')module.exports={calcular};else root.calcular=calcular;
})(globalThis);
