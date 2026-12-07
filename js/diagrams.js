// Vector SVG Diagrams for Microeconomics Exam Questions (crisp at any zoom & theme)

function svgToDataUrl(svgString) {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svgString.trim());
}

// 1. Graph for Mã đề 101 - Câu 4 & Mã đề 105 - Câu 10
// S upward; D1 (bottom-left), D2 (middle), D3 (top-right)
// A = S ∩ D2 at (Q2, P2); B = S ∩ D3 at (Q3, P3); C = S ∩ D1 at (Q1, P1)
// D on D2 at (Q1, P3); E on D2 at (Q3, P1)
const SVG_SHIFT_1 = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 310" width="360" height="310" style="background:#ffffff;border-radius:10px;font-family:Arial,sans-serif">
  <defs>
    <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#111"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="45" y1="265" x2="45" y2="18" stroke="#111" stroke-width="2" marker-end="url(#arr)"/>
  <line x1="45" y1="265" x2="340" y2="265" stroke="#111" stroke-width="2" marker-end="url(#arr)"/>
  <text x="22" y="25" font-weight="bold" font-size="16" fill="#111">P</text>
  <text x="332" y="290" font-weight="bold" font-size="16" fill="#111">Q</text>

  <!-- Supply curve S: y = -x + 365 => (105,260) to (295,70) -->
  <!-- Check points:
       C=(145, 195), A=(185, 155), B=(225, 115) -> slope -1: x + y = 340
       Let S: from (95, 245) to (295, 45) => at x=145,y=195; x=185,y=155; x=225,y=115!
       D2 (slope +1): y - x = -30 => passes through D(145,115), A(185,155), E(225,195)!
       D1 (slope +1): y - x = 50  => passes through (105,155), C(145,195), (185,235)!
       D3 (slope +1): y - x = -110 => passes through (185,75), B(225,115), (265,155)!
  -->
  <line x1="90" y1="250" x2="295" y2="45" stroke="#1d4ed8" stroke-width="2.2"/>
  <text x="300" y="55" font-weight="bold" font-size="15" fill="#1d4ed8">S</text>

  <!-- D1 -->
  <line x1="70" y1="120" x2="205" y2="255" stroke="#111" stroke-width="1.8"/>
  <text x="208" y="258" font-weight="bold" font-size="14" fill="#111">D₁</text>

  <!-- D2 -->
  <line x1="95" y1="65" x2="265" y2="235" stroke="#dc2626" stroke-width="2.2"/>
  <text x="268" y="240" font-weight="bold" font-size="14" fill="#dc2626">D₂</text>

  <!-- D3 -->
  <line x1="145" y1="35" x2="305" y2="195" stroke="#111" stroke-width="1.8"/>
  <text x="308" y="200" font-weight="bold" font-size="14" fill="#111">D₃</text>

  <!-- Dashed projections -->
  <!-- P3 = 115 -->
  <line x1="45" y1="115" x2="225" y2="115" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <!-- P2 = 155 -->
  <line x1="45" y1="155" x2="265" y2="155" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <!-- P1 = 195 -->
  <line x1="45" y1="195" x2="225" y2="195" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <!-- Q0=105, Q1=145, Q2=185, Q3=225, Q4=265 -->
  <line x1="105" y1="155" x2="105" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="145" y1="115" x2="145" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="185" y1="155" x2="185" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="225" y1="115" x2="225" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="265" y1="155" x2="265" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <!-- Axis Labels -->
  <text x="18" y="120" font-weight="bold" font-size="14" fill="#111">P₃</text>
  <text x="18" y="160" font-weight="bold" font-size="14" fill="#111">P₂</text>
  <text x="18" y="200" font-weight="bold" font-size="14" fill="#111">P₁</text>

  <text x="95" y="285" font-weight="bold" font-size="14" fill="#111">Q₀</text>
  <text x="136" y="285" font-weight="bold" font-size="14" fill="#111">Q₁</text>
  <text x="176" y="285" font-weight="bold" font-size="14" fill="#111">Q₂</text>
  <text x="216" y="285" font-weight="bold" font-size="14" fill="#111">Q₃</text>
  <text x="256" y="285" font-weight="bold" font-size="14" fill="#111">Q₄</text>

  <!-- Points A, B, C, D, E -->
  <circle cx="185" cy="155" r="4" fill="#dc2626"/>
  <text x="183" y="143" font-weight="bold" font-size="15" fill="#111">A</text>

  <circle cx="225" cy="115" r="4" fill="#111"/>
  <text x="223" y="103" font-weight="bold" font-size="15" fill="#111">B</text>

  <circle cx="145" cy="195" r="4" fill="#111"/>
  <text x="142" y="185" font-weight="bold" font-size="15" fill="#111">C</text>

  <circle cx="145" cy="115" r="4" fill="#111"/>
  <text x="148" y="106" font-weight="bold" font-size="15" fill="#111">D</text>

  <circle cx="225" cy="195" r="4" fill="#111"/>
  <text x="230" y="192" font-weight="bold" font-size="15" fill="#111">E</text>
</svg>
`;

// 2. Graph for Mã đề 101 - Câu 18 (labels: E, C at P3; A at P2; B, D at P1)
const SVG_SHIFT_2 = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 310" width="360" height="310" style="background:#ffffff;border-radius:10px;font-family:Arial,sans-serif">
  <defs>
    <marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#111"/>
    </marker>
  </defs>
  <line x1="45" y1="265" x2="45" y2="18" stroke="#111" stroke-width="2" marker-end="url(#arr2)"/>
  <line x1="45" y1="265" x2="340" y2="265" stroke="#111" stroke-width="2" marker-end="url(#arr2)"/>
  <text x="22" y="25" font-weight="bold" font-size="16" fill="#111">P</text>
  <text x="332" y="290" font-weight="bold" font-size="16" fill="#111">Q</text>

  <line x1="90" y1="250" x2="295" y2="45" stroke="#1d4ed8" stroke-width="2.2"/>
  <text x="300" y="55" font-weight="bold" font-size="15" fill="#1d4ed8">S</text>

  <line x1="70" y1="120" x2="205" y2="255" stroke="#111" stroke-width="1.8"/>
  <text x="208" y="258" font-weight="bold" font-size="14" fill="#111">D₁</text>

  <line x1="95" y1="65" x2="265" y2="235" stroke="#dc2626" stroke-width="2.2"/>
  <text x="268" y="240" font-weight="bold" font-size="14" fill="#dc2626">D₂</text>

  <line x1="145" y1="35" x2="305" y2="195" stroke="#111" stroke-width="1.8"/>
  <text x="308" y="200" font-weight="bold" font-size="14" fill="#111">D₃</text>

  <line x1="45" y1="115" x2="225" y2="115" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="45" y1="155" x2="265" y2="155" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="45" y1="195" x2="225" y2="195" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <line x1="105" y1="155" x2="105" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="145" y1="115" x2="145" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="185" y1="155" x2="185" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="225" y1="115" x2="225" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="265" y1="155" x2="265" y2="265" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <text x="18" y="120" font-weight="bold" font-size="14" fill="#111">P₃</text>
  <text x="18" y="160" font-weight="bold" font-size="14" fill="#111">P₂</text>
  <text x="18" y="200" font-weight="bold" font-size="14" fill="#111">P₁</text>

  <text x="95" y="285" font-weight="bold" font-size="14" fill="#111">Q₀</text>
  <text x="136" y="285" font-weight="bold" font-size="14" fill="#111">Q₁</text>
  <text x="176" y="285" font-weight="bold" font-size="14" fill="#111">Q₂</text>
  <text x="216" y="285" font-weight="bold" font-size="14" fill="#111">Q₃</text>
  <text x="256" y="285" font-weight="bold" font-size="14" fill="#111">Q₄</text>

  <circle cx="185" cy="155" r="4" fill="#dc2626"/>
  <text x="183" y="143" font-weight="bold" font-size="15" fill="#111">A</text>

  <circle cx="225" cy="115" r="4" fill="#111"/>
  <text x="223" y="103" font-weight="bold" font-size="15" fill="#111">C</text>

  <circle cx="145" cy="195" r="4" fill="#111"/>
  <text x="140" y="185" font-weight="bold" font-size="15" fill="#111">B</text>

  <circle cx="145" cy="115" r="4" fill="#111"/>
  <text x="148" y="106" font-weight="bold" font-size="15" fill="#111">E</text>

  <circle cx="225" cy="195" r="4" fill="#111"/>
  <text x="230" y="192" font-weight="bold" font-size="15" fill="#111">D</text>
</svg>
`;

// 3. Numerical Supply & Demand Graph:
// P = 2, 4, 6, 8, 10; Q = 10, 20, 30, 40, 50, 60
// Equilibrium: (30, 6). At P=10: Qd=10, Qs=50. At P=4: Qs=20, Qd=40. At P=2: Qs=10, Qd=50.
const SVG_NUMBERS = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300" width="360" height="300" style="background:#ffffff;border-radius:10px;font-family:Arial,sans-serif">
  <defs>
    <marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#111"/>
    </marker>
  </defs>
  <!-- Origin at (50, 255). Scale: Q: 10 units = 42px -> 10:92, 20:134, 30:176, 40:218, 50:260, 60:302
       P: 2 units = 38px -> 2:217, 4:179, 6:141, 8:103, 10:65 -->
  <line x1="50" y1="255" x2="50" y2="18" stroke="#111" stroke-width="2" marker-end="url(#arr3)"/>
  <line x1="50" y1="255" x2="340" y2="255" stroke="#111" stroke-width="2" marker-end="url(#arr3)"/>
  <text x="26" y="24" font-weight="bold" font-size="16" fill="#111">P</text>
  <text x="330" y="282" font-weight="bold" font-size="16" fill="#111">Q</text>

  <!-- Supply S: passes through (10,2)->(92,217), (30,6)->(176,141), (50,10)->(260,65) -->
  <line x1="71" y1="236" x2="285" y2="42" stroke="#1d4ed8" stroke-width="2.3"/>
  <text x="290" y="50" font-weight="bold" font-size="16" fill="#1d4ed8">S</text>

  <!-- Demand D: passes through (10,10)->(92,65), (30,6)->(176,141), (40,4)->(218,179), (50,2)->(260,217) -->
  <line x1="71" y1="46" x2="275" y2="231" stroke="#dc2626" stroke-width="2.3"/>
  <text x="280" y="235" font-weight="bold" font-size="16" fill="#dc2626">D</text>

  <!-- Dashed lines for P=10 -->
  <line x1="50" y1="65" x2="260" y2="65" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="92" y1="65" x2="92" y2="255" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="260" y1="65" x2="260" y2="255" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <!-- Dashed lines for P=6 -->
  <line x1="50" y1="141" x2="176" y2="141" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="176" y1="141" x2="176" y2="255" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <!-- Dashed lines for P=4 -->
  <line x1="50" y1="179" x2="218" y2="179" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="134" y1="179" x2="134" y2="255" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>
  <line x1="218" y1="179" x2="218" y2="255" stroke="#555" stroke-width="1.3" stroke-dasharray="3,3"/>

  <!-- Dots -->
  <circle cx="92" cy="65" r="3.5" fill="#dc2626"/>
  <circle cx="260" cy="65" r="3.5" fill="#1d4ed8"/>
  <circle cx="176" cy="141" r="4" fill="#111"/>
  <circle cx="134" cy="179" r="3.5" fill="#1d4ed8"/>
  <circle cx="218" cy="179" r="3.5" fill="#dc2626"/>

  <!-- Y ticks -->
  <text x="18" y="70" font-weight="bold" font-size="14" fill="#111">10</text>
  <text x="26" y="108" font-weight="bold" font-size="14" fill="#111">8</text>
  <text x="26" y="146" font-weight="bold" font-size="14" fill="#111">6</text>
  <text x="26" y="184" font-weight="bold" font-size="14" fill="#111">4</text>
  <text x="26" y="222" font-weight="bold" font-size="14" fill="#111">2</text>

  <!-- X ticks -->
  <text x="83" y="275" font-weight="bold" font-size="14" fill="#111">10</text>
  <text x="125" y="275" font-weight="bold" font-size="14" fill="#111">20</text>
  <text x="167" y="275" font-weight="bold" font-size="14" fill="#111">30</text>
  <text x="209" y="275" font-weight="bold" font-size="14" fill="#111">40</text>
  <text x="251" y="275" font-weight="bold" font-size="14" fill="#111">50</text>
  <text x="293" y="275" font-weight="bold" font-size="14" fill="#111">60</text>
</svg>
`;

// 4. Consumer Surplus Graph (Mã đề 102 - Câu 7 & Mã đề 105 - Câu 36)
// Regions: f (above P2), e (rect between P1,P2 and 0..Q2), d (triangle between P1,P2 and Q2..Q1)
// c (rect below P1, 0..Q2), b (rect below P1, Q2..Q1), a (triangle below P1, right of Q1)
const SVG_CS = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 290" width="320" height="290" style="background:#ffffff;border-radius:10px;font-family:Arial,sans-serif">
  <defs>
    <marker id="arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#111"/>
    </marker>
  </defs>
  <!-- Origin (50, 245). Demand line from (50, 45) to (250, 245) => y - 45 = x - 50 => y = x - 5
       At Q2 => x = 120, y = 115 (P2 = 115)
       At Q1 => x = 180, y = 175 (P1 = 175) -->
  <!-- Light shading for visual clarity -->
  <polygon points="50,45 50,115 120,115" fill="#dbeafe" opacity="0.6"/>
  <polygon points="50,115 120,115 180,175 50,175" fill="#fef3c7" opacity="0.65"/>

  <line x1="50" y1="245" x2="50" y2="16" stroke="#111" stroke-width="2" marker-end="url(#arr4)"/>
  <line x1="50" y1="245" x2="295" y2="245" stroke="#111" stroke-width="2" marker-end="url(#arr4)"/>
  <text x="26" y="24" font-weight="bold" font-size="16" fill="#111">P</text>
  <text x="285" y="272" font-weight="bold" font-size="16" fill="#111">Q</text>

  <!-- Demand curve -->
  <line x1="50" y1="45" x2="250" y2="245" stroke="#111" stroke-width="2.2"/>

  <!-- Dashed lines -->
  <line x1="50" y1="115" x2="120" y2="115" stroke="#333" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="120" y1="115" x2="120" y2="245" stroke="#333" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="50" y1="175" x2="180" y2="175" stroke="#333" stroke-width="1.5" stroke-dasharray="4,3"/>
  <line x1="180" y1="175" x2="180" y2="245" stroke="#333" stroke-width="1.5" stroke-dasharray="4,3"/>

  <!-- Labels -->
  <text x="20" y="120" font-weight="bold" font-size="15" fill="#111">P₂</text>
  <text x="20" y="180" font-weight="bold" font-size="15" fill="#111">P₁</text>
  <text x="110" y="267" font-weight="bold" font-size="15" fill="#111">Q₂</text>
  <text x="170" y="267" font-weight="bold" font-size="15" fill="#111">Q₁</text>

  <!-- Region letters -->
  <text x="72" y="95" font-weight="bold" font-size="16" fill="#1e40af">f</text>
  <text x="80" y="150" font-weight="bold" font-size="16" fill="#b45309">e</text>
  <text x="138" y="158" font-weight="bold" font-size="16" fill="#b45309">d</text>
  <text x="80" y="215" font-weight="bold" font-size="16" fill="#111">c</text>
  <text x="145" y="215" font-weight="bold" font-size="16" fill="#111">b</text>
  <text x="198" y="225" font-weight="bold" font-size="16" fill="#111">a</text>
</svg>
`;

// 5. Tax / 9-Intersection Market Graph (Mã đề 103 - Câu 6)
// S1 (top-left), S0 (middle), S2 (bottom-right)
// D1 (top-right), D0 (middle), D2 (bottom-left)
// Intersections:
// S0 ∩ D0 = 1, S0 ∩ D2 = 2, S2 ∩ D2 = 3, S1 ∩ D2 = 4, S2 ∩ D0 = 5, S1 ∩ D0 = 6, S2 ∩ D1 = 7, S0 ∩ D1 = 8, S1 ∩ D1 = 9
const SVG_TAX_9PTS = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 310" width="360" height="310" style="background:#ffffff;border-radius:10px;font-family:Arial,sans-serif">
  <defs>
    <marker id="arr5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#111"/>
    </marker>
  </defs>
  <line x1="40" y1="270" x2="40" y2="18" stroke="#111" stroke-width="2" marker-end="url(#arr5)"/>
  <line x1="40" y1="270" x2="342" y2="270" stroke="#111" stroke-width="2" marker-end="url(#arr5)"/>
  <text x="18" y="25" font-weight="bold" font-size="16" fill="#111">P</text>
  <text x="332" y="295" font-weight="bold" font-size="16" fill="#111">Q</text>

  <!-- Let center point 1 = (175, 145). Step vector along S (slope -1): u = (38, -38); along D (slope +1): v = (38, 38)
       9 = 1 + u - v = (175, 69)
       6 = 1 - v     = (137, 107)
       4 = 1 - u - v = (99, 145)
       8 = 1 + u     = (213, 107)
       1 = (175, 145)
       2 = 1 - u     = (137, 183)
       7 = 1 + u + v = (251, 145)
       5 = 1 + v     = (213, 183)
       3 = 1 - u + v = (175, 221)
  -->
  <!-- Supply lines (slope -1):
       S1 through 4(99,145), 6(137,107), 9(175,69): x + y = 244 => from (64,180) to (214,30)
       S0 through 2(137,183), 1(175,145), 8(213,107): x + y = 320 => from (95,225) to (265,55)
       S2 through 3(175,221), 5(213,183), 7(251,145): x + y = 396 => from (141,255) to (306,90)
  -->
  <line x1="64" y1="180" x2="214" y2="30" stroke="#1d4ed8" stroke-width="1.9"/>
  <text x="218" y="34" font-weight="bold" font-size="14" fill="#1d4ed8">S₁</text>

  <line x1="95" y1="225" x2="265" y2="55" stroke="#1d4ed8" stroke-width="2.3"/>
  <text x="269" y="59" font-weight="bold" font-size="14" fill="#1d4ed8">S₀</text>

  <line x1="141" y1="255" x2="306" y2="90" stroke="#1d4ed8" stroke-width="1.9"/>
  <text x="310" y="94" font-weight="bold" font-size="14" fill="#1d4ed8">S₂</text>

  <!-- Demand lines (slope +1):
       D1 through 9(175,69), 8(213,107), 7(251,145): y - x = -106 => from (140,34) to (296,190)
       D0 through 6(137,107), 1(175,145), 5(213,183): y - x = -30 => from (95,65) to (260,230)
       D2 through 4(99,145), 2(137,183), 3(175,221): y - x = 46 => from (64,110) to (212,258)
  -->
  <line x1="140" y1="34" x2="296" y2="190" stroke="#dc2626" stroke-width="1.9"/>
  <text x="300" y="198" font-weight="bold" font-size="14" fill="#dc2626">D₁</text>

  <line x1="95" y1="65" x2="260" y2="230" stroke="#dc2626" stroke-width="2.3"/>
  <text x="264" y="236" font-weight="bold" font-size="14" fill="#dc2626">D₀</text>

  <line x1="64" y1="110" x2="212" y2="258" stroke="#dc2626" stroke-width="1.9"/>
  <text x="216" y="263" font-weight="bold" font-size="14" fill="#dc2626">D₂</text>

  <!-- 9 Intersection Points -->
  <circle cx="175" cy="145" r="4.2" fill="#111"/>
  <text x="171" y="133" font-weight="bold" font-size="14" fill="#111">1</text>

  <circle cx="137" cy="183" r="3.5" fill="#111"/>
  <text x="133" y="172" font-weight="bold" font-size="14" fill="#111">2</text>

  <circle cx="175" cy="221" r="3.5" fill="#111"/>
  <text x="171" y="210" font-weight="bold" font-size="14" fill="#111">3</text>

  <circle cx="99" cy="145" r="3.5" fill="#111"/>
  <text x="90" y="136" font-weight="bold" font-size="14" fill="#111">4</text>

  <circle cx="213" cy="183" r="3.5" fill="#111"/>
  <text x="210" y="172" font-weight="bold" font-size="14" fill="#111">5</text>

  <circle cx="137" cy="107" r="4.2" fill="#dc2626"/>
  <text x="133" y="95" font-weight="bold" font-size="14" fill="#111">6</text>

  <circle cx="251" cy="145" r="3.5" fill="#111"/>
  <text x="252" y="136" font-weight="bold" font-size="14" fill="#111">7</text>

  <circle cx="213" cy="107" r="3.5" fill="#111"/>
  <text x="210" y="95" font-weight="bold" font-size="14" fill="#111">8</text>

  <circle cx="175" cy="69" r="3.5" fill="#111"/>
  <text x="171" y="58" font-weight="bold" font-size="14" fill="#111">9</text>
</svg>
`;

window.QUIZ_DIAGRAMS = {
  SHIFT_1: svgToDataUrl(SVG_SHIFT_1),
  SHIFT_2: svgToDataUrl(SVG_SHIFT_2),
  NUMBERS: svgToDataUrl(SVG_NUMBERS),
  CS: svgToDataUrl(SVG_CS),
  TAX_9PTS: svgToDataUrl(SVG_TAX_9PTS)
};
