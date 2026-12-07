'use strict';
const banco=require('../../seeds/banco_100.json');
const anteriores=['PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI'];
const actuales=['CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA'];
const cursos=banco.cursos.map((c,i)=>({numero:i+1,nombre:c.nombre,anterior:anteriores[i],codigo:actuales[i],bloques:c.modulos.map((m,j)=>({numero:j+1,nombre:m.nombre,
 anterior:`PILOTO100:piloto-100-202612:C${i+1}M${j+1} - ${m.nombre}`,titulo:`${c.nombre} — ${m.nombre}`}))}));
module.exports={cursos};
