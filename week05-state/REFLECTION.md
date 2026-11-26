# Individuālā refleksija

## 1. Kontrolēti vs. nekontrolēti komponenti
Kontrolēti komponenti (kur `value` un `onChange` ir saistīti ar React stāvokli) dod pilnīgu kontroli pār formas datiem. Tas ļauj viegli realizēt dinamisku validāciju (piemēram, parādīt kļūdu uzreiz, kad lietotājs sāk rakstīt) un nosacīti atspējot pogas (piemēram, kamēr API dati vēl nav ielādēti). Ar nekontrolētiem komponentiem nāktos izmantot `ref` un manuāli lasīt DOM, kas ir neērti un lēnāk.

## 2. Stāvokļa celšana uz augšu (Lifting State Up)
Mēs pacēlām `localProjects` stāvokli uz `App` komponenti, jo šie dati bija nepieciešami divām dažādām vietām: `ProjectSection` (lai parādītu jauno projektu sarakstā) un `StatCard` (lai atjauninātu "Active projects" skaitītāju). Ja stāvoklis paliktu tikai `ProjectSection` iekšienē, statistikas karte nezinātu par izmaiņām un neparādītu pareizo skaitli.

## 3. Pielāgoti āķi (Custom Hooks)
Izveidojot `useLocalStorage`, mēs abstrahējām `localStorage` darba loģiku (nolasīšanu, parsēšanu, validāciju un rakstīšanu). Tas padara `App.tsx` kodu daudz tīrāku un ļauj viegli izmantot to pašu loģiku citiem datiem nākotnē, vienkārši izsaucot `useLocalStorage` ar citu atslēgu un tipu, nevis rakstot `try/catch` blokus no jauna.

## 4. Validācijas atdalīšana
Validācijas loģikas iznešana atsevišķā `validation.ts` failā kā tīrai funkcijai (pure function) atvieglo tās testēšanu un uzturēšanu. React komponents (`AddProjectForm`) tagad ir atbildīgs tikai par UI renderēšanu un notikumu apstrādi, nevis par sarežģītiem nosacījumiem par to, vai teksts ir pietiekami garš vai vai kategorija ir derīga.
