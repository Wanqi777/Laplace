// Five silhouettes on the bridge. Local paint servers keep the metalwork
// independent of the page theme and of the other inline illustrations.
(() => {
  'use strict';
  const ink='#090708', iron='#251519', edge='#a05b42', rim='#ffdaab', hot='#ff3a23';
  const pair=art=>art+'<g transform="translate(180 0) scale(-1 1)">'+art+'</g>';
  const repeat=(n,art)=>Array.from({length:n},(_,j)=>art(j)).join('');
  const lines=(d,color=ink,w=1)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
  const lamp=(x,y,r)=>`<g class="lm-light"><circle cx="${x}" cy="${y}" r="${r*6}" fill="url(#LMlight)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${rim}"/></g>`;
  const bell=()=>`
    ${pair(`
      <path d="M90 2L83 25 19 64V72H29L22 232H16V244H11V259H49V244H42V231H37V125L64 73H90V61H48L90 28Z"/>
      <path d="M33 69V52L29 32 25 52V69M30 249L35 77H30L24 249Z"/>
      ${lines('M20 65L87 26M23 70H90M28 75L23 228M20 236H38M11 249H45',edge,1.6)}
      ${lines('M35 72V151L68 72M39 66L87 31',ink,3)}
      <path d="M42 96V72H54Z" fill="#63281d"/>
    `)}
    <path d="M85 22L90 0 95 22ZM76 59L88 33 95 33 104 59Z"/>
    ${lines('M90 45V91M43 82H137',ink,7)}
    ${lines('M43 80H137',edge,1.6)}
    <ellipse cx="90" cy="145" rx="8" ry="14"/>
    ${lines('M90 139C97 178 84 183 90 204',ink,5)}
    ${lines('M89 140C96 178 83 183 89 204',rim,1)}
    <path d="M81 83H99L101 89C123 95 106 124 133 138V146Q90 138 47 146V138C73 124 56 95 79 89Z" stroke="${ink}" stroke-width="4" fill="url(#LMbronze)"/>
    ${lines('M49 137Q90 129 131 137M56 130Q90 124 124 130M70 97Q90 91 110 97M79 88H101',ink,2)}
    ${lines('M53 137Q90 130 127 137M73 98Q90 93 108 98',rim,1)}
    <ellipse cx="90" cy="145" rx="44" ry="5"/>
    ${lamp(90,215,5)}
    <circle cx="90" cy="215" r="13" stroke="${ink}" stroke-width="8" fill="none"/>
    <circle cx="90" cy="215" r="13" stroke="${hot}" stroke-width="5" fill="none"/>
    ${lines('M77 215A13 13 0 0 1 103 215',rim,1.5)}
  `;
  const gate=()=>`
    ${pair(`
      <path d="M9 259V234H15V66H8V58H15L22 15 29 58H38V66H33V234H39V259Z"/>
      ${lines('M15 72V235M10 59H35M12 239H35M21 75V222',edge,1.4)}
      ${lines('M31 104Q78 103 90 56M28 126H90M28 138H90M33 225H90M32 234H90',ink,5)}
      ${repeat(5,j=>`<path transform="translate(${40+j*11} ${[81,78,73,65,48][j]})" d="M0 -13L4 3H2V${[170,173,178,186,203][j]}H-2V3H-4Z"/>`)}
      ${lines('M31 125L87 218M87 143L34 222',ink,2)}
    `)}
    <path d="M85 250V64L78 50 90 21 102 50 95 64V250Z"/>
    ${lines('M90 29V62M90 87V243',edge,1.4)}
    <path d="M16 146H59V198H16Z" stroke="${edge}" stroke-width="2"/>
    <circle cx="38" cy="174" r="13" stroke="${edge}" stroke-width="2" fill="${iron}"/>
    ${lines('M38 174L67 151',ink,8)}
    ${lines('M38 174L67 151',rim,2)}
    <circle cx="67" cy="151" r="9" fill="${hot}" stroke="${ink}" stroke-width="2"/>
    ${lamp(66,149,3)}
  `;
  const generator=()=>`
    ${pair(`
      ${lines('M36 95C37 34 70 59 90 42M27 151Q2 118 8 210T29 251',ink,5)}
      <path d="M11 259V232H22V155H16V114H23V82H29V46L37 26 45 46V82H50V110H71V233H90V259Z"/>
      ${repeat(5,k=>`<rect x="23" y="${51+k*7}" width="28" height="5" stroke="${edge}" stroke-width=".6"/>`)}
      ${lines('M25 90H45M25 95H45M25 100H45M23 233H90M16 243H90',edge,2)}
      ${lamp(37,40,2.5)}
    `)}
    <path d="M81 52V33H99V52L114 71V199H66V71Z"/>
    <circle cx="90" cy="164" r="68" stroke="${ink}" stroke-width="6" fill="${iron}"/>
    ${[43,49,60,66].map((r,k)=>`<circle cx="90" cy="164" r="${r}" fill="none" stroke="${[hot,edge,ink,edge][k]}" stroke-width="${[3,1,8,1][k]}"/>`).join('')}
    ${repeat(12,j=>`<g transform="rotate(${j*30} 90 164)"><circle cx="90" cy="104" r="2" fill="${edge}"/><path d="M90 126Q105 131 97 150L89 147Q94 137 87 126Z" fill="url(#LMbronze)"/></g>`)}
    <circle cx="90" cy="164" r="14" stroke="${hot}" stroke-width="2"/>
    ${lamp(90,164,8)}
    ${lines('M16 232H164M14 257H166',ink,5)}
  `;
  const nursery=()=>`
    <path d="M19 259V146C19 72 60 65 90 14C120 65 161 72 161 146V259Z"/>
    <path d="M39 251V146Q39 99 90 57Q141 99 141 146V251Z" fill="url(#LMdoor)"/>
    ${pair(`
      ${lines('M27 251V149C27 81 63 75 90 31M33 253V146Q32 95 90 45',edge,1.4)}
      <path d="M9 259V225H14V127H8V121L22 68 34 121V127H30V225H34V247H90V259Z"/>
      ${lines('M8 122H31M14 230H33M12 243H34M19 132V222M41 251H90',edge,1.5)}
      ${lines('M53 247V145Q54 113 90 87M45 151H90M45 161H90',ink,4)}
    `)}
    <circle cx="90" cy="108" r="30" stroke="${edge}" stroke-width="2"/>
    <path d="M100 88A22 22 0 1 0 110 112A18 18 0 0 1 100 88" fill="${rim}"/>
    <path d="M94 94L96 99 103 101 96 103 94 109 92 103 86 101 92 99Z" fill="${hot}"/>
    <path d="M79 161H101V180Q90 199 79 180Z"/>
    ${lamp(90,176,5)}
    ${lines('M67 200V241M73 194V241M79 190V241',iron,1.5)}
  `;
  const radio=()=>`
    ${pair(`
      ${lines('M90 50L54 254M90 99L7 259M90 102L18 259M91 148L152 259',ink,2)}
      ${lines('M78 113H101M72 147H105M65 177H103M48 203H94',ink,5)}
      ${lines('M75 111L103 147M71 147L111 179M67 179L104 205',ink,3)}
      <path d="M39 259V245H48V214H58L89 50 63 214H90V259Z"/>
      ${repeat(4,j=>`<path d="M${51+j*6} 228v13" stroke="${edge}" stroke-width="2"/>`)}
    `)}
    ${lines('M90 38V255M61 85H119M68 74H112M81 67H99',ink,4)}
    ${lines('M75 157Q34 186 15 135Q53 121 75 157',ink,3)}
    <path d="M14 135L76 158Q31 203 14 135Z"/>
    ${lines('M43 153L51 130M48 131L53 132M46 246H131',edge,2)}
    ${repeat(3,n=>`<circle class="lm-wave" cx="90" cy="48" r="${16+15*n}" style="animation-delay:-${(2-n)*.5}s" fill="none" stroke="${rim}" stroke-width="1.4"/>`)}
    ${lamp(90,48,5)}
    ${lamp(108,231,2)}
  `;
  const sites=[bell,gate,generator,nursery,radio];
  window.landmarkArt=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true" fill="${ink}">
    <style>
      @media (prefers-reduced-motion:no-preference) {
        .lm-light{animation:lmGlow 2.4s ease-in-out alternate infinite}
        .lm-wave{animation:lmRadio 2s ease-out infinite}
      }
      @keyframes lmGlow {from{opacity:.62}to{opacity:1}}
      @keyframes lmRadio {0%,100%{opacity:.1}26%{opacity:1}66%{opacity:.1}}
    </style>
    <defs>
      <linearGradient id="LMbronze"><stop stop-color="#ffe4b3"/><stop offset=".09" stop-color="#bc5c3a"/><stop offset=".28" stop-color="#733225"/><stop offset=".55" stop-color="#341a19"/><stop offset=".9" stop-color="#120c0e"/><stop offset="1" stop-color="#e06c39"/></linearGradient>
      <linearGradient id="LMdoor" x2="0%" y2="100%"><stop stop-color="#230d15"/><stop offset=".65" stop-color="#77251c"/><stop offset="1" stop-color="#e95835"/></linearGradient>
      <radialGradient id="LMlight"><stop stop-color="#fff2c5"/><stop offset=".16" stop-color="#ff7032"/><stop offset=".43" stop-color="#ff2302" stop-opacity=".6"/><stop offset="1" stop-color="#ff1907" stop-opacity="0"/></radialGradient>
    </defs>
    ${sites[i]()}
  </svg>`.replaceAll('LM','lm'+i+'-');
})();
