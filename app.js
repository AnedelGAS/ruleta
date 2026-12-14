/* ==========================================================================
   🌸 RULETA KAWAII DE DULCES - DULCES EXACTOS, ANIMACIONES Y CELEBRACIÓN 🌸
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ILUSTRACIONES KAWAII PASTEL DE CADA DULCE DE LA RULETA
     ------------------------------------------------------------------------ */
  const SWEET_ART_CATALOG = {
    paletaCoronado: {
      imgSrc: 'assets/dulces/paleta-coronado.jpg',
      defaultDesc: 'Deliciosa paleta cremosa de cajeta sabor caramelo, la estrella repetida 3 veces en la ruleta.'
    },
    pecositas: {
      imgSrc: 'assets/dulces/pecositas.png',
      defaultDesc: 'Divertidas pastillitas de dulce de muchos colores para disfrutar una por una.'
    },
    kranky: {
      imgSrc: 'assets/dulces/kranky.jpg',
      defaultDesc: 'Crujientes hojuelas doradas cubiertas de delicioso chocolate dulce.'
    },
    panditas: {
      imgSrc: 'assets/dulces/panditas.jpg',
      defaultDesc: 'Suaves y tiernos ositos de gomita dulce con sabores frutales.'
    },
    bubuLubu: {
      imgSrc: 'assets/dulces/bubu-lubu.jpg',
      defaultDesc: 'Esponjoso malvavisco con deliciosa jalea de fresa cubierto de chocolate suave.'
    },
    chocoreta: {
      imgSrc: 'assets/dulces/chocoreta.jpg',
      defaultDesc: 'Deliciosas pastillitas de chocolate con refrescante cobertura dulce de menta.'
    }
  };

  /* ------------------------------------------------------------------------
     2. LAS 8 OPCIONES EXACTAS DE LA RULETA (PALETA CORONADO REPETIDA 3 VECES)
     ------------------------------------------------------------------------ */
  const WHEEL_SLICES = [
    {
      index: 0,
      name: 'Pecositas',
      artKey: 'pecositas',
      isRepeated: false,
      bgColor: '#D6EEFF', // Celeste pastel
      desc: SWEET_ART_CATALOG.pecositas.defaultDesc
    },
    {
      index: 1,
      name: 'Paleta Coronado',
      artKey: 'paletaCoronado',
      isRepeated: true,
      bgColor: '#FFD5E3', // Rosa pastel (Repetida 1/3)
      desc: SWEET_ART_CATALOG.paletaCoronado.defaultDesc
    },
    {
      index: 2,
      name: 'Kranky',
      artKey: 'kranky',
      isRepeated: false,
      bgColor: '#FFF0C2', // Amarillo vainilla pastel
      desc: SWEET_ART_CATALOG.kranky.defaultDesc
    },
    {
      index: 3,
      name: 'Panditas',
      artKey: 'panditas',
      isRepeated: false,
      bgColor: '#FFE1C8', // Durazno pastel
      desc: SWEET_ART_CATALOG.panditas.defaultDesc
    },
    {
      index: 4,
      name: 'Paleta Coronado',
      artKey: 'paletaCoronado',
      isRepeated: true,
      bgColor: '#FFD5E3', // Rosa pastel (Repetida 2/3)
      desc: SWEET_ART_CATALOG.paletaCoronado.defaultDesc
    },
    {
      index: 5,
      name: 'Bubu Lubu',
      artKey: 'bubuLubu',
      isRepeated: false,
      bgColor: '#E6D9FD', // Lavanda pastel
      desc: SWEET_ART_CATALOG.bubuLubu.defaultDesc
    },
    {
      index: 6,
      name: 'Paleta Coronado',
      artKey: 'paletaCoronado',
      isRepeated: true,
      bgColor: '#FFD5E3', // Rosa pastel (Repetida 3/3)
      desc: SWEET_ART_CATALOG.paletaCoronado.defaultDesc
    },
    {
      index: 7,
      name: 'Chocoreta',
      artKey: 'chocoreta',
      isRepeated: false,
      bgColor: '#CFF2DC', // Menta pastel
      desc: SWEET_ART_CATALOG.chocoreta.defaultDesc
    }
  ];

  const sweetImageCache = {};

  function preloadSweetImages(callback) {
    const keys = Object.keys(SWEET_ART_CATALOG);
    let loadedCount = 0;
    keys.forEach((key) => {
      const img = new Image();
      img.onload = () => {
        sweetImageCache[key] = img;
        loadedCount += 1;
        if (loadedCount === keys.length && callback) callback();
      };
      img.onerror = () => {
        loadedCount += 1;
        if (loadedCount === keys.length && callback) callback();
      };
      img.src = SWEET_ART_CATALOG[key].imgSrc;
    });
  }

  /* ------------------------------------------------------------------------
     3. CUATRO MUÑEQUITOS / ANIMALITOS KAWAII ORIENTALES ANIMADOS (SIN NOMBRES)
     ------------------------------------------------------------------------ */
  const CHARACTER_BUILDERS = {
    /* Gatito de la suerte pastel con cascabel dorado y florcita */
    kitty: () => `
      <svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">
        <ellipse class="part-shadow" cx="90" cy="176" rx="38" ry="8" fill="rgba(218,148,176,0.28)"/>
        <g class="part-whole">
          <g class="part-extra-r">
            <path d="M118 148 C144 146, 152 122, 140 112" fill="none" stroke="#FFF6EC" stroke-width="13" stroke-linecap="round"/>
            <circle cx="140" cy="112" r="6.5" fill="#FFC2D6"/>
          </g>
          <g class="part-foot-l">
            <ellipse cx="73" cy="168" rx="12" ry="7" fill="#FFF8F0" stroke="#E4C8D8" stroke-width="2.5"/>
          </g>
          <g class="part-foot-r">
            <ellipse cx="107" cy="168" rx="12" ry="7" fill="#FFF8F0" stroke="#E4C8D8" stroke-width="2.5"/>
          </g>
          <ellipse cx="90" cy="136" rx="35" ry="33" fill="#FFF8F0" stroke="#F0D8E4" stroke-width="3"/>
          <path d="M60 118 C64 144, 116 144, 120 118 L116 154 C100 162, 80 162, 64 154 Z" fill="#DFD0FC" stroke="#FFF" stroke-width="2.5"/>
          <ellipse cx="90" cy="138" rx="12" ry="15" fill="#FFE082" stroke="#FFF" stroke-width="2.5"/>
          <text x="90" y="143" text-anchor="middle" font-size="13" fill="#A67628" font-weight="bold">✿</text>
          <g class="part-arm-l">
            <path d="M62 120 C45 114, 38 98, 42 84" fill="none" stroke="#FFF8F0" stroke-width="14" stroke-linecap="round"/>
            <circle cx="42" cy="83" r="8" fill="#FFC9DA"/>
          </g>
          <g class="part-arm-r">
            <path d="M118 120 C135 114, 142 98, 138 84" fill="none" stroke="#FFF8F0" stroke-width="14" stroke-linecap="round"/>
            <circle cx="138" cy="83" r="8" fill="#FFC9DA"/>
          </g>
          <g class="part-head">
            <polygon points="56,56 50,24 78,42" fill="#FFF8F0" stroke="#F0D8E4" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="58,51 54,31 73,43" fill="#FFB8CE"/>
            <polygon points="124,56 130,24 102,42" fill="#FFF8F0" stroke="#F0D8E4" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="122,51 126,31 107,43" fill="#FFB8CE"/>
            <ellipse cx="90" cy="72" rx="36" ry="31" fill="#FFF8F0" stroke="#F0D8E4" stroke-width="3"/>
            <ellipse cx="90" cy="48" rx="12" ry="7" fill="#FFC9DA"/>
            <rect x="64" y="98" width="52" height="8" rx="4" fill="#FF94B2"/>
            <circle cx="90" cy="105" r="7.5" fill="#FFD966" stroke="#FFF" stroke-width="2"/>
            <line x1="86" y1="106" x2="94" y2="106" stroke="#A67628" stroke-width="2"/>
            <ellipse cx="67" cy="81" rx="6.5" ry="4" fill="#FF85A8" opacity="0.55"/>
            <ellipse cx="113" cy="81" rx="6.5" ry="4" fill="#FF85A8" opacity="0.55"/>
            <line x1="48" y1="74" x2="60" y2="76" stroke="#C5A3B5" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="48" y1="81" x2="60" y2="81" stroke="#C5A3B5" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="132" y1="74" x2="120" y2="76" stroke="#C5A3B5" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="132" y1="81" x2="120" y2="81" stroke="#C5A3B5" stroke-width="2.2" stroke-linecap="round"/>
            <g class="eyes-open">
              <circle cx="74" cy="72" r="4.6" fill="#4A2E3E"/>
              <circle cx="72.5" cy="70.5" r="1.7" fill="#FFF"/>
              <circle cx="106" cy="72" r="4.6" fill="#4A2E3E"/>
              <circle cx="104.5" cy="70.5" r="1.7" fill="#FFF"/>
            </g>
            <g class="eyes-happy" style="display:none">
              <path d="M68 73 Q74 65 80 73" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M100 73 Q106 65 112 73" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
            </g>
            <path class="mouth-calm" d="M83 80 Q86.5 85 90 80 Q93.5 85 97 80" fill="none" stroke="#4A2E3E" stroke-width="2.6" stroke-linecap="round"/>
            <path class="mouth-cheer" style="display:none" d="M82 79 Q90 92 98 79 Z" fill="#FF85A8" stroke="#4A2E3E" stroke-width="2.2"/>
          </g>
        </g>
      </svg>`,

    /* Osito Panda pastel oriental con abanicos y kimonito celeste */
    panda: () => `
      <svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">
        <ellipse class="part-shadow" cx="90" cy="176" rx="38" ry="8" fill="rgba(165,195,218,0.28)"/>
        <g class="part-whole">
          <g class="part-foot-l">
            <ellipse cx="73" cy="168" rx="12" ry="7" fill="#6B5364" stroke="#FFF" stroke-width="2.5"/>
          </g>
          <g class="part-foot-r">
            <ellipse cx="107" cy="168" rx="12" ry="7" fill="#6B5364" stroke="#FFF" stroke-width="2.5"/>
          </g>
          <!-- Cuerpo con chaleco celeste pastel -->
          <ellipse cx="90" cy="136" rx="35" ry="32" fill="#FFFDF9" stroke="#E5D5E0" stroke-width="3"/>
          <path d="M58 118 C64 146, 116 146, 122 118 L118 154 C102 162, 78 162, 62 154 Z" fill="#BFE6FF" stroke="#FFF" stroke-width="2.5"/>
          <circle cx="90" cy="134" r="7" fill="#FFD1E1" stroke="#FFF" stroke-width="2"/>
          <!-- Bracitos pandita con abanico y hojita de bambú -->
          <g class="part-arm-l">
            <path d="M62 120 C45 114, 36 98, 40 84" fill="none" stroke="#6B5364" stroke-width="14" stroke-linecap="round"/>
            <circle cx="40" cy="83" r="7" fill="#6B5364"/>
            <line x1="40" y1="83" x2="29" y2="63" stroke="#E0A97B" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="26" cy="57" r="14" fill="#FFE2EC" stroke="#FF94B6" stroke-width="2.5"/>
          </g>
          <g class="part-arm-r">
            <path d="M118 120 C135 114, 144 98, 140 84" fill="none" stroke="#6B5364" stroke-width="14" stroke-linecap="round"/>
            <circle cx="140" cy="83" r="7" fill="#6B5364"/>
            <line x1="140" y1="83" x2="151" y2="62" stroke="#85D6A2" stroke-width="3.5" stroke-linecap="round"/>
            <ellipse cx="155" cy="55" rx="9" ry="5" transform="rotate(-30 155 55)" fill="#A8E8C0" stroke="#FFF" stroke-width="1.8"/>
          </g>
          <g class="part-head">
            <!-- Orejitas redondas de panda -->
            <g class="part-extra-l">
              <circle cx="58" cy="44" r="14" fill="#6B5364" stroke="#FFF" stroke-width="2.5"/>
            </g>
            <g class="part-extra-r">
              <circle cx="122" cy="44" r="14" fill="#6B5364" stroke="#FFF" stroke-width="2.5"/>
            </g>
            <ellipse cx="90" cy="74" rx="37" ry="31" fill="#FFFDF9" stroke="#E5D5E0" stroke-width="3"/>
            <!-- Manchitas pastel alrededor de los ojos -->
            <ellipse cx="73" cy="73" rx="10" ry="11" transform="rotate(-14 73 73)" fill="#7A6072"/>
            <ellipse cx="107" cy="73" rx="10" ry="11" transform="rotate(14 107 73)" fill="#7A6072"/>
            <!-- Mejillas -->
            <ellipse cx="64" cy="85" rx="6.5" ry="4" fill="#FF85A8" opacity="0.62"/>
            <ellipse cx="116" cy="85" rx="6.5" ry="4" fill="#FF85A8" opacity="0.62"/>
            <g class="eyes-open">
              <circle cx="74" cy="73" r="4.2" fill="#FFF"/>
              <circle cx="74" cy="73" r="2.1" fill="#4A2E3E"/>
              <circle cx="106" cy="73" r="4.2" fill="#FFF"/>
              <circle cx="106" cy="73" r="2.1" fill="#4A2E3E"/>
            </g>
            <g class="eyes-happy" style="display:none">
              <path d="M68 74 Q74 67 80 74" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
              <path d="M100 74 Q106 67 112 74" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
            </g>
            <ellipse cx="90" cy="80" rx="3.5" ry="2.4" fill="#5D3D4E"/>
            <path class="mouth-calm" d="M84 85 Q90 90 96 85" fill="none" stroke="#5D3D4E" stroke-width="2.6" stroke-linecap="round"/>
            <path class="mouth-cheer" style="display:none" d="M83 84 Q90 96 97 84 Z" fill="#FF85A8" stroke="#5D3D4E" stroke-width="2.2"/>
          </g>
        </g>
      </svg>`,

    /* Conejito pastel con orejitas bailarinas y pompones */
    bunny: () => `
      <svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">
        <ellipse class="part-shadow" cx="90" cy="176" rx="38" ry="8" fill="rgba(165,218,185,0.28)"/>
        <g class="part-whole">
          <g class="part-foot-l">
            <ellipse cx="74" cy="169" rx="12" ry="6.5" fill="#FFF5F8" stroke="#F4C2D4" stroke-width="2.5"/>
          </g>
          <g class="part-foot-r">
            <ellipse cx="106" cy="169" rx="12" ry="6.5" fill="#FFF5F8" stroke="#F4C2D4" stroke-width="2.5"/>
          </g>
          <path d="M60 112 L120 112 L124 162 C106 168, 74 168, 56 162 Z" fill="#C4EED2" stroke="#FFFDF9" stroke-width="3.2"/>
          <rect x="61" y="133" width="58" height="13" rx="6" fill="#FFC2D6" stroke="#FFFDF9" stroke-width="2.2"/>
          <g class="part-arm-l">
            <path d="M63 118 C46 114, 36 100, 34 86" fill="none" stroke="#FFF5F8" stroke-width="13" stroke-linecap="round"/>
            <circle cx="31" cy="78" r="14" fill="#FFB3CA" stroke="#FFF" stroke-width="2.5"/>
            <circle cx="26" cy="73" r="5" fill="#FFE3EC"/>
          </g>
          <g class="part-arm-r">
            <path d="M117 118 C134 114, 144 100, 146 86" fill="none" stroke="#FFF5F8" stroke-width="13" stroke-linecap="round"/>
            <circle cx="149" cy="78" r="14" fill="#FFE69E" stroke="#FFF" stroke-width="2.5"/>
            <circle cx="145" cy="73" r="5" fill="#FFF9E2"/>
          </g>
          <g class="part-head">
            <g class="part-extra-l">
              <ellipse cx="72" cy="34" rx="11" ry="26" transform="rotate(-12 72 34)" fill="#FFF5F8" stroke="#F4C2D4" stroke-width="2.8"/>
              <ellipse cx="72" cy="35" rx="6" ry="18" transform="rotate(-12 72 35)" fill="#FFC4D6"/>
            </g>
            <g class="part-extra-r">
              <ellipse cx="108" cy="34" rx="11" ry="26" transform="rotate(12 108 34)" fill="#FFF5F8" stroke="#F4C2D4" stroke-width="2.8"/>
              <ellipse cx="108" cy="35" rx="6" ry="18" transform="rotate(12 108 35)" fill="#FFC4D6"/>
            </g>
            <ellipse cx="90" cy="78" rx="35" ry="30" fill="#FFF5F8" stroke="#F4C2D4" stroke-width="3"/>
            <circle cx="116" cy="54" r="8" fill="#FF9EBB" stroke="#FFF" stroke-width="2"/>
            <circle cx="116" cy="54" r="3" fill="#FFE082"/>
            <ellipse cx="68" cy="86" rx="7" ry="4.2" fill="#FF85A8" opacity="0.58"/>
            <ellipse cx="112" cy="86" rx="7" ry="4.2" fill="#FF85A8" opacity="0.58"/>
            <g class="eyes-open">
              <circle cx="75" cy="78" r="4.5" fill="#4A2E3E"/>
              <circle cx="73.5" cy="76.5" r="1.6" fill="#FFF"/>
              <circle cx="105" cy="78" r="4.5" fill="#4A2E3E"/>
              <circle cx="103.5" cy="76.5" r="1.6" fill="#FFF"/>
            </g>
            <g class="eyes-happy" style="display:none">
              <path d="M69 79 Q75 71 81 79" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M99 79 Q105 71 111 79" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
            </g>
            <ellipse cx="90" cy="81" rx="3" ry="2.2" fill="#FF8FAB"/>
            <path class="mouth-calm" d="M85 86 Q90 91 95 86" fill="none" stroke="#4A2E3E" stroke-width="2.6" stroke-linecap="round"/>
            <path class="mouth-cheer" style="display:none" d="M82 85 Q90 97 98 85 Z" fill="#FF85A8" stroke="#4A2E3E" stroke-width="2.2"/>
          </g>
        </g>
      </svg>`,

    /* Perrito pastel durazno con pañuelito y farolito */
    shiba: () => `
      <svg viewBox="0 0 180 190" xmlns="http://www.w3.org/2000/svg">
        <ellipse class="part-shadow" cx="90" cy="176" rx="38" ry="8" fill="rgba(225,180,150,0.28)"/>
        <g class="part-whole">
          <!-- Colita esponjosa -->
          <g class="part-extra-r">
            <path d="M120 146 C144 138, 148 114, 132 110 C122 108, 118 122, 125 130" fill="#FFD1A8" stroke="#FFF" stroke-width="2.8" stroke-linecap="round"/>
          </g>
          <g class="part-foot-l">
            <ellipse cx="74" cy="168" rx="12" ry="6.5" fill="#FFF7EE" stroke="#F0CCA8" stroke-width="2.5"/>
          </g>
          <g class="part-foot-r">
            <ellipse cx="106" cy="168" rx="12" ry="6.5" fill="#FFF7EE" stroke="#F0CCA8" stroke-width="2.5"/>
          </g>
          <!-- Cuerpo -->
          <ellipse cx="90" cy="136" rx="34" ry="31" fill="#FFD1A8" stroke="#FFFDF9" stroke-width="3"/>
          <ellipse cx="90" cy="139" rx="22" ry="22" fill="#FFF7EE"/>
          <!-- Pañuelito pastel festivo -->
          <path d="M62 104 Q90 124 118 104 L90 128 Z" fill="#FF9EBB" stroke="#FFF" stroke-width="2.5"/>
          <!-- Bracitos con farolito y campanita -->
          <g class="part-arm-l">
            <path d="M63 118 C46 112, 38 96, 40 84" fill="none" stroke="#FFD1A8" stroke-width="13" stroke-linecap="round"/>
            <circle cx="40" cy="83" r="7.5" fill="#FFF7EE"/>
            <line x1="40" y1="83" x2="29" y2="59" stroke="#D9A773" stroke-width="3.2" stroke-linecap="round"/>
            <ellipse cx="26" cy="58" rx="11" ry="13" fill="#FFD1E1" stroke="#FFF" stroke-width="2.2"/>
          </g>
          <g class="part-arm-r">
            <path d="M117 118 C134 112, 142 96, 140 84" fill="none" stroke="#FFD1A8" stroke-width="13" stroke-linecap="round"/>
            <circle cx="140" cy="83" r="7.5" fill="#FFF7EE"/>
            <circle cx="146" cy="70" r="10" fill="#C9F2D7" stroke="#FFF" stroke-width="2.5"/>
          </g>
          <g class="part-head">
            <!-- Orejitas triangulares tiernas -->
            <g class="part-extra-l">
              <polygon points="56,56 50,24 78,42" fill="#FFD1A8" stroke="#FFFDF9" stroke-width="3" stroke-linejoin="round"/>
              <polygon points="59,51 55,31 73,43" fill="#FFB8CE"/>
            </g>
            <polygon points="124,56 130,24 102,42" fill="#FFD1A8" stroke="#FFFDF9" stroke-width="3" stroke-linejoin="round"/>
            <polygon points="121,51 125,31 107,43" fill="#FFB8CE"/>
            <ellipse cx="90" cy="74" rx="36" ry="30" fill="#FFD1A8" stroke="#FFFDF9" stroke-width="3"/>
            <!-- Máscara crema de perrito -->
            <path d="M56 76 C64 68, 82 70, 90 76 C98 70, 116 68, 124 76 C122 96, 108 103, 90 103 C72 103, 58 96, 56 76 Z" fill="#FFF7EE"/>
            <!-- Cejitas blancas kawaii -->
            <ellipse cx="75" cy="61" rx="5.5" ry="3.2" fill="#FFF7EE"/>
            <ellipse cx="105" cy="61" rx="5.5" ry="3.2" fill="#FFF7EE"/>
            <ellipse cx="67" cy="83" rx="6.5" ry="4" fill="#FF85A8" opacity="0.58"/>
            <ellipse cx="113" cy="83" rx="6.5" ry="4" fill="#FF85A8" opacity="0.58"/>
            <g class="eyes-open">
              <circle cx="75" cy="73" r="4.5" fill="#4A2E3E"/>
              <circle cx="73.5" cy="71.5" r="1.6" fill="#FFF"/>
              <circle cx="105" cy="73" r="4.5" fill="#4A2E3E"/>
              <circle cx="103.5" cy="71.5" r="1.6" fill="#FFF"/>
            </g>
            <g class="eyes-happy" style="display:none">
              <path d="M69 74 Q75 66 81 74" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
              <path d="M99 74 Q105 66 111 74" fill="none" stroke="#4A2E3E" stroke-width="3.2" stroke-linecap="round"/>
            </g>
            <ellipse cx="90" cy="79" rx="3.4" ry="2.4" fill="#4A2E3E"/>
            <path class="mouth-calm" d="M83 84 Q86.5 89 90 84 Q93.5 89 97 84" fill="none" stroke="#4A2E3E" stroke-width="2.6" stroke-linecap="round"/>
            <path class="mouth-cheer" style="display:none" d="M82 83 Q90 95 98 83 Z" fill="#FF85A8" stroke="#4A2E3E" stroke-width="2.2"/>
          </g>
        </g>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     4. REFERENCIAS DOM Y MONTAJE DE LOS 4 ANIMALITOS (SIN NOMBRES)
     ------------------------------------------------------------------------ */
  const wheelCanvas = document.getElementById('wheelCanvas');
  const wheelCtx = wheelCanvas.getContext('2d');
  const ambientCanvas = document.getElementById('ambientCanvas');
  const ambientCtx = ambientCanvas.getContext('2d');
  const sparkleCanvas = document.getElementById('sparkleCanvas');
  const sparkleCtx = sparkleCanvas.getContext('2d');

  const wheelPointerEl = document.getElementById('wheelPointer');
  const centerSpinBtn = document.getElementById('centerSpinBtn');
  const mainSpinBtn = document.getElementById('mainSpinBtn');
  const spinBtnLabel = document.getElementById('spinBtnLabel');
  const spinMeterBar = document.getElementById('spinMeterBar');
  const statusBanner = document.getElementById('statusBanner');

  const winModal = document.getElementById('winModal');
  const winSweetIllustration = document.getElementById('winSweetIllustration');
  const winSweetTitle = document.getElementById('winSweetTitle');
  const winSweetBadge = document.getElementById('winSweetBadge');
  const winCharLeft = document.getElementById('winCharLeft');
  const winCharRight = document.getElementById('winCharRight');
  const winCheeringRow = document.getElementById('winCheeringRow');
  const spinAgainBtn = document.getElementById('spinAgainBtn');
  const closeWinModalBtn = document.getElementById('closeWinModalBtn');

  const animatedCharacters = [];

  function mountCharacter(containerEl, typeKey, phaseOffset, role = 'stage') {
    containerEl.innerHTML = CHARACTER_BUILDERS[typeKey]();
    const svg = containerEl.querySelector('svg');
    const instance = {
      role,
      phaseOffset,
      svg,
      shadow: svg.querySelector('.part-shadow'),
      whole: svg.querySelector('.part-whole'),
      head: svg.querySelector('.part-head'),
      armL: svg.querySelector('.part-arm-l'),
      armR: svg.querySelector('.part-arm-r'),
      footL: svg.querySelector('.part-foot-l'),
      footR: svg.querySelector('.part-foot-r'),
      extraL: svg.querySelector('.part-extra-l'),
      extraR: svg.querySelector('.part-extra-r'),
      eyesOpen: svg.querySelector('.eyes-open'),
      eyesHappy: svg.querySelector('.eyes-happy'),
      mouthCalm: svg.querySelector('.mouth-calm'),
      mouthCheer: svg.querySelector('.mouth-cheer')
    };
    animatedCharacters.push(instance);
    return instance;
  }

  function initAllCharacters() {
    mountCharacter(document.getElementById('charKitty'), 'kitty', 0.0, 'stage');
    mountCharacter(document.getElementById('charPanda'), 'panda', 1.5, 'stage');
    mountCharacter(document.getElementById('charBunny'), 'bunny', 0.8, 'stage');
    mountCharacter(document.getElementById('charShiba'), 'shiba', 2.3, 'stage');

    /* Los 4 muñequitos celebrando también en el modal al ganar */
    mountCharacter(winCharLeft, 'kitty', 0.2, 'celebrate');
    mountCharacter(winCharRight, 'bunny', 1.8, 'celebrate');

    winCheeringRow.innerHTML = '';
    ['panda', 'shiba'].forEach((key, idx) => {
      const mini = document.createElement('div');
      mini.className = 'mini-cheer-avatar';
      winCheeringRow.appendChild(mini);
      mountCharacter(mini, key, idx * 1.4 + 0.6, 'celebrate');
    });
  }

  /* ------------------------------------------------------------------------
     5. AUDIO SUAVE DE CAMPANITAS AL GIRAR Y CELEBRAR
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  const PENTATONIC_TICK_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  let tickNoteCounter = 0;

  function playPegTickSound(speedFactor = 1) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const freq = PENTATONIC_TICK_NOTES[tickNoteCounter % PENTATONIC_TICK_NOTES.length];
    tickNoteCounter += 1;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * (0.95 + 0.08 * speedFactor), now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.055);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  function playWinFanfare() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const melody = [
      { f: 523.25, t: 0.0, d: 0.14 },
      { f: 659.25, t: 0.11, d: 0.14 },
      { f: 783.99, t: 0.22, d: 0.14 },
      { f: 880.0, t: 0.33, d: 0.16 },
      { f: 1046.5, t: 0.46, d: 0.42 },
      { f: 1318.5, t: 0.58, d: 0.48 }
    ];

    melody.forEach((n) => {
      const start = ctx.currentTime + n.t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + n.d);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + n.d + 0.03);
    });
  }

  /* ------------------------------------------------------------------------
     6. DIBUJO DE LA RULETA DE 8 OPCIONES EN ALTA DEFINICIÓN
     ------------------------------------------------------------------------ */
  const SLICE_COUNT = 8;
  const SLICE_ARC = (Math.PI * 2) / SLICE_COUNT;
  let wheelAngleRad = -Math.PI / 2 - SLICE_ARC / 2;

  function drawRouletteWheel() {
    const size = wheelCanvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const outerRadius = size / 2 - 10;
    const innerHubRadius = 60;

    wheelCtx.clearRect(0, 0, size, size);

    wheelCtx.save();
    wheelCtx.translate(cx, cy);
    wheelCtx.rotate(wheelAngleRad);

    for (let i = 0; i < SLICE_COUNT; i++) {
      const slice = WHEEL_SLICES[i];
      const startA = i * SLICE_ARC;
      const endA = startA + SLICE_ARC;
      const midA = startA + SLICE_ARC / 2;

      wheelCtx.beginPath();
      wheelCtx.moveTo(0, 0);
      wheelCtx.arc(0, 0, outerRadius, startA, endA);
      wheelCtx.closePath();
      wheelCtx.fillStyle = slice.bgColor;
      wheelCtx.fill();

      if (slice.isRepeated) {
        const grad = wheelCtx.createRadialGradient(0, 0, innerHubRadius, 0, 0, outerRadius);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        grad.addColorStop(0.7, 'rgba(255, 182, 208, 0.20)');
        grad.addColorStop(1, 'rgba(255, 145, 182, 0.30)');
        wheelCtx.fillStyle = grad;
        wheelCtx.fill();
      }

      wheelCtx.lineWidth = 4.5;
      wheelCtx.strokeStyle = '#FFFDF9';
      wheelCtx.stroke();

      wheelCtx.beginPath();
      wheelCtx.arc(0, 0, outerRadius - 12, startA + 0.04, endA - 0.04);
      wheelCtx.lineWidth = 2.5;
      wheelCtx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      wheelCtx.stroke();

      wheelCtx.save();
      wheelCtx.rotate(midA);

      /* Foto real del dulce dentro de un medallón circular blanco pastel */
      const img = sweetImageCache[slice.artKey];
      if (img) {
        wheelCtx.save();
        wheelCtx.translate(outerRadius * 0.74, 0);
        wheelCtx.rotate(Math.PI / 2);

        const badgeRadius = 42;
        wheelCtx.beginPath();
        wheelCtx.arc(0, 0, badgeRadius + 3, 0, Math.PI * 2);
        wheelCtx.fillStyle = 'rgba(255, 165, 196, 0.32)';
        wheelCtx.fill();

        wheelCtx.beginPath();
        wheelCtx.arc(0, 0, badgeRadius, 0, Math.PI * 2);
        wheelCtx.fillStyle = '#FFFFFF';
        wheelCtx.fill();
        wheelCtx.lineWidth = 3.5;
        wheelCtx.strokeStyle = '#FFFDF9';
        wheelCtx.stroke();

        wheelCtx.save();
        wheelCtx.beginPath();
        wheelCtx.arc(0, 0, badgeRadius - 3, 0, Math.PI * 2);
        wheelCtx.clip();

        const maxDim = (badgeRadius - 4) * 2;
        const ratio = Math.min(maxDim / (img.naturalWidth || maxDim), maxDim / (img.naturalHeight || maxDim));
        const drawW = (img.naturalWidth || maxDim) * ratio;
        const drawH = (img.naturalHeight || maxDim) * ratio;
        wheelCtx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        wheelCtx.restore();

        wheelCtx.restore();
      }

      /* Nombre del dulce tangencial para que no choque con el botón central */
      wheelCtx.save();
      wheelCtx.translate(outerRadius * 0.49, 0);
      wheelCtx.rotate(Math.PI / 2);
      wheelCtx.fillStyle = '#5D394C';
      wheelCtx.font = '700 18px "Fredoka", "Quicksand", sans-serif';
      wheelCtx.textAlign = 'center';
      wheelCtx.textBaseline = 'middle';

      const words = slice.name.trim();
      if (words.length > 12 && words.includes(' ')) {
        const parts = words.split(' ');
        const midWord = Math.ceil(parts.length / 2);
        wheelCtx.fillText(parts.slice(0, midWord).join(' '), 0, -9, 122);
        wheelCtx.fillText(parts.slice(midWord).join(' '), 0, 10, 122);
      } else {
        wheelCtx.fillText(words, 0, 0, 122);
      }
      wheelCtx.restore();

      if (slice.isRepeated) {
        wheelCtx.save();
        wheelCtx.translate(outerRadius * 0.33, 0);
        wheelCtx.rotate(Math.PI / 2);
        wheelCtx.font = '700 12.5px "Fredoka", sans-serif';
        wheelCtx.fillStyle = '#D95B88';
        wheelCtx.textAlign = 'center';
        wheelCtx.textBaseline = 'middle';
        wheelCtx.fillText('★ x3 ★', 0, 0);
        wheelCtx.restore();
      }

      wheelCtx.restore();
    }

    for (let i = 0; i < SLICE_COUNT; i++) {
      const pegAngle = i * SLICE_ARC;
      const px = Math.cos(pegAngle) * (outerRadius - 10);
      const py = Math.sin(pegAngle) * (outerRadius - 10);

      wheelCtx.beginPath();
      wheelCtx.arc(px, py, 9.5, 0, Math.PI * 2);
      wheelCtx.fillStyle = '#FFFDF9';
      wheelCtx.fill();

      wheelCtx.beginPath();
      wheelCtx.arc(px, py, 6, 0, Math.PI * 2);
      wheelCtx.fillStyle = i % 2 === 0 ? '#FFD166' : '#FF9EBB';
      wheelCtx.fill();
    }

    wheelCtx.restore();
  }

  /* ------------------------------------------------------------------------
     7. GIRO DE BUENA DURACIÓN (7.5 SEGUNDOS) CON DESACELERACIÓN REALISTA
     ------------------------------------------------------------------------ */
  const SPIN_DURATION_MS = 7500;
  let isSpinning = false;
  let isCelebrating = false;
  let spinState = null;
  let pointerDeflectionDeg = 0;
  let pointerVelocity = 0;

  function easeOutQuinticSmooth(t) {
    return 1 - Math.pow(1 - t, 4.3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function startWheelSpin() {
    if (isSpinning) return;

    if (!winModal.hidden) {
      closeWinModal();
    }

    ensureAudio();
    isSpinning = true;
    isCelebrating = false;
    document.body.classList.add('is-spinning');
    centerSpinBtn.disabled = true;
    mainSpinBtn.disabled = true;
    spinBtnLabel.textContent = '¡Girando y bailando! ♪';
    statusBanner.innerHTML = '🎶 <strong>¡Mira cómo gira la ruleta y bailan los muñequitos por tu dulce!</strong> 🌸';

    const chosenSliceIndex = Math.floor(Math.random() * SLICE_COUNT);
    const safeSliceFraction = 0.22 + Math.random() * 0.56;
    const targetLocalAngle = (chosenSliceIndex + safeSliceFraction) * SLICE_ARC;

    const pointerAngle = -Math.PI / 2;
    const TWO_PI = Math.PI * 2;
    const desiredMod = (((pointerAngle - targetLocalAngle) % TWO_PI) + TWO_PI) % TWO_PI;
    const currentMod = ((wheelAngleRad % TWO_PI) + TWO_PI) % TWO_PI;
    let deltaToTarget = desiredMod - currentMod;
    if (deltaToTarget <= 0) deltaToTarget += TWO_PI;

    const extraFullRotations = (8 + Math.floor(Math.random() * 3)) * TWO_PI;
    const windupBackRad = 0.24;
    const startAngle = wheelAngleRad;
    const pullBackAngle = startAngle - windupBackRad;
    const finalAngle = startAngle + extraFullRotations + deltaToTarget;
    const windupMs = 380;

    const getPegBucket = (angle) => Math.floor((angle + Math.PI / 2) / SLICE_ARC);

    spinState = {
      startTime: performance.now(),
      windupMs,
      spinMs: SPIN_DURATION_MS - windupMs,
      totalDurationMs: SPIN_DURATION_MS,
      startAngle,
      pullBackAngle,
      finalAngle,
      lastPegBucket: getPegBucket(startAngle)
    };
  }

  function updateWheelSpin(now, dtSec) {
    if (!spinState) return;

    const elapsed = now - spinState.startTime;
    const overallProgress = Math.min(1, elapsed / spinState.totalDurationMs);
    spinMeterBar.style.width = `${(overallProgress * 100).toFixed(1)}%`;

    if (elapsed < spinState.windupMs) {
      const u = elapsed / spinState.windupMs;
      wheelAngleRad =
        spinState.startAngle +
        (spinState.pullBackAngle - spinState.startAngle) * easeInOutQuad(u);
      pointerDeflectionDeg = 8 * Math.sin(u * Math.PI);
    } else {
      const spinElapsed = elapsed - spinState.windupMs;
      const t = Math.min(1, spinElapsed / spinState.spinMs);
      const eased = easeOutQuinticSmooth(t);

      wheelAngleRad =
        spinState.pullBackAngle +
        (spinState.finalAngle - spinState.pullBackAngle) * eased;

      const currentBucket = Math.floor((wheelAngleRad + Math.PI / 2) / SLICE_ARC);
      if (currentBucket !== spinState.lastPegBucket) {
        spinState.lastPegBucket = currentBucket;
        const speedEstimate = Math.max(0.25, 1 - t);
        pointerDeflectionDeg = -Math.min(26, 10 + 18 * speedEstimate);
        pointerVelocity = 0;
        playPegTickSound(speedEstimate);
      }

      if (t >= 1) {
        wheelAngleRad = spinState.finalAngle;
        finishWheelSpin();
        return;
      }
    }

    const springK = 190;
    const damping = 16;
    const accel = -springK * pointerDeflectionDeg - damping * pointerVelocity;
    pointerVelocity += accel * dtSec;
    pointerDeflectionDeg += pointerVelocity * dtSec;
    wheelPointerEl.style.transform = `translateX(-50%) rotate(${pointerDeflectionDeg.toFixed(2)}deg)`;
  }

  function finishWheelSpin() {
    const TWO_PI = Math.PI * 2;
    const pointerAngle = -Math.PI / 2;
    const localAtPointer = (((pointerAngle - wheelAngleRad) % TWO_PI) + TWO_PI) % TWO_PI;
    const verifiedIndex = Math.floor(localAtPointer / SLICE_ARC) % SLICE_COUNT;
    const winningSlice = WHEEL_SLICES[verifiedIndex];

    spinState = null;
    isSpinning = false;
    pointerDeflectionDeg = 0;
    pointerVelocity = 0;
    wheelPointerEl.style.transform = 'translateX(-50%) rotate(0deg)';
    spinMeterBar.style.width = '100%';

    document.body.classList.remove('is-spinning');
    centerSpinBtn.disabled = false;
    mainSpinBtn.disabled = false;
    spinBtnLabel.textContent = '¡GIRAR RULETA!';
    statusBanner.innerHTML = `🎉 ¡Ganaste <strong>${escapeHtml(winningSlice.name)}</strong>! ¡Felicidades! ✨`;

    drawRouletteWheel();
    openWinCelebration(winningSlice);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     9. CELEBRACIÓN CON DULCE EN GRANDE, MUÑEQUITOS CELEBRANDO Y DESTELLOS
     ------------------------------------------------------------------------ */
  const sparkles = [];
  let celebrationBurstTimer = 0;

  function spawnSparkleBurst(originX, originY, count = 58) {
    const colors = ['#FFD166', '#FF9EBB', '#FFC6D9', '#B9F2CE', '#C9B8FF', '#BDE6FF', '#FFFDF5'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 110 + Math.random() * 360;
      const kindRand = Math.random();
      sparkles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        gravity: 210 + Math.random() * 120,
        size: 8 + Math.random() * 14,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 7,
        alpha: 1,
        decay: 0.42 + Math.random() * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: kindRand < 0.52 ? 'star4' : kindRand < 0.82 ? 'petal' : 'ring'
      });
    }
  }

  function openWinCelebration(winningSlice) {
    isCelebrating = true;

    const artObj = SWEET_ART_CATALOG[winningSlice.artKey];
    winSweetIllustration.innerHTML = `<img class="grand-sweet-photo" src="${artObj.imgSrc}" alt="${escapeHtml(winningSlice.name)}" />`;
    winSweetTitle.textContent = winningSlice.name;
    winSweetBadge.textContent = winningSlice.isRepeated
      ? '🌸 ¡Dulce Estrella de la Ruleta! 🌸'
      : '✨ ¡Dulce Premio para Ti! ✨';

    winModal.hidden = false;
    playWinFanfare();

    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnSparkleBurst(w * 0.5, h * 0.44, 78);
    spawnSparkleBurst(w * 0.25, h * 0.48, 45);
    spawnSparkleBurst(w * 0.75, h * 0.48, 45);
    celebrationBurstTimer = 0;
  }

  function closeWinModal() {
    isCelebrating = false;
    winModal.hidden = true;
  }

  /* ------------------------------------------------------------------------
     10. ANIMACIÓN 60FPS: ANIMALITOS BAILANDO, NOTAS, PÉTALOS Y DESTELLOS
     ------------------------------------------------------------------------ */
  const noteContainers = Array.from(document.querySelectorAll('.floating-notes'));
  const activeNotes = [];
  let noteSpawnAccum = 0;

  const NOTE_SYMBOLS = ['♪', '♫', '🌸', '✦', '♡'];
  const NOTE_COLORS = ['#FF7EA5', '#E89B48', '#78C295', '#9C7AE8', '#5DA9E9'];

  function spawnDanceNote(container) {
    if (!container) return;
    const el = document.createElement('span');
    el.className = 'dance-note';
    el.textContent = NOTE_SYMBOLS[Math.floor(Math.random() * NOTE_SYMBOLS.length)];
    el.style.color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    const startX = 20 + Math.random() * 120;
    const startY = 36;
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    container.appendChild(el);

    activeNotes.push({
      el,
      x: startX,
      y: startY,
      vy: 38 + Math.random() * 24,
      swayAmp: 8 + Math.random() * 8,
      swayFreq: 4 + Math.random() * 3,
      age: 0,
      maxAge: 1.25
    });
  }

  function updateDanceNotes(dtSec) {
    if (isSpinning) {
      noteSpawnAccum += dtSec;
      if (noteSpawnAccum >= 0.19) {
        noteSpawnAccum = 0;
        const target = noteContainers[Math.floor(Math.random() * noteContainers.length)];
        spawnDanceNote(target);
      }
    }

    for (let i = activeNotes.length - 1; i >= 0; i--) {
      const n = activeNotes[i];
      n.age += dtSec;
      if (n.age >= n.maxAge) {
        n.el.remove();
        activeNotes.splice(i, 1);
        continue;
      }
      const p = n.age / n.maxAge;
      const dx = Math.sin(n.age * n.swayFreq) * n.swayAmp;
      const dy = -n.vy * n.age;
      const alpha = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
      const scale = 0.8 + 0.4 * Math.sin(p * Math.PI);
      n.el.style.opacity = alpha.toFixed(2);
      n.el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale.toFixed(2)})`;
    }
  }

  const spotlightRays = document.querySelector('.spotlight-rays');
  const modalTwinkles = Array.from(document.querySelectorAll('.twinkle'));

  function setSvgPivotTransform(el, pivotX, pivotY, tx, ty, deg, sx = 1, sy = 1) {
    if (!el) return;
    el.setAttribute(
      'transform',
      `translate(${(pivotX + tx).toFixed(2)} ${(pivotY + ty).toFixed(2)}) rotate(${deg.toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-pivotX} ${-pivotY})`
    );
  }

  function animateCharactersAndStage(timeSec) {
    if (isCelebrating) {
      if (spotlightRays) {
        spotlightRays.style.transform = `rotate(${((timeSec * 32) % 360).toFixed(1)}deg)`;
      }
      const sweetFloatY = Math.sin(timeSec * 3.8) * 7;
      const sweetScale = 1 + Math.sin(timeSec * 5.2) * 0.04;
      winSweetIllustration.style.transform = `translateY(${sweetFloatY.toFixed(1)}px) scale(${sweetScale.toFixed(3)})`;

      modalTwinkles.forEach((tw, idx) => {
        const s = 0.8 + 0.42 * Math.abs(Math.sin(timeSec * 4.5 + idx * 0.9));
        const r = Math.sin(timeSec * 3 + idx) * 22;
        tw.style.transform = `scale(${s.toFixed(2)}) rotate(${r.toFixed(1)}deg)`;
      });
    }

    animatedCharacters.forEach((ch) => {
      const t = timeSec + ch.phaseOffset;
      const dancingNow =
        (ch.role === 'stage' && isSpinning) ||
        (ch.role === 'celebrate' && isCelebrating);

      if (dancingNow) {
        const beat = t * 8.6;
        const hopY = -Math.abs(Math.sin(beat)) * 18;
        const swayX = Math.cos(beat * 0.5) * 11;
        const bodyTilt = Math.sin(beat * 0.5) * 8;
        const squashX = 1 + Math.cos(beat * 2) * 0.04;
        const squashY = 1 - Math.cos(beat * 2) * 0.04;

        setSvgPivotTransform(ch.whole, 90, 165, swayX, hopY, bodyTilt, squashX, squashY);

        if (ch.shadow) {
          const shadowScale = 1 + (hopY / 18) * 0.28;
          setSvgPivotTransform(ch.shadow, 90, 176, swayX * 0.7, 0, 0, shadowScale, shadowScale);
        }

        const headTilt = Math.sin(beat * 0.5 + 0.6) * 11;
        setSvgPivotTransform(ch.head, 90, 92, 0, 0, headTilt);

        const armWaveL = 24 + Math.sin(beat) * 38;
        const armWaveR = -24 + Math.cos(beat) * 38;
        setSvgPivotTransform(ch.armL, 64, 112, 0, 0, armWaveL);
        setSvgPivotTransform(ch.armR, 116, 112, 0, 0, armWaveR);

        const footLiftL = Math.max(0, Math.sin(beat * 0.5)) * -10;
        const footLiftR = Math.max(0, -Math.sin(beat * 0.5)) * -10;
        setSvgPivotTransform(ch.footL, 75, 168, 0, footLiftL, footLiftL * 1.4);
        setSvgPivotTransform(ch.footR, 105, 168, 0, footLiftR, -footLiftR * 1.4);

        setSvgPivotTransform(ch.extraL, 70, 56, 0, 0, Math.sin(beat) * 14);
        setSvgPivotTransform(ch.extraR, 112, 95, 0, 0, -Math.sin(beat) * 16);

        if (ch.eyesOpen) ch.eyesOpen.style.display = 'none';
        if (ch.eyesHappy) ch.eyesHappy.style.display = '';
        if (ch.mouthCalm) ch.mouthCalm.style.display = 'none';
        if (ch.mouthCheer) ch.mouthCheer.style.display = '';
      } else {
        const idleBeat = t * 2.6;
        const bobY = Math.sin(idleBeat) * 4.5;
        const gentleSway = Math.sin(idleBeat * 0.5) * 3;

        setSvgPivotTransform(ch.whole, 90, 165, gentleSway, bobY, gentleSway * 0.6);
        if (ch.shadow) {
          setSvgPivotTransform(ch.shadow, 90, 176, gentleSway * 0.6, 0, 0, 1, 1);
        }

        setSvgPivotTransform(ch.head, 90, 92, 0, 0, Math.sin(idleBeat * 0.7) * 4.5);
        setSvgPivotTransform(ch.armL, 64, 112, 0, 0, Math.sin(idleBeat * 1.3) * 14);
        setSvgPivotTransform(ch.armR, 116, 112, 0, 0, -Math.sin(idleBeat * 1.3 + 0.8) * 14);
        setSvgPivotTransform(ch.footL, 75, 168, 0, 0, 0);
        setSvgPivotTransform(ch.footR, 105, 168, 0, 0, 0);
        setSvgPivotTransform(ch.extraL, 70, 56, 0, 0, Math.sin(idleBeat) * 5);
        setSvgPivotTransform(ch.extraR, 112, 95, 0, 0, -Math.sin(idleBeat) * 6);

        const blinkCycle = t % 3.4;
        const isBlinking = blinkCycle > 3.22;
        if (ch.eyesOpen) ch.eyesOpen.style.display = isBlinking ? 'none' : '';
        if (ch.eyesHappy) ch.eyesHappy.style.display = isBlinking ? '' : 'none';
        if (ch.mouthCalm) ch.mouthCalm.style.display = '';
        if (ch.mouthCheer) ch.mouthCheer.style.display = 'none';
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. PÉTALOS DE FONDO Y DESTELLOS EN PANTALLA COMPLETA
     ------------------------------------------------------------------------ */
  const ambientPetals = [];

  function resizeOverlayCanvases() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ambientCanvas.width = w;
    ambientCanvas.height = h;
    sparkleCanvas.width = w;
    sparkleCanvas.height = h;
  }

  function initAmbientPetals() {
    ambientPetals.length = 0;
    const count = Math.min(26, Math.max(14, Math.floor(window.innerWidth / 58)));
    for (let i = 0; i < count; i++) {
      ambientPetals.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 7 + Math.random() * 8,
        vy: 22 + Math.random() * 26,
        vx: -12 + Math.random() * 24,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.8,
        color: Math.random() < 0.7 ? 'rgba(255, 190, 212, 0.65)' : 'rgba(255, 224, 235, 0.78)'
      });
    }
  }

  function drawSakuraPetal(ctx, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.9, -size * 0.8, size * 0.9, size * 0.6, 0, size);
    ctx.bezierCurveTo(-size * 0.9, size * 0.6, -size * 0.9, -size * 0.8, 0, -size);
    ctx.fill();
  }

  function drawFourPointStar(ctx, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.34;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function updateAndDrawAmbient(dtSec, timeSec) {
    const w = ambientCanvas.width;
    const h = ambientCanvas.height;
    ambientCtx.clearRect(0, 0, w, h);

    const speedBoost = isSpinning ? 1.85 : 1;
    ambientPetals.forEach((p) => {
      p.y += p.vy * speedBoost * dtSec;
      p.x += (p.vx + Math.sin(timeSec * 1.8 + p.swayPhase) * 18) * dtSec;
      p.rot += p.vRot * speedBoost * dtSec;

      if (p.y > h + 20) {
        p.y = -18;
        p.x = Math.random() * w;
      }
      if (p.x > w + 20) p.x = -18;
      if (p.x < -20) p.x = w + 18;

      ambientCtx.save();
      ambientCtx.translate(p.x, p.y);
      ambientCtx.rotate(p.rot);
      drawSakuraPetal(ambientCtx, p.size, p.color);
      ambientCtx.restore();
    });
  }

  function updateAndDrawSparkles(dtSec) {
    const w = sparkleCanvas.width;
    const h = sparkleCanvas.height;
    sparkleCtx.clearRect(0, 0, w, h);

    if (isCelebrating) {
      celebrationBurstTimer += dtSec;
      if (celebrationBurstTimer >= 0.65) {
        celebrationBurstTimer = 0;
        const rx = w * (0.2 + Math.random() * 0.6);
        const ry = h * (0.18 + Math.random() * 0.52);
        spawnSparkleBurst(rx, ry, 24);
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.vy += s.gravity * dtSec;
      s.x += s.vx * dtSec;
      s.y += s.vy * dtSec;
      s.rot += s.vRot * dtSec;
      s.alpha -= s.decay * dtSec;

      if (s.alpha <= 0) {
        sparkles.splice(i, 1);
        continue;
      }

      sparkleCtx.save();
      sparkleCtx.globalAlpha = Math.max(0, s.alpha);
      sparkleCtx.translate(s.x, s.y);
      sparkleCtx.rotate(s.rot);

      if (s.kind === 'star4') {
        sparkleCtx.shadowColor = '#FFF';
        sparkleCtx.shadowBlur = 8;
        drawFourPointStar(sparkleCtx, s.size, s.color);
      } else if (s.kind === 'petal') {
        drawSakuraPetal(sparkleCtx, s.size * 0.72, s.color);
      } else {
        sparkleCtx.strokeStyle = s.color;
        sparkleCtx.lineWidth = 2.6;
        sparkleCtx.beginPath();
        sparkleCtx.arc(0, 0, s.size * 0.55, 0, Math.PI * 2);
        sparkleCtx.stroke();
      }

      sparkleCtx.restore();
    }
  }

  let lastFrameTime = performance.now();

  function masterLoop(now) {
    const dtSec = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    const timeSec = now / 1000;

    if (isSpinning) {
      updateWheelSpin(now, dtSec);
      drawRouletteWheel();
    }

    animateCharactersAndStage(timeSec);
    updateDanceNotes(dtSec);
    updateAndDrawAmbient(dtSec, timeSec);
    updateAndDrawSparkles(dtSec);

    requestAnimationFrame(masterLoop);
  }

  /* ------------------------------------------------------------------------
     12. EVENTOS E INICIALIZACIÓN
     ------------------------------------------------------------------------ */
  function bindEvents() {
    centerSpinBtn.addEventListener('click', startWheelSpin);
    mainSpinBtn.addEventListener('click', startWheelSpin);

    spinAgainBtn.addEventListener('click', () => {
      closeWinModal();
      startWheelSpin();
    });

    closeWinModalBtn.addEventListener('click', closeWinModal);
    winModal.addEventListener('click', (e) => {
      if (e.target === winModal) closeWinModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !winModal.hidden) {
        closeWinModal();
      }
    });

    window.addEventListener('resize', resizeOverlayCanvases);
  }

  function init() {
    resizeOverlayCanvases();
    initAmbientPetals();
    initAllCharacters();
    bindEvents();
    drawRouletteWheel();

    preloadSweetImages(() => {
      drawRouletteWheel();
    });

    requestAnimationFrame(masterLoop);
  }

  init();
})();
