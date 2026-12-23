// A side-on cut-paper puppet. All the joints rotate about their own local origin.
(() => {
  'use strict';
  const rad = Math.PI / 180;
  const frames = 24;
  let serial = 0;

  // One stride, from heel strike through push-off and swing. Solve the knee for
  // the specified ankle position so each planted boot stays on the ground line.
  const contacts = [
    [74,151,-9], [67,151,0], [60,151,0], [53,151,0], [46,151,0],
    [39,149,10], [32,144,32], [29,136,55], [37,133,52],
    [50,137,32], [65,143,9], [73,147,-5], [74,151,-9]
  ];
  function leg(x, y, boot, dip) {
    const dx = x-53, dy = y-80-dip, reach = Math.hypot(dx,dy);
    const flex = Math.acos(Math.min(1,reach/72));
    const thigh = -(Math.atan2(dx,dy) + flex) / rad;
    const knee = 2 * flex / rad;
    return [thigh, knee, boot-thigh-knee];
  }
  const stride = Array.from({length:frames+1}, (_,i) => {
    const phase = 2*Math.PI*i/frames;
    const dip = 0.7 + 1.9 * Math.cos(2*phase - 1.28);
    const pos = i/2, f = Math.floor(pos), a = pos%1;
    const ankle = contacts[f].map((v,k) => a ? v+(contacts[f+1][k]-v)*a : v);
    const upper = 4 + 19 * Math.cos(phase-.12);
    const elbow = -29 + 7 * Math.sin(phase+.25);
    const lamp = -upper-elbow-6*Math.sin(phase-.3);
    return [dip,...leg(...ankle,dip),upper,elbow,lamp];
  });
  // Only the small transforms run during the walk. The pose table is built once.
  function motion(name, joint, shift=0) {
    const keys = stride.map((_,i) => {
      const n = stride[(i+shift)%frames][joint].toFixed(2);
      const transform = joint === 0 ? 'translateY('+n+'px)' : 'rotate('+n+'deg)';
      return (100*i/frames).toFixed(3)+'%{transform:'+transform+'}';
    }).join('');
    return '@keyframes josh-'+name+'{'+keys+'} .walking .joshua .j-'+name+
      '{animation:josh-'+name+' var(--j-step-period,.96s) linear infinite}';
  }
  const joints = ['thigh','shin','boot','arm','elbow','lamp'];
  const motions = motion('body',0) + ['near','far'].map((side,j)=>
    joints.map((id,i)=>motion(side+'-'+id,i+1,j*frames/2)).join('')).join('');

  function legArt(near) {
    const side = near ? 'near' : 'far';
    const [hip,knee,foot] = leg(near?65:42,151,0,0);
    return `<g transform="translate(53 80)" fill="${near?'#151215':'#080709'}">
      <g transform="rotate(${hip})" class="j-${side}-thigh">
        <path d="M-9 -4 Q-12 5 -6 21 L-6 30 -4 39 4 40 6 33 5 27 9 7 8 -3Z"/>
        <path d="M7 5L4 21 4 28 5 32" fill="none" stroke="#7d5243" stroke-width=".7"/>
        <g transform="translate(0 36)"><g transform="rotate(${knee})" class="j-${side}-shin">
          <path d="M-5 -3L3 -4 5 -2 4 5 5 9 3 20 4 27 2 36 -4 36 -4 28 -6 25 -5 23 -7 12 -5 7Z"/>
          <path d="M-5 -1L-3 4 4 2 4 6 -6 8Z M-6 13L4 12 3 16 -5 18Z" fill="#070608"/>
          <path d="M4 0L3 5 4 9 2 20" fill="none" stroke="#b27b58" stroke-width=".65"/>
          <g transform="translate(0 36)"><g transform="rotate(${foot})" class="j-${side}-boot">
            <path d="M-6 -11L4 -11 4 -6 3 -3 7 1 13 2 15 4 15 7 10 8 4 8 0 6 -1 8 -6 8 -6 3 -5 -2Z" fill="#060507"/>
            <path d="M-5 -8L3 -9 M-4 -5L3 -6 M-4 5L14 5" stroke="#654237" stroke-width=".8"/>
            <path d="M3 -3L8 1 12 1.6 14 3" stroke="#df9b67" fill="none" stroke-width=".8"/>
          </g></g>
        </g></g>
      </g>
    </g>`;
  }

  function armArt(near,id) {
    const side = near?'near':'far';
    return `<g transform="translate(${near?55:61} 38)" fill="${near?'#171316':'#09080b'}">
      <g class="j-${side}-arm" transform="rotate(${near?2:15})">
        <path d="M-6 0Q-4 -10 5 -6L7 -2 6 9 4 16 5 19 4 29 -5 31 -7 25 -6 21 -7 12Z"/>
        <path d="M-6 6L6 5 5 9 -6 10Z" fill="#07070a"/>
        <path d="M5 -5L7 -2 6 8 4 15 5 22 4 26" stroke="#9d6b4f" stroke-width=".85" fill="none"/>
        <path d="M-6 19L0 23 -6 22 -5 27 -2 28 -7 28Z" fill="#07070a"/>
        <g transform="translate(0 29)"><g transform="rotate(-25)" class="j-${side}-elbow">
          <path d="M-5 -2L4 -1 5 7 3 17 4 21 -4 21 -6 8Z"/>
          <path d="M4 3L4 10 3 17" fill="none" stroke="#d69267" stroke-width=".9"/>
          <path d="M-5 16L4 15 4 20 -4 21Z M-4 20L3 19 3 21 5 23 5 26 2 28 -2 27 -3 24Z" fill="#070609"/>
          ${near?`<g transform="translate(1 26)"><g transform="rotate(23)" class="j-near-lamp">
            <path d="M-4 7Q-3 -6 2 0L4 7" fill="none" stroke="#d39b68" stroke-width="1"/>
            <path d="M-6 8L-3 5H3L6 8 5 19 3 21 -3 21 -5 19Z" fill="#070609" stroke="#d08051" stroke-width=".7"/>
            <circle cx="0" cy="13" r="20" fill="url(#${id})"/>
            <rect x="-3.4" y="9" width="6.8" height="8.7" rx="1" fill="#ffb360"/>
            <rect x="-2" y="9.5" width="4" height="8" rx="1" fill="#fff4cb"/>
            <path d="M-5 11L5 16 M5 11L-5 16" stroke="#693120" stroke-width=".55"/>
          </g></g>`:''}
        </g></g>
      </g>
    </g>`;
  }

  window.travelerArt = () => {
    const id = 'joshuaLamp'+(++serial);
    return `<svg class="joshua" viewBox="0 0 110 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" height="100%" style="display:block;overflow:visible;pointer-events:none">
      <defs>
        <radialGradient id="${id}">
          <stop stop-color="#ffc866" stop-opacity=".88"/><stop offset=".35" stop-color="#ff7e23" stop-opacity=".38"/><stop offset="1" stop-color="#ee4720" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <style>
        @media(prefers-reduced-motion:no-preference){
          ${motions}
          .joshua .j-tail{transform-origin:46px 68px;animation:josh-tail 2.3s ease-in-out infinite alternate}
          .joshua .j-scarf{transform-origin:52px 27px;animation:josh-scarf 1.6s ease-in-out infinite alternate}
          @keyframes josh-tail{to{transform:skewX(6deg)}}
          @keyframes josh-scarf{from{transform:rotate(4deg)}to{transform:rotate(-6deg) skewY(3deg)}}
        }
      </style>
      <ellipse cx="55" cy="158.7" rx="27" ry="1.3" fill="#050303" opacity=".68"/>
      <g class="j-body" fill="#0b090c">
        ${legArt(false)}
        ${armArt(false,id)}
        ${legArt(true)}
        <!-- The two coat panels move from the belt, independently of the stride. -->
        <path d="M42 67L63 65 71 94 68 95 69 102 50 102 46 94 31 92Z" fill="#070608"/>
        <g class="j-tail">
          <path d="M46 62Q38 78 33 87L18 104 27 101 23 110 39 105 47 107 54 102 61 103 55 66Z"/>
          <path d="M45 72L33 95 27 101 23 110 39 105 47 107 54 102 59 102 52 78 45 99 40 101Z" fill="#191519"/>
          <path d="M42 76L34 94 22 105M54 77L44 104" stroke="#59312b" stroke-width=".75"/>
        </g>
        <path d="M50 30L58 22 65 24 68 35 67 52 64 62 65 72 61 83 41 79 44 71 44 61 42 46Z"/>
        <path d="M64 25L67 34 67.5 49 64 61 65 71" stroke="#ffc191" stroke-width="1.15" fill="none"/>
        <path d="M42 65L65 66 67 71 43 72Z M59 69H66V76H59Z" fill="#2d2220"/>
        <rect x="63" y="67" width="3" height="3" fill="#bb7653"/>
        <!-- Field radio, aerial and pack straps -->
        <g transform="rotate(9 44 40)">
          <path d="M36 42L34 16M40 39L40 25" stroke="#110b0c" stroke-width="1.1"/>
          <path d="M36 33H44L48 37 49 60 46 66 34 66 30 62 30 40Z" stroke="#89452c" stroke-width=".7"/>
          <path d="M34 38H41V64H33V44Z" fill="#211c1c"/>
          <path d="M29 44H41V48H29Z M29 54H41V60H29Z" fill="#080609"/>
          <path d="M31 49V53 M34 49V53 M37 49V53" stroke="#c75b3d" stroke-width="1.1"/>
          <rect x="32" y="40" width="5" height="2.4" fill="#ff4737"/>
          <path d="M43 39Q54 24 65 33M45 62L61 55" stroke="#58443b" stroke-width="1.8" fill="none"/>
        </g>
        <!-- Face and wind-swept silhouette -->
        <path d="M51 11Q55 2 67 5L70 9 69.5 13 72.5 17 70 18 69 22 65 22 63 29 54 27 55 20Z" fill="#191114"/>
        <path d="M68 7L70 10 69.5 13 72.5 17 70 18 69 22 65 22" stroke="#ffc395" stroke-width=".95" fill="none"/>
        <path d="M52 21L51 16 46 14 50 13 45 10 51 10 48 6 53 7Q55 3 59 4L57 1 63 3 68 2 67 4 73 4 70 7 72 10 65 8 63 12 61 11 60 16 57 15 57 19Z"/>
        <path d="M60 4L68 3 67 5 71 5M68 10L64 8" fill="none" stroke="#b77654" stroke-width=".7"/>
        <path d="M60 12L70 11 70 14 60 15Z" fill="#09070a"/>
        <path d="M65 13L70 12.5" stroke="#ff4e39" stroke-width="1.25"/>
        <circle cx="58" cy="14.5" r="3.2" fill="#181519" stroke="#93614a" stroke-width=".8"/>
        <circle cx="58" cy="14.5" r="1.2" fill="#da3220"/>
        <path d="M47 17L57 21 68 23 67 31 58 37 48 29Z"/>
        <g class="j-scarf">
          <path fill="#ad1515" d="M54 25C41 20 36 33 25 30S10 26 2 29Q11 28 21 34C31 41 39 29 53 30Z"/>
          <path fill="#ee271a" d="M54 24C36 27 38 19 25 22S11 21 2 19Q7 23 13 24L7 25C19 32 21 22 32 26S46 32 54 29Z"/>
          <path stroke="#ff7351" stroke-width=".9" d="M53 24C36 27 38 19 25 22S11 21 2 19" fill="none"/>
        </g>
        <path fill="#ef281d" d="M49 22L58 25 68 24V29L60 32 49 28Z"/>
        <path fill="#75201e" d="M49 27L60 29 68 26 68 29 60 32Z"/>
        ${armArt(true,id)}
      </g>
    </svg>`;
  };
})();
