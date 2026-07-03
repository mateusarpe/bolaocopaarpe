import React from 'react';

// ─── CONFIG ───────────────────────────────────────────────────────────────────
const SUPABASE_URL = 'https://ztpkmbgwyeolhpiykqny.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0cGttYmd3eWVvbGhwaXlrcW55Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI1MjA3MjMsImV4cCI6MjA5ODA5NjcyM30.FaqjI4MrxTrBDAx1Kze_tJ1Ic_MHLMK5Zrdx3SUNg8g';
const PROXY = '/.netlify/functions/football';
const POLL_INTERVAL = 5 * 60 * 1000;

// ─── PARTICIPANTES ────────────────────────────────────────────────────────────
const PARTICIPANTS = [
  {id:'mateus',name:'Mateus',isAdmin:true},
  {id:'tiago',name:'Tiago',isAdmin:false},
  {id:'teresinha',name:'Teresinha',isAdmin:false},
  {id:'antonio_carlos',name:'Antonio Carlos',isAdmin:false},
  {id:'jonas',name:'Jonas',isAdmin:false},
  {id:'cecilia',name:'Cecília',isAdmin:false},
  {id:'cacia',name:'Cacia',isAdmin:false},
  {id:'alicia',name:'Alicia',isAdmin:false},
  {id:'lucas',name:'Lucas',isAdmin:false},
  {id:'alex',name:'Alex Araújo',isAdmin:false},
];

// ─── BANDEIRAS ────────────────────────────────────────────────────────────────
const FLAGS = {MEX:'🇲🇽',RSA:'🇿🇦',KOR:'🇰🇷',CZE:'🇨🇿',CAN:'🇨🇦',BIH:'🇧🇦',QAT:'🇶🇦',SUI:'🇨🇭',BRA:'🇧🇷',MAR:'🇲🇦',HTI:'🇭🇹',SCO:'🏴󠁧󠁢󠁳󠁣󠁴󠁿',USA:'🇺🇸',PAR:'🇵🇾',AUS:'🇦🇺',TUR:'🇹🇷',GER:'🇩🇪',CUW:'🇨🇼',CIV:'🇨🇮',ECU:'🇪🇨',NED:'🇳🇱',JPN:'🇯🇵',SWE:'🇸🇪',TUN:'🇹🇳',BEL:'🇧🇪',EGY:'🇪🇬',IRN:'🇮🇷',NZL:'🇳🇿',ESP:'🇪🇸',CPV:'🇨🇻',KSA:'🇸🇦',URU:'🇺🇾',FRA:'🇫🇷',SEN:'🇸🇳',IRQ:'🇮🇶',NOR:'🇳🇴',ARG:'🇦🇷',ALG:'🇩🇿',AUT:'🇦🇹',JOR:'🇯🇴',POR:'🇵🇹',COD:'🇨🇩',UZB:'🇺🇿',COL:'🇨🇴',ENG:'🏴󠁧󠁢󠁥󠁮󠁧󠁿',CRO:'🇭🇷',GHA:'🇬🇭',PAN:'🇵🇦'};

// ─── NOMES PT ─────────────────────────────────────────────────────────────────
const NAMES_PT = {Mexico:'México','South Africa':'África do Sul','Korea Republic':'Coreia do Sul',Czechia:'Rep. Tcheca',Canada:'Canadá','Bosnia and Herzegovina':'Bósnia',Qatar:'Catar',Switzerland:'Suíça',Brazil:'Brasil',Morocco:'Marrocos',Haiti:'Haiti',Scotland:'Escócia',USA:'EUA',Paraguay:'Paraguai',Australia:'Austrália',Turkey:'Turquia',Germany:'Alemanha','Curaçao':'Curaçao','Ivory Coast':'Costa do Marfim',Ecuador:'Equador',Netherlands:'Holanda',Japan:'Japão',Sweden:'Suécia',Tunisia:'Tunísia',Belgium:'Bélgica',Egypt:'Egito',Iran:'Irã','New Zealand':'Nova Zelândia',Spain:'Espanha','Cape Verde':'Cabo Verde','Saudi Arabia':'Arábia Saudita',Uruguay:'Uruguai',France:'França',Senegal:'Senegal',Iraq:'Iraque',Norway:'Noruega',Argentina:'Argentina',Algeria:'Argélia',Austria:'Áustria',Jordan:'Jordânia',Portugal:'Portugal','Congo DR':'RD Congo',Uzbekistan:'Uzbequistão',Colombia:'Colômbia',England:'Inglaterra',Croatia:'Croácia',Ghana:'Gana',Panama:'Panamá'};

// ─── API NAME → TLA ───────────────────────────────────────────────────────────
const NAME_TO_TLA = {Mexico:'MEX','South Africa':'RSA','Korea Republic':'KOR',Czechia:'CZE',Canada:'CAN','Bosnia and Herzegovina':'BIH',Qatar:'QAT',Switzerland:'SUI',Brazil:'BRA',Morocco:'MAR',Haiti:'HTI',Scotland:'SCO',USA:'USA',Paraguay:'PAR',Australia:'AUS',Turkey:'TUR',Germany:'GER','Curaçao':'CUW','Ivory Coast':'CIV',Ecuador:'ECU',Netherlands:'NED',Japan:'JPN',Sweden:'SWE',Tunisia:'TUN',Belgium:'BEL',Egypt:'EGY',Iran:'IRN','New Zealand':'NZL',Spain:'ESP','Cape Verde':'CPV','Saudi Arabia':'KSA',Uruguay:'URU',France:'FRA',Senegal:'SEN',Iraq:'IRQ',Norway:'NOR',Argentina:'ARG',Algeria:'ALG',Austria:'AUT',Jordan:'JOR',Portugal:'POR','Congo DR':'COD',Uzbekistan:'UZB',Colombia:'COL',England:'ENG',Croatia:'CRO',Ghana:'GHA',Panama:'PAN',México:'MEX',Curacao:'CUW','Bosnia-Herzegovina':'BIH','Bosnia & Herzegovina':'BIH',Bosnia:'BIH',"Côte d'Ivoire":'CIV',"Cote d'Ivoire":'CIV','Republic of Korea':'KOR','South Korea':'KOR','Czech Republic':'CZE','Iran (Islamic Republic of)':'IRN','Democratic Republic of the Congo':'COD','DR Congo':'COD','Congo, DR':'COD','United States':'USA','United States of America':'USA',Türkiye:'TUR','Cabo Verde':'CPV','Cape Verde Islands':'CPV','Aotearoa New Zealand':'NZL',KSA:'KSA',RSA:'RSA',MEX:'MEX',KOR:'KOR',CZE:'CZE',CAN:'CAN',BIH:'BIH',QAT:'QAT',SUI:'SUI',BRA:'BRA',MAR:'MAR',HTI:'HTI',SCO:'SCO',PAR:'PAR',AUS:'AUS',TUR:'TUR',GER:'GER',CUW:'CUW',CIV:'CIV',ECU:'ECU',NED:'NED',JPN:'JPN',SWE:'SWE',TUN:'TUN',BEL:'BEL',EGY:'EGY',IRN:'IRN',NZL:'NZL',ESP:'ESP',CPV:'CPV',URU:'URU',FRA:'FRA',SEN:'SEN',IRQ:'IRQ',NOR:'NOR',ARG:'ARG',ALG:'ALG',AUT:'AUT',JOR:'JOR',POR:'POR',COD:'COD',UZB:'UZB',COL:'COL',ENG:'ENG',CRO:'CRO',GHA:'GHA',PAN:'PAN'};

// ─── JOGOS GRUPOS ─────────────────────────────────────────────────────────────
const GROUP_GAMES = [
  {id:'A1',g:'A',home:'MEX',away:'RSA'},{id:'A2',g:'A',home:'KOR',away:'CZE'},{id:'A3',g:'A',home:'CZE',away:'RSA'},{id:'A4',g:'A',home:'MEX',away:'KOR'},{id:'A5',g:'A',home:'CZE',away:'MEX'},{id:'A6',g:'A',home:'RSA',away:'KOR'},
  {id:'B1',g:'B',home:'CAN',away:'BIH'},{id:'B2',g:'B',home:'QAT',away:'SUI'},{id:'B3',g:'B',home:'SUI',away:'BIH'},{id:'B4',g:'B',home:'CAN',away:'QAT'},{id:'B5',g:'B',home:'SUI',away:'CAN'},{id:'B6',g:'B',home:'BIH',away:'QAT'},
  {id:'C1',g:'C',home:'BRA',away:'MAR'},{id:'C2',g:'C',home:'HTI',away:'SCO'},{id:'C3',g:'C',home:'SCO',away:'MAR'},{id:'C4',g:'C',home:'BRA',away:'HTI'},{id:'C5',g:'C',home:'SCO',away:'BRA'},{id:'C6',g:'C',home:'MAR',away:'HTI'},
  {id:'D1',g:'D',home:'USA',away:'PAR'},{id:'D2',g:'D',home:'AUS',away:'TUR'},{id:'D3',g:'D',home:'TUR',away:'PAR'},{id:'D4',g:'D',home:'USA',away:'AUS'},{id:'D5',g:'D',home:'TUR',away:'USA'},{id:'D6',g:'D',home:'PAR',away:'AUS'},
  {id:'E1',g:'E',home:'GER',away:'CUW'},{id:'E2',g:'E',home:'CIV',away:'ECU'},{id:'E3',g:'E',home:'GER',away:'CIV'},{id:'E4',g:'E',home:'ECU',away:'CUW'},{id:'E5',g:'E',home:'ECU',away:'GER'},{id:'E6',g:'E',home:'CUW',away:'CIV'},
  {id:'F1',g:'F',home:'NED',away:'JPN'},{id:'F2',g:'F',home:'SWE',away:'TUN'},{id:'F3',g:'F',home:'TUN',away:'JPN'},{id:'F4',g:'F',home:'NED',away:'SWE'},{id:'F5',g:'F',home:'TUN',away:'NED'},{id:'F6',g:'F',home:'JPN',away:'SWE'},
  {id:'G1',g:'G',home:'BEL',away:'EGY'},{id:'G2',g:'G',home:'IRN',away:'NZL'},{id:'G3',g:'G',home:'BEL',away:'IRN'},{id:'G4',g:'G',home:'NZL',away:'EGY'},{id:'G5',g:'G',home:'NZL',away:'BEL'},{id:'G6',g:'G',home:'EGY',away:'IRN'},
  {id:'H1',g:'H',home:'ESP',away:'CPV'},{id:'H2',g:'H',home:'KSA',away:'URU'},{id:'H3',g:'H',home:'ESP',away:'KSA'},{id:'H4',g:'H',home:'URU',away:'CPV'},{id:'H5',g:'H',home:'URU',away:'ESP'},{id:'H6',g:'H',home:'CPV',away:'KSA'},
  {id:'I1',g:'I',home:'FRA',away:'SEN'},{id:'I2',g:'I',home:'IRQ',away:'NOR'},{id:'I3',g:'I',home:'FRA',away:'IRQ'},{id:'I4',g:'I',home:'NOR',away:'SEN'},{id:'I5',g:'I',home:'NOR',away:'FRA'},{id:'I6',g:'I',home:'SEN',away:'IRQ'},
  {id:'J1',g:'J',home:'ARG',away:'ALG'},{id:'J2',g:'J',home:'AUT',away:'JOR'},{id:'J3',g:'J',home:'ARG',away:'AUT'},{id:'J4',g:'J',home:'JOR',away:'ALG'},{id:'J5',g:'J',home:'JOR',away:'ARG'},{id:'J6',g:'J',home:'ALG',away:'AUT'},
  {id:'K1',g:'K',home:'POR',away:'COD'},{id:'K2',g:'K',home:'UZB',away:'COL'},{id:'K3',g:'K',home:'POR',away:'UZB'},{id:'K4',g:'K',home:'COL',away:'COD'},{id:'K5',g:'K',home:'COL',away:'POR'},{id:'K6',g:'K',home:'COD',away:'UZB'},
  {id:'L1',g:'L',home:'ENG',away:'CRO'},{id:'L2',g:'L',home:'GHA',away:'PAN'},{id:'L3',g:'L',home:'ENG',away:'GHA'},{id:'L4',g:'L',home:'PAN',away:'CRO'},{id:'L5',g:'L',home:'PAN',away:'ENG'},{id:'L6',g:'L',home:'CRO',away:'GHA'},
];

// Mapeamento TLA pair → game id
const GAME_MAP = {};
GROUP_GAMES.forEach(g => { GAME_MAP[`${g.home}_${g.away}`] = g.id; });

// ─── PALPITES GRUPOS ──────────────────────────────────────────────────────────
const GROUP_GUESSES = {
  mateus:{A1:{h:2,a:1},A2:{h:1,a:0},A3:{h:1,a:1},A4:{h:2,a:0},A5:{h:0,a:2},A6:{h:2,a:1},B1:{h:1,a:0},B2:{h:0,a:2},B3:{h:1,a:0},B4:{h:1,a:0},B5:{h:2,a:1},B6:{h:0,a:0},C1:{h:2,a:1},C2:{h:0,a:1},C3:{h:0,a:3},C4:{h:3,a:0},C5:{h:0,a:4},C6:{h:3,a:0},D1:{h:1,a:2},D2:{h:2,a:0},D3:{h:0,a:3},D4:{h:1,a:1},D5:{h:2,a:2},D6:{h:3,a:2},E1:{h:3,a:0},E2:{h:0,a:2},E3:{h:2,a:0},E4:{h:3,a:2},E5:{h:1,a:3},E6:{h:0,a:0},F1:{h:2,a:2},F2:{h:1,a:2},F3:{h:0,a:3},F4:{h:3,a:0},F5:{h:0,a:2},F6:{h:3,a:0},G1:{h:3,a:0},G2:{h:1,a:1},G3:{h:2,a:1},G4:{h:1,a:1},G5:{h:0,a:2},G6:{h:0,a:0},H1:{h:4,a:0},H2:{h:0,a:2},H3:{h:2,a:0},H4:{h:3,a:0},H5:{h:2,a:2},H6:{h:0,a:0},I1:{h:3,a:0},I2:{h:0,a:0},I3:{h:3,a:1},I4:{h:2,a:2},I5:{h:2,a:3},I6:{h:0,a:0},J1:{h:3,a:0},J2:{h:1,a:1},J3:{h:2,a:1},J4:{h:0,a:0},J5:{h:1,a:3},J6:{h:1,a:1},K1:{h:2,a:0},K2:{h:1,a:2},K3:{h:3,a:0},K4:{h:2,a:2},K5:{h:2,a:3},K6:{h:1,a:1},L1:{h:2,a:1},L2:{h:1,a:1},L3:{h:3,a:0},L4:{h:0,a:3},L5:{h:0,a:2},L6:{h:2,a:1}},
  tiago:{A1:{h:1,a:1},A2:{h:2,a:0},A3:{h:1,a:1},A4:{h:3,a:1},A5:{h:0,a:2},A6:{h:1,a:0},B1:{h:2,a:0},B2:{h:0,a:2},B3:{h:1,a:0},B4:{h:3,a:1},B5:{h:2,a:2},B6:{h:1,a:1},C1:{h:1,a:1},C2:{h:0,a:1},C3:{h:1,a:2},C4:{h:4,a:0},C5:{h:0,a:2},C6:{h:3,a:1},D1:{h:1,a:2},D2:{h:0,a:4},D3:{h:1,a:1},D4:{h:3,a:0},D5:{h:1,a:1},D6:{h:3,a:0},E1:{h:6,a:0},E2:{h:1,a:2},E3:{h:2,a:0},E4:{h:3,a:0},E5:{h:1,a:0},E6:{h:0,a:1},F1:{h:2,a:2},F2:{h:1,a:1},F3:{h:0,a:1},F4:{h:2,a:0},F5:{h:0,a:3},F6:{h:2,a:1},G1:{h:2,a:1},G2:{h:1,a:1},G3:{h:3,a:0},G4:{h:1,a:1},G5:{h:0,a:2},G6:{h:2,a:2},H1:{h:3,a:0},H2:{h:0,a:1},H3:{h:2,a:0},H4:{h:3,a:1},H5:{h:2,a:2},H6:{h:0,a:0},I1:{h:3,a:1},I2:{h:0,a:3},I3:{h:4,a:0},I4:{h:3,a:2},I5:{h:0,a:2},I6:{h:1,a:0},J1:{h:2,a:0},J2:{h:1,a:1},J3:{h:3,a:0},J4:{h:1,a:1},J5:{h:0,a:2},J6:{h:1,a:1},K1:{h:3,a:0},K2:{h:0,a:2},K3:{h:2,a:0},K4:{h:1,a:0},K5:{h:0,a:0},K6:{h:1,a:1},L1:{h:0,a:0},L2:{h:1,a:1},L3:{h:1,a:0},L4:{h:1,a:2},L5:{h:0,a:3},L6:{h:1,a:0}},
  antonio_carlos:{A3:{h:1,a:1},A4:{h:1,a:1},A5:{h:1,a:1},A6:{h:1,a:1},B3:{h:0,a:0},B4:{h:0,a:0},B5:{h:0,a:0},B6:{h:0,a:0},C1:{h:2,a:1},C2:{h:1,a:2},C3:{h:1,a:1},C4:{h:1,a:1},C5:{h:0,a:0},C6:{h:1,a:1},D2:{h:1,a:0},D3:{h:1,a:1},D4:{h:1,a:1},D5:{h:1,a:1},D6:{h:1,a:1},E1:{h:0,a:0},E2:{h:0,a:0},E3:{h:0,a:0},E4:{h:0,a:0},E5:{h:0,a:0},E6:{h:0,a:0},F1:{h:1,a:1},F2:{h:1,a:1},F3:{h:1,a:1},F4:{h:1,a:1},F5:{h:1,a:1},F6:{h:1,a:1},G1:{h:0,a:0},G2:{h:0,a:0},G3:{h:0,a:0},G4:{h:0,a:0},G5:{h:0,a:0},G6:{h:0,a:0},H1:{h:1,a:1},H2:{h:1,a:1},H3:{h:1,a:1},H4:{h:1,a:1},H5:{h:1,a:1},H6:{h:1,a:1},I1:{h:0,a:0},I2:{h:0,a:0},I3:{h:1,a:1},I4:{h:1,a:1},I5:{h:1,a:1},I6:{h:0,a:0},J1:{h:0,a:0},J2:{h:0,a:0},J3:{h:1,a:1},J4:{h:1,a:1},J5:{h:0,a:0},J6:{h:0,a:0},K1:{h:1,a:1},K2:{h:1,a:1},K3:{h:1,a:1},K4:{h:1,a:1},K5:{h:0,a:0},K6:{h:0,a:0},L1:{h:1,a:1},L2:{h:1,a:1},L3:{h:1,a:1},L4:{h:1,a:1},L5:{h:1,a:1},L6:{h:1,a:1}},
  teresinha:{A3:{h:0,a:0},A4:{h:2,a:0},A5:{h:0,a:1},A6:{h:1,a:1},B3:{h:0,a:0},B4:{h:2,a:1},B5:{h:2,a:1},B6:{h:0,a:0},C1:{h:2,a:1},C2:{h:0,a:1},C3:{h:1,a:0},C4:{h:2,a:1},C5:{h:0,a:2},C6:{h:0,a:1},D2:{h:2,a:1},D3:{h:0,a:0},D4:{h:2,a:1},D5:{h:1,a:2},D6:{h:0,a:2},E1:{h:2,a:1},E2:{h:3,a:0},E3:{h:3,a:1},E4:{h:0,a:1},E5:{h:1,a:3},E6:{h:0,a:0},F1:{h:2,a:2},F2:{h:1,a:0},F3:{h:1,a:3},F4:{h:0,a:2},F5:{h:0,a:2},F6:{h:2,a:0},G1:{h:1,a:0},G2:{h:1,a:0},G3:{h:0,a:1},G4:{h:2,a:1},G5:{h:2,a:2},G6:{h:1,a:0},H1:{h:2,a:1},H2:{h:1,a:1},H3:{h:2,a:1},H4:{h:2,a:1},H5:{h:2,a:2},H6:{h:1,a:1},I1:{h:2,a:1},I2:{h:1,a:0},I3:{h:2,a:1},I4:{h:1,a:1},I5:{h:1,a:2},I6:{h:1,a:1},J1:{h:2,a:0},J2:{h:2,a:1},J3:{h:2,a:2},J4:{h:1,a:1},J5:{h:1,a:2},J6:{h:0,a:1},K1:{h:2,a:0},K2:{h:1,a:0},K3:{h:2,a:1},K4:{h:0,a:1},K5:{h:0,a:2},K6:{h:0,a:1},L1:{h:2,a:0},L2:{h:1,a:1},L3:{h:1,a:2},L4:{h:2,a:0},L5:{h:1,a:2},L6:{h:0,a:1}},
  jonas:{A1:{h:3,a:0},A2:{h:1,a:2},A3:{h:2,a:1},A4:{h:0,a:0},A5:{h:1,a:1},A6:{h:1,a:1},B1:{h:2,a:0},B2:{h:1,a:3},B3:{h:3,a:0},B4:{h:2,a:1},B5:{h:2,a:2},B6:{h:1,a:2},C1:{h:2,a:0},C2:{h:1,a:1},C3:{h:1,a:2},C4:{h:3,a:0},C5:{h:1,a:2},C6:{h:2,a:1},D1:{h:2,a:2},D2:{h:2,a:2},D3:{h:1,a:3},D4:{h:2,a:1},D5:{h:1,a:2},D6:{h:3,a:0},E1:{h:4,a:0},E2:{h:1,a:1},E3:{h:4,a:1},E4:{h:2,a:2},E5:{h:0,a:3},E6:{h:1,a:1},F1:{h:2,a:1},F2:{h:1,a:0},F3:{h:0,a:2},F4:{h:1,a:2},F5:{h:1,a:3},F6:{h:3,a:2},G1:{h:3,a:1},G2:{h:0,a:0},G3:{h:2,a:0},G4:{h:0,a:1},G5:{h:0,a:3},G6:{h:1,a:1},H1:{h:3,a:0},H2:{h:0,a:3},H3:{h:2,a:0},H4:{h:2,a:0},H5:{h:2,a:2},H6:{h:2,a:1},I1:{h:2,a:0},I2:{h:1,a:1},I3:{h:2,a:0},I4:{h:1,a:1},I5:{h:0,a:2},I6:{h:1,a:1},J1:{h:3,a:0},J2:{h:1,a:1},J3:{h:3,a:0},J4:{h:1,a:1},J5:{h:0,a:2},J6:{h:1,a:1},K1:{h:3,a:1},K2:{h:0,a:2},K3:{h:3,a:0},K4:{h:2,a:2},K5:{h:1,a:3},K6:{h:1,a:1},L1:{h:2,a:2},L2:{h:2,a:2},L3:{h:3,a:1},L4:{h:1,a:1},L5:{h:1,a:4},L6:{h:2,a:1}},
  cecilia:{A1:{h:3,a:0},A2:{h:1,a:1},A3:{h:2,a:0},A4:{h:2,a:1},A5:{h:0,a:4},A6:{h:0,a:3},B1:{h:3,a:0},B2:{h:0,a:3},B3:{h:4,a:0},B4:{h:2,a:0},B5:{h:0,a:0},B6:{h:1,a:2},C1:{h:2,a:1},C2:{h:0,a:2},C3:{h:0,a:3},C4:{h:4,a:0},C5:{h:1,a:3},C6:{h:4,a:0},D1:{h:3,a:2},D2:{h:1,a:1},D3:{h:0,a:1},D4:{h:3,a:0},D5:{h:0,a:4},D6:{h:3,a:0},E1:{h:5,a:0},E2:{h:1,a:2},E3:{h:2,a:1},E4:{h:3,a:0},E5:{h:2,a:3},E6:{h:0,a:2},F1:{h:3,a:1},F2:{h:2,a:0},F3:{h:1,a:2},F4:{h:2,a:2},F5:{h:0,a:4},F6:{h:1,a:0},G1:{h:4,a:0},G2:{h:1,a:1},G3:{h:2,a:0},G4:{h:0,a:0},G5:{h:0,a:3},G6:{h:0,a:1},H1:{h:6,a:0},H2:{h:0,a:3},H3:{h:4,a:0},H4:{h:2,a:0},H5:{h:2,a:2},H6:{h:1,a:1},I1:{h:5,a:0},I2:{h:0,a:3},I3:{h:3,a:0},I4:{h:2,a:0},I5:{h:1,a:2},I6:{h:2,a:0},J1:{h:2,a:1},J2:{h:0,a:0},J3:{h:1,a:0},J4:{h:1,a:3},J5:{h:0,a:3},J6:{h:0,a:2},K1:{h:4,a:0},K2:{h:0,a:2},K3:{h:3,a:1},K4:{h:2,a:0},K5:{h:1,a:2},K6:{h:0,a:0},L1:{h:0,a:0},L2:{h:1,a:0},L3:{h:2,a:1},L4:{h:0,a:3},L5:{h:0,a:2},L6:{h:1,a:1}},
  cacia:{A1:{h:1,a:1},A2:{h:2,a:2},A3:{h:2,a:1},A4:{h:2,a:3},A5:{h:2,a:2},A6:{h:1,a:2},B1:{h:2,a:1},B2:{h:1,a:1},B3:{h:2,a:1},B4:{h:4,a:1},B5:{h:3,a:3},B6:{h:1,a:1},C1:{h:2,a:1},C2:{h:1,a:2},C3:{h:2,a:3},C4:{h:3,a:0},C5:{h:2,a:3},C6:{h:3,a:1},D1:{h:2,a:2},D2:{h:1,a:1},D3:{h:1,a:2},D4:{h:2,a:2},D5:{h:1,a:3},D6:{h:3,a:2},E1:{h:3,a:1},E2:{h:1,a:2},E3:{h:2,a:0},E4:{h:2,a:0},E5:{h:1,a:2},E6:{h:0,a:0},F1:{h:2,a:1},F2:{h:3,a:1},F3:{h:1,a:2},F4:{h:2,a:2},F5:{h:1,a:4},F6:{h:2,a:3},G1:{h:3,a:3},G2:{h:1,a:1},G3:{h:0,a:0},G4:{h:1,a:1},G5:{h:0,a:3},G6:{h:2,a:1},H1:{h:4,a:0},H2:{h:1,a:3},H3:{h:2,a:0},H4:{h:2,a:0},H5:{h:3,a:3},H6:{h:1,a:1},I1:{h:2,a:1},I2:{h:1,a:2},I3:{h:3,a:1},I4:{h:2,a:2},I5:{h:1,a:3},I6:{h:1,a:1},J1:{h:2,a:0},J2:{h:1,a:1},J3:{h:3,a:1},J4:{h:0,a:0},J5:{h:1,a:2},J6:{h:0,a:1},K1:{h:2,a:1},K2:{h:0,a:2},K3:{h:2,a:0},K4:{h:2,a:1},K5:{h:2,a:2},K6:{h:1,a:1},L1:{h:4,a:3},L2:{h:2,a:1},L3:{h:3,a:0},L4:{h:1,a:3},L5:{h:0,a:2},L6:{h:3,a:1}},
  alicia:{A1:{h:2,a:0},A2:{h:1,a:1},A3:{h:2,a:0},A4:{h:1,a:1},A5:{h:1,a:2},A6:{h:0,a:2},B1:{h:1,a:1},B2:{h:0,a:1},B3:{h:2,a:0},B4:{h:2,a:0},B5:{h:1,a:1},B6:{h:2,a:0},C1:{h:2,a:1},C2:{h:0,a:3},C3:{h:1,a:1},C4:{h:4,a:0},C5:{h:1,a:2},C6:{h:2,a:0},D1:{h:2,a:1},D2:{h:1,a:2},D3:{h:2,a:1},D4:{h:3,a:1},D5:{h:1,a:1},D6:{h:2,a:0},E1:{h:3,a:0},E2:{h:1,a:1},E3:{h:2,a:0},E4:{h:2,a:0},E5:{h:1,a:2},E6:{h:0,a:2},F1:{h:2,a:0},F2:{h:1,a:0},F3:{h:1,a:2},F4:{h:2,a:2},F5:{h:1,a:3},F6:{h:1,a:1},G1:{h:2,a:1},G2:{h:2,a:0},G3:{h:1,a:1},G4:{h:0,a:3},G5:{h:0,a:2},G6:{h:1,a:1},H1:{h:3,a:0},H2:{h:0,a:2},H3:{h:4,a:1},H4:{h:2,a:0},H5:{h:1,a:2},H6:{h:1,a:1},I1:{h:3,a:1},I2:{h:0,a:2},I3:{h:3,a:0},I4:{h:1,a:1},I5:{h:1,a:2},I6:{h:2,a:0},J1:{h:3,a:1},J2:{h:2,a:0},J3:{h:2,a:1},J4:{h:0,a:2},J5:{h:0,a:2},J6:{h:1,a:1},K1:{h:3,a:0},K2:{h:0,a:2},K3:{h:2,a:0},K4:{h:2,a:1},K5:{h:2,a:3},K6:{h:1,a:1},L1:{h:2,a:1},L2:{h:1,a:1},L3:{h:2,a:0},L4:{h:1,a:1},L5:{h:0,a:3},L6:{h:2,a:0}},
  lucas:{A1:{h:3,a:1},A2:{h:1,a:1},A3:{h:2,a:2},A4:{h:1,a:1},A5:{h:3,a:2},A6:{h:2,a:1},B1:{h:3,a:2},B2:{h:2,a:3},B3:{h:2,a:2},B4:{h:2,a:2},B5:{h:2,a:1},B6:{h:3,a:2},C1:{h:4,a:1},C2:{h:2,a:1},C3:{h:2,a:2},C4:{h:3,a:0},C5:{h:1,a:2},C6:{h:3,a:1},D1:{h:4,a:2},D2:{h:3,a:2},D3:{h:2,a:2},D4:{h:3,a:2},D5:{h:1,a:3},D6:{h:0,a:3},E1:{h:3,a:0},E2:{h:0,a:2},E3:{h:2,a:1},E4:{h:2,a:1},E5:{h:2,a:2},E6:{h:1,a:2},F1:{h:2,a:1},F2:{h:3,a:2},F3:{h:1,a:1},F4:{h:2,a:2},F5:{h:2,a:1},F6:{h:1,a:2},G1:{h:3,a:1},G2:{h:1,a:2},G3:{h:2,a:0},G4:{h:2,a:1},G5:{h:2,a:3},G6:{h:2,a:1},H1:{h:3,a:0},H2:{h:0,a:1},H3:{h:2,a:0},H4:{h:2,a:1},H5:{h:1,a:2},H6:{h:2,a:2},I1:{h:2,a:1},I2:{h:2,a:3},I3:{h:2,a:0},I4:{h:3,a:1},I5:{h:2,a:2},I6:{h:1,a:1},J1:{h:3,a:1},J2:{h:2,a:1},J3:{h:2,a:0},J4:{h:2,a:2},J5:{h:1,a:2},J6:{h:1,a:0},K1:{h:3,a:1},K2:{h:1,a:2},K3:{h:2,a:0},K4:{h:3,a:1},K5:{h:1,a:2},K6:{h:2,a:1},L1:{h:2,a:1},L2:{h:0,a:2},L3:{h:2,a:2},L4:{h:3,a:2},L5:{h:2,a:1},L6:{h:2,a:2}},
  alex:{A1:{h:2,a:0},A2:{h:1,a:0},A3:{h:0,a:2},A4:{h:2,a:2},A5:{h:0,a:3},A6:{h:1,a:1},B1:{h:1,a:1},B2:{h:0,a:3},B3:{h:2,a:0},B4:{h:1,a:0},B5:{h:1,a:1},B6:{h:1,a:0},C1:{h:2,a:0},C2:{h:0,a:1},C3:{h:0,a:2},C4:{h:3,a:0},C5:{h:0,a:2},C6:{h:2,a:0},D1:{h:0,a:1},D2:{h:0,a:2},D3:{h:1,a:1},D4:{h:1,a:0},D5:{h:0,a:1},D6:{h:2,a:0},E1:{h:3,a:0},E2:{h:2,a:0},E3:{h:1,a:1},E4:{h:2,a:0},E5:{h:0,a:2},E6:{h:1,a:2},F1:{h:2,a:2},F2:{h:2,a:0},F3:{h:0,a:3},F4:{h:2,a:1},F5:{h:1,a:2},F6:{h:2,a:0},G1:{h:2,a:0},G2:{h:1,a:1},G3:{h:2,a:0},G4:{h:0,a:0},G5:{h:0,a:3},G6:{h:1,a:0},H1:{h:4,a:0},H2:{h:2,a:2},H3:{h:2,a:1},H4:{h:2,a:0},H5:{h:1,a:3},H6:{h:0,a:2},I1:{h:1,a:1},I2:{h:0,a:0},I3:{h:2,a:0},I4:{h:0,a:2},I5:{h:0,a:3},I6:{h:2,a:0},J1:{h:3,a:0},J2:{h:1,a:1},J3:{h:2,a:0},J4:{h:0,a:1},J5:{h:0,a:2},J6:{h:1,a:1},K1:{h:3,a:0},K2:{h:0,a:2},K3:{h:2,a:0},K4:{h:2,a:0},K5:{h:2,a:2},K6:{h:0,a:0},L1:{h:1,a:1},L2:{h:1,a:1},L3:{h:2,a:0},L4:{h:0,a:2},L5:{h:0,a:3},L6:{h:2,a:1}},
};

// ─── CORES ────────────────────────────────────────────────────────────────────
const S = {bg:'#0b0f0e',card:'#111a16',border:'#1a2820',gold:'#f5c842',goldd:'rgba(245,200,66,0.7)',white:'#e8f0ec',dim:'#4a7a60',dim2:'rgba(255,255,255,0.15)',green:'#3d9e6a',greenLight:'#6dba8a',red:'#e05555',gGreen:'linear-gradient(135deg,#0d3d24,#1a6b3f)',gGreenCard:'linear-gradient(100deg,#0d3d24,#1a4d2e)',gAmber:'linear-gradient(135deg,#2a1800,#3d2000)'};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function flag(tla) { return FLAGS[tla] || '🏳️'; }
function namePT(tla) {
  const eng = Object.keys(NAME_TO_TLA).find(k => NAME_TO_TLA[k] === tla && !['MEX','RSA','KOR','CZE','CAN','BIH','QAT','SUI','BRA','MAR','HTI','SCO','USA','PAR','AUS','TUR','GER','CUW','CIV','ECU','NED','JPN','SWE','TUN','BEL','EGY','IRN','NZL','ESP','CPV','KSA','URU','FRA','SEN','IRQ','NOR','ARG','ALG','AUT','JOR','POR','COD','UZB','COL','ENG','CRO','GHA','PAN'].includes(k));
  return (eng && NAMES_PT[eng]) || tla;
}
function teamLabel(tla) { return `${flag(tla)} ${namePT(tla)}`; }

// Pontuação grupos
function scoreGroup(guess, result) {
  if (!result || !guess) return null;
  if (guess.h === result.h && guess.a === result.a) return 3;
  const gw = guess.h > guess.a ? 'H' : guess.h < guess.a ? 'A' : 'D';
  const rw = result.h > result.a ? 'H' : result.h < result.a ? 'A' : 'D';
  return gw === rw ? 1 : 0;
}

// Pontuação mata-mata
function scoreKO(guess, result) {
  if (!guess || !result) return null;
  if (result.decidedByPenalty) {
    const exact = guess.h === result.h && guess.a === result.a;
    const draw = guess.h === guess.a;
    const penOk = guess.penaltyWinner === result.penaltyWinner;
    if (exact && penOk) return 4;
    if (exact) return 3;
    if (draw && penOk) return 2;
    if (draw) return 1;
    return 0;
  }
  if (guess.h === result.h && guess.a === result.a) return 3;
  const gw = guess.h > guess.a ? 'H' : guess.h < guess.a ? 'A' : 'D';
  const rw = result.h > result.a ? 'H' : result.h < result.a ? 'A' : 'D';
  if (gw !== rw) return 0;
  if (gw === 'H' && guess.h === result.h) return 2;
  if (gw === 'A' && guess.a === result.a) return 2;
  return 1;
}

function calcGroupPts(participantId, results) {
  const guesses = GROUP_GUESSES[participantId];
  if (!guesses) return 0;
  return GROUP_GAMES.reduce((acc, g) => {
    const pts = scoreGroup(guesses[g.id], results[g.id]);
    return acc + (pts || 0);
  }, 0);
}

// ─── API ──────────────────────────────────────────────────────────────────────
async function fetchProxy(path, forceRefresh=false) {
  const cacheKey = `fbd_${path}`;
  const cacheDur = path.includes('LAST_32') ? 2*60*1000 : POLL_INTERVAL;
  if (!forceRefresh) {
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const {ts, data} = JSON.parse(cached);
        if (Date.now() - ts < cacheDur) return data;
      }
    } catch {}
  }
  // cache-buster para bypassar cache do Netlify Functions
  const bust = forceRefresh ? `&_t=${Date.now()}` : '';
  const data = await (await fetch(`${PROXY}?path=${encodeURIComponent(path)}${bust}`)).json();
  try { sessionStorage.setItem(cacheKey, JSON.stringify({ts: Date.now(), data})); } catch {}
  return data;
}

async function loadGroupResults(forceRefresh=false) {
  const matches = (await fetchProxy('/competitions/WC/matches?season=2026', forceRefresh)).matches || [];
  const results = {}, meta = {};
  matches.forEach(m => {
    const homeTLA = NAME_TO_TLA[m.homeTeam?.name] || NAME_TO_TLA[m.homeTeam?.tla] || m.homeTeam?.tla;
    const awayTLA = NAME_TO_TLA[m.awayTeam?.name] || NAME_TO_TLA[m.awayTeam?.tla] || m.awayTeam?.tla;
    if (!homeTLA || !awayTLA) return;
    const gid = GAME_MAP[`${homeTLA}_${awayTLA}`];
    if (!gid) return;
    meta[gid] = {
      homePT: NAMES_PT[m.homeTeam?.name] || m.homeTeam?.name,
      awayPT: NAMES_PT[m.awayTeam?.name] || m.awayTeam?.name,
      date: m.utcDate ? new Date(m.utcDate).toLocaleDateString('pt-BR', {timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',',' ') : '',
    };
    if (m.status === 'FINISHED') {
      results[gid] = {h: m.score?.fullTime?.home ?? 0, a: m.score?.fullTime?.away ?? 0};
    }
  });
  return {results, meta};
}

async function loadKOGames(forceRefresh=false) {
  const matches = (await fetchProxy('/competitions/WC/matches?stage=LAST_32', forceRefresh)).matches || [];
  return matches.map((m, i) => {
    const home = m.homeTeam?.name && m.homeTeam.name !== 'null' ? m.homeTeam.name : null;
    const away = m.awayTeam?.name && m.awayTeam.name !== 'null' ? m.awayTeam.name : null;
    const date = m.utcDate ? new Date(m.utcDate).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',',' ') : 'a definir';
    const homeTLA = home ? (NAME_TO_TLA[home] || m.homeTeam?.tla) : null;
    const awayTLA = away ? (NAME_TO_TLA[away] || m.awayTeam?.tla) : null;
    let result = null;
    if (m.status === 'FINISHED') {
      const duration = m.score?.duration;
      const isPen = duration === 'PENALTY_SHOOTOUT';
      const isET  = duration === 'EXTRA_TIME';
      // Lógica baseada no campo duration da API football-data.org:
      // REGULAR          → fullTime é o placar final correto
      // EXTRA_TIME       → fullTime é o placar final correto (inclui gols da prorrogação)
      // PENALTY_SHOOTOUT → fullTime vem SOMADO com pênaltis (errado!) → usar regularTime
      const hasPen = isPen && m.score?.penalties?.home != null;
      const ft  = m.score?.fullTime;
      const pen = m.score?.penalties;
      const reg = m.score?.regularTime;
      const et  = m.score?.extraTime;
      // A API football-data.org é INCONSISTENTE: às vezes fullTime já vem
      // correto (sem pênaltis), às vezes vem somado. NUNCA subtrair — isso
      // já causou placares negativos (ex: -1). Regra segura, em ordem de
      // prioridade e sempre usando o valor bruto da API, sem contas:
      // 1) regularTime, se disponível (mais confiável para pênaltis)
      // 2) extraTime, se disponível e for prorrogação
      // 3) fullTime, como último recurso
      let gameScore;
      if (isPen) {
        gameScore = (reg?.home != null) ? reg : ft;
      } else if (isET) {
        gameScore = (ft?.home != null) ? ft : ((et?.home != null) ? et : reg);
      } else {
        gameScore = ft;
      }
      // Vencedor: usar o campo m.score.winner da API, que é a fonte mais
      // confiável (não depende de contar gols/pênaltis manualmente).
      const apiWinner = m.score?.winner; // "HOME_TEAM" | "AWAY_TEAM" | "DRAW" | null
      let penWinner = null;
      if (hasPen) {
        if (apiWinner === 'HOME_TEAM') penWinner = home;
        else if (apiWinner === 'AWAY_TEAM') penWinner = away;
        else if (pen.home !== pen.away) penWinner = (pen.home > pen.away ? home : away);
      }
      // Sanity check: numa disputa de pênaltis reais o placar NUNCA fica empatado.
      // Se vier empatado (ex: 4-4), o dado da API ainda não sincronizou —
      // não exibimos números errados, só o vencedor (que já é confiável).
      const penScoreValid = hasPen && pen.home !== pen.away;
      result = {
        h: gameScore?.home ?? 0,
        a: gameScore?.away ?? 0,
        decidedByPenalty: hasPen,
        decidedByET: isET,
        penaltyHome: penScoreValid ? pen.home : null,
        penaltyAway: penScoreValid ? pen.away : null,
        penaltyWinner: penWinner,
      };
    }
    return {id:`R16_${i+1}`, home, away, homeTLA, awayTLA, isDefined: !!(home && away), date, status: m.status, result};
  });
}

async function supabaseFetch(path) {
  return (await fetch(`${SUPABASE_URL}/rest/v1${path}`, {
    headers: {apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`}
  })).json();
}

async function supabaseInsert(table, row) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type':'application/json', Prefer:'return=minimal'},
    body: JSON.stringify(row),
  });
  if (!res.ok) throw new Error(await res.text());
}

// ─── COMPONENTES BASE ─────────────────────────────────────────────────────────
function ScoreDisplay({result, status, penaltyWinner}) {
  if (result) {
    if (result.decidedByPenalty && result.penaltyHome != null) {
      return (
        <div style={{textAlign:'center'}}>
          <div style={{display:'flex',alignItems:'center',gap:8,justifyContent:'center'}}>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:15,fontWeight:700,color:S.dim,fontFamily:'monospace'}}>{result.h}<span style={{color:S.dim,margin:'0 2px'}}>:</span>{result.a}</div>
              <div style={{fontSize:9,color:S.dim,marginTop:1}}>placar</div>
            </div>
            <div style={{width:1,height:28,background:S.border}}/>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:15,fontWeight:700,color:S.gold,fontFamily:'monospace'}}>{result.penaltyHome}<span style={{color:S.dim,margin:'0 2px'}}>:</span>{result.penaltyAway}</div>
              <div style={{fontSize:9,color:S.dim,marginTop:1}}>pênaltis</div>
            </div>
          </div>
          <div style={{fontSize:10,color:S.dim,marginTop:4}}>{NAMES_PT[penaltyWinner]||penaltyWinner} venceu</div>
        </div>
      );
    }
    return (
      <div style={{textAlign:'center',minWidth:80}}>
        <div style={{color:S.gold,fontSize:16,fontWeight:800,fontFamily:'monospace'}}>
          {result.h}<span style={{color:S.dim,margin:'0 3px'}}>:</span>{result.a}
        </div>
        <div style={{fontSize:10,color:S.dim,marginTop:2}}>
          {result.decidedByPenalty ? 'Pênaltis' : result.decidedByET ? 'Prorrogação' : 'Encerrado'}
        </div>
        {result.decidedByPenalty && penaltyWinner && (
          <div style={{fontSize:10,color:S.dim,marginTop:1}}>{NAMES_PT[penaltyWinner]||penaltyWinner} venceu</div>
        )}
      </div>
    );
  }
  return (
    <div style={{textAlign:'center',minWidth:80}}>
      <div style={{color:S.dim,fontSize:13}}>– : –</div>
      <div style={{fontSize:10,color:S.dim,marginTop:2}}>{status==='IN_PLAY'?'Ao vivo':'a realizar'}</div>
    </div>
  );
}

// ─── ABA RANKING ──────────────────────────────────────────────────────────────
function TabRanking({user, results, koPal, koGames}) {
  const ranking = PARTICIPANTS.map(p => {
    const gPts = calcGroupPts(p.id, results);
    const kPts = koPal.filter(k => k.participante === p.id).reduce((acc, k) => {
      const game = koGames.find(g => g.id === k.jogo_id);
      if (!game?.result) return acc;
      const pts = scoreKO({h:k.gols_home,a:k.gols_away,penaltyWinner:k.vencedor_penaltis}, game.result);
      return acc + (pts||0);
    }, 0);
    return {...p, gPts, kPts, total: gPts + kPts};
  }).sort((a,b) => b.total - a.total);

  const myData = ranking.find(p=>p.id===user?.id);
  const myPos = ranking.findIndex(p=>p.id===user?.id)+1;
  const posMedals=['🥇','🥈','🥉'];
  const posLabel = myPos<=3?posMedals[myPos-1]:`${myPos}º`;
  return (
    <div>
      {myData&&(
        <div style={{borderRadius:20,background:S.gGreen,padding:20,marginBottom:16,position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',top:-30,right:-20,width:120,height:120,borderRadius:'50%',background:'rgba(255,255,255,0.06)'}}/>
          <div style={{display:'inline-flex',alignItems:'center',gap:4,background:'rgba(245,200,66,0.15)',border:'1px solid rgba(245,200,66,0.2)',borderRadius:20,padding:'3px 8px',fontSize:11,fontWeight:800,color:S.gold,marginBottom:8}}>{posMedals[myPos-1]||`${myPos}º`} lugar</div>
          <div style={{fontSize:26,fontWeight:900,color:'#fff',letterSpacing:'-0.5px',marginBottom:2}}>{myData.name}</div>
          <div style={{fontSize:12,color:'rgba(255,255,255,0.45)',marginBottom:16}}>Família Araújo Pereira</div>
          <div style={{display:'flex',gap:20}}>
            <div><div style={{fontSize:22,fontWeight:900,color:'#fff',letterSpacing:'-1px'}}>{myData.total}</div><div style={{fontSize:10,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:1}}>pts total</div></div>
            <div style={{width:1,background:'rgba(255,255,255,0.12)',margin:'2px 0'}}/>
            <div><div style={{fontSize:22,fontWeight:900,color:'#fff',letterSpacing:'-1px'}}>{myData.gPts}</div><div style={{fontSize:10,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:1}}>grupos</div></div>
            <div style={{width:1,background:'rgba(255,255,255,0.12)',margin:'2px 0'}}/>
            <div><div style={{fontSize:22,fontWeight:900,color:'#fff',letterSpacing:'-1px'}}>+{myData.kPts}</div><div style={{fontSize:10,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:1}}>mata-mata</div></div>
          </div>
        </div>
      )}
      <div style={{fontSize:13,fontWeight:800,color:S.white,letterSpacing:'0.3px',textTransform:'uppercase',marginBottom:10}}>Ranking</div>
      {ranking.map((p,i) => {
        const isMe=p.id===user?.id;
        const top3 = [
          {bg:'linear-gradient(100deg,#4a3d05,#6b5a0a)',border:'#d4af19',glow:'rgba(255,217,61,0.22)',medal:'🥇',num:'#ffd93d'},
          {bg:'linear-gradient(100deg,#2e3236,#454c52)',border:'#6e7780',glow:'rgba(210,215,220,0.14)',medal:'🥈',num:'#d6dade'},
          {bg:'linear-gradient(100deg,#3a2414,#5a3a1e)',border:'#8a5a2f',glow:'rgba(205,127,50,0.16)',medal:'🥉',num:'#cd8a4f'},
        ][i];
        return(
        <div key={p.id} style={{background:top3?top3.bg:(isMe?S.gGreenCard:S.card),border:`1px solid ${top3?top3.border:(isMe?'#2a6040':S.border)}`,borderRadius:14,padding:top3?'14px 14px':'12px 14px',marginBottom:8,display:'flex',alignItems:'center',gap:10,position:'relative',overflow:'hidden',boxShadow:top3?`0 4px 14px ${top3.glow}`:'none'}}>
          {top3&&<div style={{position:'absolute',top:-20,right:-14,width:80,height:80,borderRadius:'50%',background:top3.glow}}/>}
          {top3
            ? <span style={{fontSize:22,minWidth:26,textAlign:'center',filter:'drop-shadow(0 1px 2px rgba(0,0,0,0.4))'}}>{top3.medal}</span>
            : <span style={{fontSize:12,fontWeight:800,color:'#4a7a60',minWidth:20}}>{i+1}</span>
          }
          <div style={{width:6,height:6,borderRadius:'50%',background:isMe?S.green:(top3?top3.border:'#2d4a38'),flexShrink:0}}/>
          <div style={{flex:1,position:'relative'}}>
            <div style={{fontSize:top3?15:14,fontWeight:top3?900:700,color:top3?'#fff':'#e8f0ec'}}>{p.name}{isMe&&<span style={{fontSize:10,color:S.greenLight,fontWeight:600,marginLeft:4}}>(você)</span>}</div>
            <div style={{fontSize:10,color:top3?'rgba(255,255,255,0.55)':S.dim,marginTop:1}}>Grupos: {p.gPts} · Mata-mata: +{p.kPts}</div>
          </div>
          <span style={{fontSize:top3?18:16,fontWeight:900,color:top3?top3.num:'#fff',position:'relative'}}>{p.total}</span>
        </div>
      );})}
    </div>
  );
}

// ─── ABA JOGOS (NOVA) ─────────────────────────────────────────────────────────
function TabJogos({results, meta, koGames}) {
  const [view, setView] = React.useState('home'); // 'home' | 'grupos' | '16avos'

  const today = new Date().toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit'});

  // Jogos de hoje - grupos
  const todayGroup = GROUP_GAMES.filter(g => meta[g.id]?.date?.startsWith(today.slice(0,5)));
  // Jogos de hoje - KO
  const todayKO = koGames.filter(g => {
    if (!g.date || g.date === 'a definir') return false;
    return g.date.startsWith(today.slice(0,5));
  });
  const hasToday = todayGroup.length > 0 || todayKO.length > 0;

  const groupsDone = GROUP_GAMES.filter(g => results[g.id]).length;
  const koGamesTotal = koGames.length;
  const koDone = koGames.filter(g => g.result).length;
  const koHasGames = koGamesTotal > 0;

  // Card de jogo grupo (view interna)
  function GroupGameCard({g}) {
    const r = results[g.id];
    const m = meta[g.id];
    return (
      <div style={{background:'#111a16',border:`1px solid ${r?'#0d2a1a':S.border}`,borderRadius:10,padding:'11px 14px',marginBottom:7}}>
        <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{m?.date || ''}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1}}>{flag(g.home)} {namePT(g.home)}</span>
          <ScoreDisplay result={r} status={r?'FINISHED':'TIMED'} />
          <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1,textAlign:'right'}}>{namePT(g.away)} {flag(g.away)}</span>
        </div>
      </div>
    );
  }

  // Card de jogo KO (view interna)
  function KOGameCard({g}) {
    if (!g.isDefined) return (
      <div style={{background:'#111a16',border:`1px solid #1a2820`,borderRadius:10,padding:'11px 14px',marginBottom:7,opacity:0.5}}>
        <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{g.date}</div>
        <div style={{color:S.dim,textAlign:'center',fontSize:13}}>A definir</div>
      </div>
    );
    return (
      <div style={{background:'#111a16',border:`1px solid ${g.result?'#0d2a1a':'#1a2820'}`,borderRadius:10,padding:'11px 14px',marginBottom:7}}>
        <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{g.date}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1}}>{g.homeTLA?flag(g.homeTLA):''} {NAMES_PT[g.home]||g.home}</span>
          <ScoreDisplay result={g.result} status={g.status} penaltyWinner={g.result?.penaltyWinner} />
          <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1,textAlign:'right'}}>{NAMES_PT[g.away]||g.away} {g.awayTLA?flag(g.awayTLA):''}</span>
        </div>
      </div>
    );
  }

  // Card de jogo hoje (topo)
  function TodayGameCard({g, fase}) {
    const isKO = fase !== 'Grupos';
    const r = isKO ? g.result : results[g.id];
    const dateStr = isKO ? g.date : meta[g.id]?.date;
    const hour = dateStr ? dateStr.split(' ')[1] : '';
    const borderColor = isKO ? 'rgba(61,158,106,0.28)' : 'rgba(61,158,106,0.18)';
    const bgColor = isKO ? 'rgba(61,158,106,0.07)' : 'rgba(61,158,106,0.06)';
    const faseColor = isKO ? {bg:'#221500',color:'#f0a500'} : {bg:'#141e18',color:S.dim};
    return (
      <div style={{background:bgColor,border:`1px solid ${borderColor}`,borderRadius:12,padding:'12px 14px',marginBottom:7}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginBottom:7}}>
          <span style={{fontSize:11,color:S.dim}}>{dateStr}</span>
          <span style={{fontSize:10,fontWeight:700,padding:'2px 7px',borderRadius:10,...faseColor}}>{fase}</span>
        </div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          {isKO ? (
            <>
              <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1}}>{g.homeTLA?flag(g.homeTLA):''} {NAMES_PT[g.home]||g.home||'A definir'}</span>
              <ScoreDisplay result={r} status={g.status} penaltyWinner={r?.penaltyWinner} />
              <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1,textAlign:'right'}}>{NAMES_PT[g.away]||g.away||''} {g.awayTLA?flag(g.awayTLA):''}</span>
            </>
          ) : (
            <>
              <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1}}>{flag(g.home)} {namePT(g.home)}</span>
              <ScoreDisplay result={r} status={r?'FINISHED':'TIMED'} />
              <span style={{fontSize:13,fontWeight:700,color:'#c8ddd4',flex:1,textAlign:'right'}}>{namePT(g.away)} {flag(g.away)}</span>
            </>
          )}
        </div>
      </div>
    );
  }

  if (view === 'grupos') return (
    <div>
      <button onClick={() => setView('home')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Todos os jogos</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>✅ Fase de Grupos</h3>
      {GROUP_GAMES.map(g => <GroupGameCard key={g.id} g={g} />)}
    </div>
  );

  if (view === '16avos') return (
    <div>
      <button onClick={() => setView('home')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Todos os jogos</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>⚽ 16-avos de Final</h3>
      {koGames.map(g => <KOGameCard key={g.id} g={g} />)}
    </div>
  );

  // HOME
  return (
    <div>
      {/* Jogos de hoje */}
      {hasToday && (
        <>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
            <span style={{fontSize:18}}>📅</span>
            <h3 style={{color:S.white,fontSize:15,fontWeight:800,margin:0}}>Jogos de Hoje — {today}</h3>
          </div>
          {todayGroup.map(g => <TodayGameCard key={g.id} g={g} fase="Grupos" />)}
          {todayKO.map(g => <TodayGameCard key={g.id} g={g} fase="16-avos" />)}
          <hr style={{border:'none',borderTop:`1px solid ${S.border}`,margin:'4px 0 14px'}} />
        </>
      )}

      {/* Card Fase de Grupos */}
      <div onClick={() => setView('grupos')} style={{background:'#111a16',border:`1px solid #1a2820`,borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:38,height:38,borderRadius:9,background:'#0d2a1a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>✅</div>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>Fase de Grupos</div>
            <div style={{fontSize:12,color:S.dim,marginTop:2}}>{GROUP_GAMES.length} jogos · {groupsDone} encerrados</div>
          </div>
        </div>
        <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#0d2a1a',color:S.green,whiteSpace:'nowrap'}}>Encerrada</span>
      </div>

      {/* Card 16-avos */}
      {koHasGames && (
        <div onClick={() => setView('16avos')} style={{background:'#111a16',border:`1px solid #1a2820`,borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:38,height:38,borderRadius:9,background:'#221500',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>⚽</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>16-avos de Final</div>
              <div style={{fontSize:12,color:S.dim,marginTop:2}}>{koGamesTotal} jogos · {koDone} encerrado{koDone!==1?'s':''}</div>
            </div>
          </div>
          <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#221500',color:'#f0a500',whiteSpace:'nowrap'}}>Em andamento</span>
        </div>
      )}

      {/* Fases futuras bloqueadas */}
      {[{label:'Oitavas de Final',sub:'Aguardando fim dos 16-avos'},{label:'Quartas de Final',sub:'Aguardando oitavas'},{label:'Semifinal',sub:'Aguardando quartas'},{label:'Final',sub:'Aguardando semifinal'}].map(f => (
        <div key={f.label} style={{background:'#111a16',border:`1px solid #1a2820`,borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,opacity:0.45,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:38,height:38,borderRadius:9,background:'#141e18',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>🔒</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>{f.label}</div>
              <div style={{fontSize:12,color:S.dim,marginTop:2}}>{f.sub}</div>
            </div>
          </div>
          <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#141e18',color:S.dim,whiteSpace:'nowrap'}}>Em breve</span>
        </div>
      ))}
    </div>
  );
}

// ─── ABA PALPITES (NOVA) ──────────────────────────────────────────────────────
function TabPalpites({user, results, meta, koGames, koPal}) {
  const [view, setView] = React.useState('home'); // 'home'|'grupos'|'16avos'|'grupos-p'|'16avos-p'
  const [selectedP, setSelectedP] = React.useState(null);

  const koHasGames = koGames.length > 0;

  function GroupGuessCard({g, participantId}) {
    const guess = GROUP_GUESSES[participantId]?.[g.id];
    const r = results[g.id];
    const pts = scoreGroup(guess, r);
    return (
      <div style={{background:r?S.card:'rgba(61,158,106,0.06)',border:`1px solid ${r?S.border:'rgba(61,158,106,0.15)'}`,borderRadius:14,padding:'14px 16px',marginBottom:8}}>
        <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{meta[g.id]?.date||''}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <div style={{flex:1,textAlign:'right'}}>
            <span style={{color:S.white,fontSize:14,fontWeight:700}}>{flag(g.home)} {namePT(g.home)}</span>
          </div>
          <div style={{textAlign:'center',minWidth:100}}>
            {r ? (
              <>
                <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:4}}>
                  <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{r.h}</span>
                  <span style={{color:S.dim}}>:</span>
                  <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{r.a}</span>
                  {pts!=null && <span style={{marginLeft:6,background:pts===3?'rgba(61,158,106,0.2)':pts===1?'rgba(61,158,106,0.2)':'rgba(255,255,255,0.1)',color:pts===3?S.green:pts===1?S.gold:S.dim,fontSize:12,fontWeight:700,padding:'2px 6px',borderRadius:6}}>{pts}pt{pts!==1?'s':''}</span>}
                </div>
                <div style={{fontSize:11,color:S.dim}}>palpite: {guess?`${guess.h}x${guess.a}`:'—'}</div>
              </>
            ) : (
              <>
                <div style={{color:S.dim,fontSize:12}}>a realizar</div>
                <div style={{fontSize:11,color:S.greenLight}}>palpite: {guess?`${guess.h}x${guess.a}`:'—'}</div>
              </>
            )}
          </div>
          <div style={{flex:1,textAlign:'left'}}>
            <span style={{color:S.white,fontSize:14,fontWeight:700}}>{namePT(g.away)} {flag(g.away)}</span>
          </div>
        </div>
      </div>
    );
  }

  function KOGuessCard({g, participantId}) {
    const pal = koPal.find(k => k.participante === participantId && k.jogo_id === g.id);
    const pts = pal && g.result ? scoreKO({h:pal.gols_home,a:pal.gols_away,penaltyWinner:pal.vencedor_penaltis}, g.result) : null;
    return (
      <div style={{background:g.result?S.card:'rgba(61,158,106,0.04)',border:`1px solid ${g.result?S.border:'rgba(61,158,106,0.15)'}`,borderRadius:14,padding:'14px 16px',marginBottom:8}}>
        <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{g.date}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
          <div style={{flex:1,textAlign:'right'}}>
            <span style={{color:S.white,fontSize:14,fontWeight:700}}>{g.homeTLA?flag(g.homeTLA):''} {NAMES_PT[g.home]||g.home||'A definir'}</span>
          </div>
          <div style={{textAlign:'center',minWidth:100}}>
            {g.result ? (
              <>
                <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:4}}>
                  <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{g.result.h}</span>
                  <span style={{color:S.dim}}>:</span>
                  <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{g.result.a}</span>
                  {pts!=null && <span style={{marginLeft:6,background:pts>=3?'rgba(61,158,106,0.2)':pts>0?'rgba(61,158,106,0.2)':'rgba(255,255,255,0.1)',color:pts>=3?S.green:pts>0?S.gold:S.dim,fontSize:12,fontWeight:700,padding:'2px 6px',borderRadius:6}}>{pts}pt{pts!==1?'s':''}</span>}
                </div>
                {g.result.decidedByPenalty && g.result.penaltyHome != null && (
                  <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginTop:3}}>
                    <span style={{fontSize:11,color:S.dim}}>placar {g.result.h}:{g.result.a}</span>
                    <span style={{width:1,height:12,background:S.border,display:'inline-block'}}/>
                    <span style={{fontSize:11,color:S.gold}}>pen {g.result.penaltyHome}:{g.result.penaltyAway}</span>
                    <span style={{fontSize:11,color:S.dim}}>({NAMES_PT[g.result.penaltyWinner]||g.result.penaltyWinner})</span>
                  </div>
                )}
                <div style={{fontSize:11,color:S.dim}}>palpite: {pal?`${pal.gols_home}x${pal.gols_away}${pal.vencedor_penaltis?` (pen: ${NAMES_PT[pal.vencedor_penaltis]||pal.vencedor_penaltis})`:''}` :'—'}</div>
              </>
            ) : (
              <>
                <div style={{color:S.dim,fontSize:12}}>a realizar</div>
                {pal && <div style={{fontSize:11,color:S.greenLight}}>palpite: {pal.gols_home}x{pal.gols_away}{pal.vencedor_penaltis?` (pen: ${NAMES_PT[pal.vencedor_penaltis]||pal.vencedor_penaltis})`:''}</div>}
              </>
            )}
          </div>
          <div style={{flex:1,textAlign:'left'}}>
            <span style={{color:S.white,fontSize:14,fontWeight:700}}>{NAMES_PT[g.away]||g.away||''} {g.awayTLA?flag(g.awayTLA):''}</span>
          </div>
        </div>
      </div>
    );
  }

  // Lista de participantes
  function ParticipantList({onSelect, getPts}) {
    return (
      <div>
        {PARTICIPANTS.map(p => {
          const pts = getPts(p.id);
          return (
            <div key={p.id} onClick={() => onSelect(p)} style={{background:p.id===user?.id?'rgba(61,158,106,0.08)':'#111a16',border:`1px solid ${p.id===user?.id?'rgba(61,158,106,0.3)':'#1a2820'}`,borderRadius:10,padding:'13px 16px',marginBottom:8,display:'flex',justifyContent:'space-between',alignItems:'center',cursor:'pointer'}}>
              <span style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>{p.name}{p.id===user?.id?' (você)':''}</span>
              <span style={{fontSize:13,color:S.dim}}>{pts} →</span>
            </div>
          );
        })}
      </div>
    );
  }

  // Detalhe palpites grupos de um participante
  if (view === 'grupos-p' && selectedP) return (
    <div>
      <button onClick={() => setView('grupos')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Participantes</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>{selectedP.name} — Fase de Grupos</h3>
      {GROUP_GAMES.map(g => <GroupGuessCard key={g.id} g={g} participantId={selectedP.id} />)}
    </div>
  );

  // Lista participantes grupos
  if (view === 'grupos') return (
    <div>
      <button onClick={() => setView('home')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Fases</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>Fase de Grupos — Palpites</h3>
      <ParticipantList
        onSelect={p => { setSelectedP(p); setView('grupos-p'); }}
        getPts={id => `${calcGroupPts(id, results)} pts`}
      />
    </div>
  );

  // Detalhe palpites 16-avos de um participante
  if (view === '16avos-p' && selectedP) return (
    <div>
      <button onClick={() => setView('16avos')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Participantes</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>{selectedP.name} — 16-avos</h3>
      {koGames.map(g => <KOGuessCard key={g.id} g={g} participantId={selectedP.id} />)}
    </div>
  );

  // Lista participantes 16-avos
  if (view === '16avos') return (
    <div>
      <button onClick={() => setView('home')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Fases</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>16-avos de Final — Palpites</h3>
      <ParticipantList
        onSelect={p => { setSelectedP(p); setView('16avos-p'); }}
        getPts={id => {
          const sent = koPal.filter(k => k.participante === id).length;
          return sent > 0 ? 'enviado' : 'pendente';
        }}
      />
    </div>
  );

  // HOME — menu de fases
  return (
    <div>
      <p style={{fontSize:12,color:S.dim,marginBottom:12}}>Selecione uma fase para ver os palpites</p>

      <div onClick={() => setView('grupos')} style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:38,height:38,borderRadius:9,background:'#0d2a1a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>✅</div>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>Fase de Grupos</div>
            <div style={{fontSize:12,color:S.dim,marginTop:2}}>10 participantes</div>
          </div>
        </div>
        <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#0d2a1a',color:S.green,whiteSpace:'nowrap'}}>Encerrada</span>
      </div>

      {koHasGames && (
        <div onClick={() => setView('16avos')} style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:38,height:38,borderRadius:9,background:'#221500',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>⚽</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>16-avos de Final</div>
              <div style={{fontSize:12,color:S.dim,marginTop:2}}>10 participantes</div>
            </div>
          </div>
          <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#221500',color:'#f0a500',whiteSpace:'nowrap'}}>Em andamento</span>
        </div>
      )}

      {[{label:'Oitavas de Final'},{label:'Quartas de Final'},{label:'Semifinal'},{label:'Final'}].map(f => (
        <div key={f.label} style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:12,padding:'1rem 1.125rem',marginBottom:10,opacity:0.4,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{width:38,height:38,borderRadius:9,background:'#141e18',display:'flex',alignItems:'center',justifyContent:'center',fontSize:17}}>🔒</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>{f.label}</div>
              <div style={{fontSize:12,color:S.dim,marginTop:2}}>Em breve</div>
            </div>
          </div>
          <span style={{fontSize:11,fontWeight:700,padding:'3px 9px',borderRadius:20,background:'#141e18',color:S.dim,whiteSpace:'nowrap'}}>Em breve</span>
        </div>
      ))}

      <div style={{fontSize:11,fontWeight:700,color:S.green,textTransform:'uppercase',letterSpacing:1,margin:'18px 0 8px'}}>Como funciona a pontuação</div>

      <div style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:14,padding:16,marginBottom:10}}>
        <div style={{fontSize:13,fontWeight:800,color:'#e8f0ec',display:'flex',alignItems:'center',gap:8,marginBottom:10}}>⚽ Fase de grupos</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Placar exato</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>3 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Acertou só o vencedor</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>1 pt</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Errou tudo</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>0 pts</span>
        </div>
      </div>

      <div style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:14,padding:16,marginBottom:10}}>
        <div style={{fontSize:13,fontWeight:800,color:'#e8f0ec',display:'flex',alignItems:'center',gap:8,marginBottom:10}}>🏆 Mata-mata — tempo normal/prorrogação</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Placar exato</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>3 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Vencedor + gols do vencedor certos</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>2 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Só o vencedor certo</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>1 pt</span>
        </div>
      </div>

      <div style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:14,padding:16,marginBottom:10}}>
        <div style={{fontSize:13,fontWeight:800,color:'#e8f0ec',display:'flex',alignItems:'center',gap:8,marginBottom:10}}>🥅 Mata-mata — decidido nos pênaltis</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Empate exato + venceu pênaltis certo</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>4 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Empate exato, errou vencedor pênaltis</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>3 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid #1a2820',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Acertou empate + venceu pênaltis certo</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>2 pts</span>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',fontSize:12}}>
          <span style={{color:'#c8ddd4'}}>Só acertou que ia ter empate</span>
          <span style={{color:S.greenLight,fontWeight:800,background:'rgba(61,158,106,0.12)',padding:'2px 8px',borderRadius:8,fontSize:11,whiteSpace:'nowrap'}}>1 pt</span>
        </div>
      </div>
    </div>
  );
}

// ─── ABA MATA-MATA (NOVA) ─────────────────────────────────────────────────────
function TabMataMata({user, koGames, koPal, onSaved}) {
  const [mode, setMode] = React.useState('menu'); // 'menu'|'meus-palpites'|'palpitar'
  const [inputs, setInputs] = React.useState({});
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const [soonMsg, setSoonMsg] = React.useState('');

  const myPal = koPal.filter(k => k.participante === user?.id);
  const hasSent = myPal.length > 0;
  const allDefined = koGames.length > 0 && koGames.every(g => g.isDefined);

  function showSoon(label) {
    setSoonMsg(`${label} em breve! Aguarde a fase atual terminar.`);
    setTimeout(() => setSoonMsg(''), 3000);
  }

  function needsPen(g) {
    return g.isDefined; // simplificação; na prática vem do input
  }

  async function handleSave() {
    if (!user) return;
    for (const g of koGames) {
      if (!g.isDefined) continue;
      const inp = inputs[g.id];
      if (!inp || inp.h === '' || inp.a === '') { setError('Preencha todos os placares!'); return; }
    }
    setSaving(true); setError('');
    try {
      for (const g of koGames) {
        if (!g.isDefined) continue;
        const inp = inputs[g.id];
        await supabaseInsert('palpites_matamata', {
          participante: user.id,
          fase: '16avos',
          jogo_id: g.id,
          gols_home: parseInt(inp.h),
          gols_away: parseInt(inp.a),
          vencedor_penaltis: inp.h === inp.a ? inp.pen || null : null,
        });
      }
      onSaved();
      setMode('menu');
    } catch(e) {
      setError('Erro ao salvar. Você já pode ter enviado seus palpites.');
    }
    setSaving(false);
  }

  // Meus palpites view
  if (mode === 'meus-palpites') return (
    <div>
      <button onClick={() => setMode('menu')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Voltar</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>Seus palpites — 16-avos</h3>
      {koGames.map(g => {
        const pal = myPal.find(k => k.jogo_id === g.id);
        const pts = pal && g.result ? scoreKO({h:pal.gols_home,a:pal.gols_away,penaltyWinner:pal.vencedor_penaltis},g.result) : null;
        return (
          <div key={g.id} style={{background:g.result?S.card:'rgba(61,158,106,0.04)',border:`1px solid ${g.result?S.border:'rgba(61,158,106,0.15)'}`,borderRadius:14,padding:'14px 16px',marginBottom:8}}>
            <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{g.date}</div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}}>
              <div style={{flex:1,textAlign:'right'}}><span style={{color:S.white,fontSize:14,fontWeight:700}}>{g.homeTLA?flag(g.homeTLA):''} {NAMES_PT[g.home]||g.home||'A definir'}</span></div>
              <div style={{textAlign:'center',minWidth:100}}>
                {g.result ? (
                  <>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:4}}>
                      <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{g.result.h}</span>
                      <span style={{color:S.dim}}>:</span>
                      <span style={{color:S.gold,fontSize:18,fontWeight:800,fontFamily:'monospace'}}>{g.result.a}</span>
                      {pts!=null && <span style={{marginLeft:6,background:pts>=3?'rgba(61,158,106,0.2)':pts>0?'rgba(61,158,106,0.2)':'rgba(255,255,255,0.1)',color:pts>=3?S.green:pts>0?S.gold:S.dim,fontSize:12,fontWeight:700,padding:'2px 6px',borderRadius:6}}>{pts}pt{pts!==1?'s':''}</span>}
                    </div>
                    {g.result.decidedByPenalty && g.result.penaltyHome != null && (
                  <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginTop:3}}>
                    <span style={{fontSize:11,color:S.dim}}>placar {g.result.h}:{g.result.a}</span>
                    <span style={{width:1,height:12,background:S.border,display:'inline-block'}}/>
                    <span style={{fontSize:11,color:S.gold}}>pen {g.result.penaltyHome}:{g.result.penaltyAway}</span>
                    <span style={{fontSize:11,color:S.dim}}>({NAMES_PT[g.result.penaltyWinner]||g.result.penaltyWinner})</span>
                  </div>
                )}
                    <div style={{fontSize:11,color:S.dim}}>palpite: {pal?`${pal.gols_home}x${pal.gols_away}${pal.vencedor_penaltis?` (pen: ${NAMES_PT[pal.vencedor_penaltis]||pal.vencedor_penaltis})`:''}`:'—'}</div>
                  </>
                ) : (
                  <>
                    <div style={{color:S.dim,fontSize:12}}>a realizar</div>
                    {pal && <div style={{fontSize:11,color:S.greenLight}}>palpite: {pal.gols_home}x{pal.gols_away}{pal.vencedor_penaltis?` (pen: ${NAMES_PT[pal.vencedor_penaltis]||pal.vencedor_penaltis})`:''}</div>}
                  </>
                )}
              </div>
              <div style={{flex:1}}><span style={{color:S.white,fontSize:14,fontWeight:700}}>{NAMES_PT[g.away]||g.away||''} {g.awayTLA?flag(g.awayTLA):''}</span></div>
            </div>
          </div>
        );
      })}
    </div>
  );

  // Palpitar view
  if (mode === 'palpitar') return (
    <div>
      <button onClick={() => setMode('menu')} style={{display:'flex',alignItems:'center',gap:6,color:S.green,fontSize:13,background:'none',border:'none',cursor:'pointer',marginBottom:12,padding:0}}>← Voltar</button>
      <h3 style={{color:S.white,fontSize:15,fontWeight:700,marginBottom:10}}>Palpitar 16-avos</h3>
      {!allDefined && <div style={{background:'rgba(61,158,106,0.1)',border:'1px solid rgba(61,158,106,0.2)',borderRadius:10,padding:12,marginBottom:12,fontSize:13,color:S.gold}}>Aguardando todos os confrontos serem definidos…</div>}
      {koGames.map(g => {
        if (!g.isDefined) return (
          <div key={g.id} style={{background:S.card,border:`1px solid ${S.border}`,borderRadius:14,padding:'12px 16px',marginBottom:8,opacity:0.5}}>
            <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:6}}>{g.date}</div>
            <div style={{color:S.dim,textAlign:'center',fontSize:13}}>Confronto a definir</div>
          </div>
        );
        const inp = inputs[g.id] || {h:'',a:'',pen:''};
        const drawn = inp.h !== '' && inp.a !== '' && inp.h === inp.a;
        return (
          <div key={g.id} style={{background:'rgba(61,158,106,0.04)',border:`1px solid rgba(61,158,106,0.2)`,borderRadius:14,padding:'14px 16px',marginBottom:8}}>
            <div style={{fontSize:11,color:S.dim,textAlign:'center',marginBottom:8}}>{g.date}</div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:drawn?8:0}}>
              <span style={{color:S.white,fontSize:13,fontWeight:700,flex:1,textAlign:'right'}}>{g.homeTLA?flag(g.homeTLA):''} {NAMES_PT[g.home]||g.home}</span>
              <div style={{display:'flex',alignItems:'center',gap:6}}>
                <input type="number" min="0" max="20" value={inp.h} onChange={e=>setInputs(v=>({...v,[g.id]:{...inp,h:e.target.value}}))} style={{width:44,textAlign:'center',background:'#0b0f0e',border:`1px solid ${S.border}`,borderRadius:8,color:S.white,fontSize:18,fontWeight:800,padding:'6px 4px'}} />
                <span style={{color:S.dim,fontSize:16}}>×</span>
                <input type="number" min="0" max="20" value={inp.a} onChange={e=>setInputs(v=>({...v,[g.id]:{...inp,a:e.target.value}}))} style={{width:44,textAlign:'center',background:'#0b0f0e',border:`1px solid ${S.border}`,borderRadius:8,color:S.white,fontSize:18,fontWeight:800,padding:'6px 4px'}} />
              </div>
              <span style={{color:S.white,fontSize:13,fontWeight:700,flex:1}}>{NAMES_PT[g.away]||g.away} {g.awayTLA?flag(g.awayTLA):''}</span>
            </div>
            {drawn && (
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:12,color:S.dim,marginBottom:6}}>Empate — quem vence nos pênaltis?</div>
                <div style={{display:'flex',gap:8,justifyContent:'center'}}>
                  {[{key:'home',label:`${NAMES_PT[g.home]||g.home}`},{key:'away',label:`${NAMES_PT[g.away]||g.away}`}].map(opt => (
                    <button key={opt.key} onClick={() => setInputs(v=>({...v,[g.id]:{...inp,pen:opt.key==='home'?g.home:g.away}}))} style={{padding:'6px 14px',borderRadius:8,border:`1px solid ${inp.pen===(opt.key==='home'?g.home:g.away)?S.green:S.border}`,background:inp.pen===(opt.key==='home'?g.home:g.away)?'rgba(61,158,106,0.15)':S.card,color:S.white,fontSize:12,cursor:'pointer'}}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
      {error && <p style={{color:S.red,fontSize:13,textAlign:'center',margin:'8px 0'}}>{error}</p>}
      <button onClick={handleSave} disabled={saving||!allDefined} style={{width:'100%',padding:14,borderRadius:12,border:'none',background:allDefined?S.gGreen:'rgba(255,255,255,0.08)',color:allDefined?'#a0ddb8':S.dim,fontSize:16,fontWeight:800,cursor:allDefined?'pointer':'not-allowed',marginTop:8}}>
        {saving?'Salvando…':'Confirmar Palpites ✓'}
      </button>
    </div>
  );

  // MENU principal
  return (
    <div>
      {soonMsg && <div style={{background:'#141e18',border:'1px solid #2a2a4a',borderRadius:10,padding:'14px 16px',marginBottom:12,color:S.dim,fontSize:13,textAlign:'center'}}>{soonMsg}</div>}

      {/* Card meus palpites ou palpitar */}
      {hasSent ? (
        <div onClick={() => setMode('meus-palpites')} style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:12,padding:'1.1rem 1.25rem',marginBottom:10,display:'flex',alignItems:'center',gap:14,cursor:'pointer'}}>
          <div style={{width:40,height:40,borderRadius:10,background:'#0d2a1a',display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,flexShrink:0}}>📋</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>Seus palpites — 16-avos</div>
            <div style={{fontSize:12,color:S.dim,marginTop:2}}>
              {myPal.length} jogos palpitados · {myPal.reduce((acc,k)=>{const g=koGames.find(x=>x.id===k.jogo_id);if(!g?.result)return acc;const pts=scoreKO({h:k.gols_home,a:k.gols_away,penaltyWinner:k.vencedor_penaltis},g.result);return acc+(pts||0);},0)} pts até agora
            </div>
          </div>
          <div style={{color:S.dim,fontSize:20}}>→</div>
        </div>
      ) : (
        <div onClick={() => setMode('palpitar')} style={{background:'rgba(61,158,106,0.08)',border:'1px solid rgba(61,158,106,0.2)',borderRadius:12,padding:'1.1rem 1.25rem',marginBottom:10,display:'flex',alignItems:'center',gap:14,cursor:'pointer'}}>
          <div style={{width:40,height:40,borderRadius:10,background:'rgba(61,158,106,0.12)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,flexShrink:0}}>✏️</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:S.gold}}>Palpitar 16-avos</div>
            <div style={{fontSize:12,color:S.dim,marginTop:2}}>{allDefined?'Confrontos definidos — palpite agora!':'Aguardando confrontos serem definidos…'}</div>
          </div>
          <div style={{color:S.dim,fontSize:20}}>→</div>
        </div>
      )}

      {/* Fases bloqueadas */}
      {[{label:'Palpitar Oitavas de Final'},{label:'Palpitar Quartas de Final'},{label:'Palpitar Semifinal'},{label:'Palpitar Final'}].map(f => (
        <div key={f.label} onClick={() => showSoon(f.label)} style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:12,padding:'1.1rem 1.25rem',marginBottom:10,display:'flex',alignItems:'center',gap:14,opacity:0.5,cursor:'pointer'}}>
          <div style={{width:40,height:40,borderRadius:10,background:'#141e18',display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,flexShrink:0}}>🔒</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:'#e8f0ec'}}>{f.label}</div>
            <div style={{fontSize:12,color:S.dim,marginTop:2}}>Disponível após a fase anterior</div>
          </div>
          <div style={{color:S.dim,fontSize:20}}>→</div>
        </div>
      ))}
    </div>
  );
}

// ─── ABA ADMIN ────────────────────────────────────────────────────────────────
function TabAdmin({results, koGames, onRefresh, lastUpd}) {
  const [loading, setLoading] = React.useState(false);
  const [refreshed, setRefreshed] = React.useState(false);
  async function refresh() {
    setLoading(true);
    setRefreshed(false);
    // Limpar sessionStorage local
    ['fbd_/competitions/WC/matches?season=2026','fbd_/competitions/WC/matches?stage=LAST_32'].forEach(k => { try { sessionStorage.removeItem(k); } catch {} });
    // forceRefresh=true bypassa cache do Netlify Functions via cache-buster
    await onRefresh(true);
    setLoading(false);
    setRefreshed(true);
    setTimeout(() => setRefreshed(false), 4000);
  }
  const groupDone = GROUP_GAMES.filter(g => results[g.id]).length;
  const koDone = koGames.filter(g => g.result).length;
  const koTotal = koGames.length;
  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:16}}>
        <span style={{fontSize:18}}>⚙️</span>
        <h3 style={{color:S.white,fontSize:16,fontWeight:800,margin:0}}>Admin</h3>
      </div>
      {refreshed && <div style={{background:'rgba(61,158,106,0.15)',border:'1px solid rgba(61,158,106,0.3)',borderRadius:10,padding:'10px 14px',marginBottom:12,fontSize:13,color:S.greenLight,fontWeight:600}}>✅ Dados atualizados com sucesso!</div>}
      <div style={{background:S.card,border:`1px solid ${S.border}`,borderRadius:14,padding:16,marginBottom:10}}>
        <div style={{color:S.white,fontSize:13,fontWeight:700,marginBottom:10}}>Fase de Grupos</div>
        <div style={{color:S.gold,fontSize:22,fontWeight:800}}>{groupDone} <span style={{color:S.dim,fontSize:13}}>/ {GROUP_GAMES.length} jogos encerrados</span></div>
      </div>
      <div style={{background:S.card,border:`1px solid ${S.border}`,borderRadius:14,padding:16,marginBottom:12}}>
        <div style={{color:S.white,fontSize:13,fontWeight:700,marginBottom:10}}>16-avos de Final</div>
        <div style={{color:S.gold,fontSize:22,fontWeight:800}}>{koDone} <span style={{color:S.dim,fontSize:13}}>/ {koTotal} jogos encerrados</span></div>
        {koGames.filter(g=>g.result).map(g=>(
          <div key={g.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'5px 0',borderTop:'1px solid #1a2820',marginTop:6,fontSize:11,color:S.dim}}>
            <span>{NAMES_PT[g.home]||g.home}</span>
            <span style={{color:S.gold,fontWeight:700}}>{g.result.h}:{g.result.a}{g.result.decidedByET?' (P)':''}{g.result.decidedByPenalty?` (${g.result.penaltyHome}-${g.result.penaltyAway})`:''}</span>
            <span>{NAMES_PT[g.away]||g.away}</span>
          </div>
        ))}
      </div>
      <div style={{color:S.dim,fontSize:11,textAlign:'center',marginBottom:10}}>{lastUpd?`Última atualização: ${lastUpd.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}`:'Carregando...'}</div>
      <button onClick={refresh} disabled={loading} style={{width:'100%',padding:14,borderRadius:12,border:'none',background:S.gGreen,color:'#a0ddb8',fontSize:16,fontWeight:800,cursor:loading?'wait':'pointer',opacity:loading?0.7:1}}>
        {loading?'🔄 Buscando dados frescos…':'🔄 Atualizar Agora'}
      </button>
    </div>
  );
}

// ─── SPLASH ───────────────────────────────────────────────────────────────────
function Splash({onDone}) {
  const ballRef = React.useRef(null);
  const wrapRef = React.useRef(null);
  const rippleRef = React.useRef(null);
  const logoRef = React.useRef(null);
  const splashRef = React.useRef(null);

  React.useEffect(() => {
    const ball = ballRef.current;
    const bw = wrapRef.current;
    const ripple = rippleRef.current;
    const logo = logoRef.current;
    const splash = splashRef.current;
    if (!ball||!bw||!ripple||!logo||!splash) return;

    let rot = 0, speed = 6, raf, running = true;
    function spin() { if(!running) return; rot+=speed; ball.style.transform=`rotate(${rot}deg)`; raf=requestAnimationFrame(spin); }

    const t1 = setTimeout(()=>{ spin(); bw.style.transition='transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)'; bw.style.transform='translate(-50%,-50%)'; },80);
    const t2 = setTimeout(()=>{ speed=10; bw.style.transition='transform 0.38s cubic-bezier(0.6,0,1,0.6)'; bw.style.transform='translate(calc(-50% + 120vw),-50%)'; },700);
    const t3 = setTimeout(()=>{ speed=6; bw.style.transition='transform 0.38s cubic-bezier(0.25,0.46,0.45,0.94)'; bw.style.transform='translate(-50%,-50%)'; },1080);
    const t4 = setTimeout(()=>{
      running=false; cancelAnimationFrame(raf);
      ball.style.transition='opacity 0.22s ease,transform 0.3s ease';
      ball.style.opacity='0'; ball.style.transform=`scale(2) rotate(${rot}deg)`;
      ripple.style.transition='transform 0.65s cubic-bezier(0.1,0,0.4,1),opacity 0.05s';
      ripple.style.opacity='1'; ripple.style.transform='translate(-50%,-50%) scale(60)';
    },1550);
    const t5 = setTimeout(()=>{ logo.style.transition='opacity 0.4s ease,transform 0.4s cubic-bezier(0.34,1.4,0.64,1)'; logo.style.opacity='1'; logo.style.transform='scale(1)'; },1950);
    const t6 = setTimeout(()=>{ logo.style.transition='opacity 0.3s ease'; logo.style.opacity='0'; },2800);
    const t7 = setTimeout(()=>{ splash.style.transition='opacity 0.4s ease'; splash.style.opacity='0'; },3000);
    const t8 = setTimeout(()=>{ onDone(); },3400);
    return ()=>{ [t1,t2,t3,t4,t5,t6,t7,t8].forEach(clearTimeout); cancelAnimationFrame(raf); };
  },[onDone]);

  return (
    <div ref={splashRef} style={{position:'fixed',inset:0,background:'#0b0f0e',display:'flex',alignItems:'center',justifyContent:'center',zIndex:9999}}>
      <div ref={rippleRef} style={{position:'absolute',width:90,height:90,borderRadius:'50%',background:'#0d3d24',top:'50%',left:'50%',transform:'translate(-50%,-50%) scale(0)',opacity:0}}/>
      <div ref={wrapRef} style={{position:'absolute',left:'50%',top:'50%',transform:'translate(calc(-50% - 200px),-50%)'}}>
        <img ref={ballRef} src="/ball.png" alt="bola" width={96} height={96} style={{display:'block',transform:'rotate(0deg)',opacity:1,userSelect:'none',pointerEvents:'none'}}/>
      </div>
      <div ref={logoRef} style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:0,transform:'scale(0.88)',pointerEvents:'none'}}>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:3,color:'#3d9e6a',textTransform:'uppercase',marginBottom:6}}>Copa 2026</div>
        <div style={{fontSize:42,fontWeight:900,color:'#fff',letterSpacing:'-1px'}}>Bolão</div>
        <div style={{fontSize:13,color:'rgba(255,255,255,0.35)',marginTop:4}}>Família Araújo Pereira</div>
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function Login({onLogin}) {
  const [name, setName] = React.useState('');
  const [err, setErr] = React.useState('');
  const [showSplash, setShowSplash] = React.useState(true);
  function doLogin() {
    const n = name.trim();
    if (!n) { setErr('Digite seu nome'); return; }
    const p = PARTICIPANTS.find(x => x.name.toLowerCase()===n.toLowerCase()||x.id===n.toLowerCase());
    if (!p) { setErr('Nome não encontrado.'); return; }
    onLogin(p);
  }
  if (showSplash) return <Splash onDone={()=>setShowSplash(false)} />;
  return (
    <div style={{minHeight:'100vh',background:'#0b0f0e',display:'flex',alignItems:'center',justifyContent:'center',padding:20,fontFamily:"'Inter',system-ui,sans-serif",animation:'fadeIn 0.4s ease'}}>
      <div style={{background:'#111a16',border:'1px solid #1a2820',borderRadius:24,padding:'48px 40px',maxWidth:400,width:'100%',textAlign:'center'}}>
        <div style={{width:64,height:64,borderRadius:20,background:S.gGreen,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>
          <img src="/ball.png" alt="bola" width={44} height={44} style={{display:'block'}}/>
        </div>
        <h1 style={{color:S.white,fontSize:26,fontWeight:800,margin:'0 0 4px'}}>Bolão Copa 2026</h1>
        <p style={{color:S.dim,margin:'0 0 32px',fontSize:13}}>Família Araújo Pereira</p>
        <input value={name} onChange={e=>{setName(e.target.value);setErr('');}} onKeyDown={e=>e.key==='Enter'&&doLogin()} placeholder="Digite seu nome..." style={{width:'100%',padding:'14px 16px',borderRadius:12,border:err?`1px solid ${S.red}`:'1px solid #1a2820',background:'#0b0f0e',color:S.white,fontSize:16,outline:'none',boxSizing:'border-box',marginBottom:8}} />
        {err && <p style={{color:S.red,fontSize:13,margin:'0 0 8px'}}>{err}</p>}
        <button onClick={doLogin} style={{width:'100%',padding:14,borderRadius:12,border:'none',background:S.gGreen,color:'#a0ddb8',fontSize:16,fontWeight:800,cursor:'pointer',marginBottom:20}}>Entrar →</button>
        <div style={{display:'flex',flexWrap:'wrap',gap:6,justifyContent:'center'}}>
          {PARTICIPANTS.map(p=>(
            <button key={p.id} onClick={()=>{setName(p.name);setErr('');}} style={{padding:'4px 10px',borderRadius:20,border:'1px solid #1a2820',background:S.card,color:S.dim,fontSize:12,cursor:'pointer'}}>{p.name}</button>
          ))}
        </div>
      </div>
      <style>{'@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}'}</style>
    </div>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
const TABS = [
  {id:'ranking',title:'Ranking'},
  {id:'jogos',title:'Jogos'},
  {id:'palpites',title:'Palpites'},
  {id:'matamata',title:'Mata-mata'},
];

export default function App() {
  const [user, setUser] = React.useState(null);
  const [tab, setTab] = React.useState('ranking');
  const [results, setResults] = React.useState({});
  const [meta, setMeta] = React.useState({});
  const [koGames, setKoGames] = React.useState([]);
  const [koPal, setKoPal] = React.useState([]);
  const [lastUpd, setLastUpd] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const loadAll = React.useCallback(async (forceRefresh=false) => {
    setLoading(true);
    try {
      const [{results: r, meta: m}, kg] = await Promise.all([loadGroupResults(forceRefresh), loadKOGames(forceRefresh)]);
      setResults(r); setMeta(m); setKoGames(kg);
      setLastUpd(new Date());
    } catch(e) { console.error(e); }
    setLoading(false);
  }, []);

  const loadKoPal = React.useCallback(async () => {
    try {
      const data = await supabaseFetch('/palpites_matamata?fase=eq.16avos&select=*');
      setKoPal(Array.isArray(data) ? data : []);
    } catch(e) { console.error(e); }
  }, []);

  React.useEffect(() => {
    if (!user) return;
    loadAll();
    loadKoPal();
    const timer = setInterval(() => { loadAll(false); loadKoPal(); }, POLL_INTERVAL);
    return () => clearInterval(timer);
  }, [user, loadAll, loadKoPal]);

  if (!user) return <Login onLogin={setUser} />;

  function renderContent() {
    if (tab==='ranking') return <TabRanking user={user} results={results} koPal={koPal} koGames={koGames} />;
    if (tab==='jogos') return <TabJogos results={results} meta={meta} koGames={koGames} />;
    if (tab==='palpites') return <TabPalpites user={user} results={results} meta={meta} koGames={koGames} koPal={koPal} />;
    if (tab==='matamata') return <TabMataMata user={user} koGames={koGames} koPal={koPal} onSaved={loadKoPal} />;
    if (tab==='admin') return <TabAdmin results={results} koGames={koGames} onRefresh={loadAll} lastUpd={lastUpd} />;
  }

  const visibleTabs = user?.isAdmin ? [...TABS, {id:'admin',title:'Admin'}] : TABS;

  return (
    <div style={{minHeight:'100vh',background:S.bg,fontFamily:"'Inter',system-ui,sans-serif",paddingBottom:100}}>
      <div style={{position:'sticky',top:0,background:'rgba(11,15,14,0.97)',borderBottom:`1px solid ${S.border}`,padding:'14px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',zIndex:100}}>
        <div>
          <div style={{color:S.green,fontSize:10,fontWeight:700,letterSpacing:2,textTransform:'uppercase',marginBottom:1}}>Copa 2026</div>
          <div style={{color:S.white,fontSize:20,fontWeight:900,letterSpacing:'-0.5px',lineHeight:1}}>Bolão</div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{fontSize:11,color:S.dim,textAlign:'right'}}>{loading?'Atualizando…':lastUpd?`Atualizado ${lastUpd.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}`:'...'}</div>
          <div onClick={()=>{setUser(null);setTab('ranking');}} style={{width:34,height:34,borderRadius:'50%',background:S.gGreen,border:`1px solid #2a6644`,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:13,color:S.greenLight,fontWeight:800}}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
      <div style={{padding:'18px 16px',maxWidth:600,margin:'0 auto'}}>{renderContent()}</div>
      <div style={{position:'fixed',bottom:20,left:0,right:0,display:'flex',justifyContent:'center',zIndex:100,pointerEvents:'none'}}>
        <div style={{background:'#0e1712',border:`1px solid #1e3028`,borderRadius:40,padding:'7px 8px',display:'flex',alignItems:'center',gap:2,pointerEvents:'all'}}>
          {visibleTabs.map(t=>{const active=tab===t.id;const icons={'ranking':'M','jogos':'C','palpites':'L','matamata':'T','admin':'S'};const iconMap={'ranking':'trophy','jogos':'calendar','palpites':'clipboard-list','matamata':'tournament','admin':'settings'};return(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{display:'flex',alignItems:'center',gap:active?6:0,padding:active?'8px 14px':'8px 12px',borderRadius:30,border:'none',cursor:'pointer',background:active?S.gGreen:'transparent',transition:'all 0.2s'}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={active?'#a0ddb8':'#2d5040'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {t.id==='ranking'&&<><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></>}
                {t.id==='jogos'&&<><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>}
                {t.id==='palpites'&&<><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></>}
                {t.id==='matamata'&&<><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></>}
                {t.id==='admin'&&<><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></>}
              </svg>
              {active&&<span style={{fontSize:11,fontWeight:700,color:'#a0ddb8',letterSpacing:'0.3px',textTransform:'uppercase',whiteSpace:'nowrap'}}>{t.title}</span>}
            </button>
          );})}
        </div>
      </div>
      <style>{'@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap");*{-webkit-tap-highlight-color:transparent}input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}select option{background:#111a16}'}</style>
    </div>
  );
}
