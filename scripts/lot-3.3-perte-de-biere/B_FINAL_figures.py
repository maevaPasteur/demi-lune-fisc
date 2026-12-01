# Figures 45 et 46 du point 3.3 (fond blanc, accent or #c6911f).
# Usage : python3 B_FINAL_figures.py <numero figure 45> <numero figure 46> <numero de l annexe de calcul (103)>
# Sortie : public/documents/pieces-lot-3.3/figures/figure-<n>.png (a lancer depuis la racine du depot)
import sys, matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
OR='#c6911f'; GRIS='#555555'; ROUGE='#a8483a'
n45=sys.argv[1] if len(sys.argv)>1 else '45'; n46=sys.argv[2] if len(sys.argv)>2 else '46'; n103=sys.argv[3] if len(sys.argv)>3 else '103'
import os; OUTD='public/documents/pieces-lot-3.3/figures'; os.makedirs(OUTD,exist_ok=True)
# Figure 45
fig,ax=plt.subplots(figsize=(13,3.6),dpi=150); ax.set_xlim(0,13); ax.set_ylim(0,3.6); ax.axis('off')
fig.patch.set_facecolor('white')
boxes=[('Volume disponible 2024-2025','632,0 L','79 fûts × 8 L (annexe finale)'),
       ('1er abattement : 15 % du volume','− 94,8 L','« consommation personnel, pertes... »'),
       ('Quantités nettes','537,2 L','réparties entre les six articles'),
       ('2e abattement : 15 % du CA','− 80,6 L équiv.','3 forfaits de 5 % (proposition, p. 51)'),
       ('Équivalent net des abattements','456,6 L','bloc bière ; 27,75 %, non 30 %')]
for i,(t,v,s) in enumerate(boxes):
    x=0.15+i*2.6
    ax.add_patch(FancyBboxPatch((x,0.9),2.2,1.9,boxstyle='round,pad=0.03',fc='white',ec=OR if i in (0,2,4) else GRIS,lw=1.4))
    ax.text(x+1.1,2.5,t,ha='center',va='center',fontsize=7.2,color=GRIS,wrap=True)
    ax.text(x+1.1,1.85,v,ha='center',va='center',fontsize=15,weight='bold',color='black')
    ax.text(x+1.1,1.2,s,ha='center',va='center',fontsize=6.0,color=GRIS)
    if i<4: ax.annotate('',xy=(x+2.42,1.85),xytext=(x+2.22,1.85),arrowprops=dict(arrowstyle='->',color=OR,lw=1.5))
ax.text(0.15,0.45,"Le second abattement porte sur le chiffre d'affaires liquides ; il est converti ici en équivalent-litres de fût (537,2 L × 15 % = 80,6 L). Total retiré dans le bloc bière : 94,8 + 80,6 = 175,4 L = 27,75 % de 632,0 L.",fontsize=7.5,color=GRIS)
ax.text(0.15,0.12,f"Source : annexe finale de la proposition, p. 2 et 3 ; annexe n° {n103}.",fontsize=7,color=GRIS)
ax.set_title("Les deux abattements du service, rejoués en litres sur l'exercice 2024-2025 (annexe finale)",fontsize=11,loc='left')
fig.savefig(f'{OUTD}/figure-{n45}.png',bbox_inches='tight',facecolor='white'); plt.close(fig)
# Figure 46
ex=['2022-2023','2023-2024','2024-2025']; fr=[43.6,38.6,39.2]; ab=[133.2,98.4,94.8]
fig,ax=plt.subplots(figsize=(9,4.5),dpi=150); fig.patch.set_facecolor('white')
import numpy as np; x=np.arange(3); w=0.32
b1=ax.bar(x-w/2,fr,w,color=OR,label='Freinte estimée par la société (10 % de la bière enregistrée)')
b2=ax.bar(x+w/2,ab,w,color=ROUGE,label='Premier abattement du service (15 % du volume disponible)')
for b,v in list(zip(b1,fr))+list(zip(b2,ab)): ax.text(b.get_x()+b.get_width()/2,v+2,f"{v:.1f} L".replace('.',','),ha='center',fontsize=9,weight='bold')
ax.set_xticks(x); ax.set_xticklabels(ex); ax.set_ylabel('litres'); ax.spines[['top','right']].set_visible(False)
ax.legend(frameon=False,fontsize=8,loc='upper right')
ax.set_title("Freinte estimée contre premier abattement du service, par exercice",fontsize=11,loc='left')
fig.text(0.01,-0.02,"Volumes disponibles (annexe 6 du service) : 888,0 L, 656,0 L, 632,0 L. Bière enregistrée (annexes C-1 à C-3) : 435,9 L, 385,8 L, 391,6 L. Source : annexe n° {n103}.".replace('{n103}',n103),fontsize=7.5,color=GRIS)
fig.savefig(f'{OUTD}/figure-{n46}.png',bbox_inches='tight',facecolor='white'); plt.close(fig)
print('ok')
