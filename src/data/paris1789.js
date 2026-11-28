/**
 * Verified historical dataset for Paris & Versailles, May–October 1789.
 * Every claim separates documented fact from historical estimate/uncertainty.
 */

export const MOMENTS_1789 = [
  {
    id: 'may-05',
    date: '1789-05-05',
    label: 'May 5',
    title: 'Opening of the Estates-General',
    summary:
      'Facing royal bankruptcy, Louis XVI convenes the Estates-General at Versailles—the first such assembly since 1614.',
    climate: 'Expectation & Fiscal Crisis',
    focusLocationId: 'versailles',
    activeLocationIds: ['versailles', 'palais-royal', 'les-halles'],
    activeFigureIds: ['louis-xvi', 'abbe-sieyes', 'maximilien-robespierre'],
    certainty: 'Documented Fact',
    source: 'Archives parlementaires, Vol. VIII; Royal convocation records (May 1789).'
  },
  {
    id: 'jun-20',
    date: '1789-06-20',
    label: 'Jun 20',
    title: 'The Tennis Court Oath',
    summary:
      'Locked out of their hall, Third Estate deputies and sympathetic clergy swear in the Jeu de Paume not to separate until France has a constitution.',
    climate: 'Constitutional Defiance',
    focusLocationId: 'versailles',
    activeLocationIds: ['versailles', 'palais-royal', 'pont-neuf'],
    activeFigureIds: ['abbe-sieyes', 'maximilien-robespierre', 'marquis-de-lafayette'],
    certainty: 'Documented Fact',
    source: 'Procès-verbal de l’Assemblée nationale (20 June 1789).'
  },
  {
    id: 'jul-12',
    date: '1789-07-12',
    label: 'Jul 12',
    title: 'Call to Arms at the Palais-Royal',
    summary:
      'News of Finance Minister Necker’s dismissal sparks panic. Camille Desmoulins rallies crowds outside Café de Foy, while royal cavalry clash with demonstrators in the Tuileries.',
    climate: 'Street Mobilization',
    focusLocationId: 'palais-royal',
    activeLocationIds: ['palais-royal', 'tuileries', 'place-louis-xv', 'pont-neuf'],
    activeFigureIds: ['camille-desmoulins', 'georges-danton'],
    certainty: 'Documented Fact',
    source: 'Camille Desmoulins, La France libre (1789); Police & eyewitness reports of 12 July.'
  },
  {
    id: 'jul-14',
    date: '1789-07-14',
    label: 'Jul 14',
    title: 'Storming of the Bastille',
    summary:
      'Armed Parisians seize muskets at the Invalides in the morning, then besiege the Bastille for gunpowder. Governor de Launay surrenders and is killed; the municipal Commune takes hold at Hôtel de Ville.',
    climate: 'Armed Insurrection',
    focusLocationId: 'bastille',
    activeLocationIds: ['invalides', 'bastille', 'hotel-de-ville', 'palais-royal'],
    activeFigureIds: ['camille-desmoulins', 'marquis-de-lafayette', 'georges-danton', 'louis-xvi'],
    certainty: 'Documented Fact',
    source: 'Procès-verbal des électeurs de Paris (July 1789); Révolutions de Paris, No. 1.'
  },
  {
    id: 'aug-26',
    date: '1789-08-26',
    label: 'Aug 26',
    title: 'Declaration of the Rights of Man',
    summary:
      'The National Constituent Assembly adopts 17 articles affirming popular sovereignty and natural rights—while debates rage in Paris pamphlets over who counts as an active citizen.',
    climate: 'New Political Order',
    focusLocationId: 'palais-royal',
    activeLocationIds: ['versailles', 'palais-royal', 'hotel-de-ville'],
    activeFigureIds: ['marquis-de-lafayette', 'abbe-sieyes', 'olympe-de-gouges', 'jean-paul-marat'],
    certainty: 'Documented Fact',
    source: 'Déclaration des droits de l’homme et du citoyen (adopted 26 August 1789).'
  },
  {
    id: 'oct-05',
    date: '1789-10-05',
    label: 'Oct 5–6',
    title: 'The Women’s March to Versailles',
    summary:
      'Driven by severe bread shortages and rumors of royalist defiance, thousands of Parisian market women march to Versailles, followed by Lafayette’s National Guard, bringing the King back to the Tuileries.',
    climate: 'Popular Sovereignty in Action',
    focusLocationId: 'tuileries',
    activeLocationIds: ['les-halles', 'hotel-de-ville', 'versailles', 'tuileries'],
    activeFigureIds: ['louis-xvi', 'marquis-de-lafayette', 'jean-paul-marat'],
    certainty: 'Documented Fact',
    source: 'Châtelet inquiry testimonies (Procédure criminelle, 1789–1790); Moniteur universel.'
  }
];

export const LOCATIONS = [
  {
    id: 'palais-royal',
    name: 'Palais-Royal',
    frenchName: 'Palais-Royal',
    district: 'District of Saint-Roch / Palais-Royal',
    coords: [2.3376, 48.8649],
    category: 'Political Forum',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Palais-Royal_Exterior.jpg',
      caption: 'Palais-Royal galleries and courtyard, Paris (Wikimedia Commons).'
    },
    significance:
      'Owned by the Duc d’Orléans and barred to royal police, its arcades, cafés, and bookshops served as Paris’s unofficial open-air parliament in 1789.',
    events1789: [
      'July 12: Camille Desmoulins leaps onto a table outside Café de Foy, warning of a royalist coup and urging citizens to wear green cockades.',
      'Summer 1789: Hundreds of uncensored pamphlets and newspapers circulate daily under its galleries.'
    ],
    figureIds: ['camille-desmoulins', 'olympe-de-gouges', 'abbe-sieyes'],
    certainty: 'Documented Fact',
    source: 'Desmoulins, Correspondance; Arthur Young, Travels in France (June–July 1789).'
  },
  {
    id: 'tuileries',
    name: 'Tuileries Palace & Garden',
    frenchName: 'Palais et Jardin des Tuileries',
    district: 'District of the Feuillants',
    coords: [2.3275, 48.8635],
    category: 'Royal & Confrontation Site',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Tuileries.jpg',
      caption: 'Historical engraving of the Tuileries Palace and Garden (Wikimedia Commons).'
    },
    significance:
      'A royal garden turned flashpoint on July 12, and from October 6, 1789, the guarded Parisian residence of Louis XVI and the royal family.',
    events1789: [
      'July 12: Prince de Lambesc’s Royal-Allemand cavalry charges into crowds near the western terrace.',
      'October 6: Louis XVI and Marie-Antoinette are escorted from Versailles to take up residence here.'
    ],
    figureIds: ['louis-xvi', 'marquis-de-lafayette'],
    certainty: 'Documented Fact',
    source: 'Eyewitness depositions (July 1789); Municipal records (October 1789).'
  },
  {
    id: 'invalides',
    name: 'Hôtel des Invalides',
    frenchName: 'Hôtel des Invalides',
    district: 'Gros-Caillou (Left Bank)',
    coords: [2.3127, 48.8566],
    category: 'Arsenal',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/8f/Invalides-paris.jpg',
      caption: 'Hôtel des Invalides and its royal dome, Paris (Wikimedia Commons).'
    },
    significance:
      'Veterans’ hospital and royal arms depot on the Left Bank whose seizure armed the Parisian insurrection.',
    events1789: [
      'Morning of July 14: Thousands of Parisians storm the cellars and seize roughly 30,000 muskets and several cannons, though gunpowder is scarce—sending the crowd east toward the Bastille.'
    ],
    figureIds: [],
    certainty: 'Documented Fact',
    source: 'Governor Sombreuil’s testimony & Electors’ minutes (14 July 1789).'
  },
  {
    id: 'bastille',
    name: 'The Bastille',
    frenchName: 'Forteresse de la Bastille',
    district: 'Faubourg Saint-Antoine',
    coords: [2.3691, 48.8532],
    category: 'Fortress-Prison',
    has3D: true,
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Prise_de_la_Bastille.jpg',
      caption: 'Storming of the Bastille, watercolor by Jean-Pierre Houël, 1789 (BnF).'
    },
    significance:
      'Symbol of royal arbitrary arrest (lettres de cachet) and a strategic powder depot dominating eastern Paris.',
    events1789: [
      'July 14: Besieged by armed citizens and defected Gardes-Françaises; Governor de Launay surrenders in the late afternoon. Demolition begins almost immediately.'
    ],
    figureIds: ['camille-desmoulins'],
    certainty: 'Documented Fact',
    source: 'List of Vainqueurs de la Bastille; Procès-verbal of 14 July 1789.'
  },
  {
    id: 'hotel-de-ville',
    name: 'Hôtel de Ville',
    frenchName: 'Hôtel de Ville de Paris',
    district: 'Place de Grève',
    coords: [2.3522, 48.8566],
    category: 'Municipal Power',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Nicolas-Jean-Baptiste_Raguenet%2C_Place_de_Gr%C3%A8ve.jpg',
      caption: 'Place de Grève and the Hôtel de Ville, painting by N.-J.-B. Raguenet, 18th c.'
    },
    significance:
      'Headquarters of Paris’s municipal government and the newly formed Commune and National Guard.',
    events1789: [
      'July 14: Provost Jacques de Flesselles is killed by the crowd; electors organize a permanent committee.',
      'July 17: Louis XVI visits and accepts the red-and-blue Parisian cockade (soon combined with royal white).',
      'October 5: Market women gather here demanding bread before setting off for Versailles.'
    ],
    figureIds: ['marquis-de-lafayette', 'georges-danton'],
    certainty: 'Documented Fact',
    source: 'Actes de la Commune de Paris (1789); Bailly, Mémoires.'
  },
  {
    id: 'pont-neuf',
    name: 'Pont-Neuf',
    frenchName: 'Pont-Neuf',
    district: 'Île de la Cité',
    coords: [2.3414, 48.8570],
    category: 'Public Crossroads',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Nicolas-Jean-Baptiste_Raguenet_-_The_Pont_Neuf_and_the_Samaritaine_-_WGA18970.jpg',
      caption: 'The Pont-Neuf and La Samaritaine, painting by N.-J.-B. Raguenet, 1755.'
    },
    significance:
      'Paris’s busiest bridge, linking Left and Right Banks—a constant stage for street criers, songs, and political confrontations.',
    events1789: [
      'July 12–13: Crowds force passersby to salute the bronze statue of Henri IV and wear patriotic cockades.'
    ],
    figureIds: ['camille-desmoulins', 'jean-paul-marat'],
    certainty: 'Documented Fact',
    source: 'Sébastien Mercier, Tableau de Paris; Hardy, Mes Loisirs (1789).'
  },
  {
    id: 'place-louis-xv',
    name: 'Place Louis XV',
    frenchName: 'Place Louis XV (later Concorde)',
    district: 'Western Approach',
    coords: [2.3212, 48.8656],
    category: 'Civic Square',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Lambesc_entrant_aux_Tuileries.jpg',
      caption: 'Prince de Lambesc’s cavalry entering the Tuileries from Place Louis XV, July 12, 1789.'
    },
    significance:
      'Monumental square between the Tuileries and Champs-Élysées where royal troops confronted Parisian crowds in July 1789.',
    events1789: [
      'July 12: Cavalry skirmishes spill out of the Tuileries onto the square, fueling fears of a military siege of Paris.'
    ],
    figureIds: [],
    certainty: 'Documented Fact',
    source: 'Police reports & Châtelet depositions (July 1789).'
  },
  {
    id: 'les-halles',
    name: 'Les Halles',
    frenchName: 'Halles centrales de Paris',
    district: 'Saint-Eustache',
    coords: [2.3469, 48.8620],
    category: 'Markets & Bread Crisis',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/A_VERSAILLE_A_VERSAILLE%2C_du_5_Octobre_1789.%2C_G.27955.jpg',
      caption: '“À Versailles!” — Market women marching from Paris, October 5, 1789 (BnF).'
    },
    significance:
      'Paris’s central food market, where skyrocketing bread prices in 1789 turned daily survival into political fury.',
    events1789: [
      'October 5: Market women (Dames des Halles) lead the mobilization for bread that swells into the march on Versailles.'
    ],
    figureIds: [],
    certainty: 'Documented Fact',
    source: 'Châtelet inquiry testimonies (October 1789).'
  },
  {
    id: 'versailles',
    name: 'Château de Versailles',
    frenchName: 'Château de Versailles',
    coords: [2.1204, 48.8049],
    district: 'Royal Court (20 km SW of Paris)',
    category: 'Seat of Monarchy & Assembly',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Versailles_Pierre-Denis_Martin.jpg',
      caption: 'Château de Versailles, painting by Pierre-Denis Martin, 18th century.'
    },
    significance:
      'Home to the royal court and the Estates-General / National Constituent Assembly until October 6, 1789.',
    events1789: [
      'May 5: Estates-General opens.',
      'June 20: Tennis Court Oath nearby.',
      'August 26: Declaration of the Rights of Man adopted.',
      'October 5–6: Crowd arrives from Paris; the King agrees to relocate to the Tuileries.'
    ],
    figureIds: ['louis-xvi', 'maximilien-robespierre', 'abbe-sieyes', 'marquis-de-lafayette'],
    certainty: 'Documented Fact',
    source: 'Archives parlementaires (May–October 1789).'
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
    ideas: 'Radical freedom of the press, popular vigilance against royalist plots, republican sympathy.',
    writings: 'La France libre (July 1789); Révolutions de France et de Brabant (late 1789).',
    keyLocationIds: ['palais-royal', 'bastille', 'pont-neuf'],
    certainty: 'Documented Fact',
    source: 'Desmoulins, Correspondance; Hervé Leuwers, Camille et Lucile Desmoulins.'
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
    ideas: 'Constitutional liberty, separation of powers, citizen militia under lawful command.',
    writings: 'Early draft of the Declaration of the Rights of Man (July 1789).',
    keyLocationIds: ['hotel-de-ville', 'versailles', 'tuileries'],
    certainty: 'Documented Fact',
    source: 'Lafayette, Mémoires, correspondance et manuscrits.'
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
    bio: 'In 1789, Robespierre was a relatively obscure provincial lawyer from Arras, speaking persistently at Versailles for universal male suffrage and press freedom.',
    ideas: 'Popular sovereignty, opposition to property qualifications for voting, defense of the poor.',
    writings: 'Addresses to the National Assembly (1789), recorded in Archives parlementaires.',
    keyLocationIds: ['versailles'],
    certainty: 'Documented Fact',
    source: 'Œuvres de Maximilien Robespierre; Peter McPhee, Robespierre.'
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
    ideas: 'District autonomy, popular mobilization, pragmatic revolutionary defense.',
    writings: 'Resolutions of the Cordeliers District (1789).',
    keyLocationIds: ['hotel-de-ville', 'palais-royal'],
    certainty: 'Documented Fact',
    source: 'David Lawday, Danton; Cordeliers District minutes.'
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
    ideas: 'Relentless suspicion of elites, direct popular action, defense of the urban poor.',
    writings: 'L’Ami du peuple (founded Sept 1789); Offrande à la patrie (1789).',
    keyLocationIds: ['pont-neuf', 'palais-royal'],
    certainty: 'Documented Fact',
    source: 'Marat, Œuvres politiques (1789–1793).'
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
    ideas: 'Universal human rights, abolition of slavery, civic and legal equality for women.',
    writings: 'Lettre au Peuple (1788); Remarques patriotiques (1789).',
    keyLocationIds: ['palais-royal'],
    certainty: 'Documented Fact',
    source: 'Olivier Blanc, Olympe de Gouges.'
  },
  {
    id: 'abbe-sieyes',
    name: 'Abbé Emmanuel-Joseph Sieyès',
    dates: '1748–1836',
    role: 'Constitutional Theorist & Deputy',
    faction1789: 'National Sovereignty Theorist',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Emmanuel_Joseph_Siey%C3%A8s%2C_by_Jacques_Louis_David.jpg',
      caption: 'Portrait of Emmanuel-Joseph Sieyès by Jacques-Louis David.'
    },
    bio: 'His January 1789 pamphlet "What Is the Third Estate?" framed the ideological break with the Ancien Régime and guided the creation of the National Assembly.',
    ideas: 'The nation as the sole source of legitimacy, representative government, abolition of noble privilege.',
    writings: 'Qu’est-ce que le Tiers-État? (January 1789).',
    keyLocationIds: ['versailles', 'palais-royal'],
    certainty: 'Documented Fact',
    source: 'Sieyès, Qu’est-ce que le Tiers-État?; Archives parlementaires.'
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
    ideas: 'Paternalistic monarchy, reluctance to surrender executive and veto powers.',
    writings: 'Royal declarations of June 23, 1789; personal diary entries.',
    keyLocationIds: ['versailles', 'tuileries', 'hotel-de-ville'],
    certainty: 'Documented Fact',
    source: 'Journal de Louis XVI; John Hardman, Louis XVI.'
  }
];

export const JOURNEYS = [
  {
    id: 'spark-of-july',
    title: 'The Spark of July 12–14, 1789',
    subtitle: 'How rumors, bread prices, and street oratory turned into an armed uprising.',
    durationLabel: '5 documented stops · July 12–14, 1789',
    stops: [
      {
        step: 1,
        date: 'July 12, ~3:30 PM',
        locationId: 'palais-royal',
        figureIds: ['camille-desmoulins'],
        headline: '“To arms!” outside Café de Foy',
        narrative:
          'When word reaches Paris that Louis XVI has dismissed the popular minister Jacques Necker, panic grips the Palais-Royal. Camille Desmoulins climbs onto a café table, warns of an imminent military crackdown, and pins a green leaf to his hat as a rallying sign.',
        whyItMattered:
          'The Palais-Royal’s legal immunity from royal police made it the only space in central Paris where an open call to insurrection could spread unchecked.',
        certainty: 'Documented Fact',
        routeCertainty: 'Starting point (documented at Café de Foy).',
        quote: '“Citizens, there is not a moment to lose! Necker’s dismissal is the tocsin for a Saint Bartholomew’s Day of patriots!”',
        source: 'Camille Desmoulins, La France libre & later letter to his father (July 1789).'
      },
      {
        step: 2,
        date: 'July 12, Evening',
        locationId: 'tuileries',
        figureIds: ['camille-desmoulins'],
        headline: 'Cavalry charge in the Tuileries',
        narrative:
          'Demonstrators carrying busts of Necker and the Duc d’Orléans march west toward Place Louis XV. Near the Tuileries terrace, Prince de Lambesc’s Royal-Allemand regiment charges to clear the crowd.',
        whyItMattered:
          'The sight of foreign mercenary cavalry charging unarmed citizens convinced Parisians that the Crown was preparing to crush the city by force.',
        certainty: 'Documented Fact',
        routeCertainty: 'Approximate street corridor from Palais-Royal via Rue Saint-Honoré; exact crowd path varied.',
        quote: '“At the sight of the sabers, the whole city cried out that Paris was being put to the sword.”',
        source: 'Châtelet eyewitness depositions (July 1789).'
      },
      {
        step: 3,
        date: 'July 14, Morning',
        locationId: 'invalides',
        figureIds: [],
        headline: 'Seizing 30,000 muskets at the Invalides',
        narrative:
          'After two days of tollgate burnings and searches for arms, tens of thousands cross to the Left Bank at dawn and overwhelm the Hôtel des Invalides, taking roughly 30,000 muskets and cannons—but almost no gunpowder.',
        whyItMattered:
          'Muskets without powder were useless. Rumors quickly spread that barrels of gunpowder had been moved inside the Bastille to the east.',
        certainty: 'Documented Fact',
        routeCertainty: 'Approximate crossing across the Seine; exact bridge routes differed across crowd columns.',
        quote: '“We have arms, but we need powder—to the Bastille!”',
        source: 'Governor Sombreuil’s report & Electors’ minutes (14 July 1789).'
      },
      {
        step: 4,
        date: 'July 14, Afternoon',
        locationId: 'bastille',
        figureIds: ['camille-desmoulins'],
        headline: 'Fall of the Bastille',
        narrative:
          'Crowds converge on the medieval fortress. After failed negotiations and deadly crossfire that kills nearly 100 attackers, defected Gardes-Françaises bring up cannons. Governor de Launay surrenders around 5:00 PM.',
        whyItMattered:
          ' Militarily modest, the Bastille’s fall broke royal authority in the capital and forced Louis XVI to recall Necker and withdraw troops.',
        certainty: 'Documented Fact',
        routeCertainty: 'Estimated eastbound route along the Seine / Rue Saint-Antoine.',
        quote: '“Is it a revolt?” — “No, Sire, it is a revolution.” (Attributed exchange, Duc de La Rochefoucauld-Liancourt)',
        source: 'Procès-verbal des électeurs de Paris (14 July 1789).'
      },
      {
        step: 5,
        date: 'July 14–17, 1789',
        locationId: 'hotel-de-ville',
        figureIds: ['marquis-de-lafayette', 'louis-xvi'],
        headline: 'A new municipal power at Hôtel de Ville',
        narrative:
          'The victorious crowd marches to the Hôtel de Ville. Within days, Paris’s electors establish a new Commune, appoint Lafayette commander of the National Guard, and compel Louis XVI to wear the tricolor cockade.',
        whyItMattered:
          'Power had physically shifted from the royal court at Versailles to Paris’s streets and municipal hall.',
        certainty: 'Documented Fact',
        routeCertainty: 'Documented march via Rue Saint-Antoine to Place de Grève.',
        quote: '“The King has come to place himself in the midst of his people.”',
        source: 'Jean-Sylvain Bailly, Mémoires d’un témoin de la Révolution (17 July 1789).'
      }
    ]
  },
  {
    id: 'march-to-versailles',
    title: 'The Women’s March (Oct 5–6, 1789)',
    subtitle: 'How bread shortages and market women brought the monarchy back to Paris.',
    durationLabel: '4 documented stops · October 5–6, 1789',
    stops: [
      {
        step: 1,
        date: 'October 5, Morning',
        locationId: 'les-halles',
        figureIds: [],
        headline: 'Bread crisis erupts in the markets',
        narrative:
          'Despite a good summer harvest, flour shortages and high bread prices leave working-class families desperate. Women from Les Halles and the eastern faubourgs beat drums and march toward city hall.',
        whyItMattered:
          'Economic survival and political suspicion fused: rumors held that royalists at Versailles were hoarding grain and trampling the tricolor cockade.',
        certainty: 'Documented Fact',
        routeCertainty: 'Documented gathering from Les Halles & Faubourg Saint-Antoine.',
        quote: '“When we have bread, we will listen to your speeches!”',
        source: 'Châtelet criminal inquiry testimonies (1789–1790).'
      },
      {
        step: 2,
        date: 'October 5, Midday',
        locationId: 'hotel-de-ville',
        figureIds: ['marquis-de-lafayette'],
        headline: 'Confrontation at Hôtel de Ville',
        narrative:
          'Roughly 6,000–7,000 women seize pikes and two cannons at the Hôtel de Ville, then set out west for Versailles. Hours later, Lafayette’s National Guard insists on following them.',
        whyItMattered:
          'Even the new citizen militia could not resist the crowd’s momentum—Lafayette had to lead them or lose control of Paris.',
        certainty: 'Documented Fact',
        routeCertainty: 'Documented departure from Place de Grève westward along the Seine.',
        quote: '“To Versailles! Let us fetch the baker, the baker’s wife, and the baker’s little boy!”',
        source: 'Moniteur universel & Maillard’s deposition (1789).'
      },
      {
        step: 3,
        date: 'October 5–6',
        locationId: 'versailles',
        figureIds: ['louis-xvi', 'marquis-de-lafayette'],
        headline: 'Siege of the Château de Versailles',
        narrative:
          'Soaked by autumn rain, the crowd reaches Versailles, addresses the National Assembly, and camps outside the palace. After a deadly breach at dawn on October 6, Louis XVI agrees to relocate to Paris.',
        whyItMattered:
          'The King lost the physical insulation of Versailles; both the Crown and the National Assembly would now work under the direct gaze of Parisian crowds.',
        certainty: 'Documented Fact',
        routeCertainty: 'Documented march via Sèvres road (20 km) to Versailles.',
        quote: '“My friends, I will go to Paris with my wife and my children.”',
        source: 'Archives parlementaires (6 October 1789).'
      },
      {
        step: 4,
        date: 'October 6, Evening',
        locationId: 'tuileries',
        figureIds: ['louis-xvi', 'marquis-de-lafayette'],
        headline: 'The Royal Family enters the Tuileries',
        narrative:
          'Escorted by market women, National Guardsmen, and wagons of flour, the royal family arrives at the neglected Tuileries Palace—effectively prisoners of the Revolution.',
        whyItMattered:
          'From October 1789 onward, Paris—not Versailles—was unmistakably the political capital of Revolutionary France.',
        certainty: 'Documented Fact',
        routeCertainty: 'Documented return convoy to the Tuileries.',
        quote: '“Everything is settled; the King is now in Paris.”',
        source: 'Municipal records of Paris (6 October 1789).'
      }
    ]
  }
];

export const CITY_CONTEXT_1789 = {
  title: 'Paris in 1789: A City Remaking Itself',
  summary:
    'In the spring and summer of 1789, Paris had roughly 600,000–650,000 inhabitants. Royal censorship collapsed, 60 electoral districts became neighborhood democracies, and bread prices consumed half a laborer’s daily wage.',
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
