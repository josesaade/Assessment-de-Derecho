// Contenido compartido por el celular (index.html) y el proyector (proyector.html)
window.ROLES=[
 {id:'Preinscrito',img:'preinscrito.png',grupo:'est',txt:'Serás un futuro estudiante de Derecho analizando su primer caso.'},
 {id:'Preinscrita',img:'preinscrita.png',grupo:'est',txt:'Serás una futura estudiante de Derecho analizando su primer caso.'},
 {id:'Padre de familia',img:'padre.png',grupo:'fam',txt:'Verás el caso como un padre que confía a su hijo a una institución.'},
 {id:'Madre de familia',img:'madre.png',grupo:'fam',txt:'Verás el caso como una madre que confía a su hijo a una institución.'}
];
window.LENS={est:'Piensa como futuro abogado o abogada:',fam:'Piensa como padre o madre que confía a su hijo a una institución:'};
window.STORY=[
 "Mateo tiene 24 años y es creador de contenido. Entra por su propia voluntad al centro de rehabilitación «Revivir» para superar su consumo de sustancias.",
 "Quiere recuperarse y volver a estudiar. En su primera llamada, le pide a su hermana Laura que averigüe la fecha de matrícula.",
 "Dentro del centro, el coordinador Julián y el monitor Iván lo insultan y lo humillan delante de los demás. Dos veces lo golpean por no querer participar en las sesiones.",
 "La enfermera le encuentra moretones y una herida en el labio que necesitó puntos. Julián dice que los golpes «son parte de la terapia».",
 "Además, Julián e Iván se ponen de acuerdo para presionarlo, día y noche, para que se quite la vida. Mateo les dice que quiere vivir y les pide que paren. Ellos siguen.",
 "Mateo le cuenta a Laura que empezó a pensar en hacerlo y le pide que lo saque de allí. Laura lo lleva a casa. Dos días después, Mateo muere por suicidio.",
 "En la investigación aparecen: los audios de Mateo, un chat entre Julián e Iván donde acuerdan seguir presionándolo, el registro de la enfermera y un compañero de cuarto que escuchó todo.",
 "Ahora te toca a ti. Responde 6 preguntas. No hay respuestas «malas»: queremos saber cómo piensas."
];
// c = índice de la respuesta sugerida (-1 = pregunta abierta, sin respuesta única)
window.Q=[
 {t:"¿QUIÉN RESPONDE?",corto:"Autoría",q:"Julián e Iván actuaron de acuerdo. ¿Cómo deberían responder?",
  o:["Los dos por igual, porque actuaron juntos","Solo quien tuvo la idea","Solo quien hizo más daño"],c:0,
  e:"Cuando dos personas se ponen de acuerdo y cada una aporta su parte, el Código Penal los trata como <b>coautores</b> (art. 29): responden los dos por el hecho completo."},
 {t:"EL DIRECTOR",corto:"Director",q:"Imagina que el director del centro sabía de los golpes y no hizo nada. ¿Debería responder penalmente?",
  o:["Sí, tenía el deber de proteger a Mateo","No, porque él no golpeó a nadie","No, basta con despedirlo"],c:0,
  e:"No solo se responde por lo que se hace, también por lo que se deja de hacer cuando se tiene el deber de evitarlo. Eso es la <b>posición de garante</b> (art. 25). Habría que probar que sabía y que podía impedirlo."},
 {t:"EL DEBER DE CUIDAR",corto:"Garante",q:"Mateo entró por su propia voluntad. ¿El personal del centro tenía el deber de cuidarlo?",
  o:["Sí, quienes lo tenían a su cargo","No, él decidió entrar","Solo su familia debía cuidarlo"],c:0,
  e:"Quien asume voluntariamente la protección de una persona (un centro de salud, un colegio, una clínica) queda obligado a cuidarla. Que Mateo entrara por su voluntad <b>no le quita</b> ese deber al centro (art. 25, num. 1)."},
 {t:"¿QUÉ LO AGRAVA?",corto:"Agravantes",q:"¿Qué hace más grave lo que pasó?",
  o:["Abusaron de su poder sobre alguien vulnerable y actuaron en grupo","Que Mateo fuera famoso en redes","Nada, fue un caso común"],c:0,
  e:"La ley aumenta la pena cuando se <b>abusa de una posición de superioridad</b> o la víctima no puede defenderse bien, y cuando varias personas actúan juntas (art. 58)."},
 {t:"LAS PRUEBAS",corto:"Pruebas",q:"Si fueras a un juicio, ¿qué prueba te parece más fuerte?",
  o:["El chat entre Julián e Iván","Los audios de Mateo","El registro de la enfermera y el testigo"],c:-1,
  e:"Todas suman: el <b>chat</b> muestra el acuerdo, los <b>audios</b> muestran cómo cambió Mateo, y la <b>enfermera y el testigo</b> confirman golpes y presión. En Derecho, un caso se gana uniendo pruebas, no con una sola."},
 {t:"TÚ ERES EL FISCAL",corto:"Imputación",q:"¿De qué acusarías a Julián e Iván?",
  o:["Tortura e inducción al suicidio","Solo lesiones personales","De nada, Mateo decidió solo"],c:0,
  e:"Una propuesta fuerte es <b>tortura</b> (art. 178: causar sufrimientos graves físicos o psicológicos) e <b>inducción al suicidio</b> (art. 107). La defensa dirá que Mateo decidió solo; la Fiscalía debe probar que la presión fue lo que lo llevó a esa decisión."}
];
