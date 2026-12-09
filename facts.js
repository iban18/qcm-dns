// source|catégorie|terme|description  (chaque ligne produit 3 questions)
const FACTS=`
CM|Concepts|DNS|base hiérarchique et distribuée de noms (RFC 1034/1035)
CM|Concepts|hosts.txt|ancien fichier central nom-adresse copié partout
CM|Concepts|ICANN|organisme gérant noms et numéros depuis 1998
CM|Concepts|IANA|département gérant la racine, .int, .arpa et les AS
CM|Concepts|Port 53|port utilisé par le DNS en UDP et en TCP
CM|Concepts|TTL|durée de conservation d'une réponse en cache
CM|Concepts|FQDN|nom complet, terminé par un point
CM|Concepts|Label|partie d'un nom, 63 caractères au maximum
CM|Concepts|Duplication|copie des zones sur plusieurs serveurs pour la robustesse
CM|Concepts|Couche application|couche à laquelle appartient le DNS
CM|Noms|127 niveaux|profondeur maximale de l'arbre DNS
CM|Noms|255 octets|longueur maximale d'un nom complet
CM|Noms|13 racines|nombre de serveurs racine nommés, de A à M
CM|Noms|ccTLD|domaine de pays à deux lettres
CM|Noms|gTLD|domaine générique de trois lettres ou plus
CM|Noms|.arpa|domaine d'infrastructure, dont la résolution inverse
CM|Noms|.edu|domaine réservé à l'éducation
CM|Noms|Casse|les noms DNS y sont insensibles
CM|Noms|Underscore|caractère interdit dans un nom d'hôte
CM|Noms|IDN|noms de domaine en caractères non latins
CM|Noms|Nom relatif|nom partiel, sans point final
CM|Zones|Domaine|nœud et tout son sous-arbre
CM|Zones|Zone|partie de l'arbre où un serveur a autorité
CM|Zones|Délégation|confie un sous-domaine à d'autres serveurs
CM|Zones|Glue record|adresse du serveur délégué, placée chez le parent
CM|Zones|Racine|sommet de l'arbre, noté par un point
CM|Zones|Autorité|droit de répondre définitivement pour une zone
CM|Rôles|Primaire|détient la zone originale en lecture-écriture
CM|Rôles|Secondaire|copie en lecture seule de la zone du maître
CM|Rôles|Redirecteur|transmet les requêtes qu'il ne traite pas
CM|Rôles|Cache|répond depuis sa mémoire, sinon interroge puis mémorise
CM|Rôles|Resolver|client DNS configuré avec l'IP du serveur
CM|Rôles|Récursif|le serveur rend la réponse finale
CM|Rôles|Itératif|le serveur renvoie vers le serveur suivant
CM|Rôles|Forward only|dépend uniquement du redirecteur
CM|Rôles|Forward first|essaie le redirecteur puis résout seul
CM|Enregistrements|A|nom vers adresse IPv4
CM|Enregistrements|AAAA|nom vers adresse IPv6
CM|Enregistrements|PTR|adresse IP vers nom
CM|Enregistrements|CNAME|alias vers un nom canonique
CM|Enregistrements|MX|serveur de mail, plus petite valeur prioritaire
CM|Enregistrements|NS|serveur autoritaire d'une zone
CM|Enregistrements|SOA|paramètres et autorité d'une zone
CM|Enregistrements|TXT|texte libre associé à un nom
CM|Enregistrements|SRV|localise un service : priorité, poids, port, hôte
CM|Enregistrements|NAPTR|utilisé par ENUM pour les numéros de téléphone
CM|Enregistrements|LOC|localisation géographique d'une ressource
CM|Enregistrements|CERT|stockage de certificats
CM|Enregistrements|DS|empreinte de la clé de l'enfant, chez le parent
CM|Enregistrements|DNSKEY|clé publique de la zone
CM|Enregistrements|RRSIG|signature d'un jeu d'enregistrements
CM|Enregistrements|NSEC3|preuve de l'inexistence d'un nom
CM|SOA et transferts|Serial|version de la zone, à incrémenter
CM|SOA et transferts|Refresh|fréquence de vérification du serial par l'esclave
CM|SOA et transferts|Retry|délai avant un nouvel essai après échec
CM|SOA et transferts|Expire|délai après lequel l'esclave abandonne sa copie
CM|SOA et transferts|Negative TTL|durée de cache d'un nom inexistant
CM|SOA et transferts|AAAAMMJJNN|format recommandé du numéro de série
CM|SOA et transferts|AXFR|transfert de zone complet
CM|SOA et transferts|IXFR|transfert de zone incrémental
CM|SOA et transferts|NOTIFY|le maître prévient les esclaves d'un changement
CM|SOA et transferts|TCP|protocole des transferts de zone
CM|SOA et transferts|allow-transfer|limite les serveurs autorisés à copier la zone
CM|SOA et transferts|TSIG|authentifie les échanges par clé secrète partagée
CM|SOA et transferts|masters|adresse du maître, déclarée sur l'esclave
CM|Résolution|SERVFAIL|erreur si aucun serveur n'est joignable
CM|Résolution|NXDOMAIN|le nom demandé n'existe pas
CM|Résolution|Flag aa|réponse faisant autorité
CM|Résolution|Flag rd|le client demande la récursion
CM|Résolution|Flag ra|le serveur accepte la récursion
CM|Résolution|Flag ad|données validées par DNSSEC
CM|Résolution|named.root|fichier listant les serveurs racine
CM|Résolution|Zone hint|type de zone des serveurs racine
CM|Résolution|in-addr.arpa|arbre de la résolution inverse IPv4
CM|Résolution|ip6.arpa|arbre de la résolution inverse IPv6
CM|Résolution|Octets inversés|193.148.37.201 devient 201.37.148.193
CM|Résolution|UDP|transport des requêtes courantes
CM|Résolution|Cache négatif|mémorisation de la non-existence d'un nom
CM|Fichiers de zone|$TTL|durée de vie par défaut des enregistrements
CM|Fichiers de zone|$ORIGIN|suffixe ajouté aux noms sans point final
CM|Fichiers de zone|@|désigne l'origine de la zone
CM|Fichiers de zone|Point-virgule|débute un commentaire
CM|Fichiers de zone|Point final|marque un nom complet
CM|Fichiers de zone|Nom omis|reprend le nom de la ligne précédente
CM|Fichiers de zone|2w|deux semaines dans un TTL
CM|Fichiers de zone|Fichier inverse|zone d'adresses vers noms, enregistrements PTR
CM|Fichiers de zone|Fichier direct|zone de noms vers adresses
CM|Fichiers de zone|Mail du SOA|le @ y est remplacé par un point
CM|Fichiers de zone|Poids SRV|répartit la charge à priorité égale
CM|Fichiers de zone|Priorité MX|la plus petite valeur passe en premier
CM|Outils|nslookup|interroge un serveur DNS, mode interactif possible
CM|Outils|dig|interroge un serveur DNS et détaille les sections
CM|Outils|dig -x|résolution inverse d'une adresse
CM|Outils|dig +dnssec|affiche les informations DNSSEC
CM|Outils|dig +trace|fait la résolution itérative depuis la racine
CM|Outils|named-checkconf|vérifie la syntaxe de named.conf
CM|Outils|named-checkzone|vérifie la validité d'un fichier de zone
CM|Outils|rndc reload|recharge les zones sans redémarrer
CM|Outils|/etc/resolv.conf|serveurs DNS du client Linux
CM|Outils|/etc/hosts|correspondance locale noms-adresses
CM|Outils|nsswitch.conf|ordre des sources de résolution
CM|Outils|files dns|consulte hosts puis interroge le DNS
TD|Fichiers du TD|named.conf|déclare les zones et le rôle du serveur
TD|Fichiers du TD|db.movie.edu|fichier de zone directe de movie.edu
TD|Fichiers du TD|db.192.249.249|fichier de zone inverse du réseau 192.249.249
TD|Fichiers du TD|db.127.0.0|zone inverse de la boucle locale
TD|Fichiers du TD|db.cache|liste des serveurs racine
TD|Fichiers du TD|toystory|serveur maître de movie.edu, 192.249.249.3
TD|Fichiers du TD|wormhole|serveur esclave, avec deux interfaces
TD|Fichiers du TD|toys|alias CNAME de toystory
TD|Fichiers du TD|wh249|nom de l'interface 192.249.249.1 de wormhole
TD|Fichiers du TD|al.movie.edu|adresse al@movie.edu du responsable
TD|Fichiers du TD|Notation abrégée|même zone, écrite avec @ et noms relatifs
TD|Fichiers du TD|bak.movie.edu|copie de la zone sur l'esclave
TD|Fichiers du TD|type slave|zone copiée depuis un maître
TD|Fichiers du TD|type master|zone dont le serveur détient l'original
TD|Questions du TD|Refresh 1m|valeur pour une vérification chaque minute
TD|Questions du TD|Serial après modification|doit être incrémenté sur le maître
TD|Questions du TD|Délégation de fx|NS et glue A ajoutés dans movie.edu
TD|Questions du TD|Maître d'une zone|un serveur l'est pour une zone précise
TD|Questions du TD|NOTIFY du TD|prévient les esclaves sans attendre le Refresh
TD|Questions du TD|Réponse sans aa|issue d'un cache
TD|Questions du TD|Ne faisant pas autorité|mention de nslookup pour une réponse de cache
TD|Questions du TD|server 216.239.32.10|nslookup interroge ns1.google.com
TD|Questions du TD|dig @A.NIC.fr toto.fr|renvoie une délégation, sans récursion
TD|Questions du TD|SERVER 127.0.0.1|le serveur interrogé est la machine elle-même
TD|Questions du TD|Capture coca.com|résolution itérative avec DS et DNSKEY
TD|Questions du TD|NSEC3 sans DS|coca.com n'est pas signé
TD|Questions du TD|OPT|extension EDNS0 nécessaire à DNSSEC
TP|Configuration BIND|named.conf.local|déclaration des zones de la machine
TP|Configuration BIND|named.conf.options|options globales : redirection, récursion
TP|Configuration BIND|named.conf.default-zones|zones par défaut, dont la racine
TP|Configuration BIND|/var/lib/bind|emplacement adapté aux fichiers de zone
TP|Configuration BIND|forwarders|adresses des serveurs de redirection
TP|Configuration BIND|recursion no|interdit la recherche pour les clients
TP|Configuration BIND|empty-zones-enable|zones vides pour les adresses privées sans zone
TP|Configuration BIND|.test|domaine de test préféré à .local
TP|Configuration BIND|.local|réservé à mDNS, à éviter pour les tests
TP|Configuration BIND|mDNS|DNS multicast qui annonce les imprimantes
TP|Configuration BIND|tsig-keygen|génère la clé partagée entre maître et esclave
TP|Configuration BIND|notify yes|actif par défaut, prévient les esclaves
TP|Configuration BIND|ixfr-from-differences|calcule les différences d'une zone éditée à la main
TP|Configuration BIND|DDNS|le serveur DHCP enregistre noms et IP dans la zone
TP|Configuration BIND|rtx.iut.caen.fr.test|zone directe du TP, x étant le groupe
TP|Configuration BIND|10.16.172.in-addr.arpa|zone inverse du réseau 172.16.10.0
TP|Configuration BIND|journalctl -u bind9|affiche les journaux du service BIND
TP|Configuration BIND|systemctl restart bind9|redémarre le service BIND
TP|Configuration BIND|M1|machine du binôme qui héberge le service DNS
TP|Configuration BIND|Serveur cache|BIND installé sans zone, il répond et mémorise
`;
