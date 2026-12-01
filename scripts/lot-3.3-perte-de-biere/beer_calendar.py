# Biere des articles enregistres (annexes C-1 a C-3), jour par jour : convention de calcul de 4 et 8 cl de Picon (sans piece),
# doses de la page 50 de la proposition, contenance des verres. A lancer apres c_raw_beer.py, depuis la racine du depot.
import pandas as pd, numpy as np
df=pd.read_pickle('scripts/lot-3.3-perte-de-biere/cache/beer_raw.pkl')
d=df[~df.ref.isin(['1993','2009'])].copy()
dose_conv={'2005':25,'1989':50,'0099':12.5,'0353':21,'1991':42,'0354':12.5}
dose_svc={'2005':25,'1989':50,'0099':11,'0353':22,'1991':44,'0354':15}
cont={'2005':25,'1989':50,'0099':25,'0353':25,'1991':50,'0354':25}
for nm,dd in (('conv',dose_conv),('svc',dose_svc),('cont',cont)):
    d['L_'+nm]=d.qte*d.ref.map(dd)/100
print(d.groupby('ex')[['qte','L_conv','L_svc','L_cont']].sum().round(4)); print(d[['qte','L_conv','L_svc','L_cont']].sum().round(4))
print('lignes qte<=0:',(d.qte<=0).sum(),' lignes pu==0:',(d.pu==0).sum(),' lignes tot==0:',(d.tot==0).sum(), ' G0 non vide:',(d.g0.astype(str).str.strip()!='').sum())
print(d[d.qte<=0][['date','ref','lib','qte','pu','tot']].to_string())
print(d[(d.pu==0)|(d.tot==0)][['date','ref','lib','qte','pu','tot']].to_string())
fr=d[d.qte%1!=0]; print('lignes fractionnaires',len(fr), fr.groupby('ref').qte.count().to_dict())
# calendrier
day=d.groupby(['ex','date']).L_conv.sum()
print('jours avec biere par exercice', day.groupby(level=0).size().to_dict(), 'total', len(day))
print('min date',day.index.get_level_values(1).min(),'max',day.index.get_level_values(1).max())
print('mediane', day.median(), 'moyenne', day.mean())
print('jours <1L', (day<1).sum(), (day<1).mean())
print('max', day.max(), day.idxmax())
print('jours >=8L',(day>=8).sum())
print('top5', day.sort_values(ascending=False).head(5).to_dict())
# meme calcul aux doses service et contenance
for c in ('L_svc','L_cont'):
    dy=d.groupby(['ex','date'])[c].sum(); print(c,'med',dy.median(),'max',dy.max(),dy.idxmax(),'<1L',(dy<1).sum(),'>=8',(dy>=8).sum())
# tickets avec biere
tk=d.groupby('ex').apply(lambda x: x[['date','no']].drop_duplicates().shape[0])
print('tickets avec biere', tk.to_dict(), tk.sum())
# jours ouverts
