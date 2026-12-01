# Lecture brute des annexes C-1 a C-3 (xls du service), articles de biere pression ; cache scripts/lot-3.3-perte-de-biere/cache/beer_raw.pkl
# A lancer depuis la racine du depot. Chemins des annexes C : fichiers de public/documents/ de meme SHA-256 (voir l'onglet Methode de l'annexe de calcul).
import xlrd, pandas as pd, gc, sys
import os
CACHE='scripts/lot-3.3-perte-de-biere/cache/beer_raw.pkl'; os.makedirs(os.path.dirname(CACHE),exist_ok=True)
files={'2022-2023':'public/documents/caisse-enregistreuse/ANNEXE-C1_detail-tickets_2022-2023.xls',
       '2023-2024':'public/documents/caisse-enregistreuse/ANNEXE-C2_detail-tickets_2023-2024.xls',
       '2024-2025':'public/documents/caisse-enregistreuse/ANNEXE-C3_detail-tickets_2024-2025.xls'}
REFS={'2005','1989','0099','0353','1991','0354','1993','2009'}
rows=[]; meta=[]
for ex,f in files.items():
    b=xlrd.open_workbook(f,on_demand=True); sh=b.sheet_by_index(0)
    dates=sh.col_values(0,1); refs=sh.col_values(9,1)
    dmin=min(d for d in dates if d); dmax=max(d for d in dates if d)
    tickets=set()
    for i,(d,r) in enumerate(zip(dates,refs)):
        if d: tickets.add((d,))
        if str(r) in REFS:
            v=sh.row_values(i+1)
            rows.append(dict(ex=ex,date=v[0],heure=v[1],no=v[2],z=v[4],ref=str(v[9]),lib=v[10],qte=v[11],pu=v[13],tot=v[16],g0=v[23]))
    meta.append((ex,sh.nrows-1,dmin,dmax,len(set(dates))))
    b.release_resources(); del b,sh,dates,refs; gc.collect()
df=pd.DataFrame(rows); df.to_pickle(CACHE)
for m in meta: print('file',m)
print(df.groupby(['ref','lib','ex'])['qte'].sum().unstack('ex').fillna(0).to_string())
