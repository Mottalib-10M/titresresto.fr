import { defineGuide } from '../../lib/page-types';
import { day, eur, P, PPL, M, U, EX, PL } from './_f';
import { validite } from '../../lib/engine/tr';

/* Réforme : dossier législatif ppl26-032 (dates) ; texte AN n° 32 ; rapport n° 141 ; texte de la commission n° 142 ;
   texte de la commission mixte paritaire n° 247 du 8/12/2026 (lu le 10/12/2026). Rien n'est promulgué : chaque mesure
   est présentée par version. */
const v26 = validite(2026, 'carte');
/* Tableau 2026 → 2027 (ajout du 2026-12-17) : ce qui s'applique au 1er janvier 2027 avec la loi adoptée le 14/12/2026
   (texte n° 247 repris par la petite loi n° 405 : art. 4 courses 2027, art. 3 remises, amende au 1/3/2027) ;
   plafond d'exonération 2027 non publié au 17/12/2026. */
const rows27 = (l: 'fr' | 'en') => {
  const F = l === 'fr';
  return [
    [F ? 'Courses alimentaires (pâtes, viande crue…)' : 'Groceries (pasta, raw meat…)', F ? 'oui, jusqu\'au 31 décembre' : 'yes, until 31 December', F ? 'oui, toute l\'année, une fois la loi promulguée' : 'yes, all year, once the law is enacted'],
    [F ? 'Plafond par jour' : 'Daily limit', eur(U.plafondJour, l), eur(U.plafondJour, l)],
    [F ? 'Part employeur exonérée' : 'Exempt employer share', F ? `${EX.tauxMin} à ${EX.tauxMax} %, ${eur(PL, l)} au plus` : `${EX.tauxMin} to ${EX.tauxMax}%, ${eur(PL, l)} at most`, F ? `${EX.tauxMin} à ${EX.tauxMax} %, plafond 2027 pas encore publié` : `${EX.tauxMin} to ${EX.tauxMax}%, 2027 cap not yet published`],
    [F ? 'Remises des émetteurs aux employeurs' : 'Issuer discounts to employers', F ? 'permises' : 'allowed', F ? 'interdites' : 'banned'],
    [F ? 'Amende du commerçant (achat non alimentaire)' : 'Fine for shops (non-food purchase)', F ? 'non' : 'no', F ? `jusqu'à ${eur(PPL.amendeCommercant, l)}, dès le ${day(PPL.amendeCommercantDes, l)}` : `up to ${eur(PPL.amendeCommercant, l)}, from ${day(PPL.amendeCommercantDes, l)}`],
    [F ? 'Titres papier' : 'Paper vouchers', F ? 'oui' : 'yes', F ? 'oui (fin en 2028)' : 'yes (end in 2028)'],
    [F ? 'Dimanche et jours fériés' : 'Sundays and public holidays', F ? 'si l\'on travaille et que l\'employeur l\'a prévu' : 'if working and allowed by the employer', F ? 'inchangé (tous en 2028)' : 'unchanged (everyone in 2028)'],
  ];
};
const rows = (l: 'fr' | 'en') => {
  const F = l === 'fr';
  const o = (b: boolean) => (b ? (F ? 'oui' : 'yes') : (F ? 'non' : 'no'));
  return [
    [F ? 'Courses alimentaires en 2027' : 'Groceries in 2027', o(true), o(true), o(true)],
    [F ? 'Courses alimentaires à partir de 2028' : 'Groceries from 2028', o(true), o(true), F ? 'oui, sauf produits exclus par décret' : 'yes, except products excluded by decree'],
    [F ? 'Titre uniquement sur carte ou application en 2028' : 'Card or app only from 2028', o(true), o(true), o(true)],
    [F ? 'Dimanche et jours fériés pour tous' : 'Sundays and holidays for everyone', o(true), o(false), F ? 'oui, en 2028' : 'yes, in 2028'],
    [F ? 'Validité portée à trois ans' : 'Validity extended to three years', o(true), o(false), o(false)],
    [F ? 'Plafond journalier plus haut pour les repas' : 'Higher daily limit for meals', o(false), o(true), F ? `oui, majoré de ${PPL.majorationRestoMin} à ${PPL.majorationRestoMax} % jusqu'à fin 2032, par décret` : `yes, ${PPL.majorationRestoMin} to ${PPL.majorationRestoMax}% higher until the end of 2032, by decree`],
    [F ? 'Titres maintenus pendant les congés de naissance' : 'Vouchers kept during birth-related leave', o(true), o(false), o(false)],
    [F ? 'Remises aux employeurs interdites en 2027' : 'Discounts to employers banned in 2027', F ? 'non prévu à cette date' : 'not at that date', o(true), o(true)],
  ];
};

export default defineGuide({
  id: 'reforme', group: 'regles', order: 9,
  tool: 'reforme',
  related: ['supermarche', 'dimanche', 'validite', 'employeur'],
  sources: ['dossier', 'petiteLoi', 'scrutinSenatCMP', 'texteCMP', 'texteAN', 'texteCommission', 'rapport'],
  fr: {
    slug: 'reforme-2027-2028',
    nav: 'Réforme 2027-2028', card: 'Ce que change le texte commun du 8 décembre 2026, comparé aux versions de l\'Assemblée et du Sénat, mesure par mesure',
    title: 'Réforme du titre-restaurant 2026 : ce qui change en 2027',
    description: 'Réforme du titre-restaurant en 2026 : courses prolongées en 2027, carte seule et dimanche pour tous en 2028, selon le texte commun établi le 8 décembre.',
    h1: 'Réforme du titre-restaurant : ce qui changerait en 2027 et en 2028',
    intro: 'Choisissez une date et si la loi est promulguée : le simulateur montre ce que la réforme du titre-restaurant changerait à cette date, avec le texte commun des deux chambres ou avec la version de l\'Assemblée nationale ou du Sénat.',
    resume: `La réforme du titre-restaurant est une proposition de loi déposée à l'Assemblée nationale le ${day(PPL.depotAN, 'fr')} pour « moderniser et rééquilibrer » le dispositif. Les députés l'ont adoptée le ${day(PPL.adoptionAN, 'fr')}. Au Sénat, la commission des affaires sociales a établi son propre texte le ${day(PPL.commission, 'fr')}, et le Sénat a adopté le texte, modifié, le ${day(PPL.adoptionSenat, 'fr')} par ${PPL.voteSenat} voix contre 0. La commission mixte paritaire a trouvé un accord le ${day(PPL.cmp, 'fr')} (texte n° ${PPL.texteCMP}) ; le Sénat l'a adopté le ${day(PPL.lectureCMP, 'fr')} par ${PPL.voteSenatCMP} voix contre 0, puis l'Assemblée nationale l'a adopté définitivement le même jour (texte n° ${PPL.texteDefinitif}). Il garde ce sur quoi les deux versions s'accordaient : les courses alimentaires restent payables en 2027, elles le deviennent durablement à partir de 2028, et le titre devient uniquement dématérialisé à cette date, ce qui met fin au papier. Sur le reste, il tranche : les titres s'utilisent tous les jours, dimanches et jours fériés compris, à partir du ${day(PPL.entreeVigueur, 'fr')}, comme le voulait l'Assemblée ; le plafond journalier est plus élevé au restaurant que pour les courses jusqu'à fin 2032 et les remises consenties aux employeurs sont interdites dès 2027, comme le voulait le Sénat. La validité de trois ans et le maintien pendant les congés de naissance ne sont pas retenus. Tant que la loi n'est pas promulguée, aucune de ces règles ne s'applique.`,
    faqs: [
      { q: 'Quand la réforme du titre-restaurant entrera-t-elle en vigueur ?', a: `Une fois la loi promulguée, l'essentiel s'appliquera au ${day(PPL.entreeVigueur, 'fr')}. Trois mesures sont plus rapides dans le texte commun du ${day(PPL.cmp, 'fr')} : la prolongation des courses alimentaires pour toute l'année 2027, l'interdiction des remises aux employeurs au ${day(PPL.interdictionRemises, 'fr')} et l'amende des commerçants qui acceptent des titres pour autre chose que de l'alimentaire au ${day(PPL.amendeCommercantDes, 'fr')}. Le vote final a eu lieu le ${day(PPL.adoptionDefinitive, 'fr')} ; la date réelle dépend maintenant de la promulgation.` },
      { q: 'Les titres papier vont-ils disparaître ?', a: `Dans le texte commun comme dans les deux versions précédentes, le titre-restaurant est défini comme un titre de paiement dématérialisé à partir de 2028. Le papier ne serait donc plus émis. Il représente déjà une part minoritaire : ${M.partDemat2024} % des titres étaient dématérialisés en 2024 selon les chiffres cités par le rapport du Sénat. Les règles actuelles du papier restent valables d'ici là.` },
      { q: 'Que se passe-t-il si le texte commun n\'est pas voté ?', a: `Le texte doit être adopté dans les mêmes termes par les deux chambres pour devenir une loi. La commission mixte paritaire s'est accordée le ${day(PPL.cmp, 'fr')} ; les deux chambres l'ont adopté le ${day(PPL.adoptionDefinitive, 'fr')}, il n'y aura donc pas de nouvelle navette. Reste la promulgation : sans loi publiée avant la fin de 2026, la dérogation sur les courses alimentaires prendrait fin au 1er janvier 2027.` },
      { q: 'Quel est le plafond du titre-restaurant en 2027 ?', a: `Le plafond de dépense reste de ${eur(U.plafondJour, 'fr')} par jour en 2027 : la loi adoptée le ${day(PPL.adoptionDefinitive, 'fr')} ne crée le double plafond, plus haut au restaurant, qu'en 2028, par décret. Le plafond d'exonération de la part patronale, ${eur(PL, 'fr')} par titre de 2026, n'est pas publié pour 2027 au ${day(PPL.relu, 'fr')} : il suit la limite de la première tranche de l'impôt sur le revenu, fixée par la loi de finances, puis l'Urssaf l'annonce.` },
      { q: 'Où suivre l\'avancement de la proposition de loi ?', a: 'Sur le dossier législatif du Sénat, qui recense les textes adoptés, les rapports, les amendements et les dates de séance. Nous le relisons à chaque étape et mettons à jour les simulateurs et ce tableau. La date de dernière lecture est indiquée en bas de chaque page du site.' },
    ],
    body: (h) => `<h2>La réforme du titre-restaurant, version par version</h2>
<p>Le tableau compare le ${h.src('texteAN', 'texte adopté par l\'Assemblée nationale')}, le ${h.src('texteCommission', 'texte de la commission du Sénat')} et le ${h.src('texteCMP', `texte commun n° ${PPL.texteCMP}`)} de la commission mixte paritaire. Les dates viennent du ${h.src('dossier', 'dossier législatif')} ; les motifs des changements, du ${h.src('rapport', 'rapport de la commission')}. Le texte commun est celui que le Parlement a ${h.src('petiteLoi', 'adopté définitivement')} le ${h.day(PPL.adoptionDefinitive)} ; il doit encore être promulgué.</p>
${h.table(['Mesure', 'Assemblée nationale', 'Commission du Sénat', `Texte commun du ${h.day(PPL.cmp)}`], rows('fr'), `Proposition de loi sur le titre-restaurant, état au ${h.day(P.retrieved_at)}`, ['l', 'l', 'l', 'l'])}
<h3>Le titre-restaurant en 2027 : ce qui s'applique au 1er janvier</h3>
<p>Le ${h.src('scrutinSenatCMP', 'Sénat')} puis l'Assemblée nationale ont adopté le texte commun le ${h.day(PPL.adoptionDefinitive)}. Une fois la loi promulguée et publiée au Journal officiel, voici ce qui change entre 2026 et 2027. Le plafond d'exonération des titres de 2027 sera repris ici dès sa publication par l'Urssaf. La carte et l'application ne changent pas : votre solde de titres 2026 reste utilisable jusqu'au ${h.day(v26.dernierJour)}, et c'est le papier qui disparaît, en 2028.</p>
${h.table(['Règle', '2026', '2027'], rows27('fr'), 'Titre-restaurant : 2026 et 2027', ['l', 'l', 'l'])}
<h2>Pourquoi le Sénat a resserré le texte</h2>
<p>La commission a voulu garder les mesures de pouvoir d'achat, comme les courses alimentaires, tout en évitant que le titre ne serve à des achats sans lien avec le repas de la journée de travail. Un tel usage pourrait, selon elle, conduire à remettre en cause son régime social et fiscal. D'où le plafond plus bas pour les courses à cuisiner, et le retrait du dimanche pour tous et de la validité de trois ans. Le texte commun garde le plafond plus bas pour les courses et l'abandon de la validité de trois ans, mais rétablit le dimanche pour tous à partir de 2028.</p>
<h2>Ce qui ne change pas d'ici là</h2>
<p>En 2026, rien ne bouge : ${h.a('supermarche', 'courses permises')} jusqu'au 31 décembre, ${h.a('dimanche', 'dimanche réservé')} aux salariés qui travaillent ce jour-là, ${h.a('validite', 'validité')} jusqu'à fin février 2027 sur carte, et ${h.a('employeur', 'part employeur')} exonérée dans les mêmes limites.</p>`,
  },
  en: {
    slug: 'reform-2027-2028',
    nav: 'Reform 2027-2028', card: 'What the joint text of 8 December 2026 changes, compared with the Assembly and Senate versions, measure by measure',
    title: 'Meal voucher reform 2026: what changes in 2027 and 2028',
    description: 'French meal voucher reform in 2026: groceries extended into 2027, card or app only and Sundays for all from 2028, under the joint committee text of 8 December.',
    h1: 'Meal voucher reform: what would change in 2027 and 2028',
    intro: 'Pick a date and whether the law is enacted: the simulator shows what the meal voucher reform would change on that date, under the common text of both chambers or under the National Assembly or Senate version.',
    resume: `The French meal voucher reform is a bill tabled in the National Assembly on ${day(PPL.depotAN, 'en')} to "modernise and rebalance" the scheme. MPs passed it on ${day(PPL.adoptionAN, 'en')}. In the Senate, the Social Affairs Committee drew up its own text on ${day(PPL.commission, 'en')}, and the Senate passed the text, amended, on ${day(PPL.adoptionSenat, 'en')} by ${PPL.voteSenat} votes to 0. The joint committee of both chambers reached an agreement on ${day(PPL.cmp, 'en')} (text no. ${PPL.texteCMP}); the Senate passed it on ${day(PPL.lectureCMP, 'en')} by ${PPL.voteSenatCMP} votes to 0, then the National Assembly gave it final approval the same day (text no. ${PPL.texteDefinitif}). It keeps what both versions agreed on: groceries stay payable in 2027, become permanently payable from 2028, and vouchers become card or app only from that date, which ends paper. On the rest, it settles: vouchers can be used every day, Sundays and public holidays included, from ${day(PPL.entreeVigueur, 'en')}, as the Assembly wanted; the daily limit is higher at restaurants than for groceries until the end of 2032 and discounts to employers are banned from 2027, as the Senate wanted. Three-year validity and keeping vouchers during birth-related leave are not kept. Until the law is enacted, none of these rules applies.`,
    faqs: [
      { q: 'When would the meal voucher reform take effect?', a: `Once enacted, most of it will apply from ${day(PPL.entreeVigueur, 'en')}. Three measures come sooner in the common text of ${day(PPL.cmp, 'en')}: groceries extended for the whole of 2027, the ban on discounts to employers from ${day(PPL.interdictionRemises, 'en')}, and fines for shops accepting vouchers for anything other than food from ${day(PPL.amendeCommercantDes, 'en')}. The final vote took place on ${day(PPL.adoptionDefinitive, 'en')}; the real date now depends on enactment.` },
      { q: 'Will paper vouchers disappear?', a: `In the common text, as in both earlier versions, the meal voucher is defined as a digital means of payment from 2028. Paper would therefore no longer be issued. It is already a minority: ${M.partDemat2024}% of vouchers were digital in 2024, according to figures quoted in the Senate report. The current paper rules remain valid until then.` },
      { q: 'What if the common text is not passed?', a: `A bill must be passed in the same terms by both chambers to become law. The joint committee agreed on ${day(PPL.cmp, 'en')}; both chambers passed it on ${day(PPL.adoptionDefinitive, 'en')}, so there is no further back-and-forth. Enactment remains: with no law published before the end of 2026, the grocery exception would end on 1 January 2027.` },
      { q: 'What is the meal voucher limit in 2027?', a: `The spending limit stays at ${eur(U.plafondJour, 'en')} a day in 2027: the law passed on ${day(PPL.adoptionDefinitive, 'en')} only creates the double limit, higher at restaurants, in 2028, by decree. The exemption cap on the employer share, ${eur(PL, 'en')} per 2026 voucher, is not published for 2027 as of ${day(PPL.relu, 'en')}: it follows the first income tax bracket limit set by the budget act, and Urssaf then announces it.` },
      { q: 'Where can I follow the progress of the bill?', a: 'On the Senate legislative file, which lists the texts adopted, the reports, the amendments and the debate dates. We re-read it at each stage and update the simulators and this table. The date of the last reading is shown at the bottom of every page of the site.' },
    ],
    body: (h) => `<h2>The meal voucher reform, version by version</h2>
<p>The table compares the ${h.src('texteAN', 'text passed by the National Assembly')}, the ${h.src('texteCommission', 'Senate committee text')} and the joint committee's ${h.src('texteCMP', `common text no. ${PPL.texteCMP}`)}. Dates come from the ${h.src('dossier', 'legislative file')}; the reasons for the changes, from the ${h.src('rapport', 'committee report')}. The common text is the one Parliament ${h.src('petiteLoi', 'gave final approval')} on ${h.day(PPL.adoptionDefinitive)}; it still has to be enacted.</p>
${h.table(['Measure', 'National Assembly', 'Senate committee', `Common text of ${h.day(PPL.cmp)}`], rows('en'), `Meal voucher bill, as of ${h.day(P.retrieved_at)}`, ['l', 'l', 'l', 'l'])}
<h3>Meal vouchers in 2027: what applies on 1 January</h3>
<p>The ${h.src('scrutinSenatCMP', 'Senate')} and then the National Assembly passed the common text on ${h.day(PPL.adoptionDefinitive)}. Once the law is enacted and published in the Journal officiel, this is what changes between 2026 and 2027. The exemption cap for 2027 vouchers will be added here as soon as Urssaf publishes it. Cards and apps do not change: your 2026 voucher balance stays usable until ${h.day(v26.dernierJour)}, and it is paper that goes, in 2028.</p>
${h.table(['Rule', '2026', '2027'], rows27('en'), 'Meal vouchers: 2026 and 2027', ['l', 'l', 'l'])}
<h2>Why the Senate tightened the text</h2>
<p>The committee wanted to keep the purchasing-power measures, such as groceries, while preventing the voucher from being used for purchases unrelated to the meal of the working day. In its view, such use could lead to its social and tax treatment being called into question. Hence the lower limit for groceries to cook, and the removal of Sundays for all and of the three-year validity. The common text keeps the lower limit for groceries and drops three-year validity, but restores Sundays for all from 2028.</p>
<h2>What stays the same until then</h2>
<p>In 2026 nothing moves: ${h.a('supermarche', 'groceries allowed')} until 31 December, ${h.a('dimanche', 'Sundays reserved')} for staff working that day, ${h.a('validite', 'validity')} until the end of February 2027 on a card, and the ${h.a('employeur', 'employer share')} exempt within the same limits.</p>`,
  },
});
