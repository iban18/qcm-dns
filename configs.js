// §source|titre, puis lignes de code, puis ?question|bonne|faux|faux|faux|explication
const CONFIGS=`
§TD|named.conf du serveur maître (annexe 2, fichier 1)
options { directory "/var/named"; };
zone "movie.edu" in { type master; file "db.movie.edu"; };
zone "249.249.192.in-addr.arpa" in { type master; file "db.192.249.249"; };
zone "0.0.127.in-addr.arpa" in { type master; file "db.127.0.0"; };
zone "." in { type hint; file "db.cache"; };
?Quel est le rôle de ce serveur pour la zone movie.edu ?|Primaire : il détient le fichier original|Secondaire : il copie la zone d'un maître|Cache : il mémorise sans zone propre|Redirecteur : il transmet toutes les requêtes|« type master » signifie que ce serveur possède l'original de la zone.
?Que fait la ligne « directory » ?|Elle indique où sont les fichiers de zone|Elle indique où sont les journaux du service|Elle indique le dossier des clés secrètes|Elle indique le dossier du client DNS
?À quoi sert la zone 249.249.192.in-addr.arpa ?|À la résolution inverse du réseau 192.249.249.0|À la résolution directe des hôtes du réseau|À la délégation du sous-domaine 249|À la redirection des requêtes vers ce réseau|Les octets de l'adresse sont écrits à l'envers, suivis de in-addr.arpa.
?Pourquoi la zone « . » est-elle de type hint ?|Elle donne les serveurs racine pour démarrer|Elle fait du serveur le maître de la racine|Elle copie la racine depuis un esclave|Elle interdit les requêtes vers la racine|Le fichier db.cache contient les adresses des serveurs racine.
?Pourquoi la zone 0.0.127.in-addr.arpa est-elle en master ?|Chaque serveur gère lui-même sa boucle locale|Elle est copiée automatiquement depuis la racine|Elle est déléguée par l'IANA à ce serveur|Elle est réservée au serveur esclave

§TD|named.conf du serveur esclave (annexe 2, fichier 2)
zone "movie.edu" in {
  type slave;
  file "bak.movie.edu";
  masters { 192.249.249.3; };
};
zone "0.0.127.in-addr.arpa" in { type master; file "db.127.0.0"; };
?Quel est le rôle de ce serveur pour movie.edu ?|Secondaire : il copie la zone d'un maître|Primaire : il détient le fichier original|Cache : il n'a aucune zone déclarée|Redirecteur : il ne répond jamais seul
?Que représente 192.249.249.3 ?|Le serveur d'où la zone est transférée|Le serveur vers lequel il redirige les requêtes|Le serveur qui reçoit ses notifications|Le serveur autorisé à l'interroger
?À quoi sert le fichier bak.movie.edu ?|C'est la copie locale reçue du maître|C'est le fichier à écrire à la main|C'est une sauvegarde du cache des clients|C'est le journal des transferts
?Peut-on modifier bak.movie.edu à la main ?|Non : le prochain transfert l'écrase|Oui : le maître le copiera ensuite|Oui : le serial s'incrémente seul|Non : le fichier est chiffré par TSIG|Les modifications se font toujours sur le maître, en incrémentant le serial.
?Un serveur peut-il être esclave et maître à la fois ?|Oui : le rôle se définit zone par zone|Non : il n'a qu'un seul rôle|Oui : mais seulement pour la racine|Non : sauf s'il est un simple cache

§TD|Fichier de zone : SOA et NS (db.movie.edu)
$TTL 3h
movie.edu. IN SOA toystory.movie.edu. al.movie.edu. (
    1   ; Serial
    3h  ; Refresh
    1h  ; Retry
    1w  ; Expire
    1h ) ; Negative caching TTL
movie.edu. IN NS toystory.movie.edu.
movie.edu. IN NS wormhole.movie.edu.
?Que désigne « al.movie.edu. » dans le SOA ?|L'adresse mail al@movie.edu du responsable|Le nom d'un serveur esclave de la zone|Un alias du serveur toystory|Le sous-domaine délégué al|Le @ du mail est remplacé par un point.
?En fonctionnement normal, à quel rythme l'esclave vérifie-t-il le serial ?|Toutes les 3 heures|Toutes les heures|Toutes les semaines|Tous les jours|C'est la valeur Refresh.
?Une vérification échoue : dans combien de temps l'esclave réessaie-t-il ?|1 heure|3 heures|1 semaine|1 minute|C'est la valeur Retry.
?Au bout de combien de temps sans contact l'esclave oublie-t-il la zone ?|1 semaine|3 heures|1 heure|1 jour|C'est la valeur Expire.
?Que dit la ligne « 1h ) ; Negative caching TTL » ?|Un nom inexistant reste 1 heure en cache|Un nom existant reste 1 heure en cache|L'esclave réessaie après 1 heure|La zone expire après 1 heure
?Que faire pour une mise à jour de l'esclave chaque minute ?|Mettre Refresh à 1m et incrémenter le serial|Mettre Retry à 1m sans toucher au serial|Mettre Expire à 1m et recharger|Mettre le TTL à 1m sur chaque A
?Que contiennent les deux lignes NS ?|Les serveurs faisant autorité sur la zone|Les serveurs de mail de la zone|Les serveurs racine de la zone|Les clients autorisés à copier la zone

§TD|Fichier de zone : enregistrements A et CNAME
toystory.movie.edu.  IN A     192.249.249.3
wormhole.movie.edu.  IN A     192.249.249.1
wormhole.movie.edu.  IN A     192.253.253.1
toys.movie.edu.      IN CNAME toystory.movie.edu.
wh249.movie.edu.     IN A     192.249.249.1
?Pourquoi wormhole a-t-il deux enregistrements A ?|Il est relié à deux réseaux, une adresse chacun|L'un des deux est un doublon par erreur|L'un est l'adresse du maître, l'autre de l'esclave|L'un est en IPv4 et l'autre en IPv6
?Que signifie la ligne CNAME de toys ?|toys est un alias du nom toystory|toystory est un alias du nom toys|toys a la même adresse IP par copie|toys est le serveur esclave de toystory
?À quoi sert le nom wh249 ?|Viser précisément l'interface du réseau 249|Désigner le serveur maître de la zone|Donner un second alias à toystory|Marquer la zone inverse du réseau
?Que faut-il écrire pour retrouver toystory à partir de 192.249.249.3 ?|Un PTR dans la zone inverse|Un CNAME dans la zone directe|Un A dans la zone inverse|Un NS dans la zone directe

§TD|Même zone en notation abrégée (fichier 4)
$TTL 3h
@   IN SOA toystory.movie.edu. al.movie.edu. ( 1 3h 1h 1w 1h )
    IN NS  toystory.movie.edu.
    IN NS  wormhole.movie.edu.
toystory  IN A 192.249.249.3
wormhole  IN A 192.249.249.1
          IN A 192.253.253.1
toys      IN CNAME toystory
?Que remplace le « @ » ?|L'origine movie.edu.|Le nom du serveur maître|L'adresse du réseau|Le dernier nom utilisé
?À quel nom s'applique la ligne « IN A 192.253.253.1 » ?|À wormhole, la ligne précédente|À toystory, le premier hôte|À movie.edu, l'origine|À aucun nom : la ligne est invalide
?En quoi « toys IN CNAME toystory » devient-il complet ?|toys.movie.edu. vers toystory.movie.edu.|toys.movie.edu. vers toystory.|toys. vers toystory.movie.edu.|toys.movie.edu. vers movie.edu.|L'origine est ajoutée aux noms sans point final.
?Que donnerait « toystory.movie.edu » écrit sans point final ?|toystory.movie.edu.movie.edu.|toystory.movie.edu.|toystory.|Une erreur de syntaxe|L'origine s'ajoute même à un nom qui paraît complet.
?Cette zone diffère-t-elle du fichier 2 ?|Non : seule l'écriture est plus courte|Oui : elle contient moins d'hôtes|Oui : elle n'a plus de zone inverse|Non : mais les TTL sont différents

§TD|Zone inverse (db.192.249.249, origine 249.249.192.in-addr.arpa.)
$TTL 3h
@   IN SOA toystory.movie.edu. al.movie.edu. ( 1 3h 1h 1w 1h )
    IN NS  toystory.movie.edu.
    IN NS  wormhole.movie.edu.
1   IN PTR wormhole.movie.edu.
3   IN PTR toystory.movie.edu.
?Que signifie la ligne « 3 IN PTR toystory.movie.edu. » ?|192.249.249.3 se résout en toystory.movie.edu|toystory.movie.edu se résout en 192.249.249.3|3 est le numéro de série de la zone|toystory est le troisième serveur de la zone
?Quel est le nom complet de la ligne « 1 » ?|1.249.249.192.in-addr.arpa.|192.249.249.1.in-addr.arpa.|1.192.249.249.in-addr.arpa.|1.249.249.192.movie.edu.
?Un PTR doit viser :|le nom canonique, jamais un alias|un alias, jamais le nom canonique|une adresse IP|un serveur de messagerie
?À quoi sert la résolution inverse ?|À vérifier la cohérence nom-adresse, par exemple pour le mail|À accélérer la résolution directe des noms|À chiffrer les échanges entre serveurs|À choisir le serveur racine le plus proche

§TD|Délégation de fx.movie.edu (dans la zone parente)
; Dans db.movie.edu
fx.movie.edu.           IN NS serveur1.fx.movie.edu.
serveur1.fx.movie.edu.  IN A  192.23.6.6
?Que fait la première ligne ?|Elle délègue fx.movie.edu à serveur1|Elle crée un alias fx vers serveur1|Elle déclare serveur1 comme esclave|Elle redirige les requêtes vers serveur1
?Quel est le rôle de la seconde ligne ?|Glue record : l'adresse du serveur délégué|Alias : un second nom pour serveur1|Inverse : l'adresse vers le nom|Racine : le point de départ des requêtes
?Pourquoi cette adresse est-elle indispensable ?|Pour joindre serveur1 il faudrait déjà interroger fx|Pour que serveur1 soit esclave de movie.edu|Pour que le cache conserve le TTL de la zone|Pour que serveur1 devienne le maître de movie.edu
?Dans quel fichier place-t-on ces lignes ?|Dans la zone parente movie.edu|Dans la zone enfant fx.movie.edu|Dans le fichier des serveurs racine|Dans named.conf de l'esclave
?Que faire après avoir modifié la zone parente ?|Incrémenter le serial puis recharger|Redémarrer les clients puis le cache|Supprimer le fichier de l'esclave|Vider le fichier db.cache

§TD|dig @A.NIC.fr toto.fr (exercice 3)
;; flags: qr rd; QUERY: 1, ANSWER: 0, AUTHORITY: 2, ADDITIONAL: 0
;; WARNING: recursion requested but not available
;; AUTHORITY SECTION:
toto.fr. 172800 IN NS ns.ovh.net.
toto.fr. 172800 IN NS dns.ovh.net.
?Pourquoi n'obtient-on aucune adresse ?|Le serveur de .fr ne fait que déléguer|Le nom toto.fr n'existe pas|Le serveur est en panne|La zone est signée par DNSSEC
?Que signifie l'absence du flag ra ?|Le serveur refuse la récursion|Le serveur fait autorité|La réponse vient du cache|La réponse est tronquée
?Que contient la section AUTHORITY ?|Les serveurs vers lesquels poursuivre|La réponse finale à la question|Les adresses des serveurs racine|Le SOA de la zone toto.fr
?Pourquoi la section ADDITIONAL est-elle vide ?|ovh.net est hors de .fr : pas de glue|Le serveur ne connaît pas ovh.net|La requête était mal formée|Le TTL est trop long
?Comment obtenir l'adresse de toto.fr ?|Interroger ns.ovh.net ou un cache récursif|Reposer la même question au serveur de .fr|Interroger un serveur racine en TCP|Demander un transfert de zone de .fr

§TD|Capture Wireshark de coca.com (exercice 5)
1  10.72.16.173 -> 192.12.94.30    query A coca.com OPT
2  192.12.94.30 -> 10.72.16.173    response NS master01/02.csloxinfo.com
3  10.72.16.173 -> 203.146.193.45  query A coca.com OPT
4  203.146.193.45 -> 10.72.16.173  response A 203.146.43.65
11 10.72.16.173 -> 192.35.51.30    query DS coca.com
12 192.35.51.30 -> 10.72.16.173    response NSEC3 RRSIG SOA
?Quel type de requête est utilisé ?|Itérative : renvoi puis nouvelle demande|Récursive : le serveur fait tout|Inverse : adresse vers nom|Transfert : copie de la zone
?Quelle trame donne la réponse positive ?|La trame 4|La trame 2|La trame 12|La trame 1|Elle contient l'enregistrement A 203.146.43.65.
?Que contient la trame 2 ?|Un renvoi vers les serveurs de coca.com|L'adresse IP de coca.com|Une erreur SERVFAIL|Une preuve de non-existence
?Que prouve la trame 12 (NSEC3, sans DS) ?|coca.com n'est pas signé en DNSSEC|coca.com n'existe pas|Le serveur refuse la requête|La clé de com est invalide
?À quoi sert l'option OPT ?|Elle active EDNS0, requis pour DNSSEC|Elle demande la récursion|Elle choisit le protocole TCP|Elle chiffre la requête
?Qui est le client et qui répond en dernier ?|10.72.16.173 et 203.146.193.45|192.12.94.30 et 10.72.16.173|203.146.193.45 et 192.12.94.30|192.35.51.30 et 10.72.16.173

§TP|named.conf.options : redirection
options {
  directory "/var/cache/bind";
  forwarders { 192.168.1.1; };
  forward only;
};
?À quoi sert « forwarders » ?|Il donne le serveur qui résout à sa place|Il liste les serveurs esclaves de la zone|Il liste les clients autorisés|Il donne le serveur de mail de la zone
?Que change « forward only » ?|Il dépend uniquement du redirecteur|Il essaie le redirecteur puis seul|Il interdit toute réponse locale|Il copie la zone du redirecteur
?Le redirecteur est en panne : que se passe-t-il ?|La résolution externe échoue|BIND résout seul depuis la racine|BIND répond avec son cache seulement|BIND bascule en esclave
?Avec « forward first », que se passerait-il ?|Il demande au redirecteur, puis résout seul|Il résout seul, puis demande au redirecteur|Il refuse les requêtes externes|Il transfère la zone du redirecteur
?Ce serveur répond-il toujours pour sa propre zone ?|Oui : redirection ne concerne que l'extérieur|Non : tout passe par le redirecteur|Oui : mais seulement en UDP|Non : sauf pour la boucle locale

§TP|Serveur primaire qui ne résout pas pour Internet
options {
  recursion no;
  allow-recursion { none; };
};
?Pourquoi cette configuration sur un primaire ?|Il ne doit répondre que pour sa zone|Il doit répondre à tous les noms d'Internet|Il doit copier la racine|Il doit servir de redirecteur
?Quel flag disparaît des réponses ?|ra : récursion disponible|aa : réponse autoritaire|rd : récursion demandée|qr : réponse
?Ce serveur répond-il encore pour sa zone ?|Oui : le rôle autoritaire est conservé|Non : il ne répond plus à personne|Oui : mais seulement aux esclaves|Non : sauf pour les alias
?Un client qui n'a que ce DNS peut-il ouvrir un site externe ?|Non : les noms externes ne sont plus résolus|Oui : il passe par la racine|Oui : le cache le fait à sa place|Non : sauf avec TCP

§TP|Esclave sécurisé avec TSIG
key "cle-tp" { algorithm hmac-sha256; secret "cle_en_base64"; };
// Sur le maître
zone "rtx.iut.caen.fr.test" {
  type master; file "db.rtx.iut.caen.fr.test";
  allow-transfer { key cle-tp; };
  notify yes;
};
// Sur l'esclave
server 172.16.10.1 { keys { cle-tp; }; };
zone "rtx.iut.caen.fr.test" {
  type slave; masters { 172.16.10.1; }; file "bak.rtx";
};
?Que contient le bloc « key » ?|Un secret partagé entre maître et esclave|La clé publique du maître seul|Le mot de passe des clients|Le certificat de la zone
?Que garantit « allow-transfer { key cle-tp; } » ?|Seul le détenteur de la clé copie la zone|Seuls les clients de la zone font des requêtes|La zone est chiffrée sur le réseau|La zone est signée par DNSSEC
?Que fait « server ... { keys { cle-tp; }; } » sur l'esclave ?|Il signe ses échanges avec le maître|Il déclare le maître comme esclave|Il interdit les transferts incrémentaux|Il choisit le port de transfert
?TSIG chiffre-t-il les données de la zone ?|Non : il authentifie et protège l'intégrité|Oui : tout le transfert est chiffré|Oui : mais seulement les NS|Non : il se limite à compresser
?Que fait « notify yes » ?|Le maître prévient l'esclave d'un changement|L'esclave prévient le maître d'un changement|Le client est prévenu du TTL|Le cache est vidé à chaque requête

§TP|Configuration d'un client Linux
# /etc/resolv.conf
nameserver 172.16.10.1
nameserver 172.16.10.2
search rtx.iut.caen.fr.test
# /etc/nsswitch.conf
hosts: files dns
?Pourquoi deux lignes nameserver ?|Le second prend le relais si le premier tombe|Les deux sont interrogés en même temps|Le second sert pour la résolution inverse|Le second est réservé aux transferts
?Que fait la ligne « search » ?|Elle complète les noms courts avec ce domaine|Elle choisit le serveur racine utilisé|Elle active la résolution inverse|Elle limite la recherche aux zones locales
?Que signifie « hosts: files dns » ?|Consulter /etc/hosts puis le DNS|Consulter le DNS puis /etc/hosts|Copier /etc/hosts dans le cache|Ignorer /etc/hosts
?Pourquoi nameserver contient-il une adresse IP ?|Un nom devrait lui-même être résolu|Un nom est refusé par le port 53|Une IP est plus rapide en UDP|Une IP active la récursion
?Pourquoi préférer .test à .local pour les essais ?|.local est utilisé par mDNS|.local est réservé à la racine|.test est un TLD pays officiel|.test est signé par DNSSEC

§TP|Zones vides : réponse à dig -x
# empty-zones-enable no
$ dig -x 10.0.0.10
;; status: NXDOMAIN   ;; Query time: 763 msec
;; AUTHORITY: 10.in-addr.arpa. SOA prisoner.iana.org.
# empty-zones-enable yes
$ dig -x 172.16.0.11
;; status: NXDOMAIN   ;; flags: qr aa rd ra   ;; Query time: 0 msec
;; AUTHORITY: 16.172.IN-ADDR.ARPA. SOA 16.172.IN-ADDR.ARPA.
?Pourquoi 763 ms sans zones vides ?|BIND a interrogé des serveurs sur Internet|BIND a transféré la zone depuis le maître|Le cache était vide et local|Le client a attendu le DHCP
?Que montre le flag aa en seconde capture ?|BIND a répondu lui-même, avec autorité|La réponse vient du serveur racine|La réponse est tronquée|Le cache a été vidé
?Quel est l'intérêt des zones vides ?|Éviter des requêtes inutiles vers la racine|Chiffrer les réponses vers les clients|Accélérer les transferts de zone|Remplacer la zone racine
?Que se passe-t-il si on configure sa propre zone 16.172.in-addr.arpa ?|Elle remplace la zone vide automatique|La zone vide reste prioritaire|BIND refuse de démarrer|Les deux zones sont fusionnées
`;
