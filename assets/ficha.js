const C = window.PERSONAGEM;
if (!C) { document.body.innerHTML = "<p style='padding:24px;font-family:sans-serif'>Não encontrei o arquivo personagem.js nesta pasta.</p>"; throw new Error("sem personagem") }
document.title = "Ficha · " + C.nome;
const IMG = C.imagens, HIST = C.historia,
    AT = C.atributos.map(a => [a.sigla, a.nome, a.valor, a.mod, a.sg, a.sgProf ? 1 : 0, a.desc, a.pericias.map(p => [p.nome, p.bonus, p.desc])]),
    SP = C.magias.lista.map(s => [s.nome, s.circulo, s.dominio ? 1 : 0, s.meta, s.texto]).sort((x, y) => x[1] - y[1]),
    TAL = C.talentos, CL = C.habilidadesClasse, RC = C.tracosRaciais, CT = C.usos.map(u => [u.id, u.nome, u.max]), EQ = C.equipamentos;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let tt; function toast(h) { const e = $("#t"); e.innerHTML = h; e.className = "s"; clearTimeout(tt); tt = setTimeout(() => e.className = "", Math.max(2800, h.length * 50)) }
function roll(l, m) { const d = 1 + Math.floor(Math.random() * 20), r = d + m; toast(`${esc(l)}<br>🎲 ${d} ${sg(m)} = <span style="font-size:1.4em">${r}</span>${d == 20 ? " ⭐ CRÍTICO" : d == 1 ? " 💀 FALHA CRÍTICA" : ""}`) }
function die(n) { const r = 1 + Math.floor(Math.random() * n); toast(`d${n}: <span style="font-size:1.6em">${r}</span>`) }
const K = "ficha-dnd-" + C.id + "-v1", MX = C.pv.max, $ = s => document.querySelector(s);
let S = { pv: MX, tp: 0, df: 0, cr: 0, go: 0, sl: C.magias.espacos.map(n => Array(n).fill(0)), us: Object.fromEntries(C.usos.map(u => [u.id, 0])), basePo: C.dinheiro, po: C.dinheiro, cid: C.cidade || "", n1: "", n2: "", th: "", ms: [], mp: [] }, TAB = "ficha", F = "todas", HT = "tal", MSG = null, VM = null; const OP = { ts: 1, vm: 1 }, op = id => OP[id] ? " open" : "", isDark = () => { const x = document.documentElement.dataset.theme; return x ? x == "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) };
// try { Object.assign(S, JSON.parse(localStorage.getItem(K) || "{}")) } catch (e) { } ANTIGO, o novo está embaixo
try {const saved = JSON.parse(localStorage.getItem(K) || "{}"); Object.assign(S, saved); S.sl = C.magias.espacos.map((n, i) =>Array.from({ length: n }, (_, j) => (S.sl[i] && S.sl[i][j]) ? 1 : 0)); if (saved.basePo !== C.dinheiro) { S.po = C.dinheiro; S.basePo = C.dinheiro;}} catch (e) { }
const sv = () => { try { localStorage.setItem(K, JSON.stringify(S)); return 1 } catch (e) { return 0 } };
const sg = n => n >= 0 ? "+" + n : "−" + (-n);
if (S.th) document.documentElement.dataset.theme = S.th;
const TABS = [["ficha", "Ficha"], ["atributos", "Atributos"], ["habilidades", "Habilid."], ["magias", "Magias"], ["equip", "Equipam."], ["diario", "Diário"]]; const FULL = { ficha: "Ficha", atributos: "Atributos", habilidades: "Habilidades", magias: "Magias", equip: "Equipamentos", diario: "Diário" };
const IC = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = {
    ficha: IC('<path d="M7 4h10a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6"/><path d="M5 6a2 2 0 0 1 2-2 2 2 0 0 1 0 4H5"/><path d="M9.5 11h6M9.5 14h6M9.5 17h3.5"/>'),
    atributos: IC('<path d="M12 2.5 20 7v10l-8 4.5L4 17V7z"/><path d="M12 7.5 4 7M12 7.5 20 7M12 7.5v-5M7.5 15.5 4 7M7.5 15.5 4 17M7.5 15.5 12 21.5M16.5 15.5 20 7M16.5 15.5 20 17M16.5 15.5 12 21.5M7.5 15.5h9L12 7.5z"/>'),
    habilidades: IC('<path d="M20 4 8 16M6 14l4 4M8 16l-3.5 3.5M3.5 20.5 5 19M20 4h-4M20 4v4"/><path d="M4 4l12 12M14 18l4-4M16 16l3.5 3.5M4 4h4M4 4v4"/>'),
    magias: IC('<path d="M12 9c-2-1.5-5-2-8-1.5v12c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-12C17 7 14 7.5 12 9zM12 9v12"/><path d="M12 1.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z"/>'),
    equip: IC('<path d="M9 3h6l-1 3h-4z"/><path d="M10 6C6 8 4 12 4 16a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5c0-4-2-8-6-10"/><path d="M9.5 8h5"/><circle cx="12" cy="14.5" r="1.7"/>'),
    diario: IC('<path d="M20 4C13 4.5 8 9 7 15l-1.5 4.5L10 18c6-1 10.5-6 10-14z"/><path d="M7.5 17.5 16 9M5 21h6"/>')
};
const ORN = `<svg viewBox="0 0 260 50" aria-hidden="true"><defs><linearGradient id="gg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="0"><stop offset="0" stop-color="#f3d27a"/><stop offset="1" stop-color="#9b5307"/></linearGradient></defs><path d="M130 48C122 32 110 24 92 22 108 19 120 12 130 2 140 12 152 19 168 22 150 24 138 32 130 48z" fill="url(#gg)"/><path d="M8 24H84M176 24H252" stroke="url(#gg)" stroke-width="1.5"/><circle cx="8" cy="24" r="3" fill="#c98a2c"/><circle cx="252" cy="24" r="3" fill="#c98a2c"/><path d="M96 24c-6-8-14-8-18-4M164 24c6-8 14-8 18-4" fill="none" stroke="#c98a2c" stroke-width="1.5"/></svg>`;
const dt = (t, p, o) => `<details${o ? " open" : ""}><summary>${t}</summary><p>${p}</p></details>`;
function chg(v, heal) {
    v = Math.abs(Math.floor(v)) || 0; if (!v) return;
    if (heal) S.pv = Math.min(MX, S.pv + v); else { const a = Math.min(S.tp, v); S.tp -= a; S.pv = Math.max(-MX / 2, S.pv - (v - a)) }
    if (S.pv <= -MX * .1 && !S.cr && !S.go) { S.cr = 1; S.df = 0 } sv(); draw()
}
const bar = h => { const p = Math.max(0, S.pv) / MX * 100; return `<div class="bar" ${h ? "" : 'style="height:18px"'}><i style="width:${p}%;background:${S.tp ? "var(--tmp)" : p > 68 ? "var(--ok)" : p > 34 ? "#e0a030" : "var(--bad)"}" class="${S.pv <= MX / 4 ? "crit" : ""}"></i></div>` };
const V = {
    ficha() {
        const pc = S.pv <= MX / 4, pct = Math.round(C.xp.atual / C.xp.proximo * 100), nf = n => n.toLocaleString("pt-BR"); return `<div class="orn">${ORN}</div><h1 class="ttl">Character • ${esc(C.titulo)}</h1>
<div class="c hero"><button class="rb" data-a="th" aria-label="Alternar tema claro ou escuro">${isDark() ? "🌙" : "☀️"}</button><div class="sl2" id="sl2">${IMG.map(s => `<img src="${s}" alt="Retrato de ${esc(C.nome)}">`).join("")}</div><div class="dots">${IMG.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
<h3 style="margin:12px 0 2px">Classe e Raça</h3><div class="race">${esc(C.raca)}, ${esc(C.antecedente.nome)}</div><div class="m">${esc(C.classe)}${C.subclasse ? ", " + esc(C.subclasse) : ""} · Nível ${C.nivel}</div><div class="xp">NÍVEL ${C.nivel} · EXP</div><div class="bar"><i style="width:${pct}%;background:var(--acc)"></i></div><div class="m">${pct}% · ${nf(C.xp.atual)} – ${nf(C.xp.proximo)}</div></div>
<div class="g"><details class="ac" data-id="pe"${op("pe")}><summary><span>Personalidade</span></summary><div class="in">${C.personalidade.map(x => dt(x[0], x[1])).join("")}</div></details>
<details class="ac" data-id="cr"${op("cr")}><summary><span>Raça e Antecedente</span></summary><div class="in"><p style="margin-top:0"><b>Antecedente:</b> ${esc(C.antecedente.nome)}. ${esc(C.antecedente.texto)}<br><b>Atributos:</b> ${esc(C.antecedente.atributos)}<br><b>Idiomas:</b> ${esc(C.idiomas)}</p><h3>Traços raciais</h3>${RC.map(r => dt(r[0], r[1])).join("")}</div></details>
<details class="ac" data-id="hs"${op("hs")}><summary><span>História · ${esc(C.historiaTitulo || C.nome)}</span></summary><div class="in">${HIST.map(p => `<p style="color:var(--ink)">${esc(p)}</p>`).join("")}</div></details>
</div>`},
    atributos() {
        const pc = S.pv <= MX / 4; return `<h2>Atributos e Testes</h2><p class="m" style="margin-top:-6px">Toque em um bloco para abrir. Tocar em uma perícia rola o d20. ♦ = bônus ou proficiência.</p><div class="g"><details class="ac" data-id="ts"${op("ts")}><summary><span>Bônus e Testes</span></summary><div class="in"><div class="t6">${[[C.combate.ca, "C.A · Classe de Armadura"], [sg(C.combate.prof), "Prof · Bônus de Proficiência"], [sg(C.combate.iniciativa), "Iniciativa"], [C.combate.deslocamento, "Deslocamento"], [C.combate.cd, "C.D · Classe de Desafio"], [sg(C.combate.bonusDano), "B.D · Bônus no Dano"]].map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
<div class="row" style="margin-top:12px">${C.combate.ataques.map((a, i) => `<button class="${i < 2 ? "p" : ""}" style="flex:1" data-a="r" data-l="${esc(a.nome)}" data-m="${a.bonus}">${a.icone || "⚔️"} ${esc(a.nome)} D20${sg(a.bonus)}</button>`).join("")}<button style="flex:1" data-a="r" data-l="Iniciativa" data-m="${C.combate.iniciativa}">⚡ Iniciativa</button></div>${C.combate.comoFunciona ? dt("Como funcionam", C.combate.comoFunciona) : ""}</div></details>
${AT.map((a, i) => `<details class="ac" data-id="a${i}"${op("a" + i)}><summary><span class="k">${a[0]}</span><span class="md"><small>MODIFICADOR</small><strong>${sg(a[3])}</strong></span><span class="md"><small>VALOR</small><strong style="color:var(--mut)">${a[2]}</strong></span></summary><div class="in"><p class="m" style="margin:0 0 4px"><b>${a[1]}</b> – ${a[6]}</p><button class="sk" data-a="r" data-l="Salvaguarda ${a[1]}" data-m="${a[4]}"><sg>${a[5] ? "♦ " : ""}Bônus Salvaguarda (BG)</sg><em>${sg(a[4])}</em></button>${a[7].map(k => `<button class="sk" data-a="r" data-l="${k[0]}" data-m="${k[1]}"><span>${k[1] > a[3] ? "♦ " : ""}${k[0]}<br><span class="m">${k[2]}</span></span><em>${sg(k[1])}</em></button>`).join("")}</div></details>`).join("")}<details class="ac" data-id="pv"${op("pv")}><summary><span>Pontos de Vida</span><b class="sv ${pc ? "crit" : ""}" style="${S.pv <= 0 ? "color:var(--bad)" : ""}">❤ ${S.pv}/${MX}</b></summary><div class="in"><div class="m">${esc(C.pv.nota || "")}</div><div class="row" style="justify-content:space-between;align-items:flex-end;margin:6px 0"><div><span class="pvn ${pc ? "crit" : ""}" style="${S.pv <= 0 ? "color:var(--bad)" : ""}">${S.pv}</span><span class="m"> / ${MX}</span></div><div class="m" style="text-align:right">PV atual<br>${pc ? "⚠ Cansaço (≤ 9)" : "1/4 = 9 PV"}</div></div>${bar()}
<div class="row" style="margin-top:12px;flex-wrap:nowrap"><input type="number" id="vl" inputmode="numeric" placeholder="TOTAL" style="flex:1;min-width:0"><button class="p" style="background:var(--bad);border-color:var(--bad)" data-a="d">Dano</button><button class="p" style="background:var(--ok);border-color:var(--ok)" data-a="h">Cura</button></div>
<div class="q">${[-10, -5, -1, 1, 5, 10].map(n => `<button data-a="q" data-v="${n}">${n > 0 ? "+" + n : "−" + (-n)}</button>`).join("")}</div>
<div class="row" style="margin-top:12px;justify-content:space-between"><span><b style="color:var(--tmp)">P.V Temporário:</b> ${S.tp}</span><span class="row"><button data-a="t" data-v="-1">−</button><button data-a="t" data-v="1">+</button><button data-a="t" data-v="5">+5</button></span></div></div></details>
</div>`},
    habilidades() {
        const G = HT == "tal" ? TAL : CL; return `<h2>Habilidades</h2><div class="sg"><button class="${HT == "tal" ? "on" : ""}" data-a="ht" data-v="tal">Talentos</button><button class="${HT == "cl" ? "on" : ""}" data-a="ht" data-v="cl">Habilidades da Classe</button></div>
${HT == "cl" && CT.length ? `<div class="c" style="margin-bottom:12px"><h3>Usos restantes</h3>${CT.map(c => `<div class="row" style="padding:5px 0"><span style="flex:1;font-weight:600">${c[1]}</span>${Array.from({ length: c[2] }, (_, i) => `<button class="pip ${i < S.us[c[0]] ? "u" : ""}" data-a="u" data-k="${c[0]}" data-i="${i}" aria-label="Uso ${i + 1}"></button>`).join("")}</div>`).join("")}<div class="m">Marcado = gasto. Os descansos (no Diário) restauram.</div></div>` : ""}
<div class="g">${G.map(g => `<div class="c"><h3>${g[0]}</h3>${g[1].map(x => dt(x[0], x[1])).join("")}</div>`).join("")}</div>`
    },
    // magias() {
        //         const M = C.magias, f = SP.filter(s => F == "todas" || (F == "d" ? s[2] : +F == s[1])), cs = [...new Set(SP.filter(s => s[1]).map(s => s[1]))];
        //         const row = i => { const N = M.espacos[i], u = S.sl[i].filter(Boolean).length, r = M.pontos ? M.pontos[i] - u * M.custo[i] : N - u; return `<tr><td><b>${esc(M.niveis && M.niveis[i] != null ? M.niveis[i] : (i + 1) + "º")}</b></td><td><span class="chk" style="flex-wrap:wrap;justify-content:center">${S.sl[i].map((x, j) => `<input type="checkbox" ${x ? "checked" : ""} data-a="s" data-i="${i}" data-j="${j}" aria-label="Espaço ${i + 1}º ${j + 1}">`).join("")}</span></td><td><b style="font-size:1.2rem;color:var(--acc)">${M.pontos ? r : r + "/" + N}</b></td></tr>` };
        //         return `<h2>Magias</h2><div class="c" style="margin-bottom:12px"><div class="m" style="margin-bottom:8px">${esc(M.resumo || "")}</div><table><tr><th>${esc(M.nomeCiclos || "Ciclos de Magia")}</th><th>${esc(M.nomeEspacos || "Espaços de Magia")}</th><th>${esc(M.nomeRestantes || (M.pontos ? "Pontos Restantes" : "Restantes"))}</th></tr>${M.espacos.map((_, i) => row(i)).join("")}</table>${M.regra ? dt("Ver Regras Importantes", M.regra) : ""}</div>
        // <div class="fl">${[["todas", "Todas"], ["0", "Truques"], ...(SP.some(s => s[2]) ? [["d", "Sub Classe"]] : []), ...cs.map(c => [String(c), c + "º Ciclo"])].map(x => `<button class="${F == x[0] ? "on" : ""}" data-a="f" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>
        // <div class="g">${f.map(s => `<div class="c" style="padding:4px 14px"><details style="border:0"><summary><span>${s[2] ? "★ " : ""}${s[0]}<br><span class="m" style="font-weight:400">${s[1] ? s[1] + "º ciclo · " : "Truque · "}${s[3]}</span></span></summary><p style="color:var(--ink)">${s[4]}</p></details></div>`).join("")}</div>`
        //     },
        //      ANTIGO, novo abaixo
    magias() {
        const M = C.magias, f = SP.filter(s => F == "todas" || (F == "d" ? s[2] : +F == s[1])), cs = [...new Set(SP.filter(s => s[1]).map(s => s[1]))];
        const row = i => { const N = M.espacos[i], u = S.sl[i].filter(Boolean).length, r = M.pontos ? M.pontos[i] - u * M.custo[i] : N - u; return `<tr><td><b>${esc(M.niveis && M.niveis[i] != null ? M.niveis[i] : (i + 1) + "º")}</b></td><td><span class="chk" style="flex-wrap:wrap;justify-content:center">${S.sl[i].map((x, j) => `<input type="checkbox" ${x ? "checked" : ""} data-a="s" data-i="${i}" data-j="${j}" aria-label="Espaço ${i + 1}º ${j + 1}">`).join("")}</span></td><td><b style="font-size:1.2rem;color:var(--acc)">${M.pontos ? r : r + "/" + N}</b></td></tr>` };
        return `<h2>Magias</h2><div class="c" style="margin-bottom:12px"><div class="m" style="margin-bottom:8px">${esc(M.resumo || "")}</div><table><tr><th>${esc(M.nomeCiclos || "Ciclos de Magia")}</th><th>${esc(M.nomeEspacos || "Espaços de Magia")}</th><th>${esc(M.nomeRestantes || (M.pontos ? "Pontos Restantes" : "Restantes"))}</th></tr>${M.espacos.map((_, i) => row(i)).join("")}</table>${M.regra ? dt(esc(M.nomeRegra || "Ver a regra dos Espaços de Magia"), M.regra) : ""}</div>
<div class="fl">${[["todas", esc(M.filtroTodas || "Todas")], ["0", esc(M.filtroTruques || "Truques")], ...(SP.some(s => s[2]) ? [["d", esc(M.filtroSub || "Sub Classe")]] : []), ...cs.map(c => [String(c), M.filtros && M.filtros[c] ? esc(M.filtros[c]) : c + "º " + esc(M.nomeCiclo || "Ciclo")])].map(x => `<button class="${F == x[0] ? "on" : ""}" data-a="f" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>
<div class="g">${f.map(s => `<div class="c" style="padding:4px 14px"><details style="border:0"><summary><span>${s[2] ? "★ " : ""}${s[0]}<br><span class="m" style="font-weight:400">${s[1] ? (M.filtros && M.filtros[s[1]] ? esc(M.filtros[s[1]]) : s[1] + "º " + esc((M.nomeCiclo || "ciclo").toLowerCase())) + " · " : esc(M.nomeTruque || "Truque") + " · "}${s[3]}</span></span></summary><p style="color:var(--ink)">${s[4]}</p></details></div>`).join("")}</div>`
    },
    equip() {
        return `<h2>Equipamentos</h2><div class="g">${EQ.map(g => `<div class="c"><h3>${g[0]}</h3>${g[1].map(x => `<details open><summary>${x[0]}</summary><p style="color:var(--ink)">${x[1].map(i => "• " + i).join("<br>")}</p></details>`).join("")}</div>`).join("")}
<div class="c"><h3>Dinheiro</h3><div class="row" style="justify-content:space-between"><span class="pvn">${S.po}</span><span class="m">P.O (peças de ouro)</span></div><div class="row" style="margin-top:8px">${[-10, -1, 1, 10].map(n => `<button style="flex:1" data-a="o" data-v="${n}">${n > 0 ? "+" + n : "−" + (-n)}</button>`).join("")}</div></div></div>`
    },
    diario() {
        return `<h2>Diário</h2><div class="g">
<details class="ac" data-id="vm"${op("vm")}><summary><span>Viagens e Missões</span><b class="sv">${S.ms.filter(m => !m.d).length} abertas</b></summary><div class="in"><label class="m">Cidade atual</label><input type="text" data-n="cid" value="${esc(S.cid)}"><h3 style="margin-top:14px">Missões</h3>${S.ms.map((m, i) => `<div class="row" style="flex-wrap:nowrap;padding:4px 0;border-top:1px solid var(--line)"><input type="checkbox" class="ck" ${m.d ? "checked" : ""} data-a="mc" data-i="${i}" aria-label="Concluída"><span style="flex:1;${m.d ? "text-decoration:line-through;color:var(--mut)" : ""}">${esc(m.t)}</span><button data-a="xm" data-i="${i}" aria-label="Remover" style="min-height:40px">×</button></div>`).join("")}<div class="row" style="flex-wrap:nowrap;margin-top:8px"><input type="text" id="ni" placeholder="Nova missão…" style="flex:1;min-width:0"><button class="p" data-a="am">Adicionar</button></div></div></details>
<details class="ac" data-id="mp"${op("mp")}><summary><span>Mapas e Imagens</span><b class="sv">${S.mp.length}</b></summary><div class="in"><div class="mg">${S.mp.map((m, i) => `<div><button data-a="vm" data-i="${i}" style="padding:0;min-height:0;width:100%;overflow:hidden" aria-label="Abrir imagem"><img src="${m.i}" alt="${esc(m.c || "Mapa")}" style="width:100%;height:110px;object-fit:cover;display:block"></button><input type="text" data-cap="${i}" value="${esc(m.c)}" placeholder="Legenda" style="min-height:38px;margin-top:4px"></div>`).join("")}</div><input type="file" accept="image/*" id="mf" hidden><button class="p" data-a="pf" style="margin-top:10px;width:100%">🗺️ Adicionar mapa ou imagem</button><p class="m" style="margin-bottom:0">As imagens ficam salvas só neste aparelho.</p></div></details>
<details class="ac" data-id="pi"${op("pi")}><summary><span>Pontos Importantes</span></summary><div class="in"><textarea data-n="n1" style="min-height:180px" placeholder="No momento até agora, o que encontramos…">${esc(S.n1)}</textarea></div></details>
<details class="ac" data-id="pa"${op("pa")}><summary><span>Palpites e Pistas</span></summary><div class="in"><textarea data-n="n2" style="min-height:180px" placeholder="Anote seu palpite…">${esc(S.n2)}</textarea></div></details>
<details class="ac" data-id="ds"${op("ds")}><summary><span>Descanso e Dados</span></summary><div class="in"><div class="row"><button style="flex:1" data-a="rc">☕ Curto</button><button class="p" style="flex:1" data-a="rl">🌙 Longo</button></div><div class="row" style="margin-top:8px">${[4, 6, 8, 10, 12, 20, 100].map(n => `<button style="flex:1;min-width:46px;min-height:40px" data-a="x" data-v="${n}">d${n}</button>`).join("")}</div></div></details></div>`
    }
};
function addMap(f) { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); S.mp.push({ c: "", i: c.toDataURL("image/jpeg", .72) }); OP.mp = 1; if (!sv()) { S.mp.pop(); toast("Sem espaço para salvar esta imagem. Exclua alguma antes.") } draw() }; im.src = r.result }; r.readAsDataURL(f) }
function draw() {
    $("#hb").style.display = TAB == "ficha" || TAB == "atributos" ? "none" : ""; $("#hb").innerHTML = `<div><b class="n ${S.pv <= MX / 4 ? "crit" : ""}" style="${S.pv <= 0 ? "color:var(--bad)" : ""}">❤ ${S.pv}<span class="m">/${MX}</span></b>${bar(1)}<button data-a="q" data-v="-1">−</button><button data-a="q" data-v="1">+</button></div>`;
    $("#nv").innerHTML = TABS.map(t => `<button class="${t[0] == TAB ? "on" : ""}" data-a="go" data-v="${t[0]}" aria-label="${FULL[t[0]]}">${ICON[t[0]]}${t[1]}</button>`).join("");
    const y = window.scrollY; $("#app").innerHTML = V[TAB](); scrollTo(0, y);
    const m = $("#md"); if (S.go) { m.className = "md2 s"; m.innerHTML = `<div><div style="font-size:3rem">💀</div><h2 style="color:var(--bad)">Você morreu!</h2><p>Os três testes falharam. Combine com o mestre antes de reviver.</p><button class="p" data-a="rv">Recomeçar com PV cheio</button></div>` }
    else if (S.cr) { m.className = "md2 s"; m.innerHTML = `<div><div style="font-size:3rem">⚠️</div><h2 style="color:var(--bad)">Estado crítico</h2><p>Você está à beira da morte. Faça um teste de resistência para sobreviver.</p><div class="row" style="justify-content:center;margin-bottom:12px">${[0, 1, 2].map(i => `<span class="pip ${i < S.df ? "u" : ""}" style="display:inline-block;border-color:var(--bad);${i < S.df ? "background:var(--bad)" : ""}"></span>`).join("")}</div><div class="row" style="justify-content:center"><button class="p" style="background:var(--ok);border-color:var(--ok)" data-a="ok">✔ Resistir</button><button class="p" style="background:var(--bad);border-color:var(--bad)" data-a="ko">✖ Falhar</button></div>${S.us.vig === 0 ? `<button style="margin-top:12px;width:100%" data-a="vg">Usar Vigor Implacável (ficar com 1 PV)</button>` : ""}</div>` }
    else if (MSG) { m.className = "md2 s"; m.innerHTML = `<div style="border-top-color:var(--ok)"><div style="font-size:3rem">${MSG[0]}</div><p style="font-size:1.05rem">${MSG[1]}</p><button class="p" data-a="cm">Continuar</button></div>` }
    else if (VM != null && S.mp[VM]) { m.className = "md2 s"; m.innerHTML = `<div style="max-width:min(96vw,900px);border-top-color:var(--acc);padding:12px"><img src="${S.mp[VM].i}" alt="Imagem ampliada" style="max-width:100%;max-height:68vh;border-radius:4px"><p>${esc(S.mp[VM].c)}</p><div class="row" style="justify-content:center"><button class="p" data-a="vc">Fechar</button><button data-a="dm" style="color:var(--bad)">Excluir</button></div></div>` }
    else m.className = "md2"
}
function go(t) { if (!V[t]) t = "ficha"; TAB = t; draw(); scrollTo(0, 0) }
document.addEventListener("click", e => {
    const b = e.target.closest("button[data-a]"); if (!b) return; const a = b.dataset.a, v = +b.dataset.v;
    if (a == "go") { history.replaceState(null, "", "#" + b.dataset.v); return go(b.dataset.v) }
    if (a == "d" || a == "h") return chg($("#vl").value, a == "h");
    if (a == "q") return chg(v, v > 0);
    if (a == "t") { S.tp = Math.max(0, S.tp + v); sv(); return draw() }
    if (a == "r") return roll(b.dataset.l, +b.dataset.m);
    if (a == "x") return die(v);
    if (a == "rc") { C.usos.forEach(u => { if (u.curto === true) S.us[u.id] = 0; else if (u.curto === 1) S.us[u.id] = Math.max(0, S.us[u.id] - 1) }); sv(); draw(); return toast("☕ Descanso curto concluído") }
    if (a == "rl") { S.pv = MX; S.tp = 0; S.sl = C.magias.espacos.map(n => Array(n).fill(0)); S.us = Object.fromEntries(C.usos.map(u => [u.id, 0])); S.cr = 0; S.df = 0; sv(); draw(); return toast("🌙 Descanso longo: tudo restaurado") }
    if (a == "u") { const k = b.dataset.k, i = +b.dataset.i; S.us[k] = i < S.us[k] ? i : i + 1; sv(); return draw() }
    if (a == "f") { F = b.dataset.v; return draw() }
    if (a == "ht") { HT = b.dataset.v; return draw() }
    if (a == "o") { S.po = Math.max(0, S.po + v); sv(); return draw() }
    if (a == "th") { S.th = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = S.th; sv(); return draw() }
    if (a == "cm") { MSG = null; return draw() }
    if (a == "pf") return $("#mf").click();
    if (a == "am") { const v = $("#ni").value.trim(); if (v) { S.ms.push({ t: v, d: 0 }); sv(); draw() } return }
    if (a == "xm") { S.ms.splice(+b.dataset.i, 1); sv(); return draw() }
    if (a == "vm") { VM = +b.dataset.i; return draw() }
    if (a == "vc") { VM = null; return draw() }
    if (a == "dm") { S.mp.splice(VM, 1); VM = null; sv(); return draw() }
    if (a == "ok") { S.cr = 0; S.pv = 0; S.df = 0; MSG = ["🙏", C.mensagemResistir || "Parabéns, você resistiu e sobreviverá!"]; sv(); return draw() }
    if (a == "ko") { S.df++; if (S.df >= 3) { S.go = 1; S.cr = 0 } sv(); return draw() }
    if (a == "vg") { S.pv = 1; S.us.vig = 1; S.cr = 0; S.df = 0; MSG = ["💪", "Vigor Implacável: você fica com 1 Ponto de Vida. Só poderá usar de novo após um Descanso Longo."]; sv(); return draw() }
    if (a == "rv") { S.go = 0; S.cr = 0; S.df = 0; S.pv = MX; sv(); return draw() }
});
document.addEventListener("change", e => {
    const b = e.target; if (b.dataset.a == "s") { S.sl[+b.dataset.i][+b.dataset.j] = b.checked ? 1 : 0; sv(); draw() }
    if (b.dataset.a == "mc") { S.ms[+b.dataset.i].d = b.checked ? 1 : 0; sv(); draw() }
    if (b.id == "mf" && b.files[0]) { addMap(b.files[0]); b.value = "" }
});
document.addEventListener("input", e => { const n = e.target.dataset.n; if (n) { S[n] = e.target.value; sv() } const ci = e.target.dataset.cap; if (ci != null) { S.mp[+ci].c = e.target.value; sv() } });
addEventListener("keydown", e => { if (e.key == "Enter" && e.target.id == "ni") { const v = e.target.value.trim(); if (v) { S.ms.push({ t: v, d: 0 }); sv(); draw() } } });
addEventListener("keydown", e => { if (e.key == "Enter" && e.target.id == "vl") chg(e.target.value, false) });
document.addEventListener("scroll", e => { const s = e.target; if (s && s.id == "sl2") { const k = Math.round(s.scrollLeft / s.clientWidth); document.querySelectorAll(".dots i").forEach((d, i) => d.classList.toggle("on", i == k)) } }, true);
document.addEventListener("toggle", e => { const d = e.target.dataset && e.target.dataset.id; if (d) OP[d] = e.target.open }, true);
addEventListener("hashchange", () => go(location.hash.slice(1)));
go(location.hash.slice(1) || "ficha");
