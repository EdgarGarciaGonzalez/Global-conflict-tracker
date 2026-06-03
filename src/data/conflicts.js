export const MOCK_CONFLICTS = [
  { id: 1, name: "Guerra Rússia-Ucraïna", region: "Europa de l'Est", country: "UA", countryCode: "UA",
    status: "active", type: "interstate", startDate: "2022-02-24", endDate: null,
    casualties: 487000, intensity: "high",
    parties: [{role:"Atacant",name:"Federació Russa"},{role:"Defensor",name:"Ucraïna"},{role:"Suport",name:"OTAN/Occident"}],
    summary: "Invasió a gran escala de Rússia a Ucraïna, desencadenant la major guerra a Europa des de 1945.",
    description: "El 24 de febrer de 2022, Rússia va llançar una invasió a gran escala d'Ucraïna per terra, mar i aire. El conflicte ha causat una crisi humanitària massiva amb milions de desplaçats.",
    lat: 49.4, lng: 31.2,
    timeline: [{date:"24 Feb 2022", event:"Inici de la invasió a gran escala"},{date:"Mar 2022", event:"Batalla de Kyiv frustrada"},{date:"Set 2022", event:"Contraofensiva ucraïnesa al nord-est"}]
  },
  { id: 2, name: "Conflicte Gaza-Israel", region: "Orient Mitjà", country: "PS", countryCode: "IL",
    status: "active", type: "asymmetric", startDate: "2023-10-07", endDate: null,
    casualties: 45000, intensity: "high",
    parties: [{role:"Atacant",name:"Hamas/PIJ"},{role:"Defensor",name:"Israel (FDI)"},{role:"Actor regional",name:"Iran/Hezbollah"}],
    summary: "Conflicte armat a Gaza iniciat pel atac de Hamas del 7 d'octubre de 2023.",
    description: "El 7 d'octubre de 2023, Hamas va llançar un atac sorpresa a Israel causant ~1.200 morts civils. Israel va respondre amb una operació militar massiva a Gaza.",
    lat: 31.5, lng: 34.5,
    timeline: [{date:"7 Oct 2023", event:"Atac de Hamas a Israel"},{date:"Oct 2023", event:"Inici de l'ofensiva terrestre israeliana"},{date:"Nov 2023", event:"Pausa humanitària temporal"}]
  },
  { id: 3, name: "Guerra Civil Sudanesa", region: "Àfrica Subsahariana", country: "SD", countryCode: "SD",
    status: "active", type: "intrastate", startDate: "2023-04-15", endDate: null,
    casualties: 14000, intensity: "medium",
    parties: [{role:"Govern",name:"Forces Armades del Sudan (SAF)"},{role:"Grup Paraestatal",name:"Forces de Suport Ràpid (RSF)"}],
    summary: "Conflicte armat entre les Forces Armades del Sudan i les Forces de Suport Ràpid.",
    description: "A l'abril de 2023 va esclatar un conflicte violent entre l'exèrcit regular sudanès i les RSF paramilitars, causant una de les majors crisis humanitàries del món.",
    lat: 15.5, lng: 32.5,
    timeline: [{date:"15 Abr 2023", event:"Inici dels enfrontaments a Khartum"},{date:"Maig 2023", event:"Expansió a Darfur"}]
  },
  { id: 4, name: "Conflicte Myanmar", region: "Àsia Meridional", country: "MM", countryCode: "MM",
    status: "active", type: "intrastate", startDate: "2021-02-01", endDate: null,
    casualties: 50000, intensity: "high",
    parties: [{role:"Junta",name:"Tatmadaw"},{role:"Oposició",name:"Forces de Defensa del Poble (PDF)"},{role:"Ètnia",name:"Aliança dels Tres Fraternals"}],
    summary: "Conflicte multidimensional arrelat al cop d'estat militar del 2021.",
    description: "Après el cop d'estat del febrer 2021, van sorgir forces de resistència arreu del país.",
    lat: 19.7, lng: 96.1,
    timeline: [{date:"1 Feb 2021", event:"Cop d'estat de la junta militar"},{date:"Abr 2021", event:"Formació del PDF"},{date:"Oct 2023", event:"Operació 1027 de l'Aliança"}]
  },
  { id: 5, name: "Conflicte de Tigray", region: "Àfrica Subsahariana", country: "ET", countryCode: "ET",
    status: "resolved", type: "intrastate", startDate: "2020-11-04", endDate: "2022-11-03",
    casualties: 300000, intensity: "high",
    parties: [{role:"Govern",name:"Govern d'Etiòpia + Eritrea"},{role:"Opositor",name:"TPLF"}],
    summary: "Guerra civil a la regió etíop de Tigray. Acabà amb l'Acord de Pretoria.",
    description: "El conflicte va causar una crisi humanitària devastadora. L'Acord de Pretoria va posar fi a les hostilitats.",
    lat: 13.9, lng: 38.5,
    timeline: [{date:"4 Nov 2020", event:"Inici de l'ofensiva"},{date:"3 Nov 2022", event:"Acord de Pretoria"}]
  },
  { id: 6, name: "Nagorno-Karabakh", region: "Caucas", country: "AZ", countryCode: "AZ",
    status: "resolved", type: "interstate", startDate: "1988-01-01", endDate: "2023-09-20",
    casualties: 30000, intensity: "medium",
    parties: [{role:"Agressor",name:"Azerbaidjan"},{role:"Defensor",name:"Forces Armènies de Karabakh"}],
    summary: "Conflicte territorial de dècades. Resolt militarment per Azerbaidjan el setembre de 2023.",
    description: "L'ofensiva azerbaidjanesa de 24 hores al setembre de 2023 va forçar la rendició i l'exodus de la població armènia.",
    lat: 39.8, lng: 46.7,
    timeline: [{date:"1988", event:"Inici de les tensions"},{date:"2020", event:"Segona guerra (44 dies)"},{date:"Set 2023", event:"Ofensiva final, final del conflicte"}]
  },
  { id: 7, name: "Crisi de Mali/Sahel", region: "Àfrica Occidental", country: "ML", countryCode: "ML",
    status: "active", type: "intrastate", startDate: "2012-01-17", endDate: null,
    casualties: 20000, intensity: "medium",
    parties: [{role:"Govern",name:"Govern de transició de Mali"},{role:"Insurgent",name:"Grups jihadistes (JNIM)"},{role:"Extern",name:"Wagner/Africa Corps"}],
    summary: "Insurgència jihadista al nord i centre de Mali, estesa al Sahel.",
    description: "Mali ha expulsat les forces franceses i de l'ONU optant per la col·laboració amb mercenaris russos.",
    lat: 17.0, lng: -4.0,
    timeline: [{date:"2012", event:"Rebel·lió tuareg i cop d'estat"},{date:"2023", event:"Retirada de la MINUSMA"}]
  },
  { id: 8, name: "Mar de la Xina Meridional", region: "Àsia-Pacífic", country: "CN", countryCode: "CN",
    status: "frozen", type: "territorial", startDate: "1947-01-01", endDate: null,
    casualties: 0, intensity: "low",
    parties: [{role:"Reclamant principal",name:"República Popular de la Xina"},{role:"Reclamant",name:"Filipines/Vietnam"},{role:"Actor extern",name:"EUA (7a Flota)"}],
    summary: "Disputa territorial marítima sobre illes, esculls i recursos naturals.",
    description: "La Xina reivindica gairebé la totalitat del Mar de la Xina Meridional. Les tensions amb Filipines s'han intensificat.",
    lat: 15.0, lng: 115.0,
    timeline: [{date:"2009", event:"Xina presenta la 'línia dels 9 punts'"},{date:"2016", event:"Tribunal de la Haia falla contra Xina"},{date:"2023", event:"Incidents entre guardacostes"}]
  }
]

export const TRANSLATIONS = {
  ca: {
    nav: { dashboard: 'Tauler', conflicts: 'Conflictes', add: 'Afegir' },
    dashboard: { title: 'Tauler Global', subtitle: 'Monitoratge en temps real de conflictes armats actius al món', activeConflicts: 'Conflictes actius', totalCasualties: 'Baixes totals', resolvedConflicts: 'Resolts', highIntensity: 'Alta intensitat', regionBreakdown: 'Per regió', statusBreakdown: 'Per estat' },
    conflicts: { title: 'Tots els Conflictes', subtitle: 'Cerca i filtra per explorar la base de dades', search: 'Cercar conflicte, país, regió...', filterStatus: 'Tots els estats', filterRegion: 'Totes les regions', filterIntensity: 'Totes les intensitats', showing: 'conflictes mostrats', noResults: 'No s\'han trobat conflictes' },
    status: { active: 'Actiu', resolved: 'Resolt', frozen: 'Congelat' },
    intensity: { high: 'Alta', medium: 'Mitjana', low: 'Baixa' },
    detail: { back: 'Tornar', parties: 'Parts implicades', casualties: 'Baixes estimades', timeline: 'Cronologia', description: 'Descripció', startDate: 'Inici', endDate: 'Final', region: 'Regió', type: 'Tipus', intensity: 'Intensitat', unknown: 'En curs', markResolved: 'Marcar com a resolt', delete: 'Eliminar' },
    form: { title: 'Registrar Nou Conflicte', subtitle: 'Afegeix un nou conflicte a la base de dades', name: 'Nom del conflicte', region: 'Regió', country: 'Codi de país (ISO)', status: 'Estat', type: 'Tipus', intensity: 'Intensitat', startDate: 'Data d\'inici', casualties: 'Baixes estimades', summary: 'Resum', description: 'Descripció detallada', submit: 'Registrar Conflicte', reset: 'Netejar', success: 'Conflicte registrat correctament!', required: 'Camp obligatori' },
    types: { interstate: 'Interestatal', intrastate: 'Intraestatal', asymmetric: 'Asimètric', territorial: 'Territorial' }
  },
  en: {
    nav: { dashboard: 'Dashboard', conflicts: 'Conflicts', add: 'Add New' },
    dashboard: { title: 'Global Dashboard', subtitle: 'Real-time monitoring of active armed conflicts worldwide', activeConflicts: 'Active Conflicts', totalCasualties: 'Total Casualties', resolvedConflicts: 'Resolved', highIntensity: 'High Intensity', regionBreakdown: 'By Region', statusBreakdown: 'By Status' },
    conflicts: { title: 'All Conflicts', subtitle: 'Search and filter to explore the database', search: 'Search conflict, country, region...', filterStatus: 'All statuses', filterRegion: 'All regions', filterIntensity: 'All intensities', showing: 'conflicts shown', noResults: 'No conflicts found' },
    status: { active: 'Active', resolved: 'Resolved', frozen: 'Frozen' },
    intensity: { high: 'High', medium: 'Medium', low: 'Low' },
    detail: { back: 'Back', parties: 'Parties Involved', casualties: 'Estimated Casualties', timeline: 'Timeline', description: 'Description', startDate: 'Start', endDate: 'End', region: 'Region', type: 'Type', intensity: 'Intensity', unknown: 'Ongoing', markResolved: 'Mark as Resolved', delete: 'Delete' },
    form: { title: 'Register New Conflict', subtitle: 'Add a new conflict to the database', name: 'Conflict name', region: 'Region', country: 'Country code (ISO)', status: 'Status', type: 'Type', intensity: 'Intensity', startDate: 'Start date', casualties: 'Estimated casualties', summary: 'Summary', description: 'Detailed description', submit: 'Register Conflict', reset: 'Clear', success: 'Conflict registered successfully!', required: 'Required field' },
    types: { interstate: 'Interstate', intrastate: 'Intrastate', asymmetric: 'Asymmetric', territorial: 'Territorial' }
  }
}

export function flagEmoji(code) {
  if (!code) return '🌍'
  const cc = code.toUpperCase()
  const offset = 127397
  return String.fromCodePoint(cc.charCodeAt(0) + offset, cc.charCodeAt(1) + offset)
}

export function formatDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('ca-ES', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatNum(n) {
  if (!n) return '0'
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return Math.round(n / 1000) + 'K'
  return n.toString()
}

export function intensityColor(i) {
  return { high: 'var(--red)', medium: 'var(--amber)', low: 'var(--green)' }[i] || 'var(--text2)'
}

export function regionColor(i) {
  const cols = ['#e05a3a','#3a8fe0','#3ae09a','#e0a83a','#c03ae0','#3ae0d4','#e03a8f']
  return cols[i % cols.length]
}
