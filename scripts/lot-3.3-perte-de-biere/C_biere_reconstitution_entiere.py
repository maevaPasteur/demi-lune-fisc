# Biere comprise dans l'ensemble des articles que la reconstitution du service valorise
# (bloc BIERE : pression + pinte ; bloc PICON : Picon biere S et Pinte Picon T ; bloc LIMONADE : panache J et Monaco K),
# comparee au volume disponible et aux QUANTITES NETTES que le service fixe lui-meme (85 %).
# Lectures sur les scans : Proposition_3_Annexes_Boissons.pdf p.55, 57 (2022-2023), p.69, 71 (2023-2024), p.83 ;
# Proposition_4_Annexes_Finales.pdf p.2 (2024-2025). Doses du service (proposition p.50) : S 22, T 44, J 11, K 15 cl de biere.
# Prix lus sur les memes scans. 2023-2024 : 955 pressions et 409 pintes reconstituees (arrondi inferieur, CA 7 201,18 EUR verifie).
# Euros : exercice 2022-2023 seulement ; l'exces est retire au prix au litre de biere le plus bas (pinte), avant les forfaits de fin de methode.
D={'2022-2023':dict(dispo=888.0,net=754.8,pp=627.75,S=910,T=261,J=186,K=86,pinte=7.69),
   '2023-2024':dict(dispo=656.0,net=557.6,pp=443.25,S=311,T=160,J=158,K=86,pinte=7.87),
   '2024-2025':dict(dispo=632.0,net=537.2,pp=438.00,S=187,T=89,J=133,K=101,pinte=8.00)}
tot=dict(dispo=0,net=0,impl=0,exn=0,exd=0)
for ex,d in D.items():
    picon=(d['S']*22+d['T']*44)/100; lim=(d['J']*11+d['K']*15)/100
    impl=d['pp']+picon+lim
    exn=impl-d['net']; exd=impl-d['dispo']
    print(f"{ex}: pression+pinte {d['pp']:.2f} L ; biere des Picon {picon:.2f} L ; biere panache/Monaco {lim:.2f} L ; total {impl:.2f} L")
    print(f"   disponible {d['dispo']:.2f} L ; nettes {d['net']:.2f} L ; total/disponible {impl/d['dispo']*100:.1f} % ; exces/nettes {exn:+.2f} L ; exces/disponible {exd:+.2f} L")
    if ex=='2022-2023':
        px=d['pinte']/0.5
        print(f"   aux doses de la page 50 : exces/nettes au prix de la pinte {max(exn,0)*px:.2f} EUR ; exces/disponible {max(exd,0)*px:.2f} EUR de CA liquides TTC avant forfaits")
    for k,v in dict(dispo=d['dispo'],net=d['net'],impl=impl,exn=exn,exd=exd).items(): tot[k]+=v
print('TOTAL (litres)', {k:round(v,2) for k,v in tot.items()})
