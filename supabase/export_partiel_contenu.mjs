// Régénère supabase/data_partiel_<matière>.sql depuis les modules du site : node supabase/export_partiel_contenu.mjs
import fs from "fs";
const root = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const P = root + "/src/features/partiel";
const { COURS } = await import(P + "/cours.registry.js");
const out = root + "/supabase";
const TAG = "$pc$";
const jsonSql = (o) => { const s = JSON.stringify(o); if (s.includes(TAG)) throw new Error("tag dans le contenu"); return TAG + s + TAG + "::jsonb"; };
const ins = (uid, kind, id, m, ordre, data) => `  insert into public.partiel_contenu (user_id, kind, id, matiere, ordre, data) values (uid, '${kind}', '${id}', '${m}', ${ordre}, ${jsonSql(data)}) on conflict (user_id, kind, id) do update set matiere = excluded.matiere, ordre = excluded.ordre, data = excluded.data, updated_at = now();\n`;
const count = {};
for (const m of Object.keys(COURS)) {
  let body = "";
  let k = 0;
  for (const c of COURS[m]) {
    const mod = (await import(P + "/cours/" + c.id + ".js")).default;
    const { id, ...data } = mod; // data : duree, objectifs, savoirFaire, cours, controles, exemple, exos
    data.titre = c.titre;
    body += ins("uid", "cours", c.id, m, ++k, data);
  }
  const ev = (await import(P + "/evals/" + m + ".js")).default;
  const cor = (await import(P + "/evals/corriges/" + m + ".js")).default;
  ev.forEach((e, i) => { body += ins("uid", "eval", `${m}-${i + 1}`, m, i + 1, { titre: e.titre, html: e.html, pdf: e.pdf, corrige: cor[i], corrigePdf: e.pdf.replace("-eval-", "-corrige-") }); });
  const sql = `-- Contenu de l'onglet Partiel > Matières pour « ${m} » : cours, évaluations blanches et corrigés. Rejouable (met à jour les lignes existantes).
-- À exécuter après schema_partiel_contenu.sql. Les lignes sont rattachées à l'unique compte de l'application.
do $do$
declare uid uuid;
begin
  select id into uid from auth.users order by created_at limit 1;
  if uid is null then raise exception 'Aucun utilisateur dans auth.users'; end if;
${body}end $do$;
`;
  fs.writeFileSync(`${out}/data_partiel_${m}.sql`, sql);
  count[m] = (sql.length / 1024).toFixed(0) + " Ko";
}
console.log(count);
