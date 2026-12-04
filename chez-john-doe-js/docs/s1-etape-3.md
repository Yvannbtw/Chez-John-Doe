# ATELIER

## S1-E4
1
prévision : Chez John Doe
Pourquoi? : La fonction peut accéder à la variable déclarée dans le bloc extérieur
Juste : Oui

2
prevision : Erreur(total is not defined	)
Pourquoi? : total est déclarée dans la fonction, elle n'est donc pas accessible à l'extérieur.	Juste : Oui

3

Prevision : Abidjan
Pourquoi : La fonction utilise la variable ville de son environnement de déclaration, pas celle de livrer()
Juste : Oui

4

Prévisionr : Erreur(message is not defined)
Pouruqoi : message est déclarée dans le if , elle n'est accessible que dans ce bloc.
Juste : Oui

5

Prévision : Bissap puis Garba
Pouruqoi : La variable locale de la fonction est differente de celle du bloc extérieur
Juste : Oui

6

Prévision : Erreur(Cannot access 'quantite' before initialization)
Pourquoi? : quantite est utilisee avant d'etre initialisee avec let
Juste : Oui

7

Prévision : 10
Pourquoi? : La fonction interieure utilise le paramètre n de la fonction extérieure : 5 x 2 = 10
Juste : Oui

8

Prévision : var : 4 (3 fois), let : 1, 2, 3

Pourquoi : var partage la même variable dans la boucle, tandis que let conserve une valeur propre à chaque tour
Juste : 

## S1-A2