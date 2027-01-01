/* Demonstration only: all data stays in memory and resets on refresh. */
(() => {
  const root = document.getElementById('simulator');
  const screen = document.getElementById('sim-screen');
  if (!root || !screen) return;
  const dictionaries = {
    'pt-BR': ['DEMONSTRAÇÃO INTERATIVA','Escolha um veículo','Adicionar','Resumo do veículo','Óleo Motor','KM atual','Próxima manutenção','Troca de óleo','Registros','Novo registro','Combustível','Corridas','OBDII','Alerta de manutenção','Troca de óleo se aproxima','Ver registros','Voltar','Adicionar veículo','Nome do veículo','Salvar','Cancelar','Tipo de registro','Quilometragem','Registro adicionado','Abastecimento','Litros','Valor total (R$)','Salvar abastecimento','Último abastecimento','Simulação de corrida','Valor da corrida (R$)','Distância total (km)','Tempo total (min)','Calcular','por km','por hora','Avalie conforme seus critérios','Sensores OBDII','Motor','Temperatura','Bateria','Dados simulados','Digite um nome para o veículo.','Digite valores maiores que zero.','Seu veículo','Nenhum registro adicionado.','Conexão simulada','Selecionado'],
    'pt-PT': ['DEMONSTRAÇÃO INTERATIVA','Escolha um veículo','Adicionar','Resumo do veículo','Óleo do motor','Quilometragem atual','Próxima manutenção','Mudança de óleo','Registos','Novo registo','Combustível','Viagens','OBDII','Alerta de manutenção','A mudança de óleo aproxima-se','Ver registos','Voltar','Adicionar veículo','Nome do veículo','Guardar','Cancelar','Tipo de registo','Quilometragem','Registo adicionado','Abastecimento','Litros','Valor total (R$)','Guardar abastecimento','Último abastecimento','Simulação de viagem','Valor da viagem (R$)','Distância total (km)','Tempo total (min)','Calcular','por km','por hora','Avalie segundo os seus critérios','Sensores OBDII','Motor','Temperatura','Bateria','Dados simulados','Indique um nome para o veículo.','Indique valores superiores a zero.','O seu veículo','Nenhum registo adicionado.','Ligação simulada','Selecionado'],
    en: ['INTERACTIVE DEMO','Choose a vehicle','Add','Vehicle overview','Engine oil','Current mileage','Next maintenance','Oil change','Records','New record','Fuel','Ride offers','OBDII','Maintenance reminder','Oil change coming up','View records','Back','Add vehicle','Vehicle name','Save','Cancel','Record type','Mileage','Record added','Refueling','Liters','Total cost (R$)','Save refueling','Latest refueling','Ride simulation','Ride fare (R$)','Total distance (km)','Total time (min)','Calculate','per km','per hour','Evaluate using your own criteria','OBDII sensors','Engine','Temperature','Battery','Simulated data','Enter a vehicle name.','Enter values greater than zero.','Your vehicle','No records added.','Simulated connection','Selected'],
    es: ['DEMOSTRACIÓN INTERACTIVA','Elige un vehículo','Añadir','Resumen del vehículo','Aceite del motor','Kilometraje actual','Próximo mantenimiento','Cambio de aceite','Registros','Nuevo registro','Combustible','Viajes','OBDII','Aviso de mantenimiento','Se acerca el cambio de aceite','Ver registros','Volver','Añadir vehículo','Nombre del vehículo','Guardar','Cancelar','Tipo de registro','Kilometraje','Registro añadido','Repostaje','Litros','Costo total (R$)','Guardar repostaje','Último repostaje','Simulación de viaje','Valor del viaje (R$)','Distancia total (km)','Tiempo total (min)','Calcular','por km','por hora','Evalúa según tus criterios','Sensores OBDII','Motor','Temperatura','Batería','Datos simulados','Escribe un nombre para el vehículo.','Introduce valores mayores que cero.','Tu vehículo','Ningún registro añadido.','Conexión simulada','Seleccionado'],
    'zh-CN': ['互动演示','选择车辆','添加','车辆概览','发动机机油','当前里程','下次保养','更换机油','记录','新记录','燃料','订单','OBDII','保养提醒','即将更换机油','查看记录','返回','添加车辆','车辆名称','保存','取消','记录类型','里程','记录已添加','加油','升数','总金额 (R$)','保存加油','最近加油','订单模拟','订单金额 (R$)','总距离 (km)','总时间 (min)','计算','每公里','每小时','请按自己的条件评估','OBDII 传感器','发动机','温度','电池','模拟数据','请输入车辆名称。','请输入大于零的数值。','您的车辆','尚无记录。','模拟连接','已选择']
  };
  const extras = {
    'pt-BR':['Verde a partir de (R$/km)','Amarelo a partir de (R$/km)','Verde','Amarelo','Vermelho','Ajuste os limites para testar o semáforo.'],
    'pt-PT':['Verde a partir de (R$/km)','Amarelo a partir de (R$/km)','Verde','Amarelo','Vermelho','Ajuste os limites para testar o semáforo.'],
    en:['Green from (R$/km)','Yellow from (R$/km)','Green','Yellow','Red','Adjust the thresholds to try the traffic light.'],
    es:['Verde desde (R$/km)','Amarillo desde (R$/km)','Verde','Amarillo','Rojo','Ajusta los límites para probar el semáforo.'],
    'zh-CN':['绿色起点 (R$/km)','黄色起点 (R$/km)','绿色','黄色','红色','调整阈值以测试信号灯。']
  };
  Object.keys(dictionaries).forEach(lang => dictionaries[lang].push(...extras[lang]));
  const keys = dictionaries['pt-BR'];
  let language = document.documentElement.lang || 'pt-BR';
  const tr = text => { const i = keys.indexOf(text); return i < 0 ? text : (dictionaries[language] || keys)[i]; };
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const native = {
  "en": {
    "Tamanho do botão flutuante": "Floating button size",
    "Limite de gravações": "Recording limit",
    "Grande": "Large",
    "Médio": "Medium",
    "Pequeno": "Small",
    "Adicionar": "Add",
    "Adicionar veículo": "Add vehicle",
    "Cancelar": "Cancel",
    "Compactar cards": "Collapse cards",
    "Configurações": "Settings",
    "Descrição simples": "Simple description",
    "Gerar certificado": "Generate certificate",
    "Importar": "Import",
    "KM atual": "Current mileage",
    "Novo Registro": "New Record",
    "Adicionar Registro": "Add Record",
    "Outros": "Others",
    "Prazo óleo motor": "Engine oil interval",
    "Registros: mais novos primeiro": "Records: newest first",
    "Salvar": "Save",
    "Tema escuro": "Dark theme",
    "Toque para informar": "Tap to report",
    "Troca de fluido de freio": "Brake fluid change",
    "Troca de líquido de arrefecimento": "Coolant change",
    "Troca de óleo motor": "Engine oil change",
    "Óleo que usa": "Oil you use",
    "Seguro": "Insurance",
    "Seguradora": "Insurance company",
    "Registros": "Records",
    "Política de Privacidade": "Privacy Policy",
    "Sobre o AutoFicha": "About AutoFicha",
    "Desenvolvedor": "Developer",
    "Como chamar seu veículo?": "What would you like to call your vehicle?",
    "Destacar cards": "Highlight cards",
    "Card do seguro": "Insurance card",
    "Card de combustível": "Fuel card",
    "Combustível": "Fuel",
    "Nome": "Name",
    "Troca de bateria": "Battery replacement",
    "Ganhos por km": "Earnings per km",
    "Ganhos por hora": "Earnings per hour",
    "Nota do passageiro": "Passenger rating",
    "Mostrar na faixa": "Show on banner",
    "Valor por km": "Per km",
    "Valor por hora": "Per hour",
    "Valor por minuto": "Per minute",
    "m³": "m³",
    "Alertas e prazos": "Alerts and deadlines",
    "Card Único": "Single card",
    "Bateria": "Battery",
    "Especificação do óleo": "Oil specification",
    "Perfil e preferências": "Profile and preferences",
    "Troca de pneus": "Tire replacement",
    "Antecedência (dias)": "Advance notice (days)",
    "Apólice": "Policy",
    "Cadastrar": "Add",
    "Conectar a OBDII (ELM327)": "Connect to OBDII (ELM327)",
    "Editar": "Edit",
    "Exportar": "Export",
    "Gravação de segurança": "Safety recording",
    "Horário": "Time",
    "Idioma": "Language",
    "Importar / Exportar": "Import / Export",
    "Motorista Profissional": "Professional Driver",
    "Próxima troca de óleo": "Next oil change",
    "Quantidade": "Quantity",
    "Revise os limites.": "Check thresholds.",
    "Salvo na demonstração": "Saved in this demo",
    "Unidade": "Unit"
  },
  "es": {
    "Tamanho do botão flutuante": "Tamaño del botón flotante",
    "Limite de gravações": "Límite de grabaciones",
    "Grande": "Grande",
    "Médio": "Mediano",
    "Pequeno": "Pequeño",
    "Adicionar": "Añadir",
    "Adicionar veículo": "Añadir vehículo",
    "Cancelar": "Cancelar",
    "Compactar cards": "Contraer tarjetas",
    "Configurações": "Configuraciones",
    "Descrição simples": "Descripción sencilla",
    "Gerar certificado": "Generar certificado",
    "Importar": "Importar",
    "KM atual": "Kilometraje actual",
    "Novo Registro": "Nuevo registro",
    "Adicionar Registro": "Añadir registro",
    "Outros": "Otros",
    "Prazo óleo motor": "Plazo del aceite del motor",
    "Registros: mais novos primeiro": "Registros: los más recientes primero",
    "Salvar": "Guardar",
    "Tema escuro": "Tema oscuro",
    "Toque para informar": "Toca para informar",
    "Troca de fluido de freio": "Cambio de líquido de frenos",
    "Troca de líquido de arrefecimento": "Cambio del líquido refrigerante",
    "Troca de óleo motor": "Cambio de aceite del motor",
    "Óleo que usa": "Aceite que usa",
    "Seguro": "Seguro",
    "Seguradora": "Aseguradora",
    "Registros": "Registros",
    "Política de Privacidade": "Política de privacidad",
    "Sobre o AutoFicha": "Acerca de AutoFicha",
    "Desenvolvedor": "Desarrollador",
    "Como chamar seu veículo?": "¿Cómo quieres llamar a tu vehículo?",
    "Destacar cards": "Destacar tarjetas",
    "Card do seguro": "Tarjeta de seguro",
    "Card de combustível": "Tarjeta de combustible",
    "Combustível": "Combustible",
    "Nome": "Nombre",
    "Troca de bateria": "Cambio de batería",
    "Ganhos por km": "Ganancias por km",
    "Ganhos por hora": "Ganancias por hora",
    "Nota do passageiro": "Calificación del pasajero",
    "Mostrar na faixa": "Mostrar en la franja",
    "Valor por km": "Valor por km",
    "Valor por hora": "Valor por hora",
    "Valor por minuto": "Valor por minuto",
    "m³": "m³",
    "Alertas e prazos": "Alertas y plazos",
    "Card Único": "Tarjeta única",
    "Bateria": "Batería",
    "Especificação do óleo": "Especificación del aceite",
    "Perfil e preferências": "Perfil y preferencias",
    "Troca de pneus": "Cambio de neumáticos",
    "Antecedência (dias)": "Antelación (días)",
    "Apólice": "Póliza",
    "Cadastrar": "Registrar",
    "Conectar a OBDII (ELM327)": "Conectar a OBDII (ELM327)",
    "Editar": "Editar",
    "Exportar": "Exportar",
    "Gravação de segurança": "Grabación de seguridad",
    "Horário": "Hora",
    "Idioma": "Idioma",
    "Importar / Exportar": "Importar / Exportar",
    "Motorista Profissional": "Conductor profesional",
    "Próxima troca de óleo": "Próximo cambio de aceite",
    "Quantidade": "Cantidad",
    "Revise os limites.": "Revise los límites.",
    "Salvo na demonstração": "Guardado en la demo",
    "Unidade": "Unidad"
  },
  "zh-CN": {
    "Tamanho do botão flutuante": "悬浮按钮大小",
    "Limite de gravações": "录像数量限制",
    "Grande": "大",
    "Médio": "中",
    "Pequeno": "小",
    "Adicionar": "添加",
    "Adicionar veículo": "添加车辆",
    "Cancelar": "取消",
    "Compactar cards": "折叠卡片",
    "Configurações": "设置",
    "Descrição simples": "简单描述",
    "Gerar certificado": "生成证书",
    "Importar": "导入",
    "KM atual": "当前里程数",
    "Novo Registro": "新记录",
    "Adicionar Registro": "添加记录",
    "Outros": "其他",
    "Prazo óleo motor": "发动机机油更换期限",
    "Registros: mais novos primeiro": "记录：最新在前",
    "Salvar": "保存",
    "Tema escuro": "深色主题",
    "Toque para informar": "轻触以报告",
    "Troca de fluido de freio": "更换刹车油",
    "Troca de líquido de arrefecimento": "更换冷却液",
    "Troca de óleo motor": "更换发动机机油",
    "Óleo que usa": "使用的机油",
    "Seguro": "保险",
    "Seguradora": "保险公司",
    "Registros": "记录",
    "Política de Privacidade": "隐私政策",
    "Sobre o AutoFicha": "关于 AutoFicha",
    "Desenvolvedor": "开发者",
    "Como chamar seu veículo?": "您想如何称呼您的车辆？",
    "Destacar cards": "突出显示卡片",
    "Card do seguro": "保险卡片",
    "Card de combustível": "燃油卡片",
    "Combustível": "燃油",
    "Nome": "姓名",
    "Troca de bateria": "更换电池",
    "Ganhos por km": "每公里收入",
    "Ganhos por hora": "每小时收入",
    "Nota do passageiro": "乘客评分",
    "Mostrar na faixa": "在横幅中显示",
    "Valor por km": "每公里金额",
    "Valor por hora": "每小时金额",
    "Valor por minuto": "每分钟金额",
    "m³": "立方米",
    "Alertas e prazos": "提醒与期限",
    "Card Único": "单一卡片",
    "Bateria": "电池",
    "Especificação do óleo": "机油规格",
    "Perfil e preferências": "个人资料和偏好设置",
    "Troca de pneus": "更换轮胎",
    "Antecedência (dias)": "提前天数",
    "Apólice": "保单",
    "Cadastrar": "添加",
    "Conectar a OBDII (ELM327)": "连接 OBDII (ELM327)",
    "Editar": "编辑",
    "Exportar": "导出",
    "Gravação de segurança": "安全录像",
    "Horário": "时间",
    "Idioma": "语言",
    "Importar / Exportar": "导入 / 导出",
    "Motorista Profissional": "专业司机",
    "Próxima troca de óleo": "下次换油",
    "Quantidade": "数量",
    "Revise os limites.": "请检查阈值。",
    "Salvo na demonstração": "已保存到演示",
    "Unidade": "单位"
  },
  "pt-PT": {
    "Tamanho do botão flutuante": "Tamanho do botão flutuante",
    "Limite de gravações": "Limite de gravações",
    "Grande": "Grande",
    "Médio": "Médio",
    "Pequeno": "Pequeno",
    "Adicionar veículo": "Adicionar veículo",
    "Adicionar": "Adicionar",
    "Salvar": "Guardar",
    "Cancelar": "Cancelar",
    "Configurações": "Definições",
    "Alertas e prazos": "Alertas e prazos",
    "Registros": "Registos",
    "Novo Registro": "Novo registo",
    "Adicionar Registro": "Adicionar registo",
    "Registros: mais novos primeiro": "Registos: mais recentes primeiro",
    "Como chamar seu veículo?": "Como chamar o seu veículo?",
    "KM atual": "Quilometragem atual",
    "Óleo que usa": "Óleo utilizado",
    "Troca de óleo motor": "Mudança de óleo do motor",
    "Troca de fluido de freio": "Mudança do líquido dos travões",
    "Troca de líquido de arrefecimento": "Mudança do líquido de refrigeração",
    "Troca de bateria": "Substituição da bateria",
    "Troca de pneus": "Substituição dos pneus",
    "Combustível": "Combustível",
    "Seguro": "Seguro",
    "Seguradora": "Seguradora",
    "Editar": "Editar",
    "Tema escuro": "Tema escuro",
    "Política de Privacidade": "Política de Privacidade",
    "Sobre o AutoFicha": "Sobre o AutoFicha",
    "Desenvolvedor": "Programador",
    "Importar / Exportar": "Importar / Exportar",
    "Importar": "Importar",
    "Exportar": "Exportar",
    "Gerar certificado": "Gerar certificado",
    "Nome": "Nome",
    "Motorista Profissional": "Motorista profissional",
    "Perfil e preferências": "Perfil e preferências",
    "Antecedência (dias)": "Antecedência (dias)",
    "Apólice": "Apólice",
    "Cadastrar": "Registar",
    "Conectar a OBDII (ELM327)": "Ligar a OBDII (ELM327)",
    "Gravação de segurança": "Gravação de segurança",
    "Horário": "Hora",
    "Idioma": "Idioma",
    "Próxima troca de óleo": "Próxima mudança de óleo",
    "Quantidade": "Quantidade",
    "Revise os limites.": "Verifique os limites.",
    "Salvo na demonstração": "Guardado na demonstração",
    "Unidade": "Unidade"
  }
};
  const hints={
    'pt-BR':['A cópia fica só nesta página. Importar restaura os veículos da cópia.','Teste Pro: 30 dias','Manutenção organizada, seu veículo em dia.','Voltar à ficha','Acessórios e serviços','Desfazer'],
    'pt-PT':['A cópia fica apenas nesta página. Importar repõe os veículos da cópia.','Teste Pro: 30 dias','Manutenção organizada, veículo em dia.','Voltar à ficha','Acessórios e serviços','Anular'],
    en:['The copy stays on this page. Import restores the vehicles in the copy.','Pro trial: 30 days','Organized maintenance, up-to-date vehicle.','Back to vehicle','Accessories and services','Undo'],
    es:['La copia solo se guarda en esta página. Importar restaura los vehículos de la copia.','Prueba Pro: 30 días','Mantenimiento organizado, vehículo al día.','Volver a la ficha','Accesorios y servicios','Deshacer'],
    'zh-CN':['副本仅保存在本页面。导入会恢复副本中的车辆。','专业版试用：30 天','有序保养，车况常新。','返回车辆','配件和服务','撤销']
  };
  const hint=n=>(hints[language]||hints['pt-BR'])[n];
  const panelLabels = {"en": {"Funções": "Features", "Aparência": "Appearance", "Mais": "More", "Ferramentas": "Tools", "Análise das ofertas": "Offer analysis", "Faixa": "Banner", "Vermelho abaixo de": "Red below", "Verde a partir de": "Green from", "Testar faixa": "Test banner", "Fechar": "Close"}, "es": {"Funções": "Funciones", "Aparência": "Apariencia", "Mais": "Más", "Ferramentas": "Herramientas", "Análise das ofertas": "Análisis de ofertas", "Faixa": "Franja", "Vermelho abaixo de": "Rojo por debajo de", "Verde a partir de": "Verde a partir de", "Testar faixa": "Probar franja", "Fechar": "Cerrar"}, "zh-CN": {"Funções": "功能", "Aparência": "外观", "Mais": "更多", "Ferramentas": "工具", "Análise das ofertas": "订单分析", "Faixa": "横幅", "Vermelho abaixo de": "低于此值为红色", "Verde a partir de": "达到此值为绿色", "Testar faixa": "测试提示条", "Fechar": "关闭"}, "pt-PT": {"Funções": "Funções", "Aparência": "Aparência", "Mais": "Mais", "Ferramentas": "Ferramentas", "Análise das ofertas": "Análise das ofertas", "Faixa": "Faixa", "Fechar": "Fechar"}};
  for(const [lang,record,search,fill] of [['en','Silent recording','Search','Refuel'],['es','Grabación silenciosa','Buscar','Repostar'],['pt-PT','Gravação silenciosa','Pesquisar','Abastecer'],['zh-CN','静默录像','搜索','加油']]){
    Object.assign(panelLabels[lang],{'Gravação silenciosa':record,'Buscar':search,'Abastecer':fill});
  }
  const text = value => panelLabels[language]?.[value] || native[language]?.[value] || summaryTexts[language]?.[value] || translated(tr(value), language);
  const L = value => esc(text(value));
  const types = ['Troca de óleo motor','Troca de fluido de freio','Troca de líquido de arrefecimento','Troca de bateria','Troca de pneus','Outros'];
  const toggles = {
    driver:'Motorista Profissional', obd:'Conectar a OBDII (ELM327)', shared:'Veículo compartilhado', dark:'Tema escuro',
    simple:'Descrição simples', newest:'Registros: mais novos primeiro', highlight:'Destacar cards',
    compact:'Compactar cards', single:'Card Único', insurance:'Card do seguro', fuel:'Card de combustível'
  };
  const prefs = {dark:true,single:true,driver:true,simple:true, insurance:true, unit:'km', pressure:'PSI', format:'DD/MM/AAAA',
    clock:'24 horas', name:'', low:1.4, high:1.8, hourLow:35, hourHigh:40, ratingLow:4.6, ratingHigh:4.9,
    kmRate:true, hourly:true, rating:true, duration:8, opacity:95, oil:true, distance:true, next:true};
  const vehicle = name => ({name,km:0,oil:'',records:[],fills:[],insurance:'',days:7,time:'09:00',interval:10000});
  const cars = ['Tracker Uber','BYD Família','Bugre'].map(vehicle);
  Object.assign(cars[0],{km:48500,fills:[
    {place:'Posto Azul',qty:30,unit:'L',km:48000,cost:180,date:'2026-11-01'},
    {place:'Posto Verde',qty:35,unit:'L',km:48420,cost:210,date:'2026-12-01'}],oil:'5W-30',insurance:'Auto • 2027',records:[
    {type:0,km:40000,interval:10000,date:'2026-08-15',notes:''},
    {type:4,km:45000,interval:40000,date:'2026-10-10',notes:''}]});
  let fuelList=false,car=cars[0], page='home', stack=[], editing=-1, type=0, backup, ownLanguage='';
  const menu=root.querySelector('[data-go="menu"]');
  const flag=root.querySelector('[data-go="language"]');
  const btn=(go,title,cls='af-row',attrs='')=>`<button type="button" class="${cls}" data-go="${go}" ${attrs}>${L(title)}</button>`;
  const field=(name,title,value='',kind='text',attrs='required')=>`<label class="sim-field">${L(title)}<input name="${name}" type="${kind}" value="${esc(value)}" ${kind==='number'?'min="0" step="any" inputmode="decimal"':'maxlength="55"'} ${attrs}></label>`;
  const choice=(key,title,items)=>`<label class="sim-field">${L(title)}<select name="${key}">${items.map(v=>`<option value="${esc(v)}" ${prefs[key]===v?'selected':''}>${L(v)}</option>`).join('')}</select></label>`;
  const form=(content,submit='Salvar')=>`<form>${content}<p class="sim-error" role="alert"></p><div class="af-actions">${btn('back','Cancelar','af-cancel')}<button class="af-add">${L(submit)}</button></div></form>`;
  const toggle=(k,title=toggles[k])=>`<label class="af-row">${L(title)}<input type="checkbox" role="switch" data-setting="${k}" ${(k==='shared'?car.shared:prefs[k])?'checked':''}></label>`;
  const unit=()=>prefs.unit;
  const distance=km=>Math.round(km/(unit()==='mi'?1.609344:1));
  const kmValue=v=>Math.round(Number(v)*(unit()==='mi'?1.609344:1));
  const fmt=n=>Number(n).toLocaleString(language,{maximumFractionDigits:2});
  const amount=n=>Number(n).toLocaleString(language,{minimumFractionDigits:2,maximumFractionDigits:2});
  const mileage=n=>fmt(distance(n))+' '+unit();
  const date=d=>{const [y,m,day]=d.split('-');return (prefs.format.startsWith('DD')?[day,m,y]:[m,day,y]).join('/')};
  const simulated=()=>`<small class="af-note">● ${L('Dados simulados')}</small>`;
  const tile=(go,label,value,attrs='')=>`<button class="af-tile" data-go="${go}" ${attrs}><span>${L(label)} <i>✎</i></span><strong>${value||L('Toque para informar')}</strong></button>`;
  const titleOf=r=>r.type===5?esc(r.custom):L(types[r.type]);
  function recordRow(r,i){
    const next=r.km+r.interval;
    return `<button data-go="edit" data-index="${i}" class="af-tile ${prefs.highlight?'af-highlight':''}">
      <span>${titleOf(r)} <i>✎</i></span>
      ${prefs.compact?'':`<strong>${date(r.date)} · ${mileage(r.km)}</strong>${r.notes?`<small>${esc(r.notes)}</small>`:''}`}
      ${r.interval?`<small class="${next<=car.km?'af-due':''}">${L('Próxima manutenção')} · ${prefs.simple?mileage(next):mileage(next)+' ('+mileage(next-car.km)+')'}</small>`:''}</button>`;
  }
  const summaryFields = ["Última troca de óleo", "KM da troca de óleo", "Especificação do óleo", "Filtro de óleo trocado", "KM atual", "Próxima troca de óleo", "Última troca do fluido de freio", "KM da troca de fluido de freio", "Especificação do fluido de freio", "Pastilhas trocadas", "Próxima troca do fluido de freio", "Última troca do arrefecimento", "KM da troca do arrefecimento", "Líquido de arrefecimento usado", "Próxima troca do arrefecimento", "Última troca de bateria", "KM da troca de bateria", "Marca da bateria", "Amperagem da bateria", "Próxima troca da bateria", "Última calibragem", "Próxima calibragem", "Último abastecimento ou recarga", "Consumo", "Custo do último abastecimento ou recarga", "Combustível ou energia", "Seguradora", "Apólice", "Término do seguro", "Telefone do seguro", "WhatsApp do seguro", "Data da troca de pneus", "Pneus trocados", "Valor da troca de pneus", "Próxima troca de pneus", "Pressão dianteira", "Pressão traseira"];
  const summaryTexts = {"en": {"KM atual": "Current mileage", "Não": "No", "Próxima": "Next", "Seguro": "Insurance", "Seguradora": "Insurance company", "Combustível": "Fuel", "Filtro de óleo trocado": "Oil filter replaced", "Itens do Card Único": "Single card items", "Fluido de freio": "Brake fluid", "Líquido de arrefecimento": "Coolant", "Bateria": "Battery", "Calibragem dos pneus": "Tire pressure", "Última calibragem": "Last pressure check", "Próxima calibragem": "Next pressure check", "Registrar": "Record", "Última troca": "Last service", "Trocou filtro": "Filter replaced", "Próxima troca": "Next service", "Trocou pastilhas": "Brake pads replaced", "Fluido utilizado": "Fluid used", "Marca": "Brand", "Último abastecimento": "Last refueling", "Última recarga": "Last charge", "Consumo": "Efficiency", "Energia elétrica": "Electric energy", "Empresa": "Insurer", "Término": "Expiry", "Marca da bateria": "Battery brand", "Amperagem da bateria": "Battery rating", "Ative o Card Único para escolher os itens.": "Enable Single card to choose items.", "Próxima troca da bateria": "Next battery replacement", "Especificação": "Specification", "Especificação do óleo": "Oil specification", "Especificação do fluido de freio": "Brake fluid specification", "Custo do último abastecimento ou recarga": "Last refueling or charging cost", "Custo": "Cost", "Última": "Last", "Óleo Motor": "Engine oil", "Dianteiros": "Front", "Traseiros": "Rear", "Pressão dianteira": "Front tire pressure", "Pressão traseira": "Rear tire pressure"}, "es": {"KM atual": "Kilometraje actual", "Não": "No", "Próxima": "Próxima", "Seguro": "Seguro", "Seguradora": "Aseguradora", "Combustível": "Combustible", "Filtro de óleo trocado": "Filtro de aceite cambiado", "Itens do Card Único": "Elementos de tarjeta única", "Fluido de freio": "Líquido de frenos", "Líquido de arrefecimento": "Líquido refrigerante", "Bateria": "Batería", "Calibragem dos pneus": "Presión de neumáticos", "Última calibragem": "Última revisión", "Próxima calibragem": "Próxima revisión", "Registrar": "Registrar", "Última troca": "Último cambio", "Trocou filtro": "Filtro cambiado", "Próxima troca": "Próximo cambio", "Trocou pastilhas": "Pastillas cambiadas", "Fluido utilizado": "Líquido utilizado", "Marca": "Marca", "Último abastecimento": "Último repostaje", "Última recarga": "Última recarga", "Consumo": "Consumo", "Energia elétrica": "Energía eléctrica", "Empresa": "Aseguradora", "Término": "Vencimiento", "Marca da bateria": "Marca de la batería", "Amperagem da bateria": "Amperaje de la batería", "Ative o Card Único para escolher os itens.": "Active Tarjeta única para elegir elementos.", "Próxima troca da bateria": "Próximo cambio de batería", "Especificação": "Especificación", "Especificação do óleo": "Especificación del aceite", "Especificação do fluido de freio": "Especificación del líquido de frenos", "Custo do último abastecimento ou recarga": "Costo del último repostaje o recarga", "Custo": "Costo", "Última": "Última", "Óleo Motor": "Aceite del motor", "Dianteiros": "Delanteros", "Traseiros": "Traseros", "Pressão dianteira": "Presión delantera", "Pressão traseira": "Presión trasera"}, "zh-CN": {"KM atual": "当前里程数", "Não": "否", "Próxima": "下次", "Seguro": "保险", "Seguradora": "保险公司", "Combustível": "燃油", "Filtro de óleo trocado": "已更换机油滤清器", "Itens do Card Único": "单一卡片项目", "Fluido de freio": "刹车油", "Líquido de arrefecimento": "冷却液", "Bateria": "电池", "Calibragem dos pneus": "轮胎气压", "Última calibragem": "上次检查", "Próxima calibragem": "下次检查", "Registrar": "记录", "Última troca": "上次更换", "Trocou filtro": "更换滤芯", "Próxima troca": "下次更换", "Trocou pastilhas": "更换刹车片", "Fluido utilizado": "使用的液体", "Marca": "品牌", "Último abastecimento": "上次加油", "Última recarga": "上次充电", "Consumo": "能耗", "Energia elétrica": "电能", "Empresa": "保险公司", "Término": "到期日", "Marca da bateria": "电池品牌", "Amperagem da bateria": "电池容量", "Ative o Card Único para escolher os itens.": "启用单一卡片以选择项目。", "Próxima troca da bateria": "下次更换电池", "Especificação": "规格", "Especificação do óleo": "机油规格", "Especificação do fluido de freio": "刹车油规格", "Custo do último abastecimento ou recarga": "上次加油或充电费用", "Custo": "费用", "Última": "上次", "Óleo Motor": "发动机机油", "Dianteiros": "前轮", "Traseiros": "后轮", "Pressão dianteira": "前轮气压", "Pressão traseira": "后轮气压"}, "pt-PT": {"Registrar": "Registar", "KM atual": "Quilometragem atual", "Óleo Motor": "Óleo Motor", "Fluido de freio": "Líquido dos travões", "Líquido de arrefecimento": "Líquido de refrigeração", "Trocou filtro": "Filtro substituído", "Pneus & Calibragem": "Pneus e pressão", "Calibragem dos pneus": "Pressão dos pneus", "Última troca": "Última mudança", "Próxima troca": "Próxima mudança", "Próxima": "Próxima", "Última": "Última", "Especificação": "Especificação", "Pneus trocados": "Pneus substituídos", "Combustível": "Combustível", "Seguro": "Seguro", "Seguradora": "Seguradora", "Adicionar anexo": "Adicionar anexo", "Dianteiros": "Dianteiros", "Traseiros": "Traseiros", "Pressão dianteira": "Pressão dianteira", "Pressão traseira": "Pressão traseira"}};
  const caption = s => esc(summaryTexts[language]?.[s] || text(s));
  const enabled = i => prefs.summary?.[i] !== false;
  const today = () => new Date().toLocaleDateString('sv-SE');
  const latest = i => car.records.reduce((best,r,n)=>r.type===i && (best<0||r.date>=car.records[best].date)?n:best,-1);
  const extraFields = [
    [['filter','Trocou filtro','check']],
    [['fluid','Especificação do fluido de freio'],['pads','Trocou pastilhas','check']],
    [['fluid','Líquido de arrefecimento usado']],
    [['brand','Marca da bateria'],['amps','Amperagem da bateria','number']],
    [['count','Pneus trocados','number'],['price','Valor da troca de pneus','number']]
  ];
  const extrasFor = (r,i) => (extraFields[i]||[]).map(([k,title,kind])=>kind==='check'
    ? `<label class="af-row">${caption(title)}<input type="checkbox" name="${k}" ${r[k]?'checked':''}></label>`
    : field(k,summaryTexts[language]?.[title]||title,r[k]||'',kind||'text','')).join('');
  const pressure = n => n ? fmt(prefs.pressure==='bar'?n/14.5038:n)+' '+prefs.pressure : '';
  const docs=new WeakMap();
  let docGroup=0;
  function unified(){
    const f=car.fills.at(-1), energy=f?.unit==='kWh';
    const names=['Óleo Motor','Fluido de freio','Líquido de arrefecimento','Bateria','Pneus & Calibragem',energy?'Energia':'Combustível','Seguro'];
    const day=d=>d?date(d):'—';
    const nextDate=car.calibration?new Date(car.calibration+'T12:00:00') : null;
    if(nextDate)nextDate.setDate(nextDate.getDate()+7);
    const upcoming=day(nextDate?.toLocaleDateString('sv-SE'));
    const prev=car.fills.slice(0,-1).reverse().find(v=>v.unit===f.unit&&v.km<f.km);
    const usage=prev?amount((f.km-prev.km)/(unit()==='mi'?1.609344:1)/f.qty)+' '+unit()+'/'+f.unit:'—';
    const yes=v=>v==null?'—':caption(v?'Sim':'Não');
    return '<div class="uc">'+names.map((name,i)=>{
      const ids=[[0,6],[6,11],[11,15],[15,20],[20,22],[22,26],[26,31]][i];
      if(!summaryFields.some((_,j)=>enabled(j)&&((j>=ids[0]&&j<ids[1])||(i===4&&j>=31))))return '';
      const open=!!car.open?.[i], r=car.records[latest(i)]||{};
      const target=r.interval?mileage(r.km+r.interval):'—';
      const spec=i===0&&enabled(2)?car.oil:i===1&&enabled(8)?r.fluid:'';
      const summary=enabled([5,10,14,19,21,23,28][i])?caption(i===5?'Consumo':i===6?'Término':'Próxima')+': '+(i===4?upcoming:i===5?usage:i===6?day(car.end):target):'';
      const attr=`data-index="${i}"`;
      const action=i===5?'fuel':i===6?'insurance':'service';
      const pair=(...cells)=>{
        const visible=cells.filter(([k])=>enabled(k));
        if(!visible.length)return '';
        return '<div class="uc-line">'+visible.map(([k,label,value,to=action])=>{
          const content=caption(label)+': '+(value||'—');
          return to?`<button data-go="${to}" ${attr}>${content}</button>`:`<span>${content}</span>`;
        }).join('')+'</div>';
      };
      const reg=(to,desc)=>`<button class="uc-reg" data-go="${to}" ${attr} aria-label="${caption('Registrar')} — ${caption(desc)}">${caption('Registrar')}</button>`;
      let details='';
      if(i<4){
        details=pair([ids[0],'Última troca',day(r.date)],[ids[1]-1,'Próxima troca',target]);
        if(i===0)details+=pair([2,'Especificação',esc(car.oil),'oil'],[3,'Trocou filtro',yes(r.filter)])+pair([4,'KM atual',car.km?mileage(car.km):'','km']);
        if(i===1)details+=pair([8,'Especificação',esc(r.fluid||'')],[9,'Trocou pastilhas',yes(r.pads)]);
        if(i===2)details+=pair([13,'Fluido utilizado',esc(r.fluid||'')]);
        if(i===3)details+=pair([17,'Marca',esc(r.brand||'')],[18,'Amperagem',r.amps]);
      }else if(i===4){
        details=pair([31,'Troca',day(r.date)],[32,'Pneus trocados',r.count])+pair([33,'Valor',r.price?'R$ '+amount(r.price):''],[34,'Próxima troca',target]);
      }else if(i===5){
        details=pair([22,energy?'Última recarga':'Último abastecimento',day(f?.date)],[23,'Consumo',usage])+pair([24,'Custo',f?'R$ '+amount(f.cost):''],[25,energy?'Tipo':'Combustível',energy?caption('Energia elétrica'):esc(f?.kind||'')]);
      }else{
        details=pair([26,'Empresa',esc(car.insurance)],[27,'Apólice',esc(car.policy||'')])+pair([28,'Término',day(car.end)],[29,'Telefone',esc(car.phone||'')])+pair([30,'WhatsApp',esc(car.whatsapp||'')]);
      }
      details+='<div class="uc-register">'+reg(i<5?'new':action,types[i]&&i<5?types[i]:name)+'</div>';
      if(i===4){
        details+=pair([35,'Dianteiros',pressure(car.front),'pressure'],[36,'Traseiros',pressure(car.rear),'pressure']);
        if(enabled(20)||enabled(21))details+='<div class="uc-cal">'+pair([20,'Última',day(car.calibration),null],[21,'Próxima',upcoming,null])+reg('calibrate','Calibragem dos pneus')+'</div>';
      }
      return `<section><div class="uc-head"><button data-go="expand" ${attr} aria-expanded="${open}"><b>${caption(name)}${!open&&spec?' · '+esc(spec):''}</b><span>${summary}</span></button>
        <button class="uc-clip" data-go="clip" ${attr} aria-label="${caption('Adicionar anexo')} — ${caption(name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.5,6.5L8.91,14.09a2,2 0,0 0,2.83 2.83l7.07,-7.07a4,4 0,0 0,-5.66 -5.66l-7.78,7.78a6,6 0,0 0,8.49 8.49l6.36,-6.36 -1.41,-1.41 -6.36,6.36a4,4 0,0 1,-5.66 -5.66l7.78,-7.78a2,2 0,0 1,2.83 2.83l-7.07,7.07z"/></svg></button></div>
        ${open?details:''}</section>`;
    }).join('')+'</div>';
  }
  function home(){
    const active=cars.indexOf(car);
    const tabs=cars.map((v,i)=>`<button data-go="car" data-index="${i}" aria-pressed="${i===active}">${esc(v.name)}</button>`).join('');
    const oil=tile('oil','Óleo que usa',esc(car.oil)), km=tile('km','KM atual',car.km?mileage(car.km):'');
    const ins=tile('insurance','Seguro',esc(car.insurance)||L('Cadastrar'));
    const last=car.fills.at(-1);
    const fuel=tile('fuel','Combustível',last?fmt(last.qty)+' '+last.unit+' · R$ '+amount(last.cost):L('Adicionar'));
    const basic=prefs.single?unified():`<div class="af-pair">${oil}${km}</div>${prefs.insurance?ins:''}${prefs.fuel?fuel:''}`;
    return `<div class="af-tabs"><div>${tabs}</div><button class="af-next" data-go="nextCar" aria-label="${L('Escolha um veículo')}">›</button>${btn('add','+ veículo','af-add')}</div>
      ${basic}
      ${prefs.driver?btn('ride','Simulação de corrida','af-add'):''}${prefs.obd?btn('sensors','Sensores OBDII'):''}
      <div class="af-find"><button data-go="listSwitch">${L(fuelList?'Combustível':'Registros')} ⇄</button><input type="search" aria-label="${L('Buscar')}" placeholder="${L('Buscar')}"></div>
      <div class="af-entries">${fuelList?fills():records()}</div>`;
  }
  function fills(){
    const rows=car.fills.map(f=>`<div class="af-row"><span>${esc(f.place||f.kind||text('Combustível'))}<br>${date(f.date)}</span><b>${fmt(f.qty)} ${esc(f.unit)} · R$ ${amount(f.cost)}</b></div>`);
    return (prefs.newest?rows.reverse():rows).join('');
  }
  function records(){
    const list=car.records.map(recordRow);
    return (prefs.newest?list.reverse():list).join('');
  }
const criteria={'Ganhos por km':[140,180,500],'Ganhos por hora':[3500,4000,10000],'Nota do passageiro':[460,490,500]};
let draft={};
function limits(name){
 const [l,h,max]=criteria[name],lo=draft[name+0]??l,hi=draft[name+1]??h;
 return [lo,hi,Math.max(max,hi)];
}
const limitText=v=>(v/100).toFixed(2).replace('.',',');
function limitCard(name){
 const [l,h,m]=limits(name);
 return '<div class="limits" data-name="'+name+'"><b>'+L(name)+'</b>'+['Vermelho abaixo de','Verde a partir de'].map((label,i)=>'<label>'+L(label)+'<input name="'+metrics.find(m=>m[2]===name)[i]+'" inputmode="decimal" aria-label="'+L(name)+' · '+L(label)+'" value="'+limitText(i?h:l)+'"></label>').join('')+'<div class="rail" style="--lo:'+100*l/m+'%;--hi:'+100*h/m+'%"><i></i><i></i></div></div>';
}
function bindLimit(box){
 const name=box.dataset.name,rail=box.querySelector('.rail'),fields=box.querySelectorAll('input');
 let active=-1;
 function change(i,v){
  let [l,h,m]=limits(name);
  if(Number.isFinite(v))draft[name+i]=i?Math.max(l+1,Math.min(name==='Nota do passageiro'?500:1000000,v)):Math.max(0,Math.min(h-1,v));
  const [low,high,max]=limits(name);
  fields[0].value=limitText(low);fields[1].value=limitText(high);
  rail.style.setProperty('--lo',100*low/max+'%');rail.style.setProperty('--hi',100*high/max+'%');
 }
 fields.forEach((field,i)=>{
  field.oninput=e=>e.stopPropagation();
  field.onchange=()=>change(i,field.value.trim()?Math.round(Number(field.value.replace(',','.'))*100):NaN);
  field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();field.blur()}};
 });
 function value(e){const r=rail.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*limits(name)[2])}
 rail.onpointerdown=e=>{
  if(!e.isPrimary)return;
  const [l,h]=limits(name),v=value(e);active=Math.abs(v-l)<=Math.abs(v-h)?0:1;
  rail.setPointerCapture(e.pointerId);rail.children[active].classList.add('drag');change(active,v);
 };
 rail.onpointermove=e=>{if(active>=0&&e.isPrimary)change(active,value(e))};
 rail.onlostpointercapture=()=>{if(active>=0)rail.children[active].classList.remove('drag');active=-1};

}

  const section=name=>'<h3>'+L(name)+'</h3>';
  const split=k=>'<div class="af-split">'+btn(k,toggles[k])+'<input type="checkbox" role="switch" aria-label="'+L(toggles[k])+'" data-setting="'+k+'" '+(prefs[k]?'checked':'')+'></div>';
  const phone=root.querySelector('.sim-phone');
  const inPanel=()=>page==='menu'||stack.includes('menu');
  function testBanner(){
    phone.querySelector('.af-preview')?.remove();
    const f=screen.querySelector('form').elements;
    const strip=document.createElement('div');
    strip.className='af-strip af-preview';strip.setAttribute('role','status');
    const entries=[['kmRate',235,0,'R$ '+amount(2.35)+'/km'],['hourly',5200,1,'R$ 52/h'],['minute',5200,1,'R$ '+amount(52/60)+'/min'],['rating',493,2,'★ '+amount(4.93)]];
    for(const [key,value,i,label] of entries){
      if(!prefs[key])continue;
      const [lo,hi]=limits(metrics[i][2]),b=document.createElement('b');
      b.className=value<lo?'bad':value>=hi?'good':'mid';b.textContent=label;strip.append(b);
    }
    if(!strip.childElementCount)strip.textContent=text('Mostrar na faixa');
    strip.style.opacity=Math.max(.3,f.opacity.value/100);
    phone.append(strip);setTimeout(()=>strip.remove(),f.duration.value*1000);
  }
  function settings(){
    return ['driver','obd','shared','single','dark','simple','newest','highlight','compact','insurance','fuel'].map(k=>{
      if(k==='driver'||k==='dark')return section(k==='driver'?'Funções':'Aparência')+(k==='dark'?toggle(k):split(k));
      if(prefs.single&&['insurance','fuel'].includes(k))return '';
      if(k==='shared')return `<div class="af-split">${btn('drive',toggles[k])}<input type="checkbox" role="switch" aria-label="${L(toggles[k])}" data-setting="shared" ${car.shared?'checked':''}></div>`;
      if(['obd','single'].includes(k))return split(k);
      return toggle(k);
    }).join('')+section('Mais')+btn('profile','Perfil e preferências')+btn('certificate','Gerar certificado')+btn('transfer','Importar / Exportar')+btn('about','Sobre');
  }
  const labels={scan:'Digitalização Inteligente',review:'Digitalização Inteligente',saved:'Registro salvo na demonstração',drive:'Backup e compartilhamento',refuse:'Recusa automática de corridas',invites:'Encaminhar convite',menu:'Configurações',language:'Idioma',profile:'Perfil e preferências',alerts:'Alertas e prazos',
    add:'Adicionar veículo',oil:'Óleo que usa',km:'KM atual',insurance:'Seguro',fuel:'Abastecimento',
    choose:'Novo Registro',edit:'Editar',driver:'Motorista Profissional',ride:'Simulação de corrida',
    single:'Itens do Card Único',pressure:'Calibragem dos pneus',clip:'Adicionar anexo',obd:'OBDII',sensors:'Sensores OBDII',about:'Sobre o AutoFicha',
    certificate:'Gerar certificado',transfer:'Importar / Exportar',records:'Registros',security:'Gravação silenciosa'};
  const metrics=[['low','high','Ganhos por km'],['hourLow','hourHigh','Ganhos por hora'],['ratingLow','ratingHigh','Nota do passageiro']];
  const samples=[
    {title:'Cupom de abastecimento',place:'Posto Horizonte',kind:'Gasolina aditivada',unit:'L',price:6.29,qty:40,file:'cupom.jpg'},
    {title:'Comprovante de recarga',place:'Estação Solar',kind:'Energia elétrica',unit:'kWh',price:2.10,qty:20.5,file:'recarga.pdf'}
  ];
  let sample;
  function scanReview(){
    const {title,place,kind,unit:u,price,qty,day,odo}=sample;
    const total=+(price*qty).toFixed(2);
    return simulated()+`<strong>${L(title)}</strong><p>${L('Confira os campos antes de salvar.')}</p>
      <details class="scan-text"><summary>${L('Ver texto reconhecido')}</summary>
      <div>${place}<br>${date(day)} · ${mileage(odo)}<br>${L(kind)}<br>${fmt(qty)} ${u} × R$ ${amount(price)} = R$ ${amount(total)}</div></details>`
      +form(field('date','Data',day,'date')+field('odo',text('Quilometragem')+' ('+unit()+')',distance(odo),'number')
      +field('kind','Combustível ou energia',text(kind))+field('place',u==='L'?'Posto':'Local da recarga',place)
      +field('price',u==='L'?'Preço por litro':'Preço por kWh',price,'number')
      +field('qty',text('Quantidade')+' ('+u+')',qty,'number')+field('cost','Valor total (R$)',total,'number'));
  }
  function view(){
    switch(page){
      case 'home': return home();
      case 'menu': return settings();
      case 'language': return Object.entries({'pt-BR':'Português (Brasil)','pt-PT':'Português (Portugal)',en:'English',es:'Español','zh-CN':'简体中文'}).map(([id,name])=>btn('locale',name,'af-row',`data-id="${id}"`)).join('');
      case 'drive':return simulated()+`<p>${esc(car.name)}</p>`+toggle('cloud','Backup automático')+toggle('shared')+(car.shared?btn('invites','Encaminhar convite'):'')+`<p>${L('Simulação sem acesso ao Drive ou envio de convites.')}</p>`;
      case 'invites':return simulated()+`<p>WhatsApp · ${L('Arquivo de convite')} · ${L('QR Code')}</p><p>${L('Simulação sem acesso ao Drive ou envio de convites.')}</p>`;
      case 'refuse':return form(`<label class="sim-field">${L('Tempo para recusar (s)')}<input type="number" name="seconds" min="1" max="10" required value="${prefs.seconds||1}"></label><label class="sim-field">${L('Palavras, bairros ou cidades')}<textarea class="af-console" name="words" rows="10">${esc(prefs.words||'')}</textarea></label><p>${L('Somente configuração. Nenhuma corrida é recusada automaticamente.')}</p>`);
      case 'profile':return btn('drive','Backup')+form(field('name','Nome',prefs.name,'text','')+choice('pressure','Pressão dos pneus',['PSI','bar'])+choice('unit','Distância',['km','mi'])+choice('clock','Formato de hora',['12 horas','24 horas'])+choice('format','Formato da data',['DD/MM/AAAA','MM/DD/AAAA']))+btn('alerts','Alertas e prazos');
      case 'alerts':return '<b>'+esc(car.name)+'</b>'+form(field('days','Antecedência (dias)',car.days,'number')+field('time','Horário',car.time,'time')+field('interval','Prazo óleo motor',distance(car.interval),'number'));
      case 'single':return prefs.single?form('<div class="uc-options">'+summaryFields.map((name,i)=>`<label><input type="checkbox" name="s${i}" ${enabled(i)?'checked':''}>${caption(name)}</label>`).join('')+'</div>'):L('Ative o Card Único para escolher os itens.');
      case 'pressure':return form(['front','rear'].map((k,i)=>field(k,text(summaryFields[35+i])+' ('+prefs.pressure+')',car[k]?+(car[k]/(prefs.pressure==='bar'?14.5038:1)).toFixed(2):'','number')).join(''));
      case 'clip':return simulated()+form('<input name="file" type="file" accept="image/*,application/pdf" required>')+((docs.get(car)||{})[docGroup]||[]).map(n=>'<p>'+esc(n)+'</p>').join('');
      case 'add':return form(field('name','Como chamar seu veículo?'),'Adicionar');
      case 'oil':return form(field('oil','Especificação do óleo',car.oil));
      case 'km':return form(field('km',unit(),distance(car.km),'number'));
      case 'insurance':return form(field('insurance','Seguradora',car.insurance)+field('policy','Apólice',car.policy||'','text','')+field('end','Vencimento',car.end||'','date','')+field('phone','Telefone do seguro',car.phone||'','tel','')+field('whatsapp','WhatsApp do seguro',car.whatsapp||'','tel',''));
      case 'scan':return simulated()+`<p class="scan-local">${L('No app, o documento é processado no próprio aparelho.')}</p><p>${L('Escolha um exemplo para simular a leitura. No app, use a câmera, uma imagem, PDF ou TXT.')}</p>`
        +samples.map((item,i)=>`<button type="button" class="af-tile scan-sample" data-go="sample" data-index="${i}"><span>${L(item.title)} · ${item.file.split('.').pop().toUpperCase()}</span><strong>${item.place}</strong><small>${fmt(item.qty)} ${item.unit} · R$ ${amount(item.qty*item.price)}</small></button>`).join('');
      case 'review':return scanReview();
      case 'saved':{
        const r=car.fills.at(-1);
        return simulated()+`<p>✓ ${esc(car.name)} · ${date(r.date)}</p><p>${esc(r.place)} · ${esc(r.kind)}</p><strong>${fmt(r.qty)} ${r.unit} · R$ ${amount(r.cost)}</strong><p>📎 ${r.file}</p>`+btn('fuel','Combustível e energia')+btn('scan','Digitalização Inteligente','af-add');
      }
      case 'choose':return btn('scan','Digitalização Inteligente','af-add')+types.map((v,i)=>btn('new',v,'af-add',`data-index="${i}"`)).join('')+btn('back','Cancelar','af-cancel');
      case 'edit': {
        const r=car.records[editing]||{date:new Date().toISOString().slice(0,10),km:car.km,interval:type===0?car.interval:0};
        return form((type===5?field('custom','Tipo de registro',r.custom||''):'')+field('date','Data',r.date,'date')+field('km',text('Quilometragem')+' ('+unit()+')',distance(r.km),'number')+(type===0?field('oil','Especificação do óleo',r.oil||car.oil,'text',''):'')+field('interval',text('Intervalo')+' ('+unit()+')',distance(r.interval),'number')+extrasFor(r,type)+field('notes','Observações',r.notes||'','text',''))+(editing>=0?btn('complete','Concluir e criar novo registro'):'');
      }
      case 'records':return records();
      case 'fuel':return form(choice('fuelUnit','Unidade',['L','kWh','m³'])+field('kind','Combustível ou energia','','text','')+field('odo','Quilometragem',distance(car.km),'number')+field('qty','Quantidade','','number')+field('cost','Valor total (R$)','','number'),'Salvar abastecimento')+car.fills.slice().reverse().map(f=>`<div class="af-row">${fmt(f.qty)} ${f.unit} · R$ ${amount(f.cost)} · R$ ${amount(f.cost/f.qty)}/${f.unit}</div>`).join('');
      case 'driver':return section('Ferramentas')+toggle('driver')+btn('ride','Simulação de corrida')+toggle('preview','Recusa automática de corridas')+(prefs.preview?btn('refuse','Prévia de configuração'):'')+btn('security','Gravação silenciosa')+
        form(section('Análise das ofertas')+metrics.map(([, ,name])=>limitCard(name)).join('')+
        section('Mostrar na faixa')+toggle('kmRate','Valor por km')+toggle('hourly','Valor por hora')+toggle('minute','Valor por minuto')+toggle('rating','Nota do passageiro')+
        field('duration','Duração da faixa (segundos)',draft.duration,'range','min="2" max="20"')+field('opacity','Opacidade (%)',draft.opacity,'range','min="30" max="100"'));
      case 'security':return simulated()+toggle('recording','Gravação silenciosa')+form(choice('size','Tamanho do botão flutuante',['Pequeno','Médio','Grande'])+field('limit','Limite de gravações',prefs.limit||5,'number'));
      case 'ride':return simulated()+form(field('fare','Valor da corrida (R$)',32.4,'number')+field('distance','Distância total (km)',12,'number')+field('minutes','Tempo total (min)',28,'number')+field('score','Nota do passageiro',4.86,'number','required max="5"'),'Calcular')+'<div id="sim-ride-result" aria-live="polite"></div>';
      case 'obd':return simulated()+toggle('obd')+btn('sensors','Sensores OBDII');
      case 'sensors':return simulated()+[['Motor','850 rpm'],['Temperatura','87 °C'],['Bateria','13,8 V']].map(([key,v])=>`<div class="af-row">${L(key)} <b>${v}</b></div>`).join('');
      case 'transfer':return simulated()+'<p>'+hint(0)+'</p>'+btn('export','Exportar')+btn('import','Importar','af-row',backup?'':'disabled')+'<p role="status"></p>';
      case 'certificate':return simulated()+`<h3>AutoFicha · ${esc(car.name)}</h3><p>${esc(prefs.name)} · ${mileage(car.km)} · ${esc(car.oil)}</p>`+car.records.map(r=>`<div class="af-row">${titleOf(r)} · ${date(r.date)}</div>`).join('');
      case 'about':return `<h3>AutoFicha 2.58</h3><p>${L('Desenvolvedor')} · Hugo Alves</p><a href="privacy/${language}.html" target="_blank" rel="noopener">${L('Política de Privacidade')}</a>`+simulated();
    }
  }

  const dock=root.querySelector('.af-dock');
  function render(){
    language=ownLanguage||document.documentElement.lang;
    root.lang=language;
    root.classList.toggle('af-dark',!!prefs.dark);
    flag.textContent=({'pt-BR':'🇧🇷','pt-PT':'🇵🇹',es:'🇪🇸',en:'🇺🇸','zh-CN':'🇨🇳'})[language];
    flag.setAttribute('aria-label',text('Idioma'));
    menu.setAttribute('aria-label',text('Configurações'));
    const panel=inPanel();
    phone.querySelector('.af-preview')?.remove();
    menu.setAttribute('aria-expanded',panel);
    screen.classList.toggle('af-panel',panel);
    phone.querySelector('.af-underlay')?.remove();
    if(panel){
      const under=document.createElement('div');under.className='sim-screen af-underlay';
      under.inert=true;under.innerHTML=home();screen.before(under);
    }
    root.querySelector('[data-demo-title]').textContent=tr('DEMONSTRAÇÃO INTERATIVA');
    root.querySelector('.scan-link').textContent=text('Testar Digitalização Inteligente');
    const title=page==='edit'?types[type]:labels[page];
    screen.innerHTML=(page==='home'?'':`<div class="sim-view-head"><button class="sim-back" data-go="back" aria-label="${L('Voltar')}">‹</button><strong>${L(title)}</strong><span></span></div>`)+view();
    if(panel){
      const header=screen.querySelector('.sim-view-head');
      if(page==='menu')header.querySelector('button').remove();
      header.querySelector('span').outerHTML='<button data-go="home" aria-label="'+L('Fechar')+'">×</button>';
      const back=screen.querySelector('.af-cancel');if(back)back.textContent=text('Voltar');
      if(page==='driver'){
        screen.querySelectorAll('.limits').forEach(bindLimit);
        screen.querySelector('.af-actions').insertAdjacentHTML('afterbegin',btn('testBanner','Testar faixa','af-test'));
        for(const slider of screen.querySelectorAll('input[type=range]')){
          const value=document.createElement('output');slider.before(value);
          slider.oninput=()=>{draft[slider.name]=+slider.value;value.value=slider.value+(slider.name==='duration'?' s':'%')};
          slider.oninput();
        }
      }
    }
    screen.scrollTop=0;
    const activeTab=screen.querySelector('[aria-pressed=true]');
    if(activeTab)activeTab.parentElement.scrollLeft=activeTab.offsetLeft;
    const info=root.querySelector('.af-info');
    info.hidden=page!=='home'&&!panel;
    info.innerHTML=`<div>${hint(2)}</div><div><strong>${hint(1)}</strong><a target="_blank" rel="noopener" href="privacy/${language}.html">${L('Política de Privacidade')}</a></div>`;
    dock.innerHTML=page==='home'||panel?(fuelList?btn('fuel','Abastecer','af-add'):btn('choose','+ Registro','af-add')):btn('home',hint(3),'af-home');
  }
  function go(next){
    if(next==='driver'){
      draft={duration:prefs.duration,opacity:prefs.opacity};
      for(const [lo,hi,name] of metrics){draft[name+0]=Math.round(prefs[lo]*100);draft[name+1]=Math.round(prefs[hi]*100);}
    }
    if(next==='back') page=stack.pop()||'home';
    else if(next==='home'){stack=[];page='home';}
    else {stack.push(page);page=next;}
    render();
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('[data-go]');
    if(inPanel()&&phone.contains(e.target)&&!screen.contains(e.target)&&b!==flag)return go('home');
    if(!b)return;
    const {go:action,index,id}=b.dataset;
    switch(action){
      case 'listSwitch':{
        const y=screen.scrollTop;fuelList=!fuelList;render();screen.scrollTop=y;return;
      }
      case 'testBanner':return testBanner();
      case 'scan':if(page==='scan')return;return go('scan');
      case 'sample':sample={...samples[+index],day:today(),odo:car.km||48500};return go('review');
      case 'expand':{
        const y=screen.scrollTop;
        car.open ||= {};
        car.open[index]=!car.open[index];render();screen.scrollTop=y;return;
      }
      case 'service':type=+index;editing=latest(type);return go('edit');
      case 'calibrate':car.calibration=today();render();return;
      case 'clip':docGroup=+index;
        if(docGroup<5&&latest(docGroup)<0){type=docGroup;editing=-1;return go('edit');}
        return go('clip');
      case 'nextCar':car=cars[(cars.indexOf(car)+1)%cars.length];return go('home');
      case 'car':car=cars[+index];return go('home');
      case 'menu':case 'language':if(page===action)return go('back');stack=['home'];page=action;return render();
      case 'locale':ownLanguage=id;return go('back');
      case 'new':type=+index;editing=-1;return go('edit');
      case 'edit':editing=+index;type=car.records[editing].type;return go('edit');
      case 'complete':editing=-1;return render();
      case 'export':backup=JSON.stringify(cars);render();screen.querySelector('[role=status]').textContent=text('Salvo na demonstração');return;
      case 'import':if(backup){cars.splice(0,cars.length,...JSON.parse(backup));car=cars[0];go('home');}return;
      default:go(action);
    }
  });
  root.addEventListener('input',e=>{
    if(e.target.matches('.af-find input')){
      const query=e.target.value.trim().toLocaleLowerCase();
      for(const row of screen.querySelector('.af-entries').children)row.hidden=!row.textContent.toLocaleLowerCase().includes(query);
      return;
    }
    if(page!=='review'||!['price','qty'].includes(e.target.name))return;
    const fields=e.target.form.elements;
    fields.cost.value=(fields.qty.valueAsNumber*fields.price.valueAsNumber||0).toFixed(2);
  });
  root.addEventListener('change',e=>{
    const k=e.target.dataset.setting;
    if(!k)return;
    if(k==='shared'){car.shared=e.target.checked;if(page==='menu'&&car.shared)return go('drive');return render();}
    prefs[k]=e.target.checked;
    if(k==='preview'){const y=screen.scrollTop;render();screen.scrollTop=y;return;}
    if(page==='menu'){const y=screen.scrollTop;render();screen.scrollTop=y;return;}

  });
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&page!=='home')go('back')});
  root.addEventListener('submit',e=>{
    e.preventDefault();
    if(page==='single'){prefs.summary=summaryFields.map((_,i)=>e.target.elements['s'+i].checked);return go('home');}
    if(page==='clip'){
      if(!docs.has(car))docs.set(car,{});
      (docs.get(car)[docGroup] ||= []).push(e.target.elements.file.files[0].name);
      return render();
    }
    const data=Object.fromEntries(new FormData(e.target));
    for(const el of e.target.elements)if(el.name)data[el.name]=el.type==='checkbox'?el.checked:['number','range'].includes(el.type)?el.valueAsNumber:el.value.trim();
    const error=(msg='Digite valores maiores que zero.')=>{const el=e.target.querySelector('.sim-error');el.textContent=text(msg);screen.scrollTop=screen.scrollHeight};
    switch(page){
      case 'add':if(!data.name)return error('Digite um nome para o veículo.');car=vehicle(data.name);cars.push(car);break;
      case 'pressure':for(const k of ['front','rear'])car[k]=data[k]*(prefs.pressure==='bar'?14.5038:1);break;
      case 'km':car.km=kmValue(data.km);break;
      case 'oil':case 'insurance':Object.assign(car,data);break;
      case 'alerts':Object.assign(car,data,{interval:kmValue(data.interval)});return go('back');
      case 'refuse':case 'profile':case 'security':Object.assign(prefs,data);return go('back');
      case 'edit':{
        fuelList=false;const r={...data,type,km:kmValue(data.km),interval:kmValue(data.interval)};
        if(type===0&&r.oil)car.oil=r.oil;
        if(editing<0)car.records.push(r);else car.records[editing]=r;
        car.km=Math.max(car.km,r.km);break;
      }
      case 'review':
        if(!data.qty||!data.price||!data.cost||!data.kind||!data.place||Math.abs(data.price*data.qty-data.cost)>.0051)
          return error('Confira o total, o preço e a quantidade.');
        fuelList=true;car.fills.push({...data,km:kmValue(data.odo),unit:sample.unit,file:sample.file});
        prefs.fuel=true;prefs.fuelUnit=sample.unit;stack=['home'];page='saved';return render();
      case 'fuel':if(!data.qty||!data.cost)return error();prefs.fuelUnit=data.fuelUnit;car.fills.push({...data,unit:data.fuelUnit,date:today(),km:kmValue(data.odo)});break;
      case 'driver':
        for(const [lo,hi,name] of metrics){const [l,h]=limits(name);data[lo]=l/100;data[hi]=h/100;}
        if(metrics.some(([lo,hi])=>data[lo]>=data[hi])||data.ratingHigh>5||data.duration<1)return error('Revise os limites.');
        Object.assign(prefs,data);return go('back');
      case 'ride':{
        const {fare,distance:d,minutes:m,score}=data;
        if(!fare||!d||!m)return error();
        const result=screen.querySelector('#sim-ride-result');
        const value=(v,lo,hi,suffix)=>`<b class="${v>=hi?'good':v>=lo?'mid':'bad'}">${suffix?'R$ ':'★ '}${amount(v)} ${L(suffix)}</b>`;
        const values=[prefs.kmRate&&value(fare/d,prefs.low,prefs.high,'por km'),prefs.hourly&&value(fare*60/m,prefs.hourLow,prefs.hourHigh,'por hora'),prefs.minute&&value(fare/m,prefs.hourLow/60,prefs.hourHigh/60,'/min'),prefs.rating&&value(score,prefs.ratingLow,prefs.ratingHigh,'')].filter(Boolean);
        if(!values.length)return error('Mostrar na faixa');
        e.target.querySelector('.sim-error').textContent='';
        result.innerHTML=`<div class="af-strip" style="opacity:${Math.max(.3,prefs.opacity/100)}">${values.join('')}</div>`;
        const strip=result.firstChild;
        setTimeout(()=>strip.remove(),prefs.duration*1000);
        screen.scrollTop=screen.scrollHeight;return;
      }
    }
    go('home');
  });
  document.getElementById('language').addEventListener('change',()=>{ownLanguage='';render()});
  render();
})();

