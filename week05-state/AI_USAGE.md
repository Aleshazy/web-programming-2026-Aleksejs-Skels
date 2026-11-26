# Mākslīgā intelekta izmantošana

**Vārds, uzvārds:** Aleksejs Skels  
**Izmantotais(-ie) MI rīks(-i):** Qwen AI

## Kam es izmantoju mākslīgo intelektu?
Izmantoju AI, lai izveidotu pielāgotu āķi (custom hook) `useLocalStorage` un pareizi strukturētu kontrolēto formu (controlled form) ar atdalītu validācijas loģiku.

## Kuru kodu vai konfigurāciju būtiskā apjomā ģenerēja mākslīgais intelekts?
- Palīdzēja uzrakstīt `useLocalStorage` āķi, izmantojot `useState` lenīvo inicializāciju (lazy initialization) datu nolasīšanai, lai izvairītos no liekiem renderiem.
- Ieteica atdalīt formas validācijas loģiku atsevišķā tīrā funkcijā (pure function) failā `validation.ts`, lai nesajauktu biznesa loģiku ar React komponentiem.

## Kuru kodu vai konfigurāciju es uzrakstīju pats/pati vai būtiski pārveidoju?
- Pielāgoju `ProjectSection` komponenti, lai tā apvienotu filtrus, projektu sarakstu un jauno formu vienā vietā.
- Manuāli pārveidoju `App` komponenti, lai paceltu (lift up) `localProjects` stāvokli augstāk, jo tas bija nepieciešams gan sarakstam, gan statistikas kartei.

## Viens MI ieteikums, kuru es noraidīju vai izmainīju
AI sākotnēji ieteica izmantot `useEffect`, lai saglabātu datus `localStorage` katru reizi, kad mainās stāvoklis. Es noraidīju šo ieteikumu, jo uzdevuma noteikumi un labākā prakse iesaka rakstīt `localStorage` tikai tieši setter funkcijā, lai izvairītos no nevajadzīgiem cikliem un sinhronizācijas problēmām.

## Viena lieta, kuru es pārbaudīju pats/pati, nevis vienkārši uzticējos MI atbildei
Es manuāli pārbaudīju formas uzvedību, kad API dati vēl nav ielādēti. Pārliecinājos, ka pogas `disabled` stāvoklis pareizi bloķē formas iesniegšanu, un ka kļūdu paziņojumi parādās tieši zem atbilstošajiem laukiem, nevis visā formā uzreiz.
