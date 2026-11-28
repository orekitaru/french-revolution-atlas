/**
 * Deeply researched historical dataset for Paris & Versailles, May–October 1789.
 * Evidence classification separates Documented Fact, Corroborated Claim,
 * Historical Estimate, Disputed / Attributed accounts, and Unknown / Unrecorded gaps.
 */

export const EVIDENCE_LEVELS = {
  documented: {
    key: 'documented',
    label: 'Documented Fact',
    symbol: '◆',
    badgeClass: 'badge-documented',
    description: 'Directly attested in contemporary primary archival records.'
  },
  corroborated: {
    key: 'corroborated',
    label: 'Corroborated Claim',
    symbol: '◈',
    badgeClass: 'badge-corroborated',
    description: 'Supported by multiple independent eyewitnesses with minor variations.'
  },
  estimate: {
    key: 'estimate',
    label: 'Historical Estimate',
    symbol: '≈',
    badgeClass: 'badge-estimate',
    description: 'Approximate count, timing, or route reconstructed from surviving records.'
  },
  disputed: {
    key: 'disputed',
    label: 'Disputed / Attributed',
    symbol: '⚖',
    badgeClass: 'badge-disputed',
    description: 'Accounts, motives, quotes, or attributions where sources or historians disagree.'
  },
  unknown: {
    key: 'unknown',
    label: 'Unknown / Unrecorded',
    symbol: '?',
    badgeClass: 'badge-unknown',
    description: 'Explicit gap in the surviving historical record.'
  }
};

export const MOMENTS_1789 = [
  {
    id: 'may-05',
    date: '1789-05-05',
    label: 'May 5',
    title: 'Opening of the Estates-General',
    climate: 'Expectation & Fiscal Crisis',
    scene:
      'In the Salle des Menus-Plaisirs at Versailles, more than 1,100 deputies sit under strict royal etiquette: clergy in purple robes, nobles in gold-embroidered cloaks and plumed hats, and 578 Third Estate deputies in plain black wool.',
    summary:
      'Facing state bankruptcy after the American War and catastrophic 1788 harvests, Louis XVI convenes the Estates-General for the first time since 1614. Yet the opening speeches by the King and Finance Minister Necker offer no answer to the burning question: will the three orders vote separately (guaranteeing noble-clerical vetoes) or together by head?',
    competingViews: [
      {
        actor: 'King Louis XVI & Court Advisors',
        stance: 'Hoped the assembly would approve new taxes to save royal credit while preserving the traditional three-order hierarchy.'
      },
      {
        actor: 'Jacques Necker (Finance Minister)',
        stance: 'Sympathetic to limited reform and double Third Estate representation, yet delivered a dry three-hour fiscal speech that disappointed reformers.'
      },
      {
        actor: 'Abbé Sieyès & Third Estate Deputies',
        stance: 'Refused to verify credentials separately, arguing that 96% of the nation could not be outvoted by two privileged orders.'
      }
    ],
    deepContext:
      'Across France, tens of thousands of parishes and towns had spent the spring drafting Cahiers de doléances (grievance books). Expectations were sky-high while a 4-pound loaf of bread in Paris climbed toward 14 sous—turning procedural deadlock at Versailles into a powder keg.',
    focusLocationId: 'versailles',
    activeLocationIds: ['versailles', 'palais-royal', 'les-halles', 'hotel-de-ville'],
    activeFigureIds: [
      'louis-xvi',
      'jacques-necker',
      'abbe-sieyes',
      'maximilien-robespierre',
      'jean-sylvain-bailly',
      'marquis-de-lafayette'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'Convocation date, deputy counts, and opening speeches are recorded verbatim in official assembly minutes.',
    sources: [
      { title: 'Archives parlementaires, Vol. VIII', type: 'Primary', detail: 'Official minutes of the opening session, 5 May 1789.' },
      { title: 'Travels in France (1792)', type: 'Primary', detail: 'Arthur Young, eyewitness observations of Versailles & Paris, May–June 1789.' }
    ]
  },
  {
    id: 'jun-20',
    date: '1789-06-20',
    label: 'Jun 20',
    title: 'The Tennis Court Oath',
    climate: 'Constitutional Defiance',
    scene:
      'Driving rain falls over Versailles on a Saturday morning. Finding the Menus-Plaisirs hall locked and guarded by royal soldiers, hundreds of damp deputies march through the streets to an indoor royal tennis court—the Jeu de Paume.',
    summary:
      'Three days after declaring themselves the National Assembly, the deputies stand on wooden benches under bare walls. Astronomer Jean-Sylvain Bailly climbs onto a table and leads them in swearing never to separate until France has a written constitution.',
    competingViews: [
      {
        actor: 'Jean-Sylvain Bailly & Abbé Sieyès',
        stance: 'Framed the oath as a calm, legal assertion of national sovereignty rather than rebellion.'
      },
      {
        actor: 'Maximilien Robespierre & Radical Deputies',
        stance: 'Pressed to keep the assembly open to public spectators and reject any royal veto over constitutional laws.'
      },
      {
        actor: 'Louis XVI & Court Hardliners',
        stance: 'Prepared the Séance Royale of June 23 to annul the National Assembly’s decrees—a move that failed when deputies refused to leave the hall.'
      }
    ],
    deepContext:
      'Inside Paris, news of the Oath spread within hours to the Palais-Royal and Pont-Neuf. When Louis XVI surrounded Paris and Versailles with roughly 20,000 mostly foreign mercenary troops in late June, Parisians concluded the Crown intended to starve or crush the Assembly by force.',
    focusLocationId: 'versailles',
    activeLocationIds: ['versailles', 'palais-royal', 'pont-neuf', 'tuileries'],
    activeFigureIds: [
      'jean-sylvain-bailly',
      'abbe-sieyes',
      'maximilien-robespierre',
      'marquis-de-lafayette',
      'louis-xvi',
      'jacques-necker',
      'camille-desmoulins'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'The Oath text and 576+ signatures are documented; late-June royal troop totals (~20,000) are historical estimates.',
    sources: [
      { title: 'Procès-verbal de l’Assemblée nationale', type: 'Primary', detail: '20 June 1789 session minutes & signed roll.' },
      { title: 'Mémoires d’un témoin de la Révolution', type: 'Primary', detail: 'Jean-Sylvain Bailly (posthumous).' }
    ]
  },
  {
    id: 'jul-12',
    date: '1789-07-12',
    label: 'Jul 12',
    title: 'Call to Arms at the Palais-Royal',
    climate: 'Street Mobilization',
    scene:
      'Sunday afternoon, scorching heat. Around 3:00–3:30 PM, a rider gallops into the Palais-Royal crying that Louis XVI has dismissed Jacques Necker and exiled him from France. Café tables empty into the garden.',
    summary:
      'Camille Desmoulins leaps onto a table outside Café de Foy, pistol in hand, warning of a royalist massacre and urging citizens to wear green cockades. Crowds close the theaters, parade wax busts of Necker and the Duc d’Orléans, and clash with Prince de Lambesc’s cavalry in the Tuileries.',
    competingViews: [
      {
        actor: 'Camille Desmoulins & Palais-Royal Orators',
        stance: 'Saw Necker’s dismissal as the signal for an imminent military assault on Paris and called for immediate armed self-defense.'
      },
      {
        actor: 'Georges Danton & District Electors',
        stance: 'Moved to channel street fury into organized district patrols and a permanent municipal committee at Hôtel de Ville.'
      },
      {
        actor: 'Royal Commanders (Besenval & Lambesc)',
        stance: 'Tried to clear crowds from Place Louis XV and the Tuileries without sparking full-scale urban warfare—yet their cavalry charge inflamed the entire city.'
      }
    ],
    deepContext:
      'That night, angry crowds burned roughly 40 of the 54 customs tollgates along the Wall of the Farmers-General, blaming the wall’s taxes for high bread and wine prices. Defected Gardes-Françaises—French royal soldiers who lived among Parisians—began firing on Lambesc’s German cavalry.',
    focusLocationId: 'palais-royal',
    activeLocationIds: ['palais-royal', 'tuileries', 'place-louis-xv', 'pont-neuf', 'hotel-de-ville'],
    activeFigureIds: [
      'camille-desmoulins',
      'jacques-necker',
      'georges-danton',
      'stanislas-maillard',
      'theroigne-de-mericourt',
      'olympe-de-gouges'
    ],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Multiple eyewitnesses corroborate Desmoulins’s speech and the Tuileries charge; exact afternoon timing (~3:30 PM) and whether a rider or courier broke the news vary across accounts.',
    sources: [
      { title: 'La France libre & Correspondance', type: 'Primary', detail: 'Camille Desmoulins (July 1789).' },
      { title: 'Châtelet eyewitness depositions', type: 'Primary', detail: 'Testimonies on 12 July events at Palais-Royal and Tuileries.' }
    ]
  },
  {
    id: 'jul-14',
    date: '1789-07-14',
    label: 'Jul 14',
    title: 'Storming of the Bastille',
    climate: 'Armed Insurrection',
    scene:
      'Gunsmoke hangs over the Faubourg Saint-Antoine. At dawn, crowds seized roughly 30,000 muskets at the Invalides; by afternoon, artisans, shopkeepers, and Gardes-Françaises surround the 24-meter limestone towers of the Bastille.',
    summary:
      'After negotiations collapse and crossfire kills nearly 100 attackers, defected soldiers haul cannons into the outer courtyard and aim at the main drawbridge. Governor de Launay surrenders around 5:00 PM; both he and Provost de Flesselles are killed by the furious crowd before nightfall.',
    competingViews: [
      {
        actor: 'Marquis de Launay (Governor)',
        stance: 'Outnumbered with ~114 defenders and no food/water, he threatened to blow up the powder magazine before his own garrison forced him to capitulate.'
      },
      {
        actor: 'Pierre-Augustin Hulin & Stanislas Maillard',
        stance: 'Organized the final cannon assault on the drawbridge and tried—unsuccessfully—to escort de Launay safely to Hôtel de Ville.'
      },
      {
        actor: 'Jacques de Flesselles & Municipal Electors',
        stance: 'Flesselles stalled crowd demands for arms while allegedly writing to de Launay; a note found in his pocket (disputed in exact wording) sealed his fate on the steps of Hôtel de Ville.'
      }
    ],
    deepContext:
      'Only seven prisoners remained inside the Bastille, yet its fall shattered royal authority overnight. Within 48 hours, Louis XVI recalled Necker, withdrew his troops, and traveled to Hôtel de Ville to accept the Parisian cockade from new Mayor Bailly and National Guard commander Lafayette.',
    focusLocationId: 'bastille',
    activeLocationIds: ['invalides', 'bastille', 'hotel-de-ville', 'palais-royal', 'pont-neuf'],
    activeFigureIds: [
      'marquis-de-launay',
      'stanislas-maillard',
      'jacques-de-flesselles',
      'camille-desmoulins',
      'jean-sylvain-bailly',
      'marquis-de-lafayette',
      'georges-danton',
      'theroigne-de-mericourt'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'Surrender and deaths are documented; attacker casualties (83–98 killed) and Invalides musket totals (~28,000–32,000) are estimates.',
    sources: [
      { title: 'Procès-verbal des électeurs de Paris', type: 'Primary', detail: 'Municipal minutes, 14 July 1789.' },
      { title: 'Révolutions de Paris, No. 1', type: 'Primary', detail: 'Prudhomme’s contemporary report (July 1789).' }
    ]
  },
  {
    id: 'aug-26',
    date: '1789-08-26',
    label: 'Aug 26',
    title: 'Declaration of the Rights of Man',
    climate: 'New Political Order',
    scene:
      'In Versailles, deputies debate every word of a universal charter of rights. In Paris, more than 150 new uncensored newspapers roll off presses near the Palais-Royal and Left Bank.',
    summary:
      'Following the abolition of feudalism on August 4, the National Constituent Assembly adopts 17 articles proclaiming that “men are born and remain free and equal in rights.” Yet fierce arguments erupt over whether rights apply to the poor, enslaved people, and women.',
    competingViews: [
      {
        actor: 'Marquis de Lafayette & Abbé Sieyès',
        stance: 'Championed natural rights and freedom of speech, while Sieyès distinguished between “active” (tax-paying) and “passive” citizens.'
      },
      {
        actor: 'Maximilien Robespierre',
        stance: 'Fought against property qualifications for voting and defended unconditional freedom of the press.'
      },
      {
        actor: 'Olympe de Gouges & Jean-Paul Marat',
        stance: 'De Gouges pressed for abolition and women’s civic equality, while Marat warned in L’Ami du peuple that paper declarations meant nothing without bread and vigilance.'
      }
    ],
    deepContext:
      'Louis XVI stalled on ratifying both the August 4 decrees and the Declaration of Rights. Meanwhile, bread remained scarce and expensive in Paris—setting the stage for the decisive confrontation of October.',
    focusLocationId: 'palais-royal',
    activeLocationIds: ['versailles', 'palais-royal', 'hotel-de-ville', 'pont-neuf'],
    activeFigureIds: [
      'marquis-de-lafayette',
      'abbe-sieyes',
      'maximilien-robespierre',
      'olympe-de-gouges',
      'jean-paul-marat',
      'camille-desmoulins',
      'louis-xvi'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'The 17 articles and Assembly debates are documented in official records.',
    sources: [
      { title: 'Déclaration des droits de l’homme et du citoyen', type: 'Primary', detail: 'Adopted 26 August 1789.' },
      { title: 'L’Ami du peuple', type: 'Primary', detail: 'Jean-Paul Marat, September 1789 issues.' }
    ]
  },
  {
    id: 'oct-05',
    date: '1789-10-05',
    label: 'Oct 5–6',
    title: 'The Women’s March to Versailles',
    climate: 'Popular Sovereignty in Action',
    scene:
      'Cold autumn rain pours over Paris. Around 7:00 AM, market women from Les Halles and Faubourg Saint-Antoine beat drums, storm the Hôtel de Ville for pikes and cannons, and begin a 20-kilometer march toward Versailles.',
    summary:
      'Driven by severe bread shortages and outrage over a royalist banquet where officers allegedly trampled the tricolor cockade, an estimated 6,000–7,000 women—led by Stanislas Maillard—march to Versailles, followed by Lafayette’s ~15,000 National Guardsmen. After a deadly palace breach at dawn on October 6, Louis XVI agrees to move to the Tuileries.',
    competingViews: [
      {
        actor: 'Parisian Market Women & Stanislas Maillard',
        stance: 'Demanded immediate grain deliveries for Paris, ratification of the Declaration of Rights, and the King’s return to the capital.'
      },
      {
        actor: 'Marquis de Lafayette',
        stance: 'Tried for hours to hold his National Guard in Paris; when they threatened to march without him, he led them to Versailles to prevent bloodshed and protect the royal family.'
      },
      {
        actor: 'Louis XVI & National Assembly',
        stance: 'Forced to abandon Versailles’s isolation; both King and Assembly relocated to Paris under direct popular scrutiny.'
      }
    ],
    deepContext:
      'On the evening of October 6, the royal family entered the neglected Tuileries Palace amid crowds chanting that they had brought back “the baker, the baker’s wife, and the baker’s little boy.” From that day on, Paris—not Versailles—was the unmistakable center of Revolutionary power.',
    focusLocationId: 'tuileries',
    activeLocationIds: ['les-halles', 'hotel-de-ville', 'versailles', 'tuileries'],
    activeFigureIds: [
      'stanislas-maillard',
      'marquis-de-lafayette',
      'louis-xvi',
      'theroigne-de-mericourt',
      'jean-paul-marat',
      'jean-sylvain-bailly',
      'maximilien-robespierre'
    ],
    certaintyLevel: 'estimate',
    certaintyNote: 'The march and royal relocation are documented; crowd sizes (6,000–7,000 women; ~15,000 Guardsmen) are estimates, and who sparked the October 1 banquet cockade rumor remains disputed.',
    sources: [
      { title: 'Procédure criminelle du Châtelet', type: 'Primary', detail: 'Judicial inquiry depositions, 1789–1790.' },
      { title: 'Gazette nationale / Moniteur universel', type: 'Primary', detail: 'October 1789 reporting.' }
    ]
  }
];

export const LOCATIONS = [
  {
    id: 'palais-royal',
    name: 'Palais-Royal',
    district: 'District of Saint-Roch / Palais-Royal',
    coords: [2.3376, 48.8649],
    category: 'Political Forum',
    theme: 'press',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Palais-Royal_Exterior.jpg',
      caption: 'Palais-Royal galleries and courtyard, Paris (Wikimedia Commons).'
    },
    atmosphere:
      'Packed arcades echoing with pamphlet hawkers, clinking coffee cups at Café de Foy, and impromptu debates on wooden chairs.',
    significance:
      'Owned by the Duc d’Orléans and barred to royal police, its arcades, cafés, and bookshops served as Paris’s unofficial open-air parliament in 1789.',
    events1789: [
      'July 12: Camille Desmoulins leaps onto a table outside Café de Foy, warning of a royalist coup and urging citizens to wear green cockades.',
      'Summer 1789: Hundreds of uncensored pamphlets and newspapers circulate daily under its galleries.'
    ],
    deepContext:
      'Because royal police could not enter the Duc d’Orléans’s private property without permission, writers, radical journalists, and off-duty soldiers treated the Palais-Royal as a free-speech sanctuary long before press freedom became law.',
    figureRoles: {
      'camille-desmoulins': 'Delivered the July 12 call to arms outside Café de Foy.',
      'olympe-de-gouges': 'Circulated reformist and abolitionist pamphlets in nearby salons and bookshops.',
      'abbe-sieyes': 'His pamphlet What Is the Third Estate? was hotly debated and sold under the arcades.',
      'jacques-necker': 'His bust was carried from here through Paris after his July 11 dismissal.',
      'georges-danton': 'Frequent speaker and ally of Palais-Royal district activists.',
      'theroigne-de-mericourt': 'Attended debates and built political networks in summer 1789.'
    },
    figureIds: [
      'camille-desmoulins',
      'olympe-de-gouges',
      'abbe-sieyes',
      'jacques-necker',
      'georges-danton',
      'theroigne-de-mericourt'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'Legal immunity of the Palais-Royal and summer 1789 gatherings are well documented.',
    sources: [
      { title: 'Correspondance', type: 'Primary', detail: 'Camille Desmoulins (July 1789).' },
      { title: 'Travels in France', type: 'Primary', detail: 'Arthur Young (June–July 1789).' }
    ]
  },
  {
    id: 'tuileries',
    name: 'Tuileries Palace & Garden',
    district: 'District of the Feuillants',
    coords: [2.3275, 48.8635],
    category: 'Royal & Confrontation Site',
    theme: 'power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Tuileries.jpg',
      caption: 'Historical engraving of the Tuileries Palace and Garden (Wikimedia Commons).'
    },
    atmosphere:
      'Chestnut-lined promenades that turned from aristocratic strolls into a cavalry battleground on July 12—and a guarded royal residence by October.',
    significance:
      'A royal garden turned flashpoint on July 12, and from October 6, 1789, the guarded Parisian residence of Louis XVI and the royal family.',
    events1789: [
      'July 12: Prince de Lambesc’s Royal-Allemand cavalry charges into crowds near the western terrace.',
      'October 6: Louis XVI and Marie-Antoinette are escorted from Versailles to take up residence here.'
    ],
    deepContext:
      'The Tuileries had not housed a reigning French monarch since Louis XV’s childhood. When Louis XVI arrived on October 6, servants scrambled to set up beds in damp rooms while National Guardsmen patrolled the gates.',
    figureRoles: {
      'louis-xvi': 'Installed here under guard on October 6, 1789.',
      'marquis-de-lafayette': 'Commanded the National Guard protecting—and watching—the royal family.',
      'camille-desmoulins': 'Chronicled the July 12 cavalry charge as proof of a royalist plot.',
      'jean-sylvain-bailly': 'Welcomed the King back to Paris as Mayor on October 6.'
    },
    figureIds: ['louis-xvi', 'marquis-de-lafayette', 'camille-desmoulins', 'jean-sylvain-bailly'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Both the July 12 clash and October 6 royal arrival are documented; whether Lambesc intended lethal force is disputed.',
    sources: [
      { title: 'Châtelet eyewitness depositions', type: 'Primary', detail: 'July 1789 testimonies.' },
      { title: 'Actes de la Commune de Paris', type: 'Primary', detail: 'October 1789 municipal records.' }
    ]
  },
  {
    id: 'invalides',
    name: 'Hôtel des Invalides',
    district: 'Gros-Caillou (Left Bank)',
    coords: [2.3127, 48.8566],
    category: 'Arsenal',
    theme: 'power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Invalides-paris.jpg',
      caption: 'Hôtel des Invalides and its royal dome, Paris (Wikimedia Commons).'
    },
    atmosphere:
      'A vast stone military hospital on the western Left Bank, suddenly swarmed at 7:00 AM on July 14 by thousands of citizens demanding weapons.',
    significance:
      'Veterans’ hospital and royal arms depot on the Left Bank whose seizure armed the Parisian insurrection.',
    events1789: [
      'Morning of July 14: Thousands of Parisians storm the cellars and seize an estimated 28,000–32,000 muskets and several cannons, though gunpowder is scarce—sending the crowd east toward the Bastille.'
    ],
    deepContext:
      'Royal troops camped nearby on the Champ de Mars did not fire on the crowd—their commanders feared their own soldiers would refuse orders or defect. Without the Invalides muskets, the afternoon siege of the Bastille could not have happened.',
    figureRoles: {
      'stanislas-maillard': 'Among the Parisian insurgents who armed themselves before marching east.',
      'jacques-de-flesselles': 'Urged crowds to seek arms here and at religious houses before the Bastille assault.',
      'marquis-de-lafayette': 'Later integrated the seized arms into the Parisian National Guard.'
    },
    figureIds: ['stanislas-maillard', 'jacques-de-flesselles', 'marquis-de-lafayette'],
    certaintyLevel: 'estimate',
    certaintyNote: 'The morning seizure is documented; exact musket counts (~28,000–32,000) vary across inventories.',
    sources: [
      { title: 'Governor Sombreuil’s testimony', type: 'Primary', detail: '14 July 1789.' },
      { title: 'Procès-verbal des électeurs de Paris', type: 'Primary', detail: '14 July 1789.' }
    ]
  },
  {
    id: 'bastille',
    name: 'The Bastille',
    district: 'Faubourg Saint-Antoine',
    coords: [2.3691, 48.8532],
    category: 'Fortress-Prison',
    theme: 'power',
    has3D: true,
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Prise_de_la_Bastille.jpg',
      caption: 'Storming of the Bastille, watercolor by Jean-Pierre Houël, 1789 (BnF).'
    },
    atmosphere:
      'Thick black-powder smoke, bells ringing across Saint-Antoine, and 24-meter limestone towers looming over crowded artisans’ workshops.',
    significance:
      'Symbol of royal arbitrary arrest (lettres de cachet) and a strategic powder depot dominating eastern Paris.',
    events1789: [
      'July 14: Besieged by armed citizens and defected Gardes-Françaises; Governor de Launay surrenders in the late afternoon. Demolition begins almost immediately.'
    ],
    deepContext:
      'Inside, the garrison held 82 invalid soldiers and 32 Swiss guards, plus ~250 barrels of gunpowder. Contractor Pierre-François Palloy began dismantling the fortress on July 15, turning its stones into miniature Bastille souvenirs sold across France.',
    figureRoles: {
      'marquis-de-launay': 'Governor of the Bastille; surrendered around 5:00 PM and was killed en route to Hôtel de Ville.',
      'stanislas-maillard': 'Crossed the narrow plank over the moat to receive de Launay’s surrender terms.',
      'camille-desmoulins': 'Celebrated the fortress’s fall and interviewed participants in La France libre.',
      'theroigne-de-mericourt': 'Witnessed and celebrated the fall of the fortress in July 1789.',
      'marquis-de-lafayette': 'Sent a key of the Bastille to George Washington as a symbol of liberty.'
    },
    figureIds: [
      'marquis-de-launay',
      'stanislas-maillard',
      'camille-desmoulins',
      'theroigne-de-mericourt',
      'marquis-de-lafayette'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'Fortress layout, garrison size (114 men), and 7 prisoners are documented in archival rolls.',
    sources: [
      { title: 'List of Vainqueurs de la Bastille', type: 'Primary', detail: 'Official 1789–1790 rolls.' },
      { title: 'Procès-verbal of 14 July 1789', type: 'Primary', detail: 'Electors of Paris.' }
    ]
  },
  {
    id: 'hotel-de-ville',
    name: 'Hôtel de Ville',
    district: 'Place de Grève',
    coords: [2.3522, 48.8566],
    category: 'Municipal Power',
    theme: 'power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Nicolas-Jean-Baptiste_Raguenet%2C_Place_de_Gr%C3%A8ve.jpg',
      caption: 'Place de Grève and the Hôtel de Ville, painting by N.-J.-B. Raguenet, 18th c.'
    },
    atmosphere:
      'Overflowing corridors lit by tallow candles, shouted motions from the Electors’ hall, and thousands packed onto the cobbled Place de Grève outside.',
    significance:
      'Headquarters of Paris’s municipal government and the newly formed Commune and National Guard.',
    events1789: [
      'July 14: Provost Jacques de Flesselles is killed by the crowd; electors organize a permanent committee.',
      'July 17: Louis XVI visits and accepts the red-and-blue Parisian cockade (soon combined with royal white).',
      'October 5: Market women gather here demanding bread before setting off for Versailles.'
    ],
    deepContext:
      'In a single week in July, the Hôtel de Ville transformed from a royal-appointed city hall into the seat of an autonomous revolutionary Commune.',
    figureRoles: {
      'jacques-de-flesselles': 'Provost of the Merchants; accused of betrayal and killed on July 14.',
      'jean-sylvain-bailly': 'Proclaimed first Mayor of Paris here on July 15.',
      'marquis-de-lafayette': 'Named Commander of the Parisian National Guard here on July 15.',
      'louis-xvi': 'Appeared on the balcony on July 17 wearing the tricolor cockade.',
      'stanislas-maillard': 'Organized the women’s march departure from here on October 5.',
      'georges-danton': 'Represented the Cordeliers District in municipal debates.'
    },
    figureIds: [
      'jacques-de-flesselles',
      'jean-sylvain-bailly',
      'marquis-de-lafayette',
      'louis-xvi',
      'stanislas-maillard',
      'georges-danton'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'Municipal elections, Louis XVI’s July 17 visit, and October 5 gathering are documented.',
    sources: [
      { title: 'Actes de la Commune de Paris', type: 'Primary', detail: '1789 municipal minutes.' },
      { title: 'Mémoires d’un témoin', type: 'Primary', detail: 'Jean-Sylvain Bailly.' }
    ]
  },
  {
    id: 'pont-neuf',
    name: 'Pont-Neuf',
    district: 'Île de la Cité',
    coords: [2.3414, 48.8570],
    category: 'Public Crossroads',
    theme: 'press',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Nicolas-Jean-Baptiste_Raguenet_-_The_Pont_Neuf_and_the_Samaritaine_-_WGA18970.jpg',
      caption: 'The Pont-Neuf and La Samaritaine, painting by N.-J.-B. Raguenet, 1755.'
    },
    atmosphere:
      'A bottleneck of carriages, ballad singers, pamphlet sellers, and crowds halting riders to check if they wore patriotic cockades.',
    significance:
      'Paris’s busiest bridge, linking Left and Right Banks—a constant stage for street criers, songs, and political confrontations.',
    events1789: [
      'July 12–13: Crowds force passersby to salute the bronze statue of Henri IV and wear patriotic cockades.'
    ],
    deepContext:
      'Because every major rumor crossed the Seine over the Pont-Neuf, contemporary diarists like Siméon-Prosper Hardy used the bridge as a barometer of Parisian public opinion.',
    figureRoles: {
      'camille-desmoulins': 'His pamphlets were hawked across the bridge within hours of printing.',
      'jean-paul-marat': 'Lived and printed nearby on the Left Bank; L’Ami du peuple circulated here.',
      'georges-danton': 'Crossed daily between the Cordeliers District and Hôtel de Ville.'
    },
    figureIds: ['camille-desmoulins', 'jean-paul-marat', 'georges-danton'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Street demonstrations and Henri IV statue salutes are corroborated by Parisian diarists.',
    sources: [
      { title: 'Tableau de Paris', type: 'Primary', detail: 'Louis-Sébastien Mercier.' },
      { title: 'Mes Loisirs', type: 'Primary', detail: 'Siméon-Prosper Hardy, diary entries (July 1789).' }
    ]
  },
  {
    id: 'place-louis-xv',
    name: 'Place Louis XV',
    district: 'Western Approach',
    coords: [2.3212, 48.8656],
    category: 'Civic Square',
    theme: 'power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Lambesc_entrant_aux_Tuileries.jpg',
      caption: 'Prince de Lambesc’s cavalry entering the Tuileries from Place Louis XV, July 12, 1789.'
    },
    atmosphere:
      'Wide open gravel flanked by royal colonnades and the equestrian statue of Louis XV—the exact spot where royal troops stood between Paris and Versailles.',
    significance:
      'Monumental square between the Tuileries and Champs-Élysées where royal troops confronted Parisian crowds in July 1789.',
    events1789: [
      'July 12: Cavalry skirmishes spill out of the Tuileries onto the square, fueling fears of a military siege of Paris.'
    ],
    deepContext:
      'Three years later, the square would be renamed Place de la Révolution and become the site of the guillotine.',
    figureRoles: {
      'camille-desmoulins': 'Cited the clash here to rally Parisians to arms on July 12.',
      'marquis-de-lafayette': 'Later stationed National Guard units here to secure the western road.'
    },
    figureIds: ['camille-desmoulins', 'marquis-de-lafayette'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Corroborated by police reports and Châtelet court depositions.',
    sources: [
      { title: 'Châtelet depositions', type: 'Primary', detail: 'July 1789 witness statements.' }
    ]
  },
  {
    id: 'les-halles',
    name: 'Les Halles',
    district: 'Saint-Eustache',
    coords: [2.3469, 48.8620],
    category: 'Markets & Bread Crisis',
    theme: 'markets',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/A_VERSAILLE_A_VERSAILLE%2C_du_5_Octobre_1789.%2C_G.27955.jpg',
      caption: '“À Versailles!” — Market women marching from Paris, October 5, 1789 (BnF).'
    },
    atmosphere:
      'Pre-dawn lines outside bakeries, angry arguments over flour sacks, and market women (Dames des Halles) policing grain prices.',
    significance:
      'Paris’s central food market, where skyrocketing bread prices in 1789 turned daily survival into political fury.',
    events1789: [
      'October 5: Market women (Dames des Halles) lead the mobilization for bread that swells into the march on Versailles.'
    ],
    deepContext:
      'In 1789, bread made up roughly half of an urban worker’s diet. When a 4-pound loaf hit 14–15 sous, families faced starvation—making grain supply the single most explosive political issue in Paris.',
    figureRoles: {
      'stanislas-maillard': 'Joined the market women’s march from Paris to Versailles on October 5.',
      'theroigne-de-mericourt': 'Rallied alongside women activists in October 1789.',
      'jean-paul-marat': 'Denounced grain hoarders in L’Ami du peuple days before the march.'
    },
    figureIds: ['stanislas-maillard', 'theroigne-de-mericourt', 'jean-paul-marat'],
    certaintyLevel: 'documented',
    certaintyNote: 'Bread prices (14–15 sous) and October 5 market mobilization are documented in police and Châtelet records.',
    sources: [
      { title: 'Procédure criminelle du Châtelet', type: 'Primary', detail: 'October 1789 testimonies.' }
    ]
  },
  {
    id: 'versailles',
    name: 'Château de Versailles',
    coords: [2.1204, 48.8049],
    district: 'Royal Court (20 km SW of Paris)',
    category: 'Seat of Monarchy & Assembly',
    theme: 'power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Versailles_Pierre-Denis_Martin.jpg',
      caption: 'Château de Versailles, painting by Pierre-Denis Martin, 18th century.'
    },
    atmosphere:
      'Gilded royal salons insulated 20 km from Paris’s bread lines—until thousands of soaked Parisian women filled its marble courtyard on October 5.',
    significance:
      'Home to the royal court and the Estates-General / National Constituent Assembly until October 6, 1789.',
    events1789: [
      'May 5: Estates-General opens.',
      'June 20: Tennis Court Oath nearby.',
      'August 26: Declaration of the Rights of Man adopted.',
      'October 5–6: Crowd arrives from Paris; the King agrees to relocate to the Tuileries.'
    ],
    deepContext:
      'The physical distance between Versailles and Paris shaped the entire first year of the Revolution: deputies debated constitutional theory in Versailles while Parisian crowds fought royal troops and bread shortages.',
    figureRoles: {
      'louis-xvi': 'Held court here until forced to relocate to Paris on October 6.',
      'jacques-necker': 'Dismissed here on July 11 and recalled after the Bastille fell.',
      'abbe-sieyes': 'Drafted the Third Estate’s transformation into the National Assembly.',
      'maximilien-robespierre': 'Spoke relentlessly in the Assembly for universal suffrage.',
      'jean-sylvain-bailly': 'Presided over the Tennis Court Oath on June 20.',
      'marquis-de-lafayette': 'Arrived with ~15,000 National Guardsmen on the night of October 5.',
      'stanislas-maillard': 'Spoke for the Parisian women before the National Assembly on October 5.',
      'theroigne-de-mericourt': 'Watched Assembly debates from the public galleries.'
    },
    figureIds: [
      'louis-xvi',
      'jacques-necker',
      'abbe-sieyes',
      'maximilien-robespierre',
      'jean-sylvain-bailly',
      'marquis-de-lafayette',
      'stanislas-maillard',
      'theroigne-de-mericourt'
    ],
    certaintyLevel: 'documented',
    certaintyNote: 'All four major 1789 milestones at Versailles are recorded in official parliamentary minutes.',
    sources: [
      { title: 'Archives parlementaires', type: 'Primary', detail: 'May–October 1789.' }
    ]
  }
];

export const FIGURES = [
  {
    id: 'camille-desmoulins',
    name: 'Camille Desmoulins',
    dates: '1760–1794',
    role: 'Journalist & Revolutionary Orator',
    faction1789: 'Patriot / Radical Publicist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Camille_Desmoulins.jpg',
      caption: 'Portrait of Camille Desmoulins (Musée Carnavalet / Wikimedia Commons).'
    },
    bio: 'A brilliant, sharp-tongued lawyer and writer who helped ignite the July 1789 uprising at the Palais-Royal and became one of the Revolution’s most influential journalists.',
    turningPoint1789: 'Normally afflicted by a stammer, Desmoulins spoke with electric clarity on July 12 outside Café de Foy, turning panic over Necker’s dismissal into a citywide call to arms.',
    ideas: 'Radical freedom of the press, popular vigilance against royalist plots, early republican sympathy.',
    writings: 'La France libre (July 1789); Révolutions de France et de Brabant (late 1789).',
    relationships: 'Close friend of Robespierre since school at Louis-le-Grand; ally of Danton.',
    keyLocationIds: ['palais-royal', 'bastille', 'pont-neuf', 'tuileries', 'place-louis-xv'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'His July 12 speech is corroborated by his own letters and witnesses, though his exact phrasing was reconstructed afterward.',
    sources: [
      { title: 'Correspondance & La France libre', type: 'Primary', detail: 'Camille Desmoulins (1789).' },
      { title: 'Camille et Lucile Desmoulins', type: 'Secondary', detail: 'Hervé Leuwers (2018).' }
    ]
  },
  {
    id: 'marquis-de-lafayette',
    name: 'Marquis de Lafayette',
    dates: '1757–1834',
    role: 'Commander of the National Guard',
    faction1789: 'Constitutional Monarchist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Gilbert_du_Motier_Marquis_de_Lafayette.jpg',
      caption: 'Portrait of Gilbert du Motier, Marquis de Lafayette (1790s).'
    },
    bio: 'Hero of the American Revolution who sought a constitutional monarchy in France, balancing order in Paris with revolutionary reform.',
    turningPoint1789: 'Appointed commander of the Parisian National Guard on July 15; combined royal white with Parisian red and blue to popularize the tricolor cockade.',
    ideas: 'Constitutional liberty, separation of powers, citizen militia under lawful command.',
    writings: 'Early draft of the Declaration of the Rights of Man (July 1789).',
    relationships: 'Worked uneasily with Mayor Bailly; distrusted by radicals like Marat.',
    keyLocationIds: ['hotel-de-ville', 'versailles', 'tuileries', 'bastille'],
    certaintyLevel: 'documented',
    certaintyNote: 'Command appointments and parliamentary drafts are documented in municipal and Assembly records.',
    sources: [
      { title: 'Mémoires, correspondance et manuscrits', type: 'Primary', detail: 'Marquis de Lafayette.' }
    ]
  },
  {
    id: 'maximilien-robespierre',
    name: 'Maximilien Robespierre',
    dates: '1758–1794',
    role: 'Deputy of the Third Estate (Artois)',
    faction1789: 'Egalitarian Constitutionalist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Robespierre.jpg',
      caption: 'Portrait of Maximilien Robespierre, c. 1790 (Musée Carnavalet).'
    },
    bio: 'In 1789, Robespierre was a provincial lawyer from Arras, speaking persistently at Versailles for universal male suffrage and press freedom.',
    turningPoint1789: 'Though often mocked by noble deputies for his stiff manner, he refused to compromise on voting rights for the poor during the August–October debates.',
    ideas: 'Popular sovereignty, opposition to property qualifications for voting, defense of the poor.',
    writings: 'Addresses to the National Assembly (1789), recorded in Archives parlementaires.',
    relationships: 'Former classmate of Camille Desmoulins; skeptical of Lafayette’s moderation.',
    keyLocationIds: ['versailles'],
    certaintyLevel: 'documented',
    certaintyNote: '1789 speeches and voting stances are documented in Archives parlementaires.',
    sources: [
      { title: 'Œuvres de Maximilien Robespierre', type: 'Primary', detail: 'Vol. VI (1789 speeches).' },
      { title: 'Robespierre: A Revolutionary Life', type: 'Secondary', detail: 'Peter McPhee (2012).' }
    ]
  },
  {
    id: 'georges-danton',
    name: 'Georges Danton',
    dates: '1759–1794',
    role: 'President of the Cordeliers District',
    faction1789: 'Parisian District Democrat',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Anonyme_-_Portrait_de_Georges_Danton_%281759-1794%29%2C_orateur_et_homme_politique_-_P712_-_mus%C3%A9e_Carnavalet.jpg',
      caption: 'Portrait of Georges Danton, anonymous 18th c. (Musée Carnavalet).'
    },
    bio: 'A forceful lawyer on the Left Bank who organized his local Parisian district into a model of direct neighborhood democracy in 1789.',
    turningPoint1789: 'Used the Cordeliers District to challenge the moderate Commune at Hôtel de Ville and protect radical journalists like Marat.',
    ideas: 'District autonomy, popular mobilization, pragmatic revolutionary defense.',
    writings: 'Resolutions of the Cordeliers District (1789).',
    relationships: 'Ally of Desmoulins and Marat; frequent rival of Lafayette.',
    keyLocationIds: ['hotel-de-ville', 'palais-royal', 'pont-neuf'],
    certaintyLevel: 'documented',
    certaintyNote: 'Leadership of the Cordeliers District in 1789 is documented in district minutes.',
    sources: [
      { title: 'Cordeliers District minutes', type: 'Primary', detail: 'Paris municipal archives (1789).' },
      { title: 'Danton', type: 'Secondary', detail: 'David Lawday (2009).' }
    ]
  },
  {
    id: 'jean-paul-marat',
    name: 'Jean-Paul Marat',
    dates: '1743–1793',
    role: 'Physician & Radical Journalist',
    faction1789: 'Independent Radical',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Jean-Paul_Marat_-_portrait_peint_par_Joseph_Boze.jpg',
      caption: 'Portrait of Jean-Paul Marat by Joseph Boze, 1793 (Musée Carnavalet).'
    },
    bio: 'Scientist and physician turned fierce watchdog of the Revolution. In September 1789 he founded L’Ami du peuple, warning of counter-revolution.',
    turningPoint1789: 'Accused Lafayette and Bailly of betraying the people; already forced into hiding by municipal warrants in late 1789.',
    ideas: 'Relentless suspicion of elites, direct popular action, defense of the urban poor.',
    writings: 'L’Ami du peuple (founded Sept 1789); Offrande à la patrie (1789).',
    relationships: 'Protected by Danton’s Cordeliers District; bitter critic of Necker and Lafayette.',
    keyLocationIds: ['pont-neuf', 'les-halles'],
    certaintyLevel: 'documented',
    certaintyNote: 'His 1789 newspaper issues and municipal arrest warrants are documented.',
    sources: [
      { title: 'Œuvres politiques (1789–1793)', type: 'Primary', detail: 'Jean-Paul Marat.' }
    ]
  },
  {
    id: 'olympe-de-gouges',
    name: 'Olympe de Gouges',
    dates: '1748–1793',
    role: 'Playwright & Political Pamphleteer',
    faction1789: 'Reformist Abolitionist & Feminist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Olympe_de_Gouges.jpg',
      caption: 'Pastel portrait of Olympe de Gouges by Alexander Kucharsky, c. 1790.'
    },
    bio: 'Already an outspoken abolitionist and playwright in 1789, she published pamphlets urging civic equality and social reform as the Estates-General met.',
    turningPoint1789: 'As deputies debated “Rights of Man,” she pushed for public works for the unemployed, maternity hospitals, and the end of colonial slavery.',
    ideas: 'Universal human rights, abolition of slavery, civic and legal equality for women.',
    writings: 'Lettre au Peuple (1788); Remarques patriotiques (1789).',
    relationships: 'Engaged with salon circles near the Palais-Royal and abolitionist Société des Amis des Noirs.',
    keyLocationIds: ['palais-royal'],
    certaintyLevel: 'documented',
    certaintyNote: 'Published 1788–1789 pamphlets are extant; exact portrait date (c. 1790) is approximate.',
    sources: [
      { title: 'Remarques patriotiques (1789)', type: 'Primary', detail: 'Olympe de Gouges.' },
      { title: 'Olympe de Gouges', type: 'Secondary', detail: 'Olivier Blanc (1981).' }
    ]
  },
  {
    id: 'abbe-sieyes',
    name: 'Abbé Emmanuel-Joseph Sieyès',
    dates: '1748–1836',
    role: 'Constitutional Theorist & Deputy',
    faction1789: 'National Sovereignty Theorist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Emmanuel_Joseph_Siey%C3%A8s%2C_by_Jacques_Louis_David.jpg',
      caption: 'Portrait of Emmanuel-Joseph Sieyès by Jacques-Louis David (1817).'
    },
    bio: 'His January 1789 pamphlet “What Is the Third Estate?” framed the ideological break with the Ancien Régime and guided the creation of the National Assembly.',
    turningPoint1789: 'Coined the name “National Assembly” on June 17, turning a deadlock over tax voting into a constitutional revolution.',
    ideas: 'The nation as the sole source of legitimacy, representative government, abolition of noble privilege.',
    writings: 'Qu’est-ce que le Tiers-État? (January 1789).',
    relationships: 'Allied with Bailly and Lafayette in 1789; clashed with Robespierre over voting thresholds.',
    keyLocationIds: ['versailles', 'palais-royal'],
    certaintyLevel: 'documented',
    certaintyNote: 'His 1789 pamphlet and Assembly motions are documented; note that David’s portrait dates from 1817.',
    sources: [
      { title: 'Qu’est-ce que le Tiers-État? (1789)', type: 'Primary', detail: 'Emmanuel-Joseph Sieyès.' }
    ]
  },
  {
    id: 'louis-xvi',
    name: 'King Louis XVI',
    dates: '1754–1793',
    role: 'King of France',
    faction1789: 'Absolute Monarchy in Crisis',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Portrait-of-Louis-XVI.jpg',
      caption: 'Portrait of Louis XVI, after Joseph-Siffred Duplessis.'
    },
    bio: 'Caught between aristocratic resistance to tax reform and surging popular demands, Louis XVI lost initiative over the summer and autumn of 1789.',
    turningPoint1789: 'Famously wrote “Rien” (Nothing—referring to his hunt) in his diary on July 14 before being awakened that night with news of the Bastille’s fall.',
    ideas: 'Paternalistic monarchy, reluctance to surrender executive and veto powers.',
    writings: 'Royal declarations of June 23, 1789; personal diary entries.',
    relationships: 'Alternately relied on and dismissed Necker; forced to accept Lafayette as Paris’s commander.',
    keyLocationIds: ['versailles', 'tuileries', 'hotel-de-ville'],
    certaintyLevel: 'documented',
    certaintyNote: 'His hunting diary entry (“Rien”) and public appearances are documented; his private intentions are debated.',
    sources: [
      { title: 'Journal de Louis XVI', type: 'Primary', detail: '1789 hunting & court diary.' },
      { title: 'Louis XVI', type: 'Secondary', detail: 'John Hardman (1993).' }
    ]
  },
  {
    id: 'jacques-necker',
    name: 'Jacques Necker',
    dates: '1732–1804',
    role: 'Director-General of Finances',
    faction1789: 'Reformist Royal Minister',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Necker%2C_Jacques_-_Duplessis.jpg',
      caption: 'Portrait of Jacques Necker by Joseph-Siffred Duplessis (Château de Versailles).'
    },
    bio: 'A Swiss Protestant banker wildly popular among Parisians for backing double representation for the Third Estate and promising to solve France’s debt.',
    turningPoint1789: 'His secret dismissal on July 11—and triumphant recall on July 16—bracketed the entire Bastille insurrection.',
    ideas: 'Fiscal transparency, constitutional monarchy, grain-import stabilization.',
    writings: 'Compte rendu au Roi (1781); speeches to the Estates-General (May 1789).',
    relationships: 'Distrusted by Queen Marie-Antoinette’s court faction; idolized in Paris in July 1789.',
    keyLocationIds: ['versailles', 'palais-royal'],
    certaintyLevel: 'documented',
    certaintyNote: 'Dismissal on July 11 and recall on July 16 are documented in royal correspondence.',
    sources: [
      { title: 'Sur l’administration de M. Necker (1791)', type: 'Primary', detail: 'Jacques Necker.' }
    ]
  },
  {
    id: 'jean-sylvain-bailly',
    name: 'Jean-Sylvain Bailly',
    dates: '1736–1793',
    role: 'President of the Assembly & First Mayor of Paris',
    faction1789: 'Moderate Constitutionalist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Jean-Laurent_Mosnier_-_Portrait_de_Jean-Sylvain_Bailly_%281736-1793%29%2C_savant_et_homme_politique_%2C_maire_de_Paris_de_1789_%C3%A0_1791_%28P991%29_-_P991_-_Mus%C3%A9e_Carnavalet.jpg',
      caption: 'Portrait of Jean-Sylvain Bailly by Jean-Laurent Mosnier (Musée Carnavalet).'
    },
    bio: 'Renowned astronomer who became the calm, resolute voice of the Third Estate at the Tennis Court Oath and was elected Paris’s first Mayor on July 15.',
    turningPoint1789: 'Handed the tricolor cockade to Louis XVI on July 17, declaring that the people had reconquered their King.',
    ideas: 'Rule of law, municipal self-government, constitutional monarchy.',
    writings: 'Mémoires d’un témoin de la Révolution (posthumous).',
    relationships: 'Close governing partner of Lafayette at the Hôtel de Ville.',
    keyLocationIds: ['versailles', 'hotel-de-ville', 'tuileries'],
    certaintyLevel: 'documented',
    certaintyNote: 'Assembly presidency and July 15 election as Mayor are documented.',
    sources: [
      { title: 'Mémoires d’un témoin de la Révolution', type: 'Primary', detail: 'Jean-Sylvain Bailly.' }
    ]
  },
  {
    id: 'marquis-de-launay',
    name: 'Bernard-René Jourdan de Launay',
    dates: '1740–1789',
    role: 'Governor of the Bastille',
    faction1789: 'Royal Fortress Commander',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Portrait_pr%C3%A9sum%C3%A9_de_Bernard_Jourdan%2C_marquis_de_Launay_%281740-14_juillet_1789%29%2C_gouverneur_de_la_Bastille_01.jpg',
      caption: 'Presumed portrait of Marquis de Launay (traditional attribution, Wikimedia Commons).'
    },
    bio: 'Born inside the Bastille itself when his father was governor, de Launay commanded its small garrison in July 1789.',
    turningPoint1789: 'Caught between conflicting signals from Versailles and a besieging crowd of thousands, he surrendered at 5:00 PM on July 14 and was killed outside Hôtel de Ville.',
    ideas: 'Military duty to hold a royal fortress without clear orders to fire or yield.',
    writings: 'Short surrender note passed across the drawbridge on July 14, 1789.',
    relationships: 'Appealed in vain to Provost de Flesselles and Baron de Besenval for reinforcements.',
    keyLocationIds: ['bastille'],
    certaintyLevel: 'disputed',
    certaintyNote: 'His command and death are documented; the portrait attribution (Portrait présumé) and who fired first in the outer courtyard remain disputed.',
    sources: [
      { title: 'Eyewitness accounts of the Vainqueurs', type: 'Primary', detail: '1789 depositions.' }
    ]
  },
  {
    id: 'jacques-de-flesselles',
    name: 'Jacques de Flesselles',
    dates: '1730–1789',
    role: 'Provost of the Merchants of Paris',
    faction1789: 'Old-Regime Municipal Official',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Jacques_de_Flesselles_par_Nonotte.jpg',
      caption: 'Portrait of Jacques de Flesselles by Donat Nonotte (Wikimedia Commons).'
    },
    bio: 'The royal-appointed head of Paris’s old municipal council, tasked with keeping order while citizens demanded weapons.',
    turningPoint1789: 'Accused of sending crowds on wild-goose chases for muskets and secretly reassuring Governor de Launay, he was shot on the steps of Hôtel de Ville on July 14.',
    ideas: 'Traditional municipal administration caught between royal authority and insurrection.',
    writings: 'Attributed letter to Governor de Launay (original did not survive).',
    relationships: 'Outmaneuvered by the Paris Electors who replaced his council on July 14–15.',
    keyLocationIds: ['hotel-de-ville', 'invalides'],
    certaintyLevel: 'disputed',
    certaintyNote: 'His killing at Hôtel de Ville is documented; the exact wording of the intercepted note to de Launay is disputed.',
    sources: [
      { title: 'Procès-verbal des électeurs de Paris', type: 'Primary', detail: '14 July 1789.' }
    ]
  },
  {
    id: 'stanislas-maillard',
    name: 'Stanislas-Marie Maillard',
    dates: '1763–1794',
    role: 'Bailiff’s Clerk & Insurrection Leader',
    faction1789: 'Popular Militant',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Stanislas-marie-maillard.jpg',
      caption: 'Engraved portrait of Stanislas-Marie Maillard (Wikimedia Commons).'
    },
    bio: 'A young legal clerk who became one of the most visible grassroots leaders of 1789—at both the Bastille and the Women’s March.',
    turningPoint1789: 'Walked across a narrow plank over the Bastille moat under fire on July 14 to take de Launay’s capitulation; on October 5, beat a drum to lead the market women to Versailles.',
    ideas: 'Direct popular action to secure bread and dismantle royal coercion.',
    writings: 'Deposition to the Châtelet court (1790) describing October 5–6.',
    relationships: 'Trusted by working-class Parisians and the Dames des Halles.',
    keyLocationIds: ['bastille', 'invalides', 'hotel-de-ville', 'les-halles', 'versailles', 'palais-royal'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Role at the Bastille and Versailles is corroborated by his own Châtelet deposition and multiple witnesses.',
    sources: [
      { title: 'Procédure criminelle du Châtelet', type: 'Primary', detail: 'Maillard’s 1790 testimony.' }
    ]
  },
  {
    id: 'theroigne-de-mericourt',
    name: 'Théroigne de Méricourt',
    dates: '1762–1817',
    role: 'Revolutionary Speaker & Activist',
    faction1789: 'Radical Patriot',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Theroigne_de_Mericourt.jpg',
      caption: 'Portrait of Théroigne de Méricourt (Musée Carnavalet / Wikimedia Commons).'
    },
    bio: 'A Belgian-born singer and writer who moved to Paris in 1789, dressed in a red riding habit, and became an iconic voice in the Assembly galleries and streets.',
    turningPoint1789: 'Present in Paris during the Bastille uprising and in Versailles during the October Days, urging soldiers and deputies to side with the people.',
    ideas: 'Civic equality, women’s political participation, armed defense of the Revolution.',
    writings: 'Public addresses and salon testimonies (1789–1792).',
    relationships: 'Hosted deputies and writers in her salon near the Assembly; admired by Desmoulins.',
    keyLocationIds: ['palais-royal', 'bastille', 'les-halles', 'versailles'],
    certaintyLevel: 'corroborated',
    certaintyNote: 'Presence in Paris and Versailles in 1789 is corroborated by Châtelet testimonies; later royalist pamphlets exaggerated her role.',
    sources: [
      { title: 'Châtelet testimonies (1790)', type: 'Primary', detail: 'October 5–6 inquiry.' },
      { title: 'Théroigne de Méricourt', type: 'Secondary', detail: 'Elisabeth Roudinesco (1989).' }
    ]
  }
];

export const JOURNEYS = [
  {
    id: 'spark-of-july',
    title: 'The Spark of July 12–14, 1789',
    subtitle: 'How rumors, bread prices, and street oratory turned into an armed uprising.',
    durationLabel: '5 stops · July 12–14, 1789',
    stops: [
      {
        step: 1,
        date: 'July 12, ~3:30 PM',
        locationId: 'palais-royal',
        figureIds: ['camille-desmoulins', 'jacques-necker', 'georges-danton', 'theroigne-de-mericourt'],
        headline: '“To arms!” outside Café de Foy',
        scene:
          'Sweltering Sunday heat. Under the stone arcades of the Palais-Royal, crowds pack the garden as word arrives that Louis XVI has dismissed Finance Minister Jacques Necker.',
        narrative:
          'Camille Desmoulins climbs onto a café table outside Café de Foy, pistol in hand, warning that foreign regiments ringing Paris will stage a “Saint Bartholomew’s Day of patriots.” He plucks a green chestnut leaf as a rallying cockade.',
        whyItMattered:
          'The Palais-Royal’s legal immunity from royal police made it the only space in central Paris where an open call to insurrection could spread unchecked.',
        competingViews:
          'While Desmoulins saw immediate insurrection as the only survival path, district leaders like Danton worked to channel street anger into organized neighborhood patrols.',
        deepContext:
          'Within two hours, crowds shut down Paris’s theaters in mourning and paraded wax busts of Necker and the Duc d’Orléans toward the western squares.',
        certaintyLevel: 'corroborated',
        certaintyNote: 'Desmoulins’s speech is corroborated by witnesses; the exact time (~3:30 PM) is an estimate.',
        routeCertaintyLevel: 'documented',
        routeCertainty: 'Documented starting point at Café de Foy.',
        quote: '“Citizens, there is not a moment to lose! Necker’s dismissal is the tocsin for a Saint Bartholomew’s Day of patriots!”',
        sources: [
          { title: 'La France libre & letter to his father', type: 'Primary', detail: 'Camille Desmoulins (July 1789).' }
        ]
      },
      {
        step: 2,
        date: 'July 12, Evening',
        locationId: 'tuileries',
        waypoints: [[2.3376, 48.8649], [2.3338, 48.8665], [2.3292, 48.8668], [2.3275, 48.8635]],
        figureIds: ['camille-desmoulins', 'louis-xvi'],
        headline: 'Cavalry charge in the Tuileries',
        scene:
          'Dusk over the Tuileries terrace. Demonstrators carrying busts of Necker clash with stone-throwing youths and royal dragoons.',
        narrative:
          'Prince de Lambesc leads his Royal-Allemand cavalry into the Tuileries Garden to clear the crowd. Sabers flash near the swing-bridge; an elderly onlooker is injured, and panic races through the city.',
        whyItMattered:
          'Seeing foreign cavalry charge unarmed citizens convinced Parisians that the Crown was preparing to crush the capital by force—prompting French royal guards (Gardes-Françaises) to defect to the people.',
        competingViews:
          'Lambesc testified he only intended to disperse rioters without firing; Parisians experienced it as an unprovoked military attack on civilians.',
        deepContext:
          'That night, crowds burned roughly 40 of Paris’s 54 customs tollgates around the city wall, destroying royal tax records and seizing flour.',
        certaintyLevel: 'corroborated',
        certaintyNote: 'The cavalry charge is corroborated by multiple witnesses; casualties and exact crowd numbers remain estimates.',
        routeCertaintyLevel: 'estimate',
        routeCertainty: 'Estimated corridor via Rue Saint-Honoré; individual crowd paths varied.',
        quote: '“At the sight of the sabers, the whole city cried out that Paris was being put to the sword.”',
        sources: [
          { title: 'Châtelet eyewitness depositions', type: 'Primary', detail: 'July 1789 testimonies.' }
        ]
      },
      {
        step: 3,
        date: 'July 14, Morning',
        locationId: 'invalides',
        waypoints: [[2.3275, 48.8635], [2.3295, 48.8598], [2.3210, 48.8595], [2.3127, 48.8566]],
        figureIds: ['stanislas-maillard', 'jacques-de-flesselles'],
        headline: 'Seizing ~30,000 muskets at the Invalides',
        scene:
          '7:00 AM on the Left Bank. Thousands of artisans, clerks, and defected soldiers surge across the Seine toward the royal arsenal.',
        narrative:
          'Governor Sombreuil tries to stall, but the crowd climbs the railings and empties the underground cellars—carrying off an estimated 28,000–32,000 muskets and several cannons. Yet they find almost no gunpowder.',
        whyItMattered:
          'Muskets without powder were useless. Rumors immediately spread that royal officials had moved 250 barrels of gunpowder inside the Bastille fortress on the opposite side of Paris.',
        competingViews:
          'Royal regiments camped nearby on the Champ de Mars stood idle because their officers feared mutiny if they ordered them to fire on Parisians.',
        deepContext:
          'Meanwhile, at Hôtel de Ville, Provost de Flesselles stalled delegates demanding powder, deepening suspicions of treachery.',
        certaintyLevel: 'estimate',
        certaintyNote: 'The morning raid is documented; musket counts (~30,000) are estimates from post-raid inventories.',
        routeCertaintyLevel: 'unknown',
        routeCertainty: 'Exact street routes across the Seine varied across multiple crowd columns (unrecorded).',
        quote: '“We have arms, but we need powder—to the Bastille!”',
        sources: [
          { title: 'Governor Sombreuil’s report & Electors’ minutes', type: 'Primary', detail: '14 July 1789.' }
        ]
      },
      {
        step: 4,
        date: 'July 14, Afternoon',
        locationId: 'bastille',
        waypoints: [[2.3127, 48.8566], [2.3245, 48.8592], [2.3414, 48.8570], [2.3522, 48.8566], [2.3610, 48.8552], [2.3691, 48.8532]],
        figureIds: ['marquis-de-launay', 'stanislas-maillard', 'camille-desmoulins', 'theroigne-de-mericourt'],
        headline: 'Fall of the Bastille',
        scene:
          'Smoke and gunfire echo through the Faubourg Saint-Antoine. Nearly 100 attackers lie dead or wounded in the outer courtyard.',
        narrative:
          'Defected Gardes-Françaises haul five cannons into the forecourt and aim directly at the main drawbridge. Out of food and facing mutiny inside his own garrison, Governor de Launay surrenders around 5:00 PM; Stanislas Maillard crosses a narrow plank over the moat to take his terms.',
        whyItMattered:
          'Militarily modest, the Bastille’s fall broke royal authority in the capital and forced Louis XVI to recall Necker and withdraw his troops.',
        competingViews:
          'De Launay threatened to ignite the powder magazine rather than surrender, but his own invalid soldiers stopped him—hoping surrender would spare their lives.',
        deepContext:
          'Though only 7 prisoners were inside, the fortress had come to symbolize arbitrary royal power. Demolition began the very next morning.',
        certaintyLevel: 'disputed',
        certaintyNote: 'The surrender is documented; who fired first and the famous La Rochefoucauld-Liancourt quote (“No, Sire, it is a revolution”) are attributed/disputed.',
        routeCertaintyLevel: 'estimate',
        routeCertainty: 'Estimated eastbound movement along the Seine and Rue Saint-Antoine.',
        quote: '“Is it a revolt?” — “No, Sire, it is a revolution.” (Attributed exchange, Duc de La Rochefoucauld-Liancourt)',
        sources: [
          { title: 'Procès-verbal des électeurs de Paris', type: 'Primary', detail: '14 July 1789.' }
        ]
      },
      {
        step: 5,
        date: 'July 14–17, 1789',
        locationId: 'hotel-de-ville',
        waypoints: [[2.3691, 48.8532], [2.3615, 48.8554], [2.3522, 48.8566]],
        figureIds: ['jacques-de-flesselles', 'jean-sylvain-bailly', 'marquis-de-lafayette', 'louis-xvi', 'georges-danton'],
        headline: 'A new municipal power at Hôtel de Ville',
        scene:
          'Place de Grève is packed shoulder to shoulder. Both Governor de Launay and Provost de Flesselles are killed amid the fury of the crowd.',
        narrative:
          'Within 24 hours, Paris’s electors form an autonomous Commune, elect astronomer Jean-Sylvain Bailly as Mayor, and name Lafayette commander of the National Guard. On July 17, Louis XVI travels from Versailles to accept the tricolor cockade on the city hall balcony.',
        whyItMattered:
          'Executive power had physically shifted from the royal court at Versailles to Paris’s streets and municipal hall.',
        competingViews:
          'Bailly and Lafayette sought to restore legal order immediately; radical districts like Danton’s Cordeliers insisted that armed citizens remain vigilant.',
        deepContext:
          'Many conservative nobles—including the King’s brother, the Comte d’Artois—fled France that same week, becoming the first émigrés.',
        certaintyLevel: 'documented',
        certaintyNote: 'Commune formation, Bailly/Lafayette appointments, and Louis XVI’s July 17 visit are documented.',
        routeCertaintyLevel: 'documented',
        routeCertainty: 'Documented march via Rue Saint-Antoine to Place de Grève.',
        quote: '“The King has come to place himself in the midst of his people.”',
        sources: [
          { title: 'Mémoires d’un témoin de la Révolution', type: 'Primary', detail: 'Jean-Sylvain Bailly (17 July 1789).' }
        ]
      }
    ]
  },
  {
    id: 'march-to-versailles',
    title: 'The Women’s March (Oct 5–6, 1789)',
    subtitle: 'How bread shortages and market women brought the monarchy back to Paris.',
    durationLabel: '4 stops · October 5–6, 1789',
    stops: [
      {
        step: 1,
        date: 'October 5, Morning',
        locationId: 'les-halles',
        figureIds: ['stanislas-maillard', 'jean-paul-marat', 'theroigne-de-mericourt'],
        headline: 'Bread crisis erupts in the markets',
        scene:
          'Cold dawn rain over Les Halles. Women waiting in hours-long bakery lines hear rumors that royalist officers at Versailles trampled the tricolor cockade.',
        narrative:
          'Market women (Dames des Halles) and working women from the eastern faubourgs beat drums, shut down shops, and rally thousands toward city hall demanding bread.',
        whyItMattered:
          'Economic survival and political suspicion fused: Parisians believed grain was being hoarded at court to starve the Revolution into submission.',
        competingViews:
          'Radical journalists like Marat blamed ministerial sabotage; municipal officials blamed transport bottlenecks despite a good summer harvest.',
        deepContext:
          'A 4-pound loaf cost roughly half a laborer’s daily wage—leaving families with no margin for error.',
        certaintyLevel: 'corroborated',
        certaintyNote: 'Market mobilization is corroborated; the October 1 banquet cockade rumor remains disputed among historians.',
        routeCertaintyLevel: 'documented',
        routeCertainty: 'Documented gathering from Les Halles & Faubourg Saint-Antoine.',
        quote: '“When we have bread, we will listen to your speeches!”',
        sources: [
          { title: 'Procédure criminelle du Châtelet', type: 'Primary', detail: '1789–1790 testimonies.' }
        ]
      },
      {
        step: 2,
        date: 'October 5, Midday',
        locationId: 'hotel-de-ville',
        waypoints: [[2.3469, 48.8620], [2.3485, 48.8585], [2.3522, 48.8566]],
        figureIds: ['stanislas-maillard', 'marquis-de-lafayette', 'jean-sylvain-bailly'],
        headline: 'Confrontation at Hôtel de Ville',
        scene:
          'Women force open the doors of Hôtel de Ville, seizing pikes, muskets, and two brass cannons.',
        narrative:
          'Bastille veteran Stanislas Maillard persuades the crowd not to burn municipal records and leads an estimated 6,000–7,000 women westward toward Versailles. Hours later, Lafayette’s ~15,000 National Guardsmen demand to follow—forcing Lafayette to ride after them.',
        whyItMattered:
          'Even the new citizen militia could not resist the crowd’s momentum; Lafayette had to lead them or lose command of Paris.',
        competingViews:
          'Lafayette argued for patience and lawful petitions; his soldiers told him bluntly that if he refused to march, they would march without him.',
        deepContext:
          'Rain fell steadily throughout the 20-kilometer trek, turning the road through Sèvres into mud.',
        certaintyLevel: 'estimate',
        certaintyNote: 'Events at Hôtel de Ville are documented; crowd estimates (6,000–7,000 women; ~15,000 Guardsmen) vary.',
        routeCertaintyLevel: 'documented',
        routeCertainty: 'Documented departure from Place de Grève westward along the Seine.',
        quote: '“To Versailles! Let us fetch the baker, the baker’s wife, and the baker’s little boy!”',
        sources: [
          { title: 'Moniteur universel & Maillard’s deposition', type: 'Primary', detail: 'October 1789.' }
        ]
      },
      {
        step: 3,
        date: 'October 5–6',
        locationId: 'versailles',
        waypoints: [[2.3522, 48.8566], [2.3370, 48.8585], [2.3212, 48.8656], [2.2990, 48.8620], [2.2650, 48.8420], [2.2210, 48.8240], [2.1750, 48.8140], [2.1204, 48.8049]],
        figureIds: ['louis-xvi', 'marquis-de-lafayette', 'stanislas-maillard', 'maximilien-robespierre', 'theroigne-de-mericourt'],
        headline: 'Siege of the Château de Versailles',
        scene:
          'Mud-splattered and soaked, thousands camp outside the gilded gates of Versailles overnight.',
        narrative:
          'Maillard addresses the National Assembly demanding bread and grain decrees; Louis XVI meets a delegation of women and promises flour. At dawn on October 6, a clash at the palace gates leaves two bodyguards dead before Lafayette’s Guard clears the courtyard and the King agrees to move to Paris.',
        whyItMattered:
          'The King lost the physical insulation of Versailles; both the Crown and the National Assembly would now work under the direct gaze of Parisian crowds.',
        competingViews:
          'Conservative deputies saw mob intimidation; radical deputies like Robespierre welcomed popular pressure forcing the King to ratify the Rights of Man.',
        deepContext:
          'The National Assembly voted that day that it was “inseparable from the person of the King,” moving its own sessions to Paris.',
        certaintyLevel: 'documented',
        certaintyNote: 'Assembly addresses and the King’s agreement to relocate are documented; how the dawn gate breach began is disputed.',
        routeCertaintyLevel: 'estimate',
        routeCertainty: 'Estimated march corridor via Sèvres road (20 km) to Versailles.',
        quote: '“My friends, I will go to Paris with my wife and my children.”',
        sources: [
          { title: 'Archives parlementaires', type: 'Primary', detail: '6 October 1789.' }
        ]
      },
      {
        step: 4,
        date: 'October 6, Evening',
        locationId: 'tuileries',
        waypoints: [[2.1204, 48.8049], [2.1750, 48.8140], [2.2210, 48.8240], [2.2650, 48.8420], [2.2990, 48.8620], [2.3212, 48.8656], [2.3275, 48.8635]],
        figureIds: ['louis-xvi', 'marquis-de-lafayette', 'jean-sylvain-bailly'],
        headline: 'The Royal Family enters the Tuileries',
        scene:
          'A miles-long procession of market women, National Guardsmen, royal carriages, and flour wagons winds into Paris by torchlight.',
        narrative:
          'Mayor Bailly welcomes the royal family at the city gates, and Louis XVI is installed in the long-neglected Tuileries Palace under National Guard watch.',
        whyItMattered:
          'From October 1789 onward, Paris—not Versailles—was unmistakably the political capital of Revolutionary France.',
        competingViews:
          'Moderates hoped the King’s presence in Paris would calm bread panic and stabilize constitutional monarchy; radicals saw a captive court.',
        deepContext:
          'Soon after, the Jacobin Club—originally Breton deputies at Versailles—rented a former monastery just north of the Tuileries, anchoring Paris’s political life.',
        certaintyLevel: 'documented',
        certaintyNote: 'The royal convoy’s arrival in Paris on October 6, 1789 is documented in municipal records.',
        routeCertaintyLevel: 'documented',
        routeCertainty: 'Documented return convoy to the Tuileries.',
        quote: '“Everything is settled; the King is now in Paris.”',
        sources: [
          { title: 'Municipal records of Paris', type: 'Primary', detail: '6 October 1789.' }
        ]
      }
    ]
  }
];

export const CITY_CONTEXT_1789 = {
  title: 'Paris in 1789: A City Remaking Itself',
  summary:
    'In the spring and summer of 1789, Paris had an estimated 600,000–650,000 inhabitants. Royal censorship collapsed, 60 electoral districts became neighborhood democracies, and bread prices consumed half a laborer’s daily wage.',
  pillars: [
    {
      label: '60 Electoral Districts',
      detail: 'Created in April 1789 to elect Estates-General deputies, they stayed permanently in session as local revolutionary assemblies.'
    },
    {
      label: 'The Bread Crisis',
      detail: 'After severe 1788 hailstorms and winter frost, a 4-pound loaf rose to 14–15 sous—nearly half a skilled worker’s daily pay.'
    },
    {
      label: 'Explosion of Print',
      detail: 'More than 150 new newspapers and hundreds of pamphlets appeared in 1789, turning cafés and bridges into debate halls.'
    },
    {
      label: 'Citizen Militia',
      detail: 'Formed in mid-July as the Parisian National Guard under Lafayette, wearing the new red, white, and blue cockade.'
    }
  ]
};
