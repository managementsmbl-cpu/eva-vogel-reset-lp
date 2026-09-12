# Erledigt — die Domain ist aktiv

Die CNAME-Datei liegt seit dem 12.09.2026 im Repo-Root, `reset.evavogel.com`
ist die Live-Adresse. Dieser Ordner bleibt nur als Notiz.

## Falls die Domain jemals wieder abgeschaltet werden muss

```bash
git mv CNAME deploy/CNAME && git commit -m "Custom Domain deaktivieren" && git push
```

Danach laeuft die Seite wieder unter
`https://managementsmbl-cpu.github.io/eva-vogel-reset-lp/`.

## Der DNS-Eintrag bei GoDaddy

| Typ | Name | Wert |
|---|---|---|
| CNAME | `reset` | `managementsmbl-cpu.github.io` |

Gegenprobe, ohne Cache:

```bash
dig +short CNAME reset.evavogel.com @ns77.domaincontrol.com
```
