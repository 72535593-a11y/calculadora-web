const {test}=require('node:test');const assert=require('node:assert/strict');const {calcular}=require('../src/calculadora');
for(const [name,a,b,op,expected] of [['Suma',10,5,'+',15],['Resta',10,5,'-',5],['Multiplicación',10,5,'*',50],['División',10,5,'/',2],['Negativos',-10,5,'+',-5],['Decimales',2.5,1.5,'+',4]])test(name,()=>assert.equal(calcular(a,b,op),expected));
test('División entre cero',()=>assert.throws(()=>calcular(10,0,'/'),/cero/));
test('Entrada inválida',()=>assert.throws(()=>calcular(NaN,2,'+'),/válidos/));
test('Operación inválida',()=>assert.throws(()=>calcular(1,2,'?'),/inválida/));
test('Desbordamiento',()=>assert.throws(()=>calcular(1e308,1e308,'*'),/rango/));
