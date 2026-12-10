const FALLBACK_CSV = `jurisdiction,avg_pct_gop_presidential,avg_pct_gop_senate,pete_ricketts,mike_marvin,dan_osborn,chuck_conboy,robin_richards,total_votes,percent_ricketts,gop_shift_senate
Blaine,87.0035867075753,81.21322392519131,192,5,30,6,3,236,81.35593220338984,0.14270827819852627
Keya Paha,90.06214153550461,86.62227324130133,369,2,43,7,6,427,86.41686182669788,-0.20541141460344647
McPherson,91.54024182785834,88.55342869946436,202,1,17,2,8,230,87.82608695652175,-0.7273417429426132
Banner,88.70486608693386,85.0015113568207,263,1,39,7,4,314,83.7579617834395,-1.2435495733812019
Hayes,93.17984386108337,90.01406691377039,339,4,27,5,7,382,88.7434554973822,-1.270611416388192
Holt,85.75297487142174,79.34605925220882,3248,72,696,74,116,4206,77.22301474084641,-2.1230445113624086
Grant,93.26750179481061,90.95832205166293,253,2,12,9,9,285,88.7719298245614,-2.1863922271015355
Howard,78.68758846719146,75.36863467512293,2004,49,603,34,49,2739,73.16538882803944,-2.203245847083494
Cherry,86.14015569994042,80.85555868542049,1923,56,344,53,70,2446,78.6181520850368,-2.237406600383693
Logan,90.42620061552668,87.89210187367475,280,2,29,3,13,327,85.62691131498471,-2.265190558690037
Antelope,85.72536086296842,82.16901332294663,2175,49,422,42,52,2740,79.37956204379562,-2.7894512791510095
Franklin,82.61607455790529,80.59773135588291,948,26,191,25,32,1222,77.57774140752865,-3.019989948354265
Arthur,91.29719287800002,86.72865877778908,189,2,23,1,11,226,83.6283185840708,-3.1003401937182815
Garfield,86.09760789388478,84.41469663601606,666,8,124,12,14,824,80.8252427184466,-3.5894539175694575
Sherman,76.76867982272465,72.86784555701024,908,15,336,19,33,1311,69.26010678871091,-3.6077387682993276
Boyd,86.5517369038677,83.86969932715142,711,10,132,15,19,887,80.15783540022548,-3.7118639269259432
Deuel,83.19583953939868,80.74299785801742,600,15,134,10,20,779,77.02182284980744,-3.7211750082099826
Hooker,85.5388765380926,82.29920870938224,264,7,57,2,6,336,78.57142857142857,-3.7277801379536726
Frontier,84.8077133499567,82.06160751849332,878,16,190,20,17,1121,78.3229259589652,-3.7386815595281178
Webster,80.16962658693053,77.64538649414861,994,29,271,23,31,1348,73.73887240356083,-3.906514090587777
Harlan,82.86665979575942,80.03500563461593,1069,19,264,26,28,1406,76.03129445234708,-4.0037111822688445
Pierce,85.94543076563419,83.62006352414627,2466,56,461,40,76,3099,79.57405614714425,-4.046007377002027
Rock,87.89094252692621,86.34951692984801,587,12,96,9,11,715,82.0979020979021,-4.251614831945915
Custer,84.362528942975,82.16592389998966,3017,65,662,56,78,3878,77.79783393501805,-4.368089964971617
Thomas,88.12394102095016,84.00781034429897,254,7,48,5,5,319,79.62382445141067,-4.383985892888305
Dixon,75.67414370738959,74.62307569522781,1580,56,484,49,98,2267,69.69563299514778,-4.927442700080036
Loup,82.70139387558795,82.19261142482266,261,3,67,4,4,339,76.99115044247787,-5.201460982344784
Polk,79.68630580262294,78.1042861214029,1552,38,453,26,61,2130,72.86384976525821,-5.240436356144684
Wheeler,85.13186732078876,82.75025988166479,303,4,62,11,11,391,77.49360613810742,-5.256653743557365
Clay,79.8179806288806,76.82231427005509,2046,69,597,64,83,2859,71.56348373557188,-5.258830534483209
Greeley,80.57226614255558,78.0476809465492,735,12,222,14,27,1010,72.77227722772277,-5.275403718826439
Boone,81.1938092955145,78.94162512958603,1812,34,501,46,70,2463,73.5688185140073,-5.372806615578725
Sioux,86.43822240726422,84.40221006332077,395,4,76,12,13,500,79,-5.402210063320766
Knox,79.09540754547417,77.77143228183289,2684,86,696,99,146,3711,72.32551872810564,-5.445913553727252
Nuckolls,80.00258135581859,78.49143629981982,1251,32,359,26,48,1716,72.9020979020979,-5.589338397721917
Brown,86.8892521791822,83.78983019777243,996,26,189,25,39,1275,78.11764705882352,-5.67218313894891
Phelps,82.72220164388892,80.49341068179857,2849,93,718,67,85,3812,74.73767051416579,-5.75574016763278
Thayer,77.67623379811043,76.83077258192114,1591,47,521,30,50,2239,71.05850826261724,-5.7722643193039005
Valley,81.06074612667098,78.93388795042114,1317,28,389,23,45,1802,73.08546059933407,-5.848427351087068
Nance,78.5048387414685,75.2028931100837,930,30,330,16,35,1341,69.35123042505593,-5.851662685027776
Furnas,83.22625560953854,80.81000595017096,1491,46,374,28,51,1990,74.92462311557789,-5.885382834593074
Red Willow,82.85458971588697,79.82448255934919,3147,80,850,65,115,4257,73.92529950669486,-5.899183052654337
Butler,78.26450379330684,76.1133329354611,2515,71,859,59,81,3585,70.1534170153417,-5.9599159201194
Gosper,79.68022807080202,81.03668539073662,674,13,183,17,12,899,74.972191323693,-6.064494067043626
Seward,70.51702582139994,70.09842790475768,4821,123,2346,99,140,7529,64.03240802231373,-6.066019882443953
Morrill,82.51781854289318,78.63997318768907,1467,72,355,62,68,2024,72.48023715415019,-6.159736033538877
Hamilton,77.41838879704208,76.65440480845686,3062,55,1035,87,108,4347,70.43938348286174,-6.215021325595117
Cedar,82.33322454255038,81.47557616696425,2943,104,617,98,149,3911,75.2492968550243,-6.2262793119399475
Kearney,77.68003546035492,76.97933372392477,2050,40,698,41,76,2905,70.56798623063683,-6.411347493287934
Lincoln,76.07944362645583,73.27538881897274,8490,321,3371,183,347,12712,66.78728760226558,-6.4881012167071646
Sheridan,84.78451917284818,80.88874230609576,1490,49,346,44,76,2005,74.3142144638404,-6.574527842255364
Hitchcock,86.03211357488243,82.14646748751551,809,40,175,17,30,1071,75.53688141923436,-6.609586068281146
Cheyenne,79.5801783961006,77.17635105664961,2393,72,738,73,116,3392,70.54834905660378,-6.628002000045825
Stanton,80.48008751668449,78.92029767369868,1919,66,526,70,75,2656,72.25150602409639,-6.668791649602298
Dundy,87.81293257591697,85.01711949650401,535,9,102,11,26,683,78.33089311859443,-6.686226377909577
Fillmore,74.63834862114523,73.56360062333489,1590,36,646,29,77,2378,66.86291000841042,-6.7006906149244685
Cuming,78.20603335414641,79.86293510992331,2421,47,726,44,74,3312,73.09782608695652,-6.765109022966797
Keith,80.82324572089941,78.61317561175461,2421,86,707,56,101,3371,71.8184514980718,-6.794724113682818
Thurston,50.84794341052085,53.20176725743704,715,65,681,18,68,1547,46.21848739495798,-6.983279862479058
Adams,69.15760244654226,67.43380285865884,6670,206,3750,144,264,11034,60.44951966648541,-6.984283192173429
Chase,87.35031277523431,85.68962108694461,1209,19,246,33,30,1537,78.65972674040339,-7.0298943465412265
Garden,83.41200627537837,81.72231127766098,667,27,145,29,25,893,74.69204927211646,-7.030262005544515
Richardson,73.9558914549652,71.48473490220718,1932,103,823,41,99,2998,64.44296197464978,-7.041772927557403
Merrick,79.46186071921574,78.53204235683211,2514,72,777,79,79,3521,71.40017040613462,-7.131871950697487
Gage,66.35396475316766,64.64965408566646,4931,216,3053,133,260,8593,57.383917141859655,-7.2657369438068
Madison,75.56783994638543,74.9522775740234,8209,256,3217,152,297,12131,67.66960679251504,-7.282670781508358
Pawnee,75.5618364942257,72.30668794894368,744,24,326,18,36,1148,64.80836236933798,-7.498325579605691
York,74.24775613759037,73.95289173874475,3582,78,1527,92,116,5395,66.39481000926783,-7.558081729476925
Buffalo,70.19909572435282,69.67305003830765,11943,286,6390,251,382,19252,62.03511323498857,-7.637936803319079
Kimball,81.75800241750088,79.90536093039145,930,30,266,20,42,1288,72.20496894409938,-7.700391986292075
Jefferson,70.20917678373345,69.72796111738013,1710,53,895,32,74,2764,61.86685962373372,-7.861101493646416
Saunders,71.04674837364549,70.4967461324732,6754,229,3385,154,269,10791,62.589194699286445,-7.907551433186761
Platte,77.27194285657927,77.06640872401304,8330,207,3133,137,261,12068,69.02552204176334,-8.040886682249706
Saline,62.384310769612306,60.10856772879158,2354,87,1914,41,130,4526,52.010605391073796,-8.097962337717782
Hall,66.49876440763612,65.46808372229785,10374,300,6769,216,456,18115,57.267457907811206,-8.200625814486642
Lancaster,45.516337254010644,46.49866517500449,46604,2084,70299,1030,2374,122391,38.0779632489317,-8.420701926072788
Burt,69.11433548644476,69.8165980510481,1836,71,948,48,90,2993,61.343133979285,-8.473464071763104
Washington,69.20739173606223,70.4734718523674,5970,185,3187,126,211,9679,61.67992561215001,-8.793546240217388
Cass,66.29624189995137,66.30297852266573,6770,349,4218,174,332,11843,57.16456978806046,-9.138408734605264
Scotts Bluff,71.33904245828899,69.8403421153397,7066,307,3747,168,385,11673,60.53285359376338,-9.307488521576317
Otoe,67.15811180007067,67.43446964182031,3763,148,2335,89,141,6476,58.106856084002466,-9.327613557817848
Johnson,67.33568863781115,66.7416852495521,1040,43,638,25,74,1820,57.14285714285714,-9.598828106694967
Nemaha,69.57495157350475,70.13556568972244,1667,88,854,44,106,2759,60.42044218919899,-9.715123500523454
Dakota,59.75754737924473,59.66702273694597,2482,210,1838,88,353,4971,49.929591631462486,-9.73743110548348
Perkins,84.87303004734055,83.40877908416489,856,20,215,30,41,1162,73.66609294320138,-9.742686140963514
Wayne,72.35941882469295,72.86889163622675,2087,69,992,48,125,3321,62.84251731406203,-10.02637432216472
Dawes,71.26417626371666,70.49510990698063,1867,61,943,95,129,3095,60.323101777059776,-10.172008129920854
Dawson,71.44965543842315,71.29575955917848,4211,120,2295,99,179,6904,60.9936268829664,-10.302132676212075
Douglas,43.995867715950524,47.09750137424798,77328,5345,121080,1951,5787,211491,36.56325801097919,-10.534243363268793
Box Butte,75.97826280445618,73.62008141347947,2248,96,1052,66,129,3591,62.60094681147312,-11.019134602006346
Colfax,71.067326384466,71.51599646022534,1743,50,961,27,108,2889,60.33229491173417,-11.183701548491172
Dodge,64.73500104463214,65.49275842205567,7013,366,5004,179,374,12936,54.213048855905996,-11.279709566149677
Sarpy,54.971061180200216,57.851310645323586,35657,1682,39153,937,1983,79412,44.90127436659447,-12.950036278729115`;

const state = {
  rows: [],
  filteredRows: [],
  selectedCounty: "Douglas",
  searchQuery: "",
  activeFilter: "all",
  sortKey: "gop_shift_senate",
  sortDir: "asc",
  highlightedSuggestion: -1,
};

const els = {
  searchInput: document.getElementById("county-search"),
  clearSearch: document.getElementById("clear-search"),
  suggestions: document.getElementById("county-suggestions"),
  tableBody: document.getElementById("table-body"),
  tableStatus: document.getElementById("table-status"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  downloadCsv: document.getElementById("download-csv"),
  filterPills: Array.from(document.querySelectorAll(".filter-pill")),
  quickChips: Array.from(document.querySelectorAll(".chip-btn")),
  sortButtons: Array.from(document.querySelectorAll(".sort-btn")),
};

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines[0].split(",");
  const parsed = lines.slice(1).map((line) => {
    const vals = line.split(",");
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = i === 0 ? vals[i] : Number(vals[i]);
    });
    obj.osborn_pct = (obj.dan_osborn / obj.total_votes) * 100;
    obj.gap_presidential = obj.percent_ricketts - obj.avg_pct_gop_presidential;
    obj.other_votes = obj.mike_marvin + obj.chuck_conboy + obj.robin_richards;
    return obj;
  });

  const ranked = [...parsed].sort((a, b) => b.percent_ricketts - a.percent_ricketts);
  ranked.forEach((row, idx) => {
    row.ricketts_rank = idx + 1;
  });

  return parsed;
}

function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}

function fmtPct(n, digits = 1) {
  return `${n.toFixed(digits)}%`;
}

function fmtGap(n, digits = 2) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(digits)} pts`;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

function renderKpis() {
  const rows = state.rows;
  const totalVotes = rows.reduce((acc, r) => acc + r.total_votes, 0);
  const totalRicketts = rows.reduce((acc, r) => acc + r.pete_ricketts, 0);
  const totalOsborn = rows.reduce((acc, r) => acc + r.dan_osborn, 0);

  const rickettsPct = (totalRicketts / totalVotes) * 100;
  const osbornPct = (totalOsborn / totalVotes) * 100;
  const medSenateGap = median(rows.map((r) => r.gop_shift_senate));
  const medPresGap = median(rows.map((r) => r.gap_presidential));
  const outperformedCount = rows.filter((r) => r.gop_shift_senate > 0).length;
  const minPresGap = Math.min(...rows.map((r) => r.gap_presidential));
  const maxPresGap = Math.max(...rows.map((r) => r.gap_presidential));

  document.getElementById("kpi-ricketts-pct").textContent = fmtPct(rickettsPct, 1);
  document.getElementById("kpi-ricketts-votes").textContent =
    `${fmtInt(totalRicketts)} of ${fmtInt(totalVotes)} votes`;

  document.getElementById("kpi-osborn-pct").textContent = fmtPct(osbornPct, 1);
  document.getElementById("kpi-osborn-votes").textContent =
    `${fmtInt(totalOsborn)} votes statewide`;

  document.getElementById("kpi-senate-gap").textContent = fmtGap(medSenateGap, 2);
  document.getElementById("kpi-senate-count").textContent =
    `${outperformedCount} of ${rows.length} counties beat Senate avg`;

  document.getElementById("kpi-pres-gap").textContent = fmtGap(medPresGap, 2);
  document.getElementById("kpi-pres-range").textContent =
    `Range: ${minPresGap.toFixed(1)} to ${maxPresGap.toFixed(1)} pts`;
}

function renderSpotlight(countyName) {
  const row = state.rows.find((r) => r.jurisdiction === countyName) || state.rows[0];
  if (!row) return;
  state.selectedCounty = row.jurisdiction;

  document.getElementById("spotlight-title").textContent = `${row.jurisdiction} County`;
  document.getElementById("spotlight-kicker").textContent =
    row.dan_osborn > row.pete_ricketts
      ? "County Spotlight · Dan Osborn Plurality"
      : "County Spotlight · Pete Ricketts Won";
  document.getElementById("spotlight-total-votes").textContent = fmtInt(row.total_votes);
  document.getElementById("spotlight-rank").textContent = `#${row.ricketts_rank} of ${state.rows.length}`;

  const senateGapEl = document.getElementById("spot-gap-senate");
  senateGapEl.textContent = fmtGap(row.gop_shift_senate, 2);
  senateGapEl.className = `gap-stat-value ${row.gop_shift_senate >= 0 ? "is-pos" : "is-neg"}`;
  document.getElementById("spot-avg-senate").textContent =
    `Prior Senate GOP avg: ${fmtPct(row.avg_pct_gop_senate, 1)}`;

  const presGapEl = document.getElementById("spot-gap-pres");
  presGapEl.textContent = fmtGap(row.gap_presidential, 2);
  presGapEl.className = `gap-stat-value ${row.gap_presidential >= 0 ? "is-pos" : "is-neg"}`;
  document.getElementById("spot-avg-pres").textContent =
    `Trump baseline avg: ${fmtPct(row.avg_pct_gop_presidential, 1)}`;

  const benchmarks = [
    { label: "Pete Ricketts (2024 Senate)", pct: row.percent_ricketts, cls: "is-ricketts" },
    { label: "Prior GOP Senate Avg", pct: row.avg_pct_gop_senate, cls: "is-senate" },
    { label: "Trump / GOP Presidential Avg", pct: row.avg_pct_gop_presidential, cls: "is-pres" },
  ];

  document.getElementById("benchmark-bars").innerHTML = benchmarks
    .map(
      (b) => `
      <div class="bench-row">
        <div class="bench-row-head">
          <span>${b.label}</span>
          <span>${fmtPct(b.pct, 1)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${b.cls}" style="width: ${Math.min(100, Math.max(0, b.pct)).toFixed(2)}%"></div>
        </div>
      </div>`
    )
    .join("");

  const candidates = [
    { name: "Pete Ricketts", party: "R", votes: row.pete_ricketts, cls: "is-ricketts" },
    { name: "Dan Osborn", party: "I", votes: row.dan_osborn, cls: "is-osborn" },
    { name: "Robin Richards", party: "Other", votes: row.robin_richards, cls: "is-other" },
    { name: "Mike Marvin", party: "Other", votes: row.mike_marvin, cls: "is-other" },
    { name: "Chuck Conboy", party: "Other", votes: row.chuck_conboy, cls: "is-other" },
  ].sort((a, b) => b.votes - a.votes);

  document.getElementById("candidate-list").innerHTML = candidates
    .map((c) => {
      const pct = (c.votes / row.total_votes) * 100;
      return `
        <div class="candidate-row">
          <div class="candidate-head">
            <span>
              <span class="candidate-name">${c.name}</span>
              <span class="candidate-party">${c.party}</span>
            </span>
            <span class="candidate-nums">
              ${fmtInt(c.votes)} votes <strong>${fmtPct(pct, 1)}</strong>
            </span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${c.cls}" style="width: ${pct.toFixed(2)}%"></div>
          </div>
        </div>`;
    })
    .join("");

  els.quickChips.forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.county === row.jurisdiction);
  });
}

function getFilteredAndSortedRows() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.rows.filter((r) => {
    if (q && !r.jurisdiction.toLowerCase().includes(q)) return false;
    if (state.activeFilter === "big-drop") return r.gop_shift_senate <= -10;
    if (state.activeFilter === "osborn-lead") return r.dan_osborn > r.pete_ricketts;
    if (state.activeFilter === "outperformed") return r.gop_shift_senate > 0;
    return true;
  });

  const dir = state.sortDir === "asc" ? 1 : -1;
  const key = state.sortKey;

  filtered.sort((a, b) => {
    if (key === "jurisdiction") {
      return a.jurisdiction.localeCompare(b.jurisdiction) * dir;
    }
    return (a[key] - b[key]) * dir;
  });

  return filtered;
}

function renderTable() {
  state.filteredRows = getFilteredAndSortedRows();
  const rows = state.filteredRows;

  els.tableStatus.textContent = `Showing ${rows.length} of ${state.rows.length} counties`;
  els.emptyState.hidden = rows.length > 0;

  if (rows.length === 0) {
    els.tableBody.innerHTML = "";
    return;
  }

  els.tableBody.innerHTML = rows
    .map((r) => {
      const selectedClass = r.jurisdiction === state.selectedCounty ? "is-selected" : "";
      const senCls = r.gop_shift_senate >= 0 ? "is-pos" : "is-neg";
      const presCls = r.gap_presidential >= 0 ? "is-pos" : "is-neg";
      return `
        <tr class="${selectedClass}" data-county="${r.jurisdiction}" tabindex="0">
          <td class="county-cell">${r.jurisdiction}</td>
          <td class="num">${fmtInt(r.total_votes)}</td>
          <td class="num">${fmtPct(r.percent_ricketts, 1)}</td>
          <td class="num">${fmtInt(r.pete_ricketts)}</td>
          <td class="num">${fmtPct(r.osborn_pct, 1)}</td>
          <td class="num">${fmtInt(r.dan_osborn)}</td>
          <td class="num">${fmtPct(r.avg_pct_gop_senate, 1)}</td>
          <td class="num"><span class="delta-badge ${senCls}">${fmtGap(r.gop_shift_senate, 2)}</span></td>
          <td class="num">${fmtPct(r.avg_pct_gop_presidential, 1)}</td>
          <td class="num"><span class="delta-badge ${presCls}">${fmtGap(r.gap_presidential, 2)}</span></td>
          <td class="num">${fmtInt(r.other_votes)}</td>
        </tr>`;
    })
    .join("");
}

function updateSortIndicators() {
  els.sortButtons.forEach((btn) => {
    const ind = btn.querySelector(".sort-ind");
    btn.classList.remove("is-sorted-asc", "is-sorted-desc");
    ind.textContent = "";
    if (btn.dataset.sort === state.sortKey) {
      btn.classList.add(state.sortDir === "asc" ? "is-sorted-asc" : "is-sorted-desc");
      ind.textContent = state.sortDir === "asc" ? "▲" : "▼";
    }
  });
}

function renderSuggestions() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) {
    els.suggestions.hidden = true;
    els.searchInput.setAttribute("aria-expanded", "false");
    state.highlightedSuggestion = -1;
    return;
  }

  const matches = state.rows
    .filter((r) => r.jurisdiction.toLowerCase().includes(q))
    .sort((a, b) => {
      const aStarts = a.jurisdiction.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.jurisdiction.toLowerCase().startsWith(q) ? 0 : 1;
      return aStarts - bStarts || a.jurisdiction.localeCompare(b.jurisdiction);
    })
    .slice(0, 8);

  if (matches.length === 0) {
    els.suggestions.hidden = true;
    els.searchInput.setAttribute("aria-expanded", "false");
    return;
  }

  els.suggestions.innerHTML = matches
    .map(
      (r, idx) => `
      <li
        class="suggestion-item ${idx === state.highlightedSuggestion ? "is-highlighted" : ""}"
        role="option"
        data-county="${r.jurisdiction}"
      >
        <strong>${r.jurisdiction} County</strong>
        <span class="suggestion-meta">Ricketts ${fmtPct(r.percent_ricketts, 1)} · Senate gap ${fmtGap(r.gop_shift_senate, 2)}</span>
      </li>`
    )
    .join("");

  els.suggestions.hidden = false;
  els.searchInput.setAttribute("aria-expanded", "true");
}

function selectCounty(countyName, fillSearch = false) {
  renderSpotlight(countyName);
  if (fillSearch) {
    state.searchQuery = countyName;
    els.searchInput.value = countyName;
    els.clearSearch.hidden = false;
  }
  els.suggestions.hidden = true;
  els.searchInput.setAttribute("aria-expanded", "false");
  renderTable();
}

function downloadFilteredCsv() {
  const headers = [
    "jurisdiction",
    "total_votes",
    "pete_ricketts",
    "percent_ricketts",
    "dan_osborn",
    "osborn_pct",
    "avg_pct_gop_senate",
    "gop_shift_senate",
    "avg_pct_gop_presidential",
    "gap_presidential",
    "mike_marvin",
    "chuck_conboy",
    "robin_richards",
  ];
  const lines = [headers.join(",")];
  state.filteredRows.forEach((r) => {
    lines.push(headers.map((h) => r[h]).join(","));
  });

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nebraska-senate-results-filtered.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  els.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    els.clearSearch.hidden = !state.searchQuery;
    state.highlightedSuggestion = -1;
    renderSuggestions();
    renderTable();

    const exact = state.rows.find(
      (r) => r.jurisdiction.toLowerCase() === state.searchQuery.trim().toLowerCase()
    );
    if (exact) {
      renderSpotlight(exact.jurisdiction);
    }
  });

  els.searchInput.addEventListener("keydown", (e) => {
    const items = Array.from(els.suggestions.querySelectorAll(".suggestion-item"));
    if (!items.length || els.suggestions.hidden) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.highlightedSuggestion = (state.highlightedSuggestion + 1) % items.length;
      renderSuggestions();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.highlightedSuggestion =
        (state.highlightedSuggestion - 1 + items.length) % items.length;
      renderSuggestions();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = items[Math.max(0, state.highlightedSuggestion)];
      if (target) {
        selectCounty(target.dataset.county, true);
      }
    } else if (e.key === "Escape") {
      els.suggestions.hidden = true;
      els.searchInput.setAttribute("aria-expanded", "false");
    }
  });

  els.suggestions.addEventListener("click", (e) => {
    const item = e.target.closest(".suggestion-item");
    if (item) {
      selectCounty(item.dataset.county, true);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".combobox-wrap")) {
      els.suggestions.hidden = true;
      els.searchInput.setAttribute("aria-expanded", "false");
    }
  });

  els.clearSearch.addEventListener("click", () => {
    state.searchQuery = "";
    els.searchInput.value = "";
    els.clearSearch.hidden = true;
    els.suggestions.hidden = true;
    renderTable();
    els.searchInput.focus();
  });

  els.quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.clearSearch.hidden = true;
      selectCounty(chip.dataset.county, false);
    });
  });

  els.filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeFilter = pill.dataset.filter;
      els.filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      renderTable();
    });
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.searchQuery = "";
    state.activeFilter = "all";
    els.searchInput.value = "";
    els.clearSearch.hidden = true;
    els.filterPills.forEach((p) =>
      p.classList.toggle("is-active", p.dataset.filter === "all")
    );
    renderTable();
  });

  els.sortButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = key === "jurisdiction" || key === "gop_shift_senate" ? "asc" : "desc";
      }
      updateSortIndicators();
      renderTable();
    });
  });

  els.tableBody.addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-county]");
    if (tr) {
      selectCounty(tr.dataset.county, false);
    }
  });

  els.tableBody.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const tr = e.target.closest("tr[data-county]");
      if (tr) {
        e.preventDefault();
        selectCounty(tr.dataset.county, false);
      }
    }
  });

  els.downloadCsv.addEventListener("click", downloadFilteredCsv);
}

async function init() {
  let csvText = FALLBACK_CSV;
  try {
    const res = await fetch("data.csv");
    if (res.ok) {
      csvText = await res.text();
    }
  } catch {
    // Use embedded fallback when opened via file://
  }

  state.rows = parseCsv(csvText);
  renderKpis();
  renderSpotlight("Douglas");
  updateSortIndicators();
  renderTable();
  bindEvents();
}

init();
