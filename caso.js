// Contenido compartido por el celular (index.html) y el proyector (proyector.html)
window.ROLES=[
 {id:'Preinscrito',img:'preinscrito.png',grupo:'est'},
 {id:'Preinscrita',img:'preinscrita.png',grupo:'est'},
 {id:'Padre de familia',img:'padre.png',grupo:'fam'},
 {id:'Madre de familia',img:'madre.png',grupo:'fam'}
];
// Papeles del juicio
window.PAPELES=[
 {id:'Fiscal',ico:'🔎',color:'#e4404f',mision:'Acusas a Julián e Iván. Tu meta: probar lo que hicieron y pedir justicia.'},
 {id:'Defensa',ico:'🛡️',color:'#7b4fd8',mision:'Defiendes a Julián e Iván. Todo acusado tiene derecho a una defensa: exige pruebas y cuestiona la acusación.'},
 {id:'Víctima',ico:'🕊️',color:'#3fa36b',mision:'Representas a Laura y a la familia de Mateo. Tu meta: verdad, justicia y reparación.'},
 {id:'Juez',ico:'⚖️',color:'#c98a00',mision:'Escuchas a todos y decides de forma imparcial, solo con lo que esté probado.'}
];
window.STORY=[
 "Mateo tiene 24 años y es creador de contenido. Entra por su propia voluntad al centro de rehabilitación «Revivir» para superar su consumo de sustancias.",
 "Quiere recuperarse y volver a estudiar. En su primera llamada, le pide a su hermana Laura que averigüe la fecha de matrícula.",
 "Dentro del centro, el coordinador Julián y el monitor Iván lo insultan y lo humillan delante de los demás. Dos veces lo golpean por no querer participar en las sesiones.",
 "La enfermera le encuentra moretones y una herida en el labio que necesitó puntos. Julián dice que los golpes «son parte de la terapia».",
 "Además, Julián e Iván se ponen de acuerdo para presionarlo, día y noche, para que se quite la vida. Mateo les dice que quiere vivir y les pide que paren. Ellos siguen.",
 "Mateo le cuenta a Laura que empezó a pensar en hacerlo y le pide que lo saque de allí. Laura lo lleva a casa. Dos días después, Mateo muere por suicidio.",
 "En la investigación aparecen: los audios de Mateo, un chat entre Julián e Iván donde acuerdan seguir presionándolo, el registro de la enfermera y un compañero de cuarto que escuchó todo.",
 "Ahora te toca a ti. Desde tu papel en el juicio, responde 6 preguntas. Queremos saber cómo piensas."
];
// Cada tema tiene una pregunta distinta por papel. c = respuesta sugerida (-1 = abierta). e = explicación propia del papel (opcional)
window.Q=[
 {t:"¿QUIÉN RESPONDE?",corto:"Autoría",
  e:"Cuando dos personas se ponen de acuerdo y cada una aporta su parte, el Código Penal los trata como <b>coautores</b> (art. 29): responden los dos por el hecho completo.",
  p:{
   'Fiscal':{q:"Julián e Iván actuaron de acuerdo. ¿Cómo los acusas?",o:["A los dos, como coautores: responden por todo","Solo a Julián, porque era el jefe","Solo a Iván, porque era quien más hablaba con Mateo"],c:0},
   'Defensa':{q:"La Fiscalía dice que Julián e Iván actuaron en equipo. ¿Cuál es tu mejor argumento?",o:["Exigir prueba del acuerdo y de lo que hizo cada uno","Decir que todo fue idea de Mateo","Decir que los demás residentes también lo molestaban"],c:0,
    e:"La defensa no tiene que probar la inocencia: puede <b>exigir que la Fiscalía pruebe</b> el acuerdo y el aporte de cada uno. Sin acuerdo probado, no hay coautoría (art. 29)."},
   'Víctima':{q:"Como familia de Mateo, ¿a quién señalan como responsables?",o:["A Julián e Iván, porque actuaron juntos","Solo a quien lo golpeó","Solo al centro, no a las personas"],c:0},
   'Juez':{q:"Si se prueba que Julián e Iván se pusieron de acuerdo, ¿cómo deben responder?",o:["Los dos por igual, como coautores","Solo quien tuvo la idea","Solo quien hizo más daño"],c:0}}},
 {t:"EL DIRECTOR",corto:"Director",
  e:"No solo se responde por lo que se hace, también por lo que se deja de hacer cuando se tiene el deber de evitarlo: es la <b>posición de garante</b> (art. 25). Hay que probar que sabía y que podía impedirlo.",
  p:{
   'Fiscal':{q:"Te enteras de que el director sabía de los golpes. ¿Qué haces?",o:["Investigarlo: si debía y podía impedirlo, puede responder","Acusarlo de inmediato solo por ser el director","Nada: él no golpeó a nadie"],c:0},
   'Defensa':{q:"Si también defendieras al director, ¿qué alegarías?",o:["Que no hay prueba de que supiera ni de que pudiera impedirlo","Que un director nunca responde por sus empleados","Que Mateo se lo buscó por no participar"],c:0,
    e:"Para condenar a alguien por no actuar, la Fiscalía debe probar que <b>sabía, tenía el deber y podía impedirlo</b> (art. 25). Atacar esa prueba es la defensa correcta; decir que un jefe «nunca» responde es falso."},
   'Víctima':{q:"¿Piden que también investiguen al director?",o:["Sí: si sabía y no hizo nada, también falló","No, solo a quienes lo golpearon","No, basta con que lo despidan"],c:0},
   'Juez':{q:"El director sabía de los golpes y no actuó. ¿Puede responder penalmente?",o:["Sí, si tenía el deber y la posibilidad de impedirlo","No, porque no golpeó a nadie","No, basta con una sanción laboral"],c:0}}},
 {t:"EL DEBER DE CUIDAR",corto:"Garante",
  e:"Quien asume voluntariamente la protección de una persona (un centro de salud, un colegio, una clínica) queda obligado a cuidarla. Que Mateo entrara por su voluntad <b>no le quita</b> ese deber al centro (art. 25, num. 1).",
  p:{
   'Fiscal':{q:"Mateo entró voluntariamente. ¿Cómo sostienes que el centro debía cuidarlo?",o:["Quien asume cuidar a alguien queda obligado a protegerlo","Porque Mateo pagaba el tratamiento","No se puede sostener: él decidió entrar"],c:0},
   'Defensa':{q:"La Fiscalía dice que tus clientes debían proteger a Mateo. ¿Qué respondes?",o:["Que se revise qué funciones tenía cada uno, no un deber general","Que como entró voluntariamente nadie debía cuidarlo","Que eso le tocaba solo a la familia"],c:0,
    e:"El deber de cuidado existe, pero depende de la <b>función concreta</b> de cada persona (art. 25). Lo útil para la defensa es exigir que se pruebe qué le tocaba a cada uno, no negar el deber."},
   'Víctima':{q:"La familia confió a Mateo al centro. ¿Qué le exigen?",o:["Que respondan, porque asumieron cuidarlo","Nada: él decidió entrar","Solo que devuelvan el dinero"],c:0},
   'Juez':{q:"¿El personal del centro tenía el deber de cuidar a Mateo?",o:["Sí, quienes lo tenían a su cargo","No, él decidió entrar","Solo su familia debía cuidarlo"],c:0}}},
 {t:"¿QUÉ LO AGRAVA?",corto:"Agravantes",
  e:"La ley aumenta la pena cuando se <b>abusa de una posición de superioridad</b> o la víctima no puede defenderse bien, y cuando varias personas actúan juntas (art. 58).",
  p:{
   'Fiscal':{q:"¿Qué pides para que la pena sea mayor?",o:["Que abusaron de su poder sobre alguien vulnerable y actuaron en grupo","Que Mateo era famoso en redes","Nada adicional"],c:0},
   'Defensa':{q:"La Fiscalía pide aumentar la pena. ¿Qué respondes?",o:["Que no se castigue dos veces por el mismo hecho","Que los golpes eran parte de la terapia","Que Mateo era adulto y nada lo agrava"],c:0,
    e:"Un agravante no puede usarse si ese mismo hecho ya se tuvo en cuenta para definir el delito: es la prohibición de <b>doble valoración</b>. Decir que los golpes eran «terapia» no justifica nada."},
   'Víctima':{q:"¿Qué quieren que el juez tenga en cuenta?",o:["Que Mateo estaba indefenso y bajo su cuidado","Que Mateo era famoso en redes","Que la familia está sufriendo, nada más"],c:0},
   'Juez':{q:"¿Qué hace más grave lo que pasó?",o:["Abusaron de su poder sobre alguien vulnerable y actuaron en grupo","Que Mateo fuera famoso en redes","Nada, fue un caso común"],c:0}}},
 {t:"LAS PRUEBAS",corto:"Pruebas",
  e:"Todas suman: el <b>chat</b> muestra el acuerdo, los <b>audios</b> muestran cómo cambió Mateo, y la <b>enfermera y el testigo</b> confirman golpes y presión. Un caso se gana uniendo pruebas, no con una sola.",
  p:{
   'Fiscal':{q:"¿Qué prueba presentas primero?",o:["El chat entre Julián e Iván","Los audios de Mateo","El registro de la enfermera y el testigo"],c:-1},
   'Defensa':{q:"¿Qué prueba atacas primero?",o:["El chat: ¿cómo lo consiguió el exempleado? ¿es auténtico?","Los audios: Mateo pudo cambiar de opinión por otras razones","El testigo: ¿de verdad escuchó todo desde su cama?"],c:-1,
    e:"Las tres son estrategias válidas. La defensa revisa si la prueba se obtuvo <b>legalmente</b>, si es <b>auténtica</b> y si es <b>creíble</b>. Si el chat se obtuvo de forma ilegal, podría excluirse."},
   'Víctima':{q:"¿Qué aporta la familia al proceso?",o:["Los audios de Mateo","El testimonio de Laura","Las dos cosas"],c:2,
    e:"La víctima puede <b>aportar pruebas</b> y participar en el proceso. Los audios muestran cómo cambió la decisión de Mateo y Laura puede contar lo que él le dijo: juntos pesan más."},
   'Juez':{q:"¿Qué prueba te convence más?",o:["El chat entre Julián e Iván","Los audios de Mateo","El registro de la enfermera y el testigo"],c:-1}}},
 {t:"LA DECISIÓN FINAL",corto:"Decisión",
  e:"Una propuesta fuerte es <b>tortura</b> (art. 178: causar sufrimientos graves físicos o psicológicos) e <b>inducción al suicidio</b> (art. 107). La defensa dirá que Mateo decidió solo; la Fiscalía debe probar que la presión fue lo que lo llevó a esa decisión.",
  p:{
   'Fiscal':{q:"¿De qué acusas a Julián e Iván?",o:["Tortura e inducción al suicidio","Solo lesiones personales","De nada: Mateo decidió solo"],c:0},
   'Defensa':{q:"¿Cuál es tu argumento final?",o:["Que no se probó que la presión causara la decisión de Mateo","Que los golpes eran parte de la terapia","Que Mateo no es creíble por su adicción"],c:0,
    e:"La inducción al suicidio exige que la presión haya sido <b>eficaz</b> (art. 107). Cuestionar ese vínculo es la defensa técnica. Atacar a Mateo por su adicción o justificar los golpes no es defensa jurídica."},
   'Víctima':{q:"¿Qué piden al final del juicio?",o:["Condena, verdad y reparación para la familia","Solo una indemnización en dinero","Que cierren el centro, nada más"],c:0,
    e:"Las víctimas tienen derecho a <b>verdad, justicia y reparación</b>. Pueden pedir condena y además que se les repare el daño; no tienen que escoger una sola cosa."},
   'Juez':{q:"Con las pruebas del caso, ¿qué decides?",o:["Condenar por tortura e inducción al suicidio","Condenar solo por lesiones personales","Absolver: Mateo decidió solo"],c:0}}}
];
