/* Doğrulanabilir futbol bilgileri. Sorular buradan üretilir (soru.js). Tek yanlış satır birçok soruyu bozar: değiştirirken kaynaktan bak, sonra node arac/kontrol.js */
const Veri=(()=>{
/* ülke: kod|İngilizce|Türkçe|bayrak */
const ULKE={};`ARG|Argentina|Arjantin|🇦🇷
BRA|Brazil|Brezilya|🇧🇷
FRA|France|Fransa|🇫🇷
GER|Germany|Almanya|🇩🇪
ITA|Italy|İtalya|🇮🇹
ESP|Spain|İspanya|🇪🇸
ENG|England|İngiltere|🏴󠁧󠁢󠁥󠁮󠁧󠁿
POR|Portugal|Portekiz|🇵🇹
NED|Netherlands|Hollanda|🇳🇱
BEL|Belgium|Belçika|🇧🇪
URU|Uruguay|Uruguay|🇺🇾
CRO|Croatia|Hırvatistan|🇭🇷
TUR|Türkiye|Türkiye|🇹🇷
NOR|Norway|Norveç|🇳🇴
SWE|Sweden|İsveç|🇸🇪
DEN|Denmark|Danimarka|🇩🇰
POL|Poland|Polonya|🇵🇱
CZE|Czech Republic|Çekya|🇨🇿
UKR|Ukraine|Ukrayna|🇺🇦
SCO|Scotland|İskoçya|🏴󠁧󠁢󠁳󠁣󠁴󠁿
WAL|Wales|Galler|🏴󠁧󠁢󠁷󠁬󠁳󠁿
ROU|Romania|Romanya|🇷🇴
BIH|Bosnia and Herzegovina|Bosna-Hersek|🇧🇦
SVN|Slovenia|Slovenya|🇸🇮
GRE|Greece|Yunanistan|🇬🇷
SUI|Switzerland|İsviçre|🇨🇭
AUT|Austria|Avusturya|🇦🇹
RUS|Russia|Rusya|🇷🇺
EGY|Egypt|Mısır|🇪🇬
MAR|Morocco|Fas|🇲🇦
ALG|Algeria|Cezayir|🇩🇿
SEN|Senegal|Senegal|🇸🇳
NGA|Nigeria|Nijerya|🇳🇬
CMR|Cameroon|Kamerun|🇨🇲
CIV|Ivory Coast|Fildişi Sahili|🇨🇮
GHA|Ghana|Gana|🇬🇭
GAB|Gabon|Gabon|🇬🇦
LBR|Liberia|Liberya|🇱🇷
RSA|South Africa|Güney Afrika|🇿🇦
CHI|Chile|Şili|🇨🇱
COL|Colombia|Kolombiya|🇨🇴
MEX|Mexico|Meksika|🇲🇽
CRC|Costa Rica|Kosta Rika|🇨🇷
USA|United States|ABD|🇺🇸
JPN|Japan|Japonya|🇯🇵
KOR|South Korea|Güney Kore|🇰🇷
AUS|Australia|Avustralya|🇦🇺
CAN|Canada|Kanada|🇨🇦
QAT|Qatar|Katar|🇶🇦
KSA|Saudi Arabia|Suudi Arabistan|🇸🇦
HUN|Hungary|Macaristan|🇭🇺
URS|Soviet Union|Sovyetler Birliği|
FRG|West Germany|Batı Almanya|
TCH|Czechoslovakia|Çekoslovakya|
YUG|Yugoslavia|Yugoslavya|
KRJ|South Korea and Japan|Güney Kore ve Japonya|
UCM|USA, Canada and Mexico|ABD, Kanada ve Meksika|
BNL|Belgium and the Netherlands|Belçika ve Hollanda|
ASU|Austria and Switzerland|Avusturya ve İsviçre|
PUK|Poland and Ukraine|Polonya ve Ukrayna|`.split('\n').forEach(s=>{const[k,en,tr,b]=s.split('|');ULKE[k]={k,en,tr,b}});
/* kulüp: ad|kısa|ülke|desen|renk1|renk2|renk3|stat|TR ad. Desen: duz cubuk yari bant capraz halka ceyrek. Armalar bizim çizimimizdir, gerçek logo değildir */
const KULUP={};`Real Madrid|RMA|ESP|duz|#ffffff|#c8a24a|#3a4ea0|Santiago Bernabéu
Barcelona|BAR|ESP|cubuk|#a3144a|#1c3f94|#f0c038|Camp Nou
Atlético Madrid|ATM|ESP|cubuk|#d0202e|#ffffff|#26356e|Metropolitano
Valencia|VAL|ESP|duz|#ffffff|#101010|#f08a1c|Mestalla
Sevilla|SEV|ESP|duz|#ffffff|#d0202e|#101010|Ramón Sánchez-Pizjuán
Villarreal|VIL|ESP|duz|#ffe11a|#1d4b9c|#1d4b9c|Estadio de la Cerámica
Real Sociedad|RSO|ESP|cubuk|#1d63b5|#ffffff|#f0c038|Reale Arena
Athletic Bilbao|ATH|ESP|cubuk|#d8202c|#ffffff|#101010|San Mamés
Real Betis|BET|ESP|cubuk|#128a4a|#ffffff|#f0c038|
Deportivo La Coruña|DEP|ESP|cubuk|#2a62b8|#ffffff|#6a3a90|Riazor
Celta Vigo|CEL|ESP|duz|#8cc4ea|#ffffff|#d0202e|
Mallorca|MLL|ESP|duz|#d0202e|#101010|#f0c038|
Málaga|MLG|ESP|cubuk|#4aa0dc|#ffffff|#1c3f7c|
Zaragoza|ZAR|ESP|duz|#ffffff|#1d4b9c|#d0202e|
Espanyol|ESY|ESP|cubuk|#1d78c8|#ffffff|#d0202e|
Levante|LEV|ESP|cubuk|#a3144a|#1c3f94|#f0c038|
Rayo Vallecano|RAY|ESP|capraz|#ffffff|#d8202c|#101010|
Sporting Gijón|SPG|ESP|cubuk|#d8202c|#ffffff|#1c3f7c|
Las Palmas|LPA|ESP|duz|#ffe11a|#1d63b5|#1d63b5|
Recreativo Huelva|REC|ESP|cubuk|#1d63b5|#ffffff|#101010|
Albacete|ALB|ESP|duz|#ffffff|#101010|#d0202e|
Leganés|LEG|ESP|cubuk|#1d63b5|#ffffff|#101010|
Real Oviedo|OVI|ESP|duz|#1d4b9c|#ffffff|#f0c038|
Eibar|EIB|ESP|cubuk|#a3144a|#1c3f94|#ffffff|
Manchester United|MUN|ENG|duz|#d8202c|#101010|#ffe11a|Old Trafford
Manchester City|MCI|ENG|duz|#6cabdd|#ffffff|#1c2c5b|Etihad Stadium
Liverpool|LIV|ENG|duz|#c8102e|#00a398|#f6eb61|Anfield
Chelsea|CHE|ENG|duz|#1d4ba8|#ffffff|#d8b03c|Stamford Bridge
Arsenal|ARS|ENG|duz|#e0202c|#ffffff|#a8842c|Emirates Stadium
Tottenham|TOT|ENG|duz|#ffffff|#132257|#132257|Tottenham Hotspur Stadium
Leicester City|LEI|ENG|duz|#1450a0|#ffffff|#f0b838|King Power Stadium
Everton|EVE|ENG|duz|#1d4ba8|#ffffff|#ffffff|
West Ham|WHU|ENG|duz|#7a263a|#7ac0e8|#f0c038|London Stadium
Newcastle United|NEW|ENG|cubuk|#181818|#ffffff|#40a8d8|St James' Park
Aston Villa|AVL|ENG|yari|#7a263a|#95bfe5|#ffe11a|Villa Park
Leeds United|LEE|ENG|duz|#ffffff|#1d4ba8|#ffe11a|Elland Road
Southampton|SOU|ENG|cubuk|#d8202c|#ffffff|#101010|St Mary's Stadium
Fulham|FUL|ENG|duz|#ffffff|#101010|#d8202c|Craven Cottage
Bolton Wanderers|BOL|ENG|duz|#ffffff|#1c3f7c|#d8202c|
West Bromwich Albion|WBA|ENG|cubuk|#1c2c6b|#ffffff|#128a4a|
Middlesbrough|MID|ENG|bant|#d8202c|#ffffff|#101010|
Stoke City|STK|ENG|cubuk|#d8202c|#ffffff|#1c3f7c|
Blackburn Rovers|BLA|ENG|yari|#1d63b5|#ffffff|#d8202c|
Nottingham Forest|NFO|ENG|duz|#d8202c|#ffffff|#ffffff|City Ground
Crystal Palace|CRY|ENG|cubuk|#1d4ba8|#c8202c|#ffffff|Selhurst Park
Derby County|DER|ENG|duz|#ffffff|#101010|#101010|
QPR|QPR|ENG|halka|#1d63b5|#ffffff|#1d63b5|
Bournemouth|BOU|ENG|cubuk|#c8202c|#101010|#ffffff|
Preston North End|PNE|ENG|duz|#ffffff|#1c2c5b|#1c2c5b|
Birmingham City|BIR|ENG|duz|#1d4ba8|#ffffff|#ffffff|
Barnet|BRN|ENG|capraz|#f08a1c|#101010|#101010|
Norwich City|NOR|ENG|duz|#ffe11a|#128a4a|#128a4a|Carrow Road
Leyton Orient|LEY|ENG|duz|#d8202c|#ffffff|#ffffff|
Millwall|MIL|ENG|duz|#1c2c5b|#ffffff|#ffffff|The Den
Juventus|JUV|ITA|cubuk|#101010|#ffffff|#d8b03c|Allianz Stadium
AC Milan|MIL|ITA|cubuk|#c8102e|#101010|#ffffff|San Siro
Inter|INT|ITA|cubuk|#1450a8|#101010|#d8b03c|San Siro
Roma|ROM|ITA|yari|#8e1f2f|#f0a020|#ffffff|Stadio Olimpico
Lazio|LAZ|ITA|duz|#8cc8f0|#ffffff|#d8b03c|Stadio Olimpico
Napoli|NAP|ITA|duz|#1a8cd8|#ffffff|#ffffff|Diego Armando Maradona
Fiorentina|FIO|ITA|duz|#5a2d91|#ffffff|#d8202c|Artemio Franchi
Parma|PAR|ITA|bant|#ffe11a|#1d4b9c|#ffffff|Ennio Tardini
Sampdoria|SAM|ITA|bant|#1d5cb0|#ffffff|#d8202c|
Udinese|UDI|ITA|cubuk|#101010|#ffffff|#a0a0a0|
Torino|TOR|ITA|duz|#8a1f2c|#ffffff|#d8b03c|
Bologna|BOL|ITA|cubuk|#a82030|#1c2c5b|#ffffff|
Genoa|GEN|ITA|yari|#a82030|#1c2c5b|#f0c038|
Brescia|BRE|ITA|capraz|#1d5cb0|#ffffff|#ffffff|
Palermo|PAL|ITA|duz|#f0a0c0|#101010|#101010|
Atalanta|ATA|ITA|cubuk|#1d63b5|#101010|#ffffff|
Vicenza|VIC|ITA|cubuk|#d8202c|#ffffff|#ffffff|
Reggina|REG|ITA|duz|#8a1f2c|#ffffff|#ffffff|
Salernitana|SAL|ITA|duz|#7a2030|#ffffff|#ffffff|
Pescara|PES|ITA|cubuk|#4aa0dc|#ffffff|#1c2c5b|
Como|COM|ITA|duz|#1d63b5|#ffffff|#ffffff|
Venezia|VEN|ITA|yari|#f08a1c|#128a4a|#101010|
Novara|NOV|ITA|duz|#1d63b5|#ffffff|#ffffff|
Bayern Munich|BAY|GER|ceyrek|#d8102c|#ffffff|#1d63b5|Allianz Arena|Bayern Münih
Borussia Dortmund|BVB|GER|duz|#ffe11a|#101010|#101010|Signal Iduna Park
Bayer Leverkusen|B04|GER|yari|#e0202c|#101010|#ffffff|BayArena
Schalke 04|S04|GER|duz|#1450a8|#ffffff|#ffffff|Veltins-Arena
Werder Bremen|SVW|GER|duz|#128a4a|#ffffff|#ffffff|Weserstadion
Wolfsburg|WOB|GER|duz|#5cb030|#ffffff|#ffffff|Volkswagen Arena
Hamburg|HSV|GER|duz|#1d5cb0|#ffffff|#101010|Volksparkstadion
Eintracht Frankfurt|SGE|GER|yari|#e0202c|#101010|#ffffff|Deutsche Bank Park
Borussia Mönchengladbach|BMG|GER|duz|#ffffff|#101010|#128a4a|Borussia-Park
Kaiserslautern|FCK|GER|duz|#c8102e|#ffffff|#ffffff|Fritz-Walter-Stadion
Nürnberg|FCN|GER|duz|#8a1f2c|#101010|#ffffff|
Hoffenheim|TSG|GER|duz|#1d63b5|#ffffff|#ffffff|
Karlsruhe|KSC|GER|duz|#1d63b5|#ffffff|#ffffff|
Chemnitz|CFC|GER|duz|#6cb0e0|#ffffff|#ffffff|
Stuttgart|VFB|GER|bant|#ffffff|#e0202c|#101010|
PSG|PSG|FRA|duz|#1c2c5b|#d8202c|#ffffff|Parc des Princes
Marseille|OM|FRA|duz|#ffffff|#30a0dc|#d8b03c|Vélodrome
Lyon|OL|FRA|yari|#1c3f94|#d8202c|#ffffff|Groupama Stadium
Monaco|ASM|FRA|capraz|#e0202c|#ffffff|#d8b03c|Stade Louis II
Lille|LIL|FRA|duz|#e0202c|#1c2c5b|#ffffff|
Saint-Étienne|STE|FRA|duz|#128a4a|#ffffff|#ffffff|Geoffroy-Guichard
Bordeaux|BOR|FRA|duz|#1c2c5b|#ffffff|#ffffff|
Nantes|NAN|FRA|duz|#ffe11a|#128a4a|#128a4a|
Nice|NIC|FRA|cubuk|#d8202c|#101010|#ffffff|
Rennes|REN|FRA|yari|#d8202c|#101010|#ffffff|
Metz|MET|FRA|duz|#7a2038|#ffffff|#ffffff|
Cannes|CAN|FRA|duz|#d8202c|#ffffff|#ffffff|
Nancy|NCY|FRA|duz|#ffffff|#d8202c|#d8202c|
Le Mans|LEM|FRA|duz|#d8202c|#ffe11a|#101010|
Guingamp|GUI|FRA|duz|#d8202c|#101010|#ffffff|
Bastia|BAS|FRA|duz|#1d4ba8|#ffffff|#101010|
Brest|BRS|FRA|duz|#e0202c|#ffffff|#ffffff|
Boulogne|BLG|FRA|duz|#d8202c|#101010|#ffffff|
Caen|CAE|FRA|yari|#d8202c|#1d4ba8|#ffffff|
Le Havre|HAC|FRA|duz|#8cc8f0|#1c2c5b|#1c2c5b|
Quimper|QUI|FRA|duz|#1d63b5|#ffffff|#ffffff|
Paris FC|PFC|FRA|duz|#1c2c5b|#30a0dc|#ffffff|
Olympique Alès|ALE|FRA|duz|#1d63b5|#ffffff|#ffffff|
Dijon|DIJ|FRA|duz|#d8202c|#ffffff|#101010|
Ajax|AJA|NED|bant|#ffffff|#d8202c|#101010|Johan Cruyff Arena
PSV|PSV|NED|cubuk|#e0202c|#ffffff|#101010|Philips Stadion
Feyenoord|FEY|NED|yari|#e0202c|#ffffff|#101010|De Kuip
Groningen|GRO|NED|bant|#ffffff|#128a4a|#128a4a|
Heerenveen|HEE|NED|cubuk|#1d5cb0|#ffffff|#d8202c|
Vitesse|VIT|NED|cubuk|#ffe11a|#101010|#101010|
Willem II|WIL|NED|cubuk|#d8202c|#ffffff|#1c3f7c|
Haarlem|HAA|NED|duz|#d8202c|#1d63b5|#ffffff|
Den Bosch|DBO|NED|duz|#1d4b9c|#ffffff|#ffffff|
Fortuna Sittard|FOR|NED|duz|#ffe11a|#128a4a|#128a4a|
Benfica|BEN|POR|duz|#e0202c|#ffffff|#d8b03c|Estádio da Luz
Porto|FCP|POR|cubuk|#1d5cb0|#ffffff|#d8b03c|Estádio do Dragão
Sporting CP|SCP|POR|halka|#128a4a|#ffffff|#d8b03c|José Alvalade
Marítimo|MAR|POR|yari|#128a4a|#d8202c|#ffffff|
Rio Ave|RIO|POR|cubuk|#128a4a|#ffffff|#ffffff|
Vitória Guimarães|VSC|POR|duz|#ffffff|#101010|#101010|
Estrela da Amadora|EST|POR|yari|#d8202c|#128a4a|#ffffff|
Galatasaray|GS|TUR|yari|#a90432|#fdb912|#fdb912|RAMS Park
Fenerbahçe|FB|TUR|cubuk|#ffe11a|#1c2c6b|#ffffff|Şükrü Saracoğlu
Beşiktaş|BJK|TUR|cubuk|#101010|#ffffff|#d8202c|Tüpraş Stadyumu
Trabzonspor|TS|TUR|cubuk|#7a1f3a|#5cb0e0|#ffffff|Papara Park
Başakşehir|IBFK|TUR|duz|#f07020|#1c2c5b|#1c2c5b|
Bursaspor|BUR|TUR|cubuk|#128a4a|#ffffff|#ffffff|
Antalyaspor|ANT|TUR|cubuk|#d8202c|#ffffff|#ffffff|
Konyaspor|KON|TUR|duz|#128a4a|#ffffff|#ffffff|
Sakaryaspor|SAK|TUR|yari|#128a4a|#101010|#ffffff|
Manisaspor|MAN|TUR|yari|#101010|#ffffff|#ffffff|
Eskişehirspor|ESK|TUR|cubuk|#d8202c|#101010|#ffffff|
Kasımpaşa|KAS|TUR|duz|#1c2c6b|#ffffff|#ffffff|
Sivasspor|SVS|TUR|cubuk|#d8202c|#ffffff|#ffffff|
Adana Demirspor|ADS|TUR|yari|#4aa0dc|#1c2c5b|#ffffff|
Celtic|CEL|SCO|halka|#128a4a|#ffffff|#ffffff|Celtic Park
Rangers|RFC|SCO|duz|#1d4ba8|#ffffff|#d8202c|Ibrox
Anderlecht|AND|BEL|duz|#5a2d91|#ffffff|#ffffff|
Club Brugge|CLB|BEL|cubuk|#1d5cb0|#101010|#ffffff|
Genk|GNK|BEL|duz|#1d5cb0|#ffffff|#ffffff|
Charleroi|CHA|BEL|cubuk|#101010|#ffffff|#ffffff|
Beveren|BEV|BEL|duz|#ffe11a|#1d4b9c|#1d4b9c|
Roeselare|ROE|BEL|cubuk|#ffffff|#101010|#101010|
Red Bull Salzburg|RBS|AUT|duz|#ffffff|#d8202c|#ffe11a|
Basel|FCB|SUI|yari|#d8202c|#1d4b9c|#f0c038|
Dynamo Kyiv|DYN|UKR|duz|#ffffff|#1d5cb0|#1d5cb0||Dinamo Kiev
Metalurh Donetsk|MET|UKR|duz|#1d63b5|#ffffff|#ffffff|
Shakhtar Donetsk|SHA|UKR|cubuk|#f07020|#101010|#ffffff||Şahtar Donetsk
Dinamo Zagreb|DZG|CRO|duz|#1d4ba8|#ffffff|#ffffff|
Hajduk Split|HAJ|CRO|duz|#ffffff|#1d4ba8|#d8202c|
Inter Zaprešić|ZAP|CRO|duz|#1d63b5|#ffe11a|#ffffff|
Zrinjski Mostar|ZRI|BIH|duz|#ffffff|#d8202c|#1d4ba8|
Željezničar|ZEL|BIH|duz|#1d63b5|#ffffff|#ffffff|
Teplice|TEP|CZE|duz|#ffe11a|#1d4b9c|#1d4b9c|
Sparta Prague|SPA|CZE|duz|#7a1f2c|#f0c038|#1d4b9c||Sparta Prag
Dukla Prague|DUK|CZE|duz|#7a1f2c|#ffe11a|#ffffff||Dukla Prag
Chmel Blšany|BLS|CZE|duz|#128a4a|#ffffff|#ffffff|
Olimpija Ljubljana|OLI|SVN|duz|#128a4a|#ffffff|#ffffff|
Lech Poznań|LPO|POL|duz|#1d5cb0|#ffffff|#ffffff|
Znicz Pruszków|ZNI|POL|duz|#d8202c|#ffe11a|#ffffff|
Bryne|BRY|NOR|duz|#d8202c|#ffffff|#ffffff|
Molde|MOL|NOR|duz|#1d5cb0|#ffffff|#ffffff|
Strømsgodset|SIF|NOR|duz|#1c2c5b|#ffffff|#ffffff|
Malmö FF|MFF|SWE|duz|#7cc0ec|#ffffff|#ffffff|
Pafos|PAF|GRE|duz|#1d63b5|#ffffff|#ffffff|
Olympiacos|OLY|GRE|cubuk|#d8202c|#ffffff|#ffffff|Karaiskakis||
Panathinaikos|PAO|GRE|duz|#128a4a|#ffffff|#ffffff|
AEK Athens|AEK|GRE|duz|#ffe11a|#101010|#101010||AEK Atina
Steaua București|STE|ROU|yari|#d8202c|#1d4ba8|#ffe11a||Steaua Bükreş
Farul Constanța|FAR|ROU|duz|#1d5cb0|#ffffff|#ffffff||Farul Köstence
Sportul Studențesc|SPO|ROU|duz|#ffffff|#101010|#101010|
Red Star Belgrade|CZV|YUG|cubuk|#d8202c|#ffffff|#ffffff||Kızılyıldız
Anzhi Makhachkala|ANZ|RUS|duz|#128a4a|#ffe11a|#ffffff||Anji Mahaçkale
CSKA Moscow|CSK|RUS|yari|#d8202c|#1d4ba8|#ffffff||CSKA Moskova
Zenit|ZEN|RUS|duz|#30a0dc|#ffffff|#ffffff|
Boca Juniors|BOC|ARG|bant|#1c3f94|#ffc81a|#ffffff|La Bombonera
River Plate|RIV|ARG|capraz|#ffffff|#d8202c|#101010|Monumental
Independiente|IND|ARG|duz|#d8202c|#ffffff|#ffffff|
Racing Club|RAC|ARG|cubuk|#6cc0ec|#ffffff|#ffffff|
Newell's Old Boys|NOB|ARG|yari|#d8202c|#101010|#ffffff|
Rosario Central|ROS|ARG|cubuk|#1c3f94|#ffe11a|#ffffff|
Estudiantes|EDL|ARG|cubuk|#d8202c|#ffffff|#101010|
Argentinos Juniors|ARJ|ARG|capraz|#d8202c|#ffffff|#ffffff|
Defensa y Justicia|DYJ|ARG|duz|#ffe11a|#128a4a|#128a4a|
Santos|SAN|BRA|duz|#ffffff|#101010|#101010|Vila Belmiro
Flamengo|FLA|BRA|halka|#d8202c|#101010|#ffffff|Maracanã
Fluminense|FLU|BRA|cubuk|#7a1f3a|#128a4a|#ffffff|Maracanã
Corinthians|COR|BRA|duz|#ffffff|#101010|#d8202c|
São Paulo|SAO|BRA|bant|#ffffff|#d8202c|#101010|Morumbi
Palmeiras|PAL|BRA|duz|#128a4a|#ffffff|#ffffff|
Cruzeiro|CRU|BRA|duz|#1d4ba8|#ffffff|#ffffff|
Grêmio|GRE|BRA|cubuk|#30a0dc|#101010|#ffffff|
Internacional|SCI|BRA|duz|#d8202c|#ffffff|#ffffff|
Atlético Mineiro|CAM|BRA|cubuk|#101010|#ffffff|#ffffff|
Vasco da Gama|VAS|BRA|capraz|#101010|#ffffff|#d8202c|
Botafogo|BOT|BRA|cubuk|#101010|#ffffff|#ffffff|
Vitória|VIT|BRA|halka|#d8202c|#101010|#ffffff|
Figueirense|FIG|BRA|cubuk|#101010|#ffffff|#128a4a|
Fortaleza|FTZ|BRA|halka|#1d4ba8|#d8202c|#ffffff|
Nacional|NAC|URU|duz|#ffffff|#1d4ba8|#d8202c|
Danubio|DAN|URU|capraz|#ffffff|#101010|#101010|
Montevideo Wanderers|WAN|URU|cubuk|#101010|#ffffff|#ffffff|
Cobreloa|COB|CHI|duz|#f07020|#ffffff|#ffffff|
Colo-Colo|CCO|CHI|duz|#ffffff|#101010|#101010|
Millonarios|MLO|COL|duz|#1d5cb0|#ffffff|#ffffff|
Saprissa|SAP|CRC|duz|#6a1f4a|#ffffff|#ffffff|
Pumas UNAM|PUM|MEX|duz|#1c2c5b|#d8b03c|#d8b03c|
Querétaro|QUE|MEX|cubuk|#1d5cb0|#101010|#ffffff|
LA Galaxy|LAG|USA|capraz|#ffffff|#1c2c5b|#f0c038|
LAFC|LAF|USA|duz|#101010|#c8a24a|#c8a24a|
Inter Miami|MIA|USA|duz|#f4b4cc|#101010|#101010|
New York City|NYC|USA|duz|#6cabdd|#1c2c5b|#f07020|
New York Red Bulls|NYR|USA|yari|#ffffff|#d8202c|#1c2c5b|
Chicago Fire|CHI|USA|bant|#c8202c|#ffffff|#1c2c5b|
DC United|DCU|USA|duz|#101010|#d8202c|#ffffff|
Orlando City|ORL|USA|duz|#5a2d91|#f0c038|#ffffff|
Montreal Impact|MTL|CAN|cubuk|#1d5cb0|#101010|#ffffff|
Phoenix Rising|PHX|USA|duz|#a82030|#101010|#ffffff|
Los Angeles Aztecs|AZT|USA|duz|#f07020|#ffffff|#ffffff|
Washington Diplomats|DIP|USA|duz|#d8202c|#ffffff|#1c2c5b|
Al-Nassr|NAS|KSA|duz|#ffe11a|#1d4ba8|#1d4ba8|
Al-Hilal|HIL|KSA|duz|#1d4ba8|#ffffff|#ffffff|
Al-Ittihad|ITT|KSA|cubuk|#ffe11a|#101010|#101010|
Al-Ahli|AHL|KSA|duz|#128a4a|#ffffff|#ffffff|
Al-Shabab|SHB|KSA|duz|#ffffff|#101010|#f07020|
Al-Qadsiah|QAD|KSA|duz|#d8202c|#ffe11a|#ffffff|
Al Sadd|SAD|QAT|duz|#ffffff|#101010|#101010|
Al-Duhail|DUH|QAT|duz|#d8202c|#ffffff|#ffffff|
Al-Arabi|ARA|QAT|duz|#d8202c|#ffffff|#ffffff|
Al-Shamal|SHM|QAT|duz|#ffe11a|#101010|#101010|
Al-Gharafa|GHA|QAT|duz|#ffe11a|#1d4ba8|#1d4ba8|
Qatar SC|QSC|QAT|duz|#ffe11a|#101010|#101010|
Shabab Al Ahli|SAA|KSA|duz|#d8202c|#128a4a|#ffffff|
Emirates Club|EMC|KSA|duz|#128a4a|#ffffff|#ffffff|
Bunyodkor|BUN|RUS|duz|#ffe11a|#1d4ba8|#1d4ba8|
Al Mokawloon|MOK|EGY|duz|#f0c038|#101010|#101010|
Shanghai Shenhua|SHE|KOR|duz|#1d4ba8|#ffffff|#ffffff|
Shanghai SIPG|SIP|KOR|duz|#d8202c|#ffffff|#ffffff|
Beijing Guoan|BJG|KOR|duz|#128a4a|#ffe11a|#ffffff|
Guangzhou Evergrande|GZE|KOR|duz|#d8202c|#ffe11a|#ffffff|
Hebei|HEB|KOR|duz|#d8202c|#ffe11a|#ffffff|
Qingdao Huanghai|QDH|KOR|duz|#ffe11a|#1d4ba8|#ffffff|
Vissel Kobe|KOB|JPN|duz|#8a1f3c|#ffffff|#101010|
Sagan Tosu|TOS|JPN|duz|#30a0dc|#f4a0c0|#ffffff|
Melbourne Victory|MVC|AUS|capraz|#1c2c5b|#ffffff|#ffffff|
Western Sydney|WSW|AUS|halka|#d8202c|#101010|#ffffff|
Mumbai City|MUM|AUS|duz|#6cabdd|#ffffff|#ffffff|
Sunderland|SUN|ENG|cubuk|#d8202c|#ffffff|#101010|Stadium of Light
Wolverhampton|WOL|ENG|duz|#f9a01b|#101010|#101010|Molineux`.split('\n').forEach(s=>{const[ad,kod,ul,ds,r1,r2,r3,stat,tr]=s.split('|');KULUP[ad]={ad,kod,ul,ds,r1,r2,r3,stat:stat||'',en:ad,tr:tr||ad}});
/* oyuncu|ülke|ün (1 herkes bilir, 2 orta, 3 zor)|kulüp yıl[L=kiralık],... — yıl: kulübe geldiği yıl. S = yılı tartışmalı, o geçiş sorulmaz */
const OYUNCU=`Lionel Messi|ARG|1|Barcelona 2004,PSG 2021,Inter Miami 2023
Cristiano Ronaldo|POR|1|Sporting CP 2002,Manchester United 2003,Real Madrid 2009,Juventus 2018,Manchester United 2021,Al-Nassr 2023
Neymar|BRA|1|Santos 2009,Barcelona 2013,PSG 2017,Al-Hilal 2023,Santos 2025
Kylian Mbappé|FRA|1|Monaco 2015,PSG 2017,Real Madrid 2024
Erling Haaland|NOR|1|Bryne 2016,Molde 2017,Red Bull Salzburg 2019,Borussia Dortmund 2020,Manchester City 2022
Mohamed Salah|EGY|1|Al Mokawloon 2010,Basel 2012,Chelsea 2014,Fiorentina 2015L,Roma 2015L,Roma 2016,Liverpool 2017,Trabzonspor 2026
Zlatan Ibrahimović|SWE|1|Malmö FF 1999,Ajax 2001,Juventus 2004,Inter 2006,Barcelona 2009,AC Milan 2010L,AC Milan 2011,PSG 2012,Manchester United 2016,LA Galaxy 2018,AC Milan 2020
David Beckham|ENG|1|Manchester United 1992,Preston North End 1995L,Real Madrid 2003,LA Galaxy 2007,AC Milan 2009L,PSG 2013
Zinedine Zidane|FRA|1|Cannes 1989,Bordeaux 1992,Juventus 1996,Real Madrid 2001
Ronaldo Nazário|BRA|1|Cruzeiro 1993,PSV 1994,Barcelona 1996,Inter 1997,Real Madrid 2002,AC Milan 2007,Corinthians 2009
Ronaldinho|BRA|1|Grêmio 1998,PSG 2001,Barcelona 2003,AC Milan 2008,Flamengo 2011,Atlético Mineiro 2012,Querétaro 2014,Fluminense 2015
Luís Figo|POR|1|Sporting CP 1989,Barcelona 1995,Real Madrid 2000,Inter 2005
Kaká|BRA|1|São Paulo 2001,AC Milan 2003,Real Madrid 2009,AC Milan 2013,Orlando City 2014
Andriy Shevchenko|UKR|2|Dynamo Kyiv 1994,AC Milan 1999,Chelsea 2006,AC Milan 2008L,Dynamo Kyiv 2009
Thierry Henry|FRA|1|Monaco 1994,Juventus 1999,Arsenal 1999,Barcelona 2007,New York Red Bulls 2010,Arsenal 2012L
Samuel Eto'o|CMR|2|Real Madrid 1997,Leganés 1997L,Espanyol 1999L,Mallorca 2000L,Mallorca 2000,Barcelona 2004,Inter 2009,Anzhi Makhachkala 2011,Chelsea 2013,Everton 2014,Sampdoria 2015,Antalyaspor 2015,Konyaspor 2018,Qatar SC 2018
Didier Drogba|CIV|1|Le Mans 1998,Guingamp 2002,Marseille 2003,Chelsea 2004,Shanghai Shenhua 2012,Galatasaray 2013,Chelsea 2014,Montreal Impact 2015,Phoenix Rising 2017
Wesley Sneijder|NED|1|Ajax 2002,Real Madrid 2007,Inter 2009,Galatasaray 2013,Nice 2017,Al-Gharafa 2018
Robin van Persie|NED|1|Feyenoord 2001,Arsenal 2004,Manchester United 2012,Fenerbahçe 2015,Feyenoord 2018
Arjen Robben|NED|1|Groningen 2000,PSV 2002,Chelsea 2004,Real Madrid 2007,Bayern Munich 2009,Groningen 2020
Luis Suárez|URU|1|Nacional 2005,Groningen 2006,Ajax 2007,Liverpool 2011,Barcelona 2014,Atlético Madrid 2020,Nacional 2022,Grêmio 2023,Inter Miami 2024
Edinson Cavani|URU|1|Danubio 2005,Palermo 2007,Napoli 2010,PSG 2013,Manchester United 2020,Valencia 2022,Boca Juniors 2023
Robert Lewandowski|POL|1|Znicz Pruszków 2006,Lech Poznań 2008,Borussia Dortmund 2010,Bayern Munich 2014,Barcelona 2022,Chicago Fire 2026
Antoine Griezmann|FRA|1|Real Sociedad 2009,Atlético Madrid 2014,Barcelona 2019,Atlético Madrid 2021L,Atlético Madrid 2022,Orlando City 2026
Fernando Torres|ESP|1|Atlético Madrid 2001,Liverpool 2007,Chelsea 2011,AC Milan 2014,Atlético Madrid 2015L,Sagan Tosu 2018
Cesc Fàbregas|ESP|1|Arsenal 2003,Barcelona 2011,Chelsea 2014,Monaco 2019,Como 2022
Eden Hazard|BEL|1|Lille 2007,Chelsea 2012,Real Madrid 2019
Kevin De Bruyne|BEL|1|Genk 2008,Chelsea 2012,Werder Bremen 2012L,Wolfsburg 2014,Manchester City 2015,Napoli 2025
Romelu Lukaku|BEL|1|Anderlecht 2009,Chelsea 2011,West Bromwich Albion 2012L,Everton 2013L,Everton 2014,Manchester United 2017,Inter 2019,Chelsea 2021,Inter 2022L,Roma 2023L,Napoli 2024,Fenerbahçe 2026
Harry Kane|ENG|1|Tottenham 2009,Leyton Orient 2011L,Millwall 2012L,Norwich City 2012L,Leicester City 2013L,Bayern Munich 2023
Gareth Bale|WAL|1|Southampton 2006,Tottenham 2007,Real Madrid 2013,Tottenham 2020L,LAFC 2022
Luka Modrić|CRO|1|Dinamo Zagreb 2003,Zrinjski Mostar 2003L,Inter Zaprešić 2004L,Tottenham 2008,Real Madrid 2012,AC Milan 2025
Toni Kroos|GER|1|Bayern Munich 2007,Bayer Leverkusen 2009L,Real Madrid 2014
Mesut Özil|GER|1|Schalke 04 2006,Werder Bremen 2008,Real Madrid 2010,Arsenal 2013,Fenerbahçe 2021,Başakşehir 2022
Karim Benzema|FRA|1|Lyon 2004,Real Madrid 2009,Al-Ittihad 2023,Al-Hilal 2026
Paul Pogba|FRA|1|Manchester United 2011,Juventus 2012,Manchester United 2016,Juventus 2022,Monaco 2025
Philippe Coutinho|BRA|1|Vasco da Gama 2008L,Inter 2008,Espanyol 2012L,Liverpool 2013,Barcelona 2018,Bayern Munich 2019L,Aston Villa 2022L,Aston Villa 2022,Al-Duhail 2023L,Vasco da Gama 2024L,Vasco da Gama 2025,Santos 2026
Alexis Sánchez|CHI|1|Cobreloa 2005,Udinese 2006,Colo-Colo 2006L,River Plate 2007L,Barcelona 2011,Arsenal 2014,Manchester United 2018,Inter 2019L,Inter 2020,Marseille 2022,Inter 2023,Udinese 2024,Sevilla 2025,Montreal Impact 2026
Ángel Di María|ARG|1|Rosario Central 2005,Benfica 2007,Real Madrid 2010,Manchester United 2014,PSG 2015,Juventus 2022,Benfica 2023,Rosario Central 2025
Carlos Tevez|ARG|1|Boca Juniors 2001,Corinthians 2005,West Ham 2006,Manchester United 2007S,Manchester City 2009,Juventus 2013,Boca Juniors 2015,Shanghai Shenhua 2016,Boca Juniors 2018
Sergio Agüero|ARG|1|Independiente 2003,Atlético Madrid 2006,Manchester City 2011,Barcelona 2021
Gonzalo Higuaín|ARG|1|River Plate 2005,Real Madrid 2007,Napoli 2013,Juventus 2016,AC Milan 2018L,Chelsea 2019L,Inter Miami 2020
Hernán Crespo|ARG|2|River Plate 1993,Parma 1996,Lazio 2000,Inter 2002,Chelsea 2003,AC Milan 2004L,Inter 2006L,Inter 2008,Genoa 2009,Parma 2010
Gabriel Batistuta|ARG|2|Newell's Old Boys 1988,River Plate 1989,Boca Juniors 1990,Fiorentina 1991,Roma 2000,Inter 2003L,Al-Arabi 2003
Juan Sebastián Verón|ARG|2|Estudiantes 1994,Boca Juniors 1996,Sampdoria 1996,Parma 1998,Lazio 1999,Manchester United 2001,Chelsea 2003,Inter 2004L,Estudiantes 2006L
Fabio Cannavaro|ITA|1|Napoli 1992,Parma 1995,Inter 2002,Juventus 2004,Real Madrid 2006,Juventus 2009,Shabab Al Ahli 2010
Gianluigi Buffon|ITA|1|Parma 1995,Juventus 2001,PSG 2018,Juventus 2019,Parma 2021
Andrea Pirlo|ITA|1|Brescia 1995,Inter 1998,Reggina 1999L,Brescia 2001L,AC Milan 2001,Juventus 2011,New York City 2015
Roberto Baggio|ITA|2|Vicenza 1982,Fiorentina 1985,Juventus 1990,AC Milan 1995,Bologna 1997,Inter 1998,Brescia 2000
Pavel Nedvěd|CZE|2|Dukla Prague 1991,Sparta Prague 1992,Lazio 1996,Juventus 2001
Tomáš Rosický|CZE|2|Sparta Prague 1998,Borussia Dortmund 2001,Arsenal 2006,Sparta Prague 2016
Petr Čech|CZE|1|Chmel Blšany 1999,Sparta Prague 2001,Rennes 2002,Chelsea 2004,Arsenal 2015
Patrick Vieira|FRA|1|Cannes 1993,AC Milan 1995,Arsenal 1996,Juventus 2005,Inter 2006,Manchester City 2010
Claude Makélélé|FRA|2|Nantes 1991,Marseille 1997,Celta Vigo 1998,Real Madrid 2000,Chelsea 2003,PSG 2008
Nicolas Anelka|FRA|2|PSG 1996,Arsenal 1997,Real Madrid 1999,PSG 2000,Liverpool 2001L,Manchester City 2002,Fenerbahçe 2005,Bolton Wanderers 2006,Chelsea 2008,Shanghai Shenhua 2012,Juventus 2013L,West Bromwich Albion 2013,Mumbai City 2014
Franck Ribéry|FRA|1|Boulogne 2001,Olympique Alès 2002,Brest 2003,Metz 2004,Galatasaray 2005,Marseille 2005,Bayern Munich 2007,Fiorentina 2019,Salernitana 2021
Nani|POR|1|Sporting CP 2005,Manchester United 2007,Sporting CP 2014L,Fenerbahçe 2015,Valencia 2016,Lazio 2017L,Sporting CP 2018,Orlando City 2019,Venezia 2022,Melbourne Victory 2022,Adana Demirspor 2023,Estrela da Amadora 2024
Ricardo Quaresma|POR|1|Sporting CP 2001,Barcelona 2003,Porto 2004,Inter 2008,Chelsea 2009L,Beşiktaş 2010,Shabab Al Ahli 2013,Porto 2014,Beşiktaş 2015,Kasımpaşa 2019,Vitória Guimarães 2020
Pepe|POR|1|Marítimo 2001,Porto 2004,Real Madrid 2007,Beşiktaş 2017,Porto 2019
Ruud van Nistelrooy|NED|2|Den Bosch 1993,Heerenveen 1997,PSV 1998,Manchester United 2001,Real Madrid 2006,Hamburg 2010,Málaga 2011
Clarence Seedorf|NED|2|Ajax 1992,Sampdoria 1995,Real Madrid 1996,Inter 2000,AC Milan 2002,Botafogo 2012
Edgar Davids|NED|2|Ajax 1991,AC Milan 1996,Juventus 1997,Barcelona 2004L,Inter 2004,Tottenham 2005,Ajax 2007,Crystal Palace 2010,Barnet 2012
Patrick Kluivert|NED|2|Ajax 1994,AC Milan 1997,Barcelona 1998,Newcastle United 2004,Valencia 2005,PSV 2006,Lille 2007
Dennis Bergkamp|NED|1|Ajax 1986,Inter 1993,Arsenal 1995
Edwin van der Sar|NED|2|Ajax 1990,Juventus 1999,Fulham 2001,Manchester United 2005
Michael Owen|ENG|1|Liverpool 1996,Real Madrid 2004,Newcastle United 2005,Manchester United 2009,Stoke City 2012
Wayne Rooney|ENG|1|Everton 2002,Manchester United 2004,Everton 2017,DC United 2018,Derby County 2020
Rio Ferdinand|ENG|1|West Ham 1995,Bournemouth 1996L,Leeds United 2000,Manchester United 2002,QPR 2014
Ashley Cole|ENG|1|Arsenal 1999,Crystal Palace 2000L,Chelsea 2006,Roma 2014,LA Galaxy 2016,Derby County 2019
Michael Ballack|GER|2|Chemnitz 1995,Kaiserslautern 1997,Bayer Leverkusen 1999,Bayern Munich 2002,Chelsea 2006,Bayer Leverkusen 2010
Miroslav Klose|GER|1|Kaiserslautern 1999,Werder Bremen 2004,Bayern Munich 2007,Lazio 2011
Mario Götze|GER|1|Borussia Dortmund 2009,Bayern Munich 2013,Borussia Dortmund 2016,PSV 2020,Eintracht Frankfurt 2022
İlkay Gündoğan|GER|1|Nürnberg 2009,Borussia Dortmund 2011,Manchester City 2016,Barcelona 2023,Manchester City 2024,Galatasaray 2025
Mats Hummels|GER|1|Bayern Munich 2007,Borussia Dortmund 2008L,Borussia Dortmund 2009,Bayern Munich 2016,Borussia Dortmund 2019,Roma 2024
Hakan Çalhanoğlu|TUR|1|Karlsruhe 2011,Hamburg 2013,Bayer Leverkusen 2014,AC Milan 2017,Inter 2021
Arda Turan|TUR|1|Galatasaray 2005,Manisaspor 2006L,Atlético Madrid 2011,Barcelona 2015,Başakşehir 2018L,Galatasaray 2020
Arda Güler|TUR|1|Fenerbahçe 2021,Real Madrid 2023
Emre Belözoğlu|TUR|1|Galatasaray 1996,Inter 2001,Newcastle United 2005,Fenerbahçe 2008,Atlético Madrid 2012,Fenerbahçe 2013,Başakşehir 2015,Fenerbahçe 2019
Hakan Şükür|TUR|1|Sakaryaspor 1987,Bursaspor 1990,Galatasaray 1992,Torino 1995,Galatasaray 1995,Inter 2000,Parma 2002,Blackburn Rovers 2002,Galatasaray 2003
Nihat Kahveci|TUR|2|Beşiktaş 1997,Real Sociedad 2002,Villarreal 2006,Beşiktaş 2009
Tuncay Şanlı|TUR|2|Sakaryaspor 2000,Fenerbahçe 2002,Middlesbrough 2007,Stoke City 2009,Wolfsburg 2011,Bolton Wanderers 2011L,Bursaspor 2012
Burak Yılmaz|TUR|1|Antalyaspor 2002,Beşiktaş 2006,Manisaspor 2008,Fenerbahçe 2008,Eskişehirspor 2009L,Trabzonspor 2010,Galatasaray 2012,Beijing Guoan 2016,Trabzonspor 2017,Beşiktaş 2019S,Lille 2020,Fortuna Sittard 2022
Fernando Muslera|URU|1|Montevideo Wanderers 2004,Nacional 2007L,Lazio 2007,Galatasaray 2011,Estudiantes 2025
Radamel Falcao|COL|1|River Plate 2005,Porto 2009,Atlético Madrid 2011,Monaco 2013,Manchester United 2014L,Chelsea 2015L,Galatasaray 2019,Rayo Vallecano 2021,Millonarios 2024
Mauro Icardi|ARG|1|Sampdoria 2012,Inter 2013,PSG 2019L,PSG 2020,Galatasaray 2022L,Galatasaray 2023
Victor Osimhen|NGA|1|Wolfsburg 2017,Charleroi 2018L,Charleroi 2019,Lille 2019,Napoli 2020,Galatasaray 2024L,Galatasaray 2025
Edin Džeko|BIH|1|Željezničar 2003,Teplice 2005,Wolfsburg 2007,Manchester City 2011,Roma 2015L,Roma 2016,Inter 2021,Fenerbahçe 2023,Fiorentina 2025,Schalke 04 2026
Gheorghe Hagi|ROU|2|Farul Constanța 1982,Sportul Studențesc 1983,Steaua București 1987S,Real Madrid 1990,Brescia 1992,Barcelona 1994,Galatasaray 1996
Diego Maradona|ARG|1|Argentinos Juniors 1976,Boca Juniors 1981,Barcelona 1982,Napoli 1984,Sevilla 1992,Newell's Old Boys 1993,Boca Juniors 1995
Johan Cruyff|NED|2|Ajax 1964,Barcelona 1973,Los Angeles Aztecs 1979,Washington Diplomats 1980,Levante 1981L,Ajax 1981,Feyenoord 1983
Michel Platini|FRA|2|Nancy 1972,Saint-Étienne 1979,Juventus 1982
Marco van Basten|NED|2|Ajax 1982,AC Milan 1987
Ruud Gullit|NED|3|Haarlem 1979,Feyenoord 1982,PSV 1985,AC Milan 1987,Sampdoria 1993L,Sampdoria 1994,Chelsea 1995
Frank Rijkaard|NED|3|Ajax 1980,Zaragoza 1988L,AC Milan 1988S,Ajax 1993
Lothar Matthäus|GER|3|Borussia Mönchengladbach 1979,Bayern Munich 1984,Inter 1988,Bayern Munich 1992
Rivaldo|BRA|2|Palmeiras 1994,Deportivo La Coruña 1996,Barcelona 1997,AC Milan 2002,Cruzeiro 2004,Olympiacos 2004,AEK Athens 2007,Bunyodkor 2008
Roberto Carlos|BRA|1|Palmeiras 1993,Inter 1995,Real Madrid 1996,Fenerbahçe 2007,Corinthians 2010,Anzhi Makhachkala 2011
Adriano|BRA|2|Flamengo 2000,Inter 2001,Fiorentina 2002L,Parma 2002,Inter 2004,São Paulo 2008L,Flamengo 2009,Roma 2010,Corinthians 2011
Robinho|BRA|2|Santos 2002,Real Madrid 2005,Manchester City 2008,Santos 2010L,AC Milan 2010,Santos 2014L,Guangzhou Evergrande 2015,Atlético Mineiro 2016,Sivasspor 2018,Başakşehir 2019
Thiago Silva|BRA|1|Fluminense 2007,AC Milan 2009,PSG 2012,Chelsea 2020,Fluminense 2024,Porto 2026,Fluminense 2026
David Luiz|BRA|1|Vitória 2006,Benfica 2007,Chelsea 2011,PSG 2014,Chelsea 2016,Arsenal 2019,Flamengo 2021,Fortaleza 2025,Pafos 2025
Casemiro|BRA|1|São Paulo 2010,Real Madrid 2013,Porto 2014L,Manchester United 2022,Inter Miami 2026
Thibaut Courtois|BEL|1|Genk 2009,Chelsea 2011,Atlético Madrid 2011L,Real Madrid 2018
Keylor Navas|CRC|1|Saprissa 2005,Albacete 2010,Levante 2011L,Levante 2012,Real Madrid 2014,PSG 2019,Nottingham Forest 2023L,Newell's Old Boys 2025,Pumas UNAM 2025
David de Gea|ESP|1|Atlético Madrid 2009,Manchester United 2011,Fiorentina 2024
Iker Casillas|ESP|1|Real Madrid 1999,Porto 2015
Raúl|ESP|1|Real Madrid 1994,Schalke 04 2010,Al Sadd 2012
Xavi|ESP|1|Barcelona 1998,Al Sadd 2015
Andrés Iniesta|ESP|1|Barcelona 2002,Vissel Kobe 2018,Emirates Club 2023
David Villa|ESP|1|Sporting Gijón 2001,Zaragoza 2003,Valencia 2005,Barcelona 2010,Atlético Madrid 2013,New York City 2014,Vissel Kobe 2019
Gerard Piqué|ESP|1|Manchester United 2004,Zaragoza 2006L,Barcelona 2008
Xabi Alonso|ESP|1|Real Sociedad 1999,Eibar 2000L,Liverpool 2004,Real Madrid 2009,Bayern Munich 2014
Juan Mata|ESP|1|Valencia 2007,Chelsea 2011,Manchester United 2014,Galatasaray 2022,Vissel Kobe 2023,Western Sydney 2024,Melbourne Victory 2025
Santi Cazorla|ESP|2|Villarreal 2003,Recreativo Huelva 2006,Villarreal 2007,Málaga 2011,Arsenal 2012,Villarreal 2018,Al Sadd 2020,Real Oviedo 2023
Thiago Alcântara|ESP|1|Barcelona 2009,Bayern Munich 2013,Liverpool 2020
Javier Mascherano|ARG|2|River Plate 2003,Corinthians 2005,West Ham 2006,Liverpool 2007L,Liverpool 2008,Barcelona 2010,Hebei 2018,Estudiantes 2020L
Virgil van Dijk|NED|1|Groningen 2011,Celtic 2013,Southampton 2015,Liverpool 2018
Sadio Mané|SEN|1|Metz 2011,Red Bull Salzburg 2012,Southampton 2014,Liverpool 2016,Bayern Munich 2022,Al-Nassr 2023
Roberto Firmino|BRA|1|Figueirense 2009,Hoffenheim 2011,Liverpool 2015,Al-Ahli 2023,Al Sadd 2025
N'Golo Kanté|FRA|1|Boulogne 2011,Caen 2013,Leicester City 2015,Chelsea 2016,Al-Ittihad 2023,Fenerbahçe 2026
Riyad Mahrez|ALG|1|Quimper 2009,Le Havre 2010,Leicester City 2014,Manchester City 2018,Al-Ahli 2023,Al-Shamal 2026
Son Heung-min|KOR|1|Hamburg 2010,Bayer Leverkusen 2013,Tottenham 2015,LAFC 2025
Pierre-Emerick Aubameyang|GAB|1|Dijon 2008L,Lille 2009L,Monaco 2010L,Saint-Étienne 2011,Borussia Dortmund 2013,Arsenal 2018,Barcelona 2022,Chelsea 2022,Marseille 2023,Al-Qadsiah 2024,Marseille 2025,Deportivo La Coruña 2026
Achraf Hakimi|MAR|1|Real Madrid 2017,Borussia Dortmund 2018L,Inter 2020,PSG 2021
Matthijs de Ligt|NED|1|Ajax 2016,Juventus 2019,Bayern Munich 2022,Manchester United 2024
Frenkie de Jong|NED|1|Willem II 2015,Ajax 2016,Barcelona 2019
Martin Ødegaard|NOR|1|Strømsgodset 2014,Real Madrid 2015,Heerenveen 2017L,Vitesse 2018L,Real Sociedad 2019L,Arsenal 2021L,Arsenal 2021
Jude Bellingham|ENG|1|Birmingham City 2019,Borussia Dortmund 2020,Real Madrid 2023
Jadon Sancho|ENG|1|Borussia Dortmund 2017,Manchester United 2021,Borussia Dortmund 2024L,Chelsea 2024L,Aston Villa 2025L
Declan Rice|ENG|1|West Ham 2017,Arsenal 2023
Enzo Fernández|ARG|1|River Plate 2019,Defensa y Justicia 2020L,Benfica 2022,Chelsea 2023,Manchester City 2026
Julián Álvarez|ARG|1|River Plate 2018,Manchester City 2022,Atlético Madrid 2024
Lautaro Martínez|ARG|1|Racing Club 2015,Inter 2018
Ousmane Dembélé|FRA|1|Rennes 2015,Borussia Dortmund 2016,Barcelona 2017,PSG 2023
João Félix|POR|1|Benfica 2018,Atlético Madrid 2019,Chelsea 2023L,Barcelona 2023L,Chelsea 2024,AC Milan 2025L,Al-Nassr 2025
Bruno Fernandes|POR|1|Novara 2012,Udinese 2013,Sampdoria 2016L,Sampdoria 2017,Sporting CP 2017,Manchester United 2020
Bernardo Silva|POR|1|Benfica 2013,Monaco 2014L,Monaco 2015,Manchester City 2017,Real Madrid 2026
Rúben Dias|POR|1|Benfica 2017,Manchester City 2020
Alisson|BRA|1|Internacional 2013,Roma 2016,Liverpool 2018
Ederson|BRA|1|Rio Ave 2013,Benfica 2015,Manchester City 2017,Fenerbahçe 2025
Gianluigi Donnarumma|ITA|1|AC Milan 2015,PSG 2021,Manchester City 2025
Álvaro Morata|ESP|1|Real Madrid 2010,Juventus 2014,Real Madrid 2016,Chelsea 2017,Atlético Madrid 2019L,Atlético Madrid 2020,Juventus 2020L,AC Milan 2024,Galatasaray 2025L,Como 2025L,Como 2026,Leganés 2026L
Marco Verratti|ITA|2|Pescara 2008,PSG 2012,Al-Arabi 2023,Al-Duhail 2025
Jan Oblak|SVN|1|Olimpija Ljubljana 2009,Benfica 2010,Rio Ave 2012L,Atlético Madrid 2014
Christian Pulisic|USA|1|Borussia Dortmund 2016,Chelsea 2019,AC Milan 2023
Pedri|ESP|1|Las Palmas 2019,Barcelona 2020
Yaya Touré|CIV|1|Beveren 2001,Metalurh Donetsk 2003,Olympiacos 2005,Monaco 2006,Barcelona 2007,Manchester City 2010,Olympiacos 2018,Qingdao Huanghai 2019
Michael Essien|GHA|2|Bastia 2000,Lyon 2003,Chelsea 2005,Real Madrid 2012L,AC Milan 2014,Panathinaikos 2015
Vincent Kompany|BEL|1|Anderlecht 2003,Hamburg 2006,Manchester City 2008,Anderlecht 2019
Ivan Rakitić|CRO|1|Basel 2005,Schalke 04 2007,Sevilla 2011,Barcelona 2014,Sevilla 2020,Al-Shabab 2024,Hajduk Split 2024
Mario Mandžukić|CRO|2|Dinamo Zagreb 2007,Wolfsburg 2010,Bayern Munich 2012,Atlético Madrid 2014,Juventus 2015,Al-Duhail 2019,AC Milan 2021
Ivan Perišić|CRO|2|Roeselare 2009L,Club Brugge 2009,Borussia Dortmund 2011,Wolfsburg 2013,Inter 2015,Bayern Munich 2019L,Tottenham 2022,Hajduk Split 2024L,PSV 2024
Ciro Immobile|ITA|2|Juventus 2009,Genoa 2012,Torino 2013,Borussia Dortmund 2014,Sevilla 2015L,Sevilla 2016,Torino 2016L,Lazio 2016,Beşiktaş 2024,Bologna 2025,Paris FC 2026
George Weah|LBR|3|Monaco 1988,PSG 1992,AC Milan 1995,Chelsea 2000L,Manchester City 2000,Marseille 2000`.split('\n').map(s=>{const[ad,ul,un,k]=s.split('|');return{ad,ul,un:+un,k:k.split(',').map(q=>{const m=q.match(/^(.*) (\d{4})([LS]?)$/);return{k:m[1],y:+m[2],L:m[3]=='L',S:m[3]=='S'}})}});
/* Dünya Kupası: yıl|ev sahibi|şampiyon|ikinci|gol kralı (paylaşılanlar boş) */
const DK=`1930|URU|URU|ARG|Guillermo Stábile
1934|ITA|ITA|TCH|Oldřich Nejedlý
1938|FRA|ITA|HUN|Leônidas
1950|BRA|URU|BRA|Ademir
1954|SUI|FRG|HUN|Sándor Kocsis
1958|SWE|BRA|SWE|Just Fontaine
1962|CHI|BRA|TCH|
1966|ENG|ENG|FRG|Eusébio
1970|MEX|BRA|ITA|Gerd Müller
1974|FRG|FRG|NED|Grzegorz Lato
1978|ARG|ARG|NED|Mario Kempes
1982|ESP|ITA|FRG|Paolo Rossi
1986|MEX|ARG|FRG|Gary Lineker
1990|ITA|FRG|ARG|Salvatore Schillaci
1994|USA|BRA|ITA|
1998|FRA|FRA|BRA|Davor Šuker
2002|KRJ|BRA|GER|Ronaldo Nazário
2006|GER|ITA|FRA|Miroslav Klose
2010|RSA|ESP|NED|Thomas Müller
2014|BRA|GER|ARG|James Rodríguez
2018|RUS|FRA|CRO|Harry Kane
2022|QAT|ARG|FRA|Kylian Mbappé
2026|UCM|ESP|ARG|Kylian Mbappé`.split('\n').map(s=>{const[y,ev,s1,s2,g]=s.split('|');return{y:+y,ev,s1,s2,g}});
/* Avrupa Şampiyonası: yıl|ev sahibi|şampiyon|ikinci */
const EU=`1960|FRA|URS|YUG
1964|ESP|ESP|URS
1968|ITA|ITA|YUG
1972|BEL|FRG|URS
1976|YUG|TCH|FRG
1980|ITA|FRG|BEL
1984|FRA|FRA|ESP
1988|FRG|NED|URS
1992|SWE|DEN|GER
1996|ENG|GER|CZE
2000|BNL|FRA|ITA
2004|POR|GRE|POR
2008|ASU|ESP|GER
2012|PUK|ESP|ITA
2016|FRA|POR|FRA
2020||ITA|ENG
2024|GER|ESP|ENG`.split('\n').map(s=>{const[y,ev,s1,s2]=s.split('|');return{y:+y,ev,s1,s2}});
const COPA=`2001|COL
2004|BRA
2007|BRA
2011|URU
2015|CHI
2016|CHI
2019|BRA
2021|ARG
2024|ARG`.split('\n').map(s=>{const[y,s1]=s.split('|');return{y:+y,s1}});
/* finalin oynandığı yıl|kazanan|kaybeden */
const SL_=`1993|Marseille|AC Milan
1994|AC Milan|Barcelona
1995|Ajax|AC Milan
1996|Juventus|Ajax
1997|Borussia Dortmund|Juventus
1998|Real Madrid|Juventus
1999|Manchester United|Bayern Munich
2000|Real Madrid|Valencia
2001|Bayern Munich|Valencia
2002|Real Madrid|Bayer Leverkusen
2003|AC Milan|Juventus
2004|Porto|Monaco
2005|Liverpool|AC Milan
2006|Barcelona|Arsenal
2007|AC Milan|Liverpool
2008|Manchester United|Chelsea
2009|Barcelona|Manchester United
2010|Inter|Bayern Munich
2011|Barcelona|Manchester United
2012|Chelsea|Bayern Munich
2013|Bayern Munich|Borussia Dortmund
2014|Real Madrid|Atlético Madrid
2015|Barcelona|Juventus
2016|Real Madrid|Atlético Madrid
2017|Real Madrid|Juventus
2018|Real Madrid|Liverpool
2019|Liverpool|Tottenham
2020|Bayern Munich|PSG
2021|Chelsea|Manchester City
2022|Real Madrid|Liverpool
2023|Manchester City|Inter
2024|Real Madrid|Borussia Dortmund
2025|PSG|Inter
2026|PSG|Arsenal`.split('\n').map(s=>{const[y,s1,s2]=s.split('|');return{y:+y,s1,s2}});
const UEFA=`2000|Galatasaray|Arsenal
2001|Liverpool|
2002|Feyenoord|Borussia Dortmund
2003|Porto|Celtic
2004|Valencia|Marseille
2005|CSKA Moscow|Sporting CP
2006|Sevilla|Middlesbrough
2007|Sevilla|Espanyol
2008|Zenit|Rangers
2009|Shakhtar Donetsk|Werder Bremen
2010|Atlético Madrid|Fulham
2011|Porto|
2012|Atlético Madrid|Athletic Bilbao
2013|Chelsea|Benfica
2014|Sevilla|Benfica
2015|Sevilla|
2016|Sevilla|Liverpool
2017|Manchester United|Ajax
2018|Atlético Madrid|Marseille
2019|Chelsea|Arsenal
2020|Sevilla|Inter
2021|Villarreal|Manchester United
2022|Eintracht Frankfurt|Rangers
2023|Sevilla|Roma
2024|Atalanta|Bayer Leverkusen
2025|Tottenham|Manchester United
2026|Aston Villa|`.split('\n').map(s=>{const[y,s1,s2]=s.split('|');return{y:+y,s1,s2}});
const TOP=`1956 Stanley Matthews,1957 Alfredo Di Stéfano,1958 Raymond Kopa,1959 Alfredo Di Stéfano,1960 Luis Suárez Miramontes,1961 Omar Sívori,1962 Josef Masopust,1963 Lev Yashin,1964 Denis Law,1965 Eusébio,1966 Bobby Charlton,1967 Flórián Albert,1968 George Best,1969 Gianni Rivera,1970 Gerd Müller,1971 Johan Cruyff,1972 Franz Beckenbauer,1973 Johan Cruyff,1974 Johan Cruyff,1975 Oleg Blokhin,1976 Franz Beckenbauer,1977 Allan Simonsen,1978 Kevin Keegan,1979 Kevin Keegan,1980 Karl-Heinz Rummenigge,1981 Karl-Heinz Rummenigge,1982 Paolo Rossi,1983 Michel Platini,1984 Michel Platini,1985 Michel Platini,1986 Igor Belanov,1987 Ruud Gullit,1988 Marco van Basten,1989 Marco van Basten,1990 Lothar Matthäus,1991 Jean-Pierre Papin,1992 Marco van Basten,1993 Roberto Baggio,1994 Hristo Stoichkov,1995 George Weah,1996 Matthias Sammer,1997 Ronaldo Nazário,1998 Zinedine Zidane,1999 Rivaldo,2000 Luís Figo,2001 Michael Owen,2002 Ronaldo Nazário,2003 Pavel Nedvěd,2004 Andriy Shevchenko,2005 Ronaldinho,2006 Fabio Cannavaro,2007 Kaká,2008 Cristiano Ronaldo,2009 Lionel Messi,2010 Lionel Messi,2011 Lionel Messi,2012 Lionel Messi,2013 Cristiano Ronaldo,2014 Cristiano Ronaldo,2015 Lionel Messi,2016 Cristiano Ronaldo,2017 Cristiano Ronaldo,2018 Luka Modrić,2019 Lionel Messi,2021 Lionel Messi,2022 Karim Benzema,2023 Lionel Messi,2024 Rodri,2025 Ousmane Dembélé,2026 Harry Kane`.split(',').map(s=>({y:+s.slice(0,4),s1:s.slice(5)}));
/* lig şampiyonları: sezonun bittiği yıl */
const lig=(ilk,s)=>s.split(',').map((k,i)=>({y:ilk+i,s1:k})).filter(q=>q.s1);
const LIG={
pl:{en:'Premier League',tr:'Premier Lig',ul:'ENG',l:lig(1993,'Manchester United,Manchester United,Blackburn Rovers,Manchester United,Manchester United,Arsenal,Manchester United,Manchester United,Manchester United,Arsenal,Manchester United,Arsenal,Chelsea,Chelsea,Manchester United,Manchester United,Manchester United,Chelsea,Manchester United,Manchester City,Manchester United,Manchester City,Chelsea,Leicester City,Chelsea,Manchester City,Manchester City,Liverpool,Manchester City,Manchester City,Manchester City,Manchester City,Liverpool,Arsenal')},
ll:{en:'La Liga',tr:'La Liga',ul:'ESP',l:lig(2000,'Deportivo La Coruña,Real Madrid,Valencia,Real Madrid,Valencia,Barcelona,Barcelona,Real Madrid,Real Madrid,Barcelona,Barcelona,Barcelona,Real Madrid,Barcelona,Atlético Madrid,Barcelona,Barcelona,Real Madrid,Barcelona,Barcelona,Real Madrid,Atlético Madrid,Real Madrid,Barcelona,Real Madrid,Barcelona,Barcelona')},
sa:{en:'Serie A',tr:'Serie A',ul:'ITA',l:lig(2000,'Lazio,Roma,Juventus,Juventus,AC Milan,,,Inter,Inter,Inter,Inter,AC Milan,Juventus,Juventus,Juventus,Juventus,Juventus,Juventus,Juventus,Juventus,Juventus,Inter,AC Milan,Napoli,Inter,Napoli,Inter')},
bl:{en:'Bundesliga',tr:'Bundesliga',ul:'GER',l:lig(2000,'Bayern Munich,Bayern Munich,Borussia Dortmund,Bayern Munich,Werder Bremen,Bayern Munich,Bayern Munich,Stuttgart,Bayern Munich,Wolfsburg,Bayern Munich,Borussia Dortmund,Borussia Dortmund,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayern Munich,Bayer Leverkusen,Bayern Munich,Bayern Munich')},
tr:{en:'Turkish Süper Lig',tr:'Süper Lig',ul:'TUR',l:lig(2000,'Galatasaray,Fenerbahçe,Galatasaray,Beşiktaş,Fenerbahçe,Fenerbahçe,Galatasaray,Fenerbahçe,Galatasaray,Beşiktaş,Bursaspor,Fenerbahçe,Galatasaray,Galatasaray,Fenerbahçe,Galatasaray,Beşiktaş,Beşiktaş,Galatasaray,Galatasaray,Başakşehir,Beşiktaş,Trabzonspor,Galatasaray,Galatasaray,Galatasaray,Galatasaray')}};
/* lakaplar */
const KLAKAP=`Arsenal|The Gunners|1
Liverpool|The Reds|1
Manchester United|The Red Devils|1
Manchester City|The Citizens|1
West Ham|The Hammers|2
Everton|The Toffees|2
Newcastle United|The Magpies|2
Leicester City|The Foxes|2
Southampton|The Saints|3
Crystal Palace|The Eagles|2
Sunderland|The Black Cats|3
Norwich City|The Canaries|3
Barcelona|Blaugrana|1
Real Madrid|Los Blancos|1
Atlético Madrid|Los Colchoneros|2
Valencia|Los Che|3
Villarreal|El Submarino Amarillo|2
AC Milan|Rossoneri|1
Inter|Nerazzurri|1
Juventus|La Vecchia Signora|1
Roma|Giallorossi|2
Lazio|Biancocelesti|2
Fiorentina|La Viola|2
Bayer Leverkusen|Die Werkself|3
Borussia Dortmund|Die Schwarzgelben|2
Borussia Mönchengladbach|Die Fohlen|3
Schalke 04|Die Königsblauen|3
Porto|Dragões|2
Benfica|Águias|2
Sporting CP|Leões|3
Lyon|Les Gones|3
Marseille|Les Phocéens|3
Boca Juniors|Los Xeneizes|2
River Plate|Los Millonarios|2
Celtic|The Bhoys|3
Fulham|The Cottagers|3
Real Betis|Los Verdiblancos|3
Leeds United|The Peacocks|3`.split('\n').map(s=>{const[k,l,z]=s.split('|');return{k,l,z:+z}});
const MLAKAP=`ARG|La Albiceleste|1
BRA|Seleção|1
ITA|Gli Azzurri|1
FRA|Les Bleus|1
NED|Oranje|1
ENG|The Three Lions|1
GER|Die Mannschaft|1
BEL|The Red Devils|2
URU|La Celeste|2
MEX|El Tri|2
CRO|Vatreni|3
NGA|Super Eagles|2
CMR|Indomitable Lions|2
MAR|Atlas Lions|2
EGY|The Pharaohs|1
GHA|Black Stars|3
CIV|The Elephants|2
SEN|Lions of Teranga|2
ALG|Desert Foxes|3
AUS|Socceroos|2
JPN|Samurai Blue|2
KOR|Taegeuk Warriors|3
RSA|Bafana Bafana|3
CHI|La Roja (South America)|3
COL|Los Cafeteros|3`.split('\n').map(s=>{const[u,l,z]=s.split('|');return{u,l,z:+z}}).filter(q=>q.u!='CHI');
/* elle yazılanlar: zorluk|EN soru|TR soru|doğru|yanlış|yanlış|yanlış  (seçenek "EN~TR" olabilir) */
const EL=`1|How many players does a team have on the pitch at kick-off?|Bir takım maça sahada kaç oyuncuyla başlar?|11|10|9|12
1|How often is the men's World Cup held?|Erkekler Dünya Kupası kaç yılda bir düzenlenir?|4 years~4 yılda bir|2 years~2 yılda bir|3 years~3 yılda bir|5 years~5 yılda bir
1|How long is one half of a football match without stoppage time?|Uzatmalar hariç bir maçın bir yarısı kaç dakikadır?|45 minutes~45 dakika|40 minutes~40 dakika|50 minutes~50 dakika|30 minutes~30 dakika
1|What does a red card mean?|Kırmızı kart ne anlama gelir?|Sent off~Oyundan atılma|Warning~Uyarı|Penalty~Penaltı|Substitution~Oyuncu değişikliği
1|Which shirt number is Cristiano Ronaldo famous for?|Cristiano Ronaldo hangi forma numarasıyla özdeşleşti?|7|10|9|11
1|Which two clubs play El Clásico?|El Clásico hangi iki kulüp arasında oynanır?|Real Madrid - Barcelona|Real Madrid - Atlético Madrid|Barcelona - Espanyol|Sevilla - Real Betis
1|Which two clubs play the Kıtalar Arası (Intercontinental) Derby in Istanbul?|Kıtalar Arası Derbi hangi iki kulüp arasında oynanır?|Galatasaray - Fenerbahçe|Beşiktaş - Galatasaray|Fenerbahçe - Beşiktaş|Galatasaray - Trabzonspor
1|Which two clubs share the San Siro stadium?|San Siro Stadyumu'nu hangi iki kulüp paylaşır?|AC Milan - Inter|Roma - Lazio|Juventus - Torino|Genoa - Sampdoria
1|Which country has won the most men's World Cups?|Erkeklerde en çok Dünya Kupası kazanan ülke hangisidir?|Brazil~Brezilya|Germany~Almanya|Italy~İtalya|Argentina~Arjantin
1|Which club has won the most European Cups / Champions Leagues?|En çok Şampiyonlar Ligi (Şampiyon Kulüpler Kupası dahil) kazanan kulüp hangisidir?|Real Madrid|AC Milan|Bayern Munich~Bayern Münih|Liverpool
1|From what distance is a penalty kick taken?|Penaltı vuruşu kaleden kaç metre uzaktan yapılır?|11 metres~11 metre|9 metres~9 metre|12 metres~12 metre|16 metres~16 metre
1|In which country is the Bundesliga played?|Bundesliga hangi ülkenin ligidir?|Germany~Almanya|Austria~Avusturya|Switzerland~İsviçre|Netherlands~Hollanda
1|In which country is Serie A, home of Juventus and Inter, played?|Juventus ve Inter'in oynadığı Serie A hangi ülkenin ligidir?|Italy~İtalya|Spain~İspanya|Portugal~Portekiz|France~Fransa
1|In which country is Ligue 1 played?|Ligue 1 hangi ülkenin ligidir?|France~Fransa|Belgium~Belçika|Switzerland~İsviçre|Italy~İtalya
1|Which player is known as Pelé?|Pelé'nin gerçek adı nedir?|Edson Arantes do Nascimento|Manuel Francisco dos Santos|Ricardo Izecson dos Santos Leite|Arthur Antunes Coimbra
1|Which colours are on the Galatasaray shirt?|Galatasaray'ın renkleri nelerdir?|Yellow and red~Sarı-kırmızı|Yellow and navy~Sarı-lacivert|Black and white~Siyah-beyaz|Claret and blue~Bordo-mavi
1|Which colours are on the Fenerbahçe shirt?|Fenerbahçe'nin renkleri nelerdir?|Yellow and navy~Sarı-lacivert|Yellow and red~Sarı-kırmızı|Black and white~Siyah-beyaz|Claret and blue~Bordo-mavi
1|Which colours are on the Beşiktaş shirt?|Beşiktaş'ın renkleri nelerdir?|Black and white~Siyah-beyaz|Yellow and red~Sarı-kırmızı|Yellow and navy~Sarı-lacivert|Red and white~Kırmızı-beyaz
1|Which Turkish club did Arda Güler leave for Real Madrid?|Arda Güler Real Madrid'e hangi kulüpten gitti?|Fenerbahçe|Galatasaray|Beşiktaş|Trabzonspor
1|What does VAR stand for?|VAR neyin kısaltmasıdır?|Video Assistant Referee~Video Yardımcı Hakem|Visual Action Replay~Görsel Tekrar Sistemi|Virtual Arena Referee~Sanal Saha Hakemi|Video Analysis Room~Video Analiz Odası
1|In which city is the club Barcelona's rival Espanyol based?|Espanyol hangi şehrin kulübüdür?|Barcelona|Madrid|Valencia|Seville~Sevilla
1|How many teams played at the 2026 World Cup?|2026 Dünya Kupası'nda kaç takım yer aldı?|48|32|40|24
1|Who scored the winning goal in the 2026 World Cup final?|2026 Dünya Kupası finalinde galibiyet golünü kim attı?|Ferran Torres|Lamine Yamal|Pedri|Mikel Oyarzabal
1|How many goals did Kylian Mbappé score at the 2026 World Cup?|Kylian Mbappé 2026 Dünya Kupası'nda kaç gol attı?|10|8|7|6
2|Who won the Golden Ball (best player) at the 2026 World Cup?|2026 Dünya Kupası'nın en iyi oyuncusu (Altın Top) kim seçildi?|Rodri|Lionel Messi|Kylian Mbappé|Lamine Yamal
2|Who won the Golden Glove at the 2026 World Cup?|2026 Dünya Kupası'nda Altın Eldiven'i kim kazandı?|Unai Simón|Emiliano Martínez|Mike Maignan|Jordan Pickford
2|How many league goals did Erling Haaland score in the 2022-23 Premier League season?|Erling Haaland 2022-23 Premier Lig sezonunda kaç gol attı?|36|34|32|38
2|How many goals did Liverpool come back from in the 2005 Champions League final?|2005 Şampiyonlar Ligi finalinde Liverpool kaç farktan geri döndü?|3|2|1|4
2|Which club went the whole 2003-04 Premier League season unbeaten?|2003-04 Premier Lig sezonunu yenilgisiz tamamlayan kulüp hangisidir?|Arsenal|Manchester United|Chelsea|Liverpool
2|Who bit Giorgio Chiellini at the 2014 World Cup?|2014 Dünya Kupası'nda Giorgio Chiellini'yi kim ısırdı?|Luis Suárez|Edinson Cavani|Diego Godín|Diego Costa
2|Who was sent off for a headbutt in the 2006 World Cup final?|2006 Dünya Kupası finalinde kafa atıp kırmızı kart gören oyuncu kimdir?|Zinedine Zidane|Marco Materazzi|Patrick Vieira|Thierry Henry
2|Who is the Premier League's all-time top scorer?|Premier Lig tarihinin en golcü oyuncusu kimdir?|Alan Shearer|Harry Kane|Wayne Rooney|Andy Cole
2|Who scored the extra-time winner in the 2014 World Cup final?|2014 Dünya Kupası finalinde uzatmada galibiyet golünü kim attı?|Mario Götze|Thomas Müller|André Schürrle|Miroslav Klose
2|Who scored Spain's winning goal in the 2010 World Cup final?|2010 Dünya Kupası finalinde İspanya'nın golünü kim attı?|Andrés Iniesta|David Villa|Fernando Torres|Xavi
2|Who is the all-time top scorer in World Cup history before the 2026 tournament?|2026 öncesinde Dünya Kupası tarihinin en golcü oyuncusu kimdi?|Miroslav Klose|Ronaldo Nazário|Gerd Müller|Just Fontaine
2|Where did Türkiye finish at the 2002 World Cup?|Türkiye 2002 Dünya Kupası'nı kaçıncı bitirdi?|3rd~3.|4th~4.|2nd~2.|5th~5.
2|Who scored the fastest goal in World Cup history (2002, about 11 seconds)?|Dünya Kupası tarihinin en hızlı golünü (2002, yaklaşık 11 saniye) kim attı?|Hakan Şükür|İlhan Mansız|Hasan Şaş|Ronaldo Nazário
2|Which country hosted and won the first World Cup?|İlk Dünya Kupası'na ev sahipliği yapıp kazanan ülke hangisidir?|Uruguay|Brazil~Brezilya|Argentina~Arjantin|Italy~İtalya
2|Who coached Real Madrid to three straight Champions Leagues (2016-2018)?|Real Madrid'e üst üste üç Şampiyonlar Ligi (2016-2018) kazandıran teknik direktör kimdir?|Zinedine Zidane|Carlo Ancelotti|José Mourinho|Rafael Benítez
2|Who coached Inter to the 2010 treble?|Inter'e 2010'da üç kupayı kazandıran teknik direktör kimdir?|José Mourinho|Roberto Mancini|Carlo Ancelotti|Rafael Benítez
2|Who coached Barcelona to the 2009 treble?|Barcelona'ya 2009'da üç kupayı kazandıran teknik direktör kimdir?|Pep Guardiola|Luis Enrique|Frank Rijkaard|Tito Vilanova
2|Who coached Leicester City to the 2015-16 Premier League title?|Leicester City'yi 2015-16'da şampiyon yapan teknik direktör kimdir?|Claudio Ranieri|Nigel Pearson|Brendan Rodgers|Craig Shakespeare
2|Which coach led Bayer Leverkusen to their unbeaten 2023-24 league title?|Bayer Leverkusen'i 2023-24'te yenilgisiz şampiyon yapan teknik direktör kimdir?|Xabi Alonso|Thomas Tuchel|Julian Nagelsmann|Roger Schmidt
2|Who saved Arsenal's penalties as Galatasaray's goalkeeper in the 2000 UEFA Cup final?|2000 UEFA Kupası finalinde Galatasaray'ın kalesinde kim vardı?|Cláudio Taffarel|Fernando Muslera|Faryd Mondragón|Rüştü Reçber
2|Who coached Galatasaray to the 2000 UEFA Cup?|Galatasaray'a 2000'de UEFA Kupası'nı kazandıran teknik direktör kimdir?|Fatih Terim|Mircea Lucescu|Mustafa Denizli|Şenol Güneş
2|Who coached Türkiye to third place at the 2002 World Cup?|Türkiye'yi 2002 Dünya Kupası'nda üçüncü yapan teknik direktör kimdir?|Şenol Güneş|Fatih Terim|Mustafa Denizli|Ersun Yanal
2|Which country did Greece beat in the Euro 2004 final?|Yunanistan, Euro 2004 finalinde hangi ülkeyi yendi?|Portugal~Portekiz|France~Fransa|Czech Republic~Çekya|Netherlands~Hollanda
2|Which club did Pelé spend most of his career at?|Pelé kariyerinin büyük bölümünü hangi kulüpte geçirdi?|Santos|Flamengo|Corinthians|São Paulo
2|Which club did Francesco Totti spend his whole senior career at?|Francesco Totti kariyerinin tamamını hangi kulüpte geçirdi?|Roma|Lazio|Juventus|Napoli
2|Which club did Paolo Maldini spend his whole senior career at?|Paolo Maldini kariyerinin tamamını hangi kulüpte geçirdi?|AC Milan|Inter|Juventus|Roma
2|Which club did Ryan Giggs spend his whole senior career at?|Ryan Giggs kariyerinin tamamını hangi kulüpte geçirdi?|Manchester United|Manchester City|Liverpool|Leeds United
3|Who scored a hat-trick for England in the 1966 World Cup final?|1966 Dünya Kupası finalinde İngiltere adına üç gol atan oyuncu kimdir?|Geoff Hurst|Bobby Charlton|Martin Peters|Roger Hunt
3|Who scored 13 goals at a single World Cup (1958)?|Tek bir Dünya Kupası'nda (1958) 13 gol atan oyuncu kimdir?|Just Fontaine|Pelé|Sándor Kocsis|Gerd Müller
3|Who is the only goalkeeper to win the Ballon d'Or?|Ballon d'Or kazanan tek kaleci kimdir?|Lev Yashin|Dino Zoff|Gordon Banks|Gianluigi Buffon
3|Who scored Uruguay's winning goal in the 1950 'Maracanazo'?|1950'deki 'Maracanazo'da Uruguay'ın galibiyet golünü kim attı?|Alcides Ghiggia|Juan Schiaffino|Obdulio Varela|Óscar Míguez
3|Which nation was beaten in the 1954 final known as the 'Miracle of Bern'?|'Bern Mucizesi' denen 1954 finalinde kaybeden ülke hangisidir?|Hungary~Macaristan|Austria~Avusturya|Brazil~Brezilya|Uruguay
3|Which coach is linked with the Dutch 'Total Football' of the 1974 World Cup?|1974 Dünya Kupası'nda Hollanda'nın 'Total Futbol'unun teknik direktörü kimdir?|Rinus Michels|Johan Cruyff|Louis van Gaal|Guus Hiddink
3|Which shirt number did Johan Cruyff make famous at Ajax and with the Netherlands?|Johan Cruyff'un Ajax ve Hollanda formasıyla ünlendirdiği numara kaçtır?|14|9|10|8
3|Who missed the last penalty of the 1994 World Cup final for Italy?|1994 Dünya Kupası finalinde İtalya'nın son penaltısını kim kaçırdı?|Roberto Baggio|Franco Baresi|Daniele Massaro|Demetrio Albertini
3|Which club won the first European Cup in 1956?|1956'daki ilk Şampiyon Kulüpler Kupası'nı hangi kulüp kazandı?|Real Madrid|AC Milan|Benfica|Reims
3|Which was the first British club to win the European Cup (1967)?|Şampiyon Kulüpler Kupası'nı kazanan ilk Britanya kulübü (1967) hangisidir?|Celtic|Manchester United|Liverpool|Rangers
3|Which club won the European Cup in 1979 and 1980?|1979 ve 1980'de Şampiyon Kulüpler Kupası'nı hangi kulüp kazandı?|Nottingham Forest|Liverpool|Hamburg|Bayern Munich~Bayern Münih
3|Who scored the injury-time winner for Manchester United in the 1999 Champions League final?|1999 Şampiyonlar Ligi finalinde Manchester United'ın uzatmadaki galibiyet golünü kim attı?|Ole Gunnar Solskjær|Teddy Sheringham|Dwight Yorke|Andy Cole
3|Who scored a volley for Real Madrid in the 2002 Champions League final?|2002 Şampiyonlar Ligi finalinde Real Madrid'in unutulmaz vole golünü kim attı?|Zinedine Zidane|Raúl|Luís Figo|Fernando Morientes
3|For which two countries did Ferenc Puskás play?|Ferenc Puskás hangi iki ülkenin milli takımında oynadı?|Hungary and Spain~Macaristan ve İspanya|Hungary and Austria~Macaristan ve Avusturya|Romania and Hungary~Romanya ve Macaristan|Spain and Argentina~İspanya ve Arjantin
3|Which city is home to the headquarters of CONMEBOL?|CONMEBOL'ün merkezi hangi şehirdedir?|Luque (Paraguay)|Buenos Aires|Rio de Janeiro|Montevideo
3|In which city is FIFA's headquarters?|FIFA'nın merkezi hangi şehirdedir?|Zurich~Zürih|Geneva~Cenevre|Nyon|Paris
3|In which Swiss town is UEFA's headquarters?|UEFA'nın merkezi İsviçre'nin hangi kasabasındadır?|Nyon|Zurich~Zürih|Basel|Bern
3|Which goalkeeper scored more than 100 career goals for São Paulo?|São Paulo formasıyla kariyerinde 100'den fazla gol atan kaleci kimdir?|Rogério Ceni|José Luis Chilavert|René Higuita|Dida
3|Who invented the chipped penalty named after him in the Euro 1976 final?|Euro 1976 finalinde adıyla anılan aşırtma penaltıyı kim attı?|Antonín Panenka|Josef Masopust|Franz Beckenbauer|Uli Hoeneß
3|Which country won Euro 1992 after being called up late to replace Yugoslavia?|Yugoslavya'nın yerine son anda çağrılıp Euro 1992'yi kazanan ülke hangisidir?|Denmark~Danimarka|Sweden~İsveç|Netherlands~Hollanda|Scotland~İskoçya
3|Which player scored in the 2000 European final with a golden goal for France?|Euro 2000 finalinde Fransa'ya altın golle kupayı kim kazandırdı?|David Trezeguet|Sylvain Wiltord|Thierry Henry|Zinedine Zidane
3|Against which country did Diego Maradona score the 'Hand of God' goal?|Diego Maradona 'Tanrı'nın Eli' golünü hangi ülkeye attı?|England~İngiltere|Belgium~Belçika|West Germany~Batı Almanya|Italy~İtalya
3|Who captained Türkiye at the 2002 World Cup?|2002 Dünya Kupası'nda Türkiye'nin kaptanı kimdi?|Hakan Şükür|Bülent Korkmaz|Rüştü Reçber|Alpay Özalan`.split('\n').map(s=>{const[z,en,tr,...o]=s.split('|');return{z:+z,en,tr,o:o.map(q=>{const[a,b]=q.split('~');return{en:a,tr:b||a}})}});
return{ULKE,KULUP,OYUNCU,DK,EU,COPA,CL:SL_,UEFA,TOP,LIG,KLAKAP,MLAKAP,EL}})();
if(typeof module!='undefined')module.exports=Veri;
