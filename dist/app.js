
    let currentLang = 'de';
    let refreshHistoryProgress = () => {};
    document.getElementById('lang-de').setAttribute('aria-pressed','true');
    document.getElementById('lang-en').setAttribute('aria-pressed','false');
    let currentCategory = 'all';
    let currentSearch = '';
    let currentViewMode = 'grid';

    // All 12 Authentic Services from nsa-security.at with High-Res Photography & Bilingual Copy
    const servicesData = [
      {
        id: 0,
        category: 'guarding',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Bewachung & Schutz', en: 'Guarding & Protection' },
        title: { de: '24h-Notrufzentrale & Alarmbetreuung', en: '24/7 Emergency Control Center & Alarm Response' },
        short: {
          de: 'Rund um die Uhr besetzte Notrufzentrale mit direkter Alarmaufschaltung, Revierfahrten und sofortiger Intervention.',
          en: '24/7 staffed emergency control center with direct alarm monitoring, mobile patrols, and rapid-response intervention.'
        },
        full: {
          de: 'Unsere zertifizierte 24h-Notruf- und Serviceleitstelle überwacht Ihre Alarmanlagen, Videoüberwachungssysteme und technischen Störmeldungen an 365 Tagen im Jahr. Bei Alarmeingang erfolgt eine sofortige Verifikation und die Entsendung unserer ortskundigen Alarmfahrer.',
          en: 'Our certified 24/7 emergency and service control center monitors your alarm systems, CCTV feeds, and technical alerts 365 days a year. Upon alarm activation, immediate verification and dispatch of local intervention units take place.'
        },
        bullets: {
          de: [
            'Lückenlose 24/7/365 Überwachung durch geschultes Leitstellenpersonal',
            'Unmittelbare Alarmverfolgung durch mobile Einsatzkräfte vor Ort',
            'Regelmäßige Revier- und Kontrollfahrten zu unregelmäßigen Zeiten',
            'Direkte Koordination mit Polizei, Feuerwehr und technischen Notdiensten'
          ],
          en: [
            'Continuous 24/7/365 monitoring by certified control room specialists',
            'Immediate alarm response by local mobile intervention units',
            'Randomized mobile patrols for industrial and commercial properties',
            'Direct coordination with police, fire brigade, and emergency services'
          ]
        }
      },
      {
        id: 1,
        category: 'guarding',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Bewachung & Schutz', en: 'Guarding & Protection' },
        title: { de: 'Objektschutz & Werkschutz', en: 'Property & Industrial Site Protection' },
        short: {
          de: 'Professioneller Werkschutz, Portier- und Empfangsdienst, Sperrdienste sowie Baustellenbewachung für Industrie & Gewerbe.',
          en: 'Comprehensive industrial plant security, reception & gatehouse services, locking rounds, and construction site protection.'
        },
        full: {
          de: 'Wir sichern Industrieanlagen, Bürogebäude, Einkaufszentren und Großbaustellen zuverlässig gegen Einbruch, Diebstahl, Vandalismus und unbefugtes Betreten – inklusive moderner Wärmebild-Drohnenunterstützung.',
          en: 'We protect industrial plants, corporate headquarters, shopping centers, and large construction sites against burglary, theft, vandalism, and unauthorized access – including modern thermal drone surveillance.'
        },
        bullets: {
          de: [
            'Zutrittskontrolle, Besucherverwaltung & professioneller Portierdienst',
            'Regelmäßige Kontrollgänge mit elektronischer Wächterkontroll-Dokumentation',
            'Baustellenbewachung & Schutz wertvoller Maschinen und Materialien',
            'Kombinierbar mit Wärmebild-Drohnenüberwachung (DJI Matrice 4T)'
          ],
          en: [
            'Access control, visitor management & professional gatehouse reception',
            'Scheduled security patrols with digital checkpoint verification',
            'Construction site security protecting heavy machinery and materials',
            'Integrable with thermal drone surveillance (DJI Matrice 4T)'
          ]
        }
      },
      {
        id: 2,
        category: 'guarding',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Bewachung & Schutz', en: 'Guarding & Protection' },
        title: { de: 'Personenschutz', en: 'Executive & Close Protection' },
        short: {
          de: 'Diskreter und hochprofessioneller Schutz für Führungskräfte, VIPs, Diplomaten und gefährdete Privatpersonen – bewaffnet oder unbewaffnet.',
          en: 'Discreet, high-level close protection for executives, VIPs, diplomats, and high-risk individuals – armed or unarmed.'
        },
        full: {
          de: 'Unsere spezialisierten Personenschützer verfügen über fundierte taktische Ausbildung, Deeskalationskompetenz und internationale Einsatzerfahrung. Wir gewährleisten Ihre Bewegungsfreiheit bei maximaler Sicherheit.',
          en: 'Our close protection specialists possess advanced tactical training, de-escalation mastery, and international operational experience, preserving your freedom of movement with maximum safety.'
        },
        bullets: {
          de: [
            'Individuelle Gefährdungsanalyse und Routenplanung im Vorfeld',
            'Diskrete Begleitung im geschäftlichen und privaten Alltag (bewaffnet/unbewaffnet)',
            'Sichere Chauffeur- und Limousinendienste mit geschultem Sicherheitspersonal',
            'Österreichweiter und internationaler Einsatz rund um die Uhr'
          ],
          en: [
            'Tailored threat assessments and advance route reconnaissance',
            'Discreet accompaniment in business and private life (armed or unarmed)',
            'Secure executive chauffeur services with trained protection drivers',
            'Nationwide across Austria and international 24/7 deployment'
          ]
        }
      },
      {
        id: 3,
        category: 'investigation',
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Detektei & Consulting', en: 'Investigation & Consulting' },
        title: { de: 'Detektei & Ermittlungsdienste', en: 'Private Detective & Corporate Investigation' },
        short: {
          de: 'Österreichs größte Detektei: Gerichtsverwertbare Beweissicherung bei Wirtschaftskriminalität, Krankenstandsmissbrauch & Familienrecht.',
          en: 'Austria’s largest detective agency: Court-admissible evidence gathering for corporate fraud, sick-leave abuse, and family law.'
        },
        full: {
          de: 'Als größte Detektei Österreichs führen unsere erfahrenen Berufsdetektive diskrete Observationen und Recherchen im In- und Ausland durch. Alle Ermittlungsergebnisse werden lückenlos und gerichtsverwertbar dokumentiert.',
          en: 'As Austria’s largest detective agency, our seasoned investigators conduct discreet surveillance and intelligence gathering domestically and internationally, delivering court-admissible documentation.'
        },
        bullets: {
          de: [
            'Wirtschaftsermittlungen: Werksspionage, Betrug, Diebstahl & Krankenstandsmissbrauch',
            'Privatermittlungen: Unterhalts-, Sorgerechts- und Eheangelegenheiten',
            'Personensuche, Schuldnerermittlung & Hintergrundüberprüfungen',
            'Gerichtsverwertbare Berichte und Zeugenaussagen vor Gericht'
          ],
          en: [
            'Corporate investigations: industrial espionage, fraud, theft & sick-leave abuse',
            'Private investigations: alimony, custody, and matrimonial cases',
            'Missing persons tracing, debtor location & background checks',
            'Court-admissible reports and expert witness testimony'
          ]
        }
      },
      {
        id: 4,
        category: 'guarding',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Bewachung & Schutz', en: 'Guarding & Protection' },
        title: { de: 'Veranstaltungsschutz & Event Security', en: 'Event Security & Crowd Management' },
        short: {
          de: 'Ganzheitliche Sicherheitskonzepte, Zutrittskontrollen, Bühnen- und VIP-Schutz für Konzerte, Messen, Kongresse und Sportevents.',
          en: 'Comprehensive security concepts, access control, stage & VIP protection for concerts, trade fairs, congresses, and sports events.'
        },
        full: {
          de: 'Von exklusiven Corporate-Events bis zu Großveranstaltungen mit zehntausenden Besuchern: Wir planen und realisieren reibungslose Einlasskontrollen, Ordnerdienste und Notfallmanagement in enger Abstimmung mit den Behörden.',
          en: 'From exclusive corporate galas to major public festivals with tens of thousands of guests: we plan and execute smooth access controls, stewarding, and emergency response in close coordination with authorities.'
        },
        bullets: {
          de: [
            'Behördlich abgestimmte Sicherheits- und Evakuierungskonzepte',
            'Freundliches, deeskalierend geschultes Einlass- und Kontrollpersonal',
            'VIP-Backstage-Sicherung, Nachtbewachung des Veranstaltungsgeländes',
            'Langjährige Referenz-Erfahrung bei Großevents in ganz Österreich'
          ],
          en: [
            'Authority-approved security and crowd evacuation concepts',
            'Courteous, de-escalation-trained access and ticket control staff',
            'VIP backstage protection and overnight venue guarding',
            'Extensive track record at major events across Austria'
          ]
        }
      },
      {
        id: 5,
        category: 'investigation',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Detektei & Consulting', en: 'Investigation & Consulting' },
        title: { de: 'Datenträgervernichtung nach ÖNORM S 2109-4', en: 'Certified Data Destruction (ÖNORM S 2109-4)' },
        short: {
          de: 'DSGVO-konforme und nach ÖNORM S 2109-4 zertifizierte Vernichtung vertraulicher Akten, Festplatten und digitaler Datenträger.',
          en: 'GDPR-compliant and ÖNORM S 2109-4 certified destruction of confidential paper records, hard drives, and digital storage media.'
        },
        full: {
          de: 'Sensible Unternehmens- und Kundendaten dürfen niemals in falsche Hände geraten. Wir bieten eine lückenlos dokumentierte, sicherheitsüberwachte Abholung und zertifizierte Vernichtung nach höchster Sicherheitsstufe.',
          en: 'Sensitive corporate and client data must never fall into the wrong hands. We provide fully documented, security-monitored collection and certified destruction at the highest security level.'
        },
        bullets: {
          de: [
            'Zertifizierte Vernichtung nach ÖNORM S 2109-4 & DSGVO-Richtlinien',
            'Verplombte Sicherheitsbehälter und überwachter Transport',
            'Vernichtung von Papierakten, Festplatten, SSDs, Magnetbändern & Chipkarten',
            'Ausstellung eines rechtsgültigen Vernichtungszertifikats'
          ],
          en: [
            'Certified destruction according to ÖNORM S 2109-4 & GDPR standards',
            'Tamper-evident security containers and GPS-monitored transport',
            'Destruction of paper files, HDDs, SSDs, magnetic tapes & smartcards',
            'Issuance of legally binding certificate of destruction'
          ]
        }
      },
      {
        id: 6,
        category: 'municipal',
        image: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Kommunen & Academy', en: 'Municipal & Academy' },
        title: { de: 'Dienstleistungen für Kommunen', en: 'Municipal Services for Cities & Authorities' },
        short: {
          de: 'Maßgeschneiderte Sicherheits- und Ordnungsdienste für Städte, Marktgemeinden und öffentliche Einrichtungen in ganz Österreich.',
          en: 'Tailored security, patrol, and public order services for cities, municipalities, and public institutions across Austria.'
        },
        full: {
          de: 'Wir unterstützen Gemeinden und Städte bei der Aufrechterhaltung von Sicherheit und Ordnung im öffentlichen Raum – von nächtlichen Kontrollfahrten über Schulwegsicherung bis zum Schutz kommunaler Infrastruktur.',
          en: 'We support municipalities and cities in maintaining safety and public order – from night patrols and school crossing safety to the protection of municipal infrastructure.'
        },
        bullets: {
          de: [
            'Kommunale Streifendienste & Kontrollfahrten in Parkanlagen und Ortszentren',
            'Schutz von Schulen, Kindergärten, Bauhöfen und Freizeitanlagen',
            'Unterstützung bei Gemeindeveranstaltungen und Märkten',
            'Enge Zusammenarbeit mit Bürgermeistern, Gemeindeämtern und Exekutive'
          ],
          en: [
            'Municipal patrol services in parks, town centers, and public spaces',
            'Protection of schools, kindergartens, municipal depots, and leisure facilities',
            'Security support for municipal festivals and public markets',
            'Close cooperation with mayors, municipal offices, and local police'
          ]
        }
      },
      {
        id: 7,
        category: 'municipal',
        image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Kommunen & Academy', en: 'Municipal & Academy' },
        title: { de: 'Parkraumüberwachung', en: 'Parking Space Surveillance & Enforcement' },
        short: {
          de: 'Beeidigte Organe der Straßenaufsicht zur professionellen Überwachung des ruhenden Verkehrs für Gemeinden und Privatflächen.',
          en: 'Sworn road supervision officers for professional parking enforcement for municipalities, retail parks, and private premises.'
        },
        full: {
          de: 'Dauerparker und widerrechtlich abgestellte Fahrzeuge blockieren wertvolle Kunden- und Gemeindeparkplätze. Unsere geschulten und beeidigten Organe sorgen für faire Parkraumnutzung und freie Zufahrten.',
          en: 'Unauthorized parking blocks valuable customer and municipal spaces. Our trained and sworn enforcement officers ensure fair parking turnover and clear emergency access lanes.'
        },
        bullets: {
          de: [
            'Behördlich beeidigte Organe der Straßenaufsicht',
            'Überwachung von Kurzparkzonen, Kundenparkplätzen und Feuerwehrzufahrten',
            'Bürgernahes, freundliches und deeskalierendes Auftreten',
            'Digitale Dokumentation und transparentes Berichtswesen'
          ],
          en: [
            'Officially sworn road supervision officers',
            'Monitoring of short-term parking zones, retail lots, and fire lanes',
            'Citizen-friendly, courteous, and de-escalating conduct',
            'Digital documentation and transparent reporting'
          ]
        }
      },
      {
        id: 8,
        category: 'municipal',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Kommunen & Academy', en: 'Municipal & Academy' },
        title: { de: 'Verkehrsregelung', en: 'Traffic Control & Construction Logistics' },
        short: {
          de: 'Sichere und flüssige Verkehrsregelung durch geschulte Organe bei Baustellen, Straßensperren, Schwertransporten und Großevents.',
          en: 'Safe and smooth traffic control by certified officers at construction sites, road closures, heavy transports, and major events.'
        },
        full: {
          de: 'Ob komplexe Infrastrukturbaustelle oder Besucherströme bei Großevents: Unsere Verkehrsregler sorgen für maximale Sicherheit aller Verkehrsteilnehmer und verhindern Staus effektiv.',
          en: 'Whether at complex infrastructure roadworks or major event visitor flows: our traffic controllers ensure maximum safety for all road users and effectively prevent congestion.'
        },
        bullets: {
          de: [
            'Zertifizierte Verkehrsregler gemäß Straßenverkehrsordnung (StVO)',
            'Absicherung von Tages- und Langzeitbaustellen sowie Umleitungen',
            'Parkplatz-Einweisung und Verkehrsflusssteuerung bei Großevents',
            'Komplette Ausrüstung mit zertifizierter Warn- und Signalkleidung'
          ],
          en: [
            'Certified traffic controllers compliant with Austrian Road Traffic Act (StVO)',
            'Securing short- and long-term roadworks and detours',
            'Parking guidance and traffic flow management at large-scale events',
            'Fully equipped with certified high-visibility and signaling gear'
          ]
        }
      },
      {
        id: 9,
        category: 'municipal',
        image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Kommunen & Academy', en: 'Municipal & Academy' },
        title: { de: 'Dolmetschdienste / Übersetzung', en: 'Court-Certified Interpreting & Translation' },
        short: {
          de: 'Gerichtlich beeidigte und beglaubigte Dolmetscher:innen und Übersetzer:innen in über 45 Sprachen für Behörden, Gerichte und Unternehmen.',
          en: 'Court-sworn and certified interpreters and translators in over 45 languages for authorities, courts, and businesses.'
        },
        full: {
          de: 'Unser Sprachdienst-Netzwerk umfasst mehr als 45 Sprachen – darunter auch seltene Sprachen und Dialekte. Wir liefern beglaubigte Übersetzungen von Urkunden sowie Simultandolmetschung bei Verhandlungen und Behördenterminen.',
          en: 'Our language network covers more than 45 languages – including rare languages and dialects. We provide certified document translations as well as simultaneous interpreting for negotiations and official hearings.'
        },
        bullets: {
          de: [
            'Über 45 Sprachen durch gerichtlich beeidigte Übersetzer:innen',
            'Beglaubigte Übersetzungen von Verträgen, Urkunden und Beweismitteln',
            'Vor-Ort- und Remote-Dolmetschung für Gerichte, Polizei und Wirtschaft',
            'Höchste Verschwiegenheit und Express-Bearbeitung bei Eilfällen'
          ],
          en: [
            'Over 45 languages covered by court-sworn translators & interpreters',
            'Certified translations of contracts, official certificates, and evidence',
            'On-site and remote interpreting for courts, police, and corporations',
            'Strict confidentiality and express turnaround for urgent matters'
          ]
        }
      },
      {
        id: 10,
        category: 'investigation',
        image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Detektei & Consulting', en: 'Investigation & Consulting' },
        title: { de: 'Security Consulting', en: 'Tailored Security Consulting & Risk Analysis' },
        short: {
          de: 'Unabhängige Risikoanalysen, Schwachstellen-Audits und maßgeschneiderte Sicherheitskonzepte für Unternehmen und Immobilien.',
          en: 'Independent risk analyses, vulnerability audits, and bespoke security concepts for corporations and estates.'
        },
        full: {
          de: 'Prävention beginnt bei der strategischen Analyse. Unsere Sicherheitsexperten prüfen bestehende bauliche, technische und organisatorische Schutzmaßnahmen auf Schwachstellen und entwickeln wirtschaftlich sinnvolle Gesamtkonzepte.',
          en: 'Prevention starts with strategic analysis. Our security experts audit existing structural, technical, and organizational safeguards to uncover vulnerabilities and design cost-effective security architectures.'
        },
        bullets: {
          de: [
            'Ganzheitliche Schwachstellen- und Bedrohungsanalysen vor Ort',
            'Konzeption elektronischer und mechanischer Sicherungssysteme',
            'Krisenmanagement- und Notfallpläne für Unternehmen',
            'Abhörschutz-Checks (TSCM) und Schutz vor Wirtschaftsspionage'
          ],
          en: [
            'Comprehensive on-site vulnerability and threat assessments',
            'Design of electronic and physical security architectures',
            'Corporate crisis management and emergency response planning',
            'Technical Surveillance Countermeasures (TSCM) & anti-espionage'
          ]
        }
      },
      {
        id: 11,
        category: 'municipal',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
        catLabel: { de: 'Kommunen & Academy', en: 'Municipal & Academy' },
        title: { de: 'NSA-Academy / Schulungen & Ausbildungen', en: 'NSA-Academy / Training & Certification' },
        short: {
          de: 'Praxisnahe Aus- und Weiterbildungen in der eigenen NSA-Academy: Deeskalation, Erste Hilfe, Brandschutz, Selbstverteidigung und Recht.',
          en: 'Hands-on training and certification at our own NSA-Academy: de-escalation, first aid, fire safety, self-defense, and security law.'
        },
        full: {
          de: 'Qualität entsteht durch permanente Weiterbildung. In der NSA-Academy schulen wir sowohl unsere eigenen Sicherheitsmitarbeiter als auch externe Unternehmen, Gemeinden und Führungskräfte.',
          en: 'Excellence is built through continuous training. At the NSA-Academy, we train both our own security personnel and external corporate teams, municipalities, and executives.'
        },
        bullets: {
          de: [
            'Praxistrainings in Deeskalation, Konfliktmanagement & Krisenkommunikation',
            'Ausbildung für Sicherheitsfachkräfte, Brandschutz- und Ersthelfer',
            'Spezialseminare für Rezeptionen, Behörden und Einzelhandel',
            'Schulungen durch erfahrene Trainer aus Exekutive und Einsatzpraxis'
          ],
          en: [
            'Practical workshops in de-escalation, conflict management & crisis communication',
            'Certification courses for security officers, fire marshals, and first aiders',
            'Custom seminars for corporate receptionists, public offices, and retail',
            'Led by veteran instructors with law enforcement and tactical backgrounds'
          ]
        }
      }
    ];

    // 3-Step Configurator State
    const wizardState = {
      step1: 'enterprise',
      step2: 'perimeter',
      step3: 'immediate'
    };

    // Drone Waypoints Data
    const waypointsData = {
      gatehouse: {
        telemetry: 'ALT: 64.2m AGL • SPD: 9.4 m/s • BAT: 94%',
        coords: '47.9261° N, 16.2154° E',
        targetPos: 'translate(155, 110)',
        targetText: 'GATE-01 // 21.4°C OK'
      },
      logistics: {
        telemetry: 'ALT: 78.0m AGL • SPD: 12.1 m/s • BAT: 91%',
        coords: '47.9284° N, 16.2192° E',
        targetPos: 'translate(280, 145)',
        targetText: 'YARD-04 // CLEAR'
      },
      perimeter: {
        telemetry: 'ALT: 55.5m AGL • SPD: 14.0 m/s • BAT: 89%',
        coords: '47.9239° N, 16.2218° E',
        targetPos: 'translate(95, 175)',
        targetText: 'FENCE-SOUTH // LOCKED'
      }
    };

    // Bilingual UI Dictionary
    const i18n = {
      de: {
        top_emergency: '24/7 Notruf:',
        top_intl: 'International:',
        nav_home: 'Home',
        nav_services: 'Leistungen',
        nav_check: 'Sicherheits-Assistent',
        nav_tech: 'DJI Matrice 4T',
        nav_about: 'Historie & ISO',
        nav_contact: 'Kontakt',
        nav_cta: '24/7 Beratung',
        studio_hero_kicker: 'NATIONAL SECURITY AUSTRIA',
        studio_hero_title: 'Sicherheit.\nMit Verantwortung.',
        studio_hero_copy: 'Für Menschen, Unternehmen und das, was ihnen wichtig ist. Diskret, erfahren und persönlich für Sie da.',
        studio_hero_services: 'Leistungen entdecken',
        studio_hero_contact: 'Mit uns sprechen',
        studio_hero_bottom: 'SICHERHEIT & ERMITTLUNG · SEIT 2004',
        studio_scroll: 'MEHR ENTDECKEN',
        studio_emergency: 'IM NOTFALL FÜR SIE DA',
        new_hero_eyebrow: 'SICHERHEIT & ERMITTLUNG · SEIT 2004',
        new_hero_title: 'Sicherheit, die\nweiterdenkt.',
        new_hero_description: 'Für Menschen, Unternehmen und das, was ihnen wichtig ist. Mit Erfahrung, Diskretion und einem klaren Blick für jede Situation.',
        new_hero_services: 'Unsere Leistungen',
        new_hero_contact: 'Kontakt aufnehmen',
        new_hero_caption: 'ÖSTERREICHWEIT & INTERNATIONAL',
        new_hero_image_label: 'VERANTWORTUNG SEIT 2004',
        new_hero_image_title: 'Sicherheit ist\nVertrauenssache.',
        new_hero_availability: 'Für Sie erreichbar',
        new_metrics_label: 'NSA IN ZAHLEN',
        new_operations_places: 'Wien & Leobersdorf · Für Sie im Einsatz',
        hero_badge: 'SEIT 2004 • ÖSTERREICHS GRÖSSTE DETEKTEI & SICHERHEITSAGENTUR',
        hero_title: 'Sicherheit beginnt mit Vertrauen.',
        hero_subtitle: 'Schnelle, diskrete und unbürokratische Sicherheitslösungen – rund um die Uhr, österreichweit und international. Mit über 22 Jahren Erfahrung und Polizei- & Kriminaldienst-Expertise schützen wir, was Ihnen wichtig ist.',
        hero_cta_primary: 'Diskrete Beratung anfordern',
        hero_cta_secondary: '3-Stufen Sicherheits-Assistent',
        hero_trust_1: 'Leitbetriebe Austria',
        hero_trust_2: 'Quality Austria ISO-Zertifiziert',
        hero_trust_3: 'ÖNORM S 2109-4',
        hud_label: 'EINSATZLEITUNG ÖSTERREICH',
        hud_title: 'NSA Command & Control',
        hud_loc1: 'Zentrale Wien',
        hud_loc2: 'Einsatzzentrum NÖ',
        hud_quick: 'DIREKTZUGRIFF EINSATZBEREICHE',
        hud_q1: '24h-Notrufzentrale & Alarmbetreuung',
        hud_q2: 'Detektei & Wirtschaftsermittlungen',
        hud_q3: 'Objektschutz, Werkschutz & Drohnen',
        quick_kicker: 'NSA SECURITY',
        quick_title: 'Wie können wir helfen?',
        quick_description: 'Wählen Sie den passenden Weg, um uns zu erreichen.',
        quick_phone: '24/7 telefonisch',
        quick_email: 'E-Mail schreiben',
        quick_form_label: 'Ihre Anfrage',
        quick_form: 'Zum Kontaktformular',
        quick_button: 'Kontakt',
        ops_intro: 'Zwei Standorte. Ein direkter Draht zu Ihrer Sicherheit.',
        ops_available: '24/7 für Sie erreichbar',
        ops_services: 'DIREKT ZU UNSEREN EINSATZBEREICHEN',
        footer_intro_copy: 'Erzählen Sie uns, was Sie schützen möchten. Wir sind persönlich für Sie da.',
        principles_badge: 'WORAUF ES ANKOMMT',
        principles_title: 'Was uns auszeichnet.',
        principles_intro: 'Sicherheit braucht Erfahrung, Vertrauen und einen klaren Blick für das Wesentliche.',
        principle_1_title: 'Prävention',
        principle_1_copy: 'Wir erkennen Risiken früh und entwickeln passende Schutzmaßnahmen für Ihre Situation.',
        principle_2_title: 'Diskretion',
        principle_2_copy: 'Vertrauliche Anliegen behandeln wir mit der nötigen Sorgfalt und Zurückhaltung.',
        principle_3_title: 'Erreichbarkeit',
        principle_3_copy: 'Unsere Notrufzentrale ist rund um die Uhr für Sie erreichbar.',
        footer_direct_prompt: 'Ein direkter Draht zu uns.',
        footer_offices_title: 'Unsere Standorte',
        footer_vienna_office: 'Wien',
        footer_locations: 'Wien · Leobersdorf · Österreich',
        footer_to_top: 'Nach oben',
        history_we_are: 'WIR SIND',
        m1_date: '11. Februar 2004',
        history_worldwide: 'WELTWEIT',
        history_vienna: 'WIEN',
        history_milestone: 'MEILENSTEIN',
        stat_1_title: 'Jahre Erfahrung',
        stat_1_sub: 'Gegründet am 11.02.2004',
        stat_2_title: 'Betreute Projekte',
        stat_2_sub: 'National & International',
        stat_3_title: 'Sprachen',
        stat_3_sub: 'Beeidigte Dolmetscher:innen',
        stat_4_title: 'Einsatzbereitschaft',
        stat_4_sub: '365 Tage Notrufzentrale',
        stat_5_title: 'Zufriedene Kunden',
        stat_5_sub: 'Im In- und Ausland schätzen unsere Kunden die Dienstleistungen der NSA.',
        srv_badge: 'LEISTUNGS-PORTFOLIO',
        srv_title: 'Unsere Leistungen.',
        srv_swipe: 'Seitlich wischen, um alle Leistungen zu entdecken',
        srv_subtitle: 'Von der 24h-Notrufzentrale über klassische Detekteiarbeit bis zur zertifizierten Datenträgervernichtung und kommunalen Sicherheitsdiensten – alles aus einer Hand.',
        cat_all: 'Alle Leistungen',
        cat_guarding: 'Bewachung & Schutz',
        cat_investigation: 'Detektei & Consulting',
        cat_municipal: 'Kommunen & Academy',
        card_details: 'Spezifikationen',
        card_inquire: 'Anfragen',
        cfg_badge: '3-STUFEN SICHERHEITS-ASSISTENT',
        cfg_title: 'Individuelles NSA-Sicherheitsbriefing erstellen',
        cfg_sub: 'Wählen Sie Ihr Profil, Ihren Sicherheitsbedarf und den gewünschten Zeitraum. Sie erhalten eine erste Orientierung, die Sie direkt in Ihre Anfrage übernehmen können.',
        step1_lbl: 'SCHRITT 01 // AUFTRAGGEBER-PROFIL',
        s1_ent: 'Unternehmen & Industrie',
        s1_priv: 'Privatperson / Familie',
        s1_mun: 'Kommune & Behörde',
        s1_evt: 'Event-Veranstalter',
        step2_lbl: 'SCHRITT 02 // PRIMÄRES EINSATZZIEL',
        s2_per: 'Objekt-, Werks- & Baustellenschutz',
        s2_det: 'Diskrete Ermittlung & Beweissicherung',
        s2_vip: 'Personenschutz, VIP & Veranstaltung',
        s2_drn: '24h-Notrufzentrale & Drohnen-Patrouille',
        step3_lbl: 'SCHRITT 03 // ZEITRAHMEN & DRINGLICHKEIT',
        s3_imm: 'Soforteinsatz 24/7',
        s3_pln: 'Geplantes Projekt',
        s3_aud: 'Beratungsgespräch',
        drone_badge: 'INNOVATION • SÜDLICHES NIEDERÖSTERREICH',
        drone_title: 'DJI Matrice 4T Drohnen-Command-Center',
        drone_desc: 'In einem der größten Industriegebiete im südlichen Niederösterreich setzen wir auf autonome Luftüberwachung der neuesten Generation. Die DJI Matrice 4T kombiniert hochauflösende Wärmebildtechnik mit automatisierten Kontrollflügen und direkter Live-Verbindung zu unseren Einsatzkräften.',
        wp_label: 'AKTIVER PATROUILLEN-SEKTOR WÄHLEN:',
        wp_a: 'Haupttor',
        wp_b: 'Logistikhof',
        wp_c: 'Außenzaun',
        drone_cta: 'Drohnen-Sicherheitskonzept anfragen',
        drone_hud_note: 'Direktanbindung an die 24h-Notrufzentrale Leobersdorf & Wien',
        collage_badge: 'Gründung der NSA Bewachungs-Detektei GmbH durch Wolfgang Höfer – heute Österreichs größte Detektei.',
        about_badge: 'UNSER ANSPRUCH',
        about_title: 'Unser Anspruch: Nahe an der Perfektion.',
        about_p1: 'Als österreichisches Traditionsunternehmen stehen wir für kompromisslose Qualität, absolute Diskretion und nachhaltige Sicherheitslösungen. Viele unserer Mitarbeiterinnen und Mitarbeiter verfügen über langjährige Erfahrung im Polizei- und Kriminaldienst.',
        about_p2: 'Unser Leitsatz lautet: Prävention vor Reaktion. Durch vorausschauende Risikoanalysen, moderne Sicherheitstechnik und hochqualifiziertes Personal verhindern wir Gefahren, bevor Schäden entstehen.',
        bar_1: 'Verlässlichkeit & Professionalität',
        bar_2: 'Diskretion & Vertrauen',
        bar_3: 'Flexibilität & Reaktionsgeschwindigkeit',
        bar_4: 'Kundennähe & individuelle Lösungen',
        history_since: 'SEIT 2004', history_today: 'HEUTE', hist_badge: 'UNTERNEHMENSHISTORIE SEIT 2004',
        hist_title: 'Österreichs größte Detektei',
        m1_title: 'Gründung NSA Bewachungs-Detektei GmbH',
        m1_desc: 'Der Sprung in die Selbstständigkeit – aus einer Marktlücke entsteht ein Business.',
        m2_title: 'Auszeichnung Leitbetriebe Austria',
        m2_desc: 'Außenminister Spindelegger überreicht unserem Gründer Wolfgang Höfer das Zertifikat der Leitbetriebe Austria – ein Kennzeichen für Unternehmen mit besonders hohen Qualitätsstandards.',
        m3_title: 'International gefragt',
        m3_desc: 'Die NSA Bewachungs-Detektei weitet ihre Dienstleistungen auf den internationalen Markt aus.',
        m4_title: 'Höchste Qualität garantiert',
        m4_desc: 'Quality Austria zertifiziert die NSA nach höchsten Qualitätsstandards im Rahmen der international gültigen ISO-Normen für Managementsysteme.',
        m5_title: 'DJI Matrice 4T Drohnenflotte',
        m5_desc: 'Autonome Wärmebild-Luftüberwachung großflächiger Industriezonen im südlichen Niederösterreich.',
        clients_badge: 'REFERENZEN & AUFTRAGGEBER',
        clients_title: 'Vertrauen führender Konzerne, Gemeinden & Institutionen',
        cnt_badge: 'KONTAKT & STANDORTE',
        cnt_title: 'Diskrete Erstberatung anfordern',
        cnt_sub: 'Unsere Sicherheitsberater stehen Ihnen österreichweit und international zur Verfügung. In dringenden Notfällen erreichen Sie unsere Zentrale 24/7.',
        cnt_hotline_label: '24/7 NOTRUF- & EINSATZZENTRALE',
        loc_wien_tag: 'ZENTRALE WIEN',
        loc_noe_tag: 'NIEDERÖSTERREICH / EINSATZLEITSTELLE',
        hours_office: 'Bürozeiten:',
        hours_ops: 'Einsatz & Notruf:',
        form_title: 'Unverbindliche Anfrage senden',
        form_sub: 'Alle Angaben werden streng vertraulich gemäß DSGVO und gesetzlicher Verschwiegenheitspflicht behandelt.',
        lbl_name: 'Name / Ansprechpartner *',
        lbl_company: 'Unternehmen / Organisation',
        lbl_email: 'E-Mail-Adresse *',
        lbl_phone: 'Telefonnummer *',
        lbl_service: 'Gewünschter Service',
        lbl_urgency: 'Dringlichkeit',
        urg_1: 'Standard-Beratung (Rückruf innerhalb 24h)',
        urg_2: 'Dringend (Sofortiger Rückruf durch Einsatzleitung)',
        urg_3: 'Ausschreibung / Langzeitprojekt',
        lbl_msg: 'Ihr Anliegen / Projektbeschreibung *',
        lbl_privacy: 'Ich stimme zu, dass meine Angaben zur Kontaktaufnahme und vertraulichen Bearbeitung meiner Anfrage verarbeitet werden.',
        btn_submit: 'E-Mail vorbereiten', form_hint: 'Ihre Angaben werden in Ihrem E-Mail-Programm geöffnet. Dort können Sie die Nachricht prüfen und absenden.',
        succ_title: 'Anfrage erfolgreich übermittelt',
        succ_desc: 'Vielen Dank für Ihr Vertrauen. Ein Sicherheitsberater der NSA Bewachungs-Detektei GmbH wird sich umgehend diskret mit Ihnen in Verbindung setzen.',
        succ_btn: 'Weitere Anfrage senden',
        footer_kicker_new: 'PERSÖNLICH FÜR SIE DA', footer_headline_new: 'Sicherheit beginnt mit einem Gespräch.', footer_cta_new: 'Kontakt aufnehmen', footer_about: 'Seit 2004 begleiten wir Menschen, Unternehmen und öffentliche Einrichtungen mit Sicherheits- und Ermittlungsdienstleistungen – in Österreich und international.',
        footer_srv_title: 'Kernleistungen',
        fs_1: '24h-Notrufzentrale & Alarmbetreuung',
        fs_2: 'Objektschutz & Werkschutz',
        fs_3: 'Personenschutz & VIP-Begleitung',
        fs_4: 'Detektei & Ermittlungsdienste',
        fs_5: 'Datenträgervernichtung ÖNORM S 2109-4',
        footer_nav_title: 'Unternehmen',
        footer_legal_title: 'Kontakt & Rechtliches',
        leg_imp: 'Impressum',
        leg_priv: 'Datenschutz',
        leg_agb: 'AGB',
        rights: 'Alle Rechte vorbehalten.',
        mob_call: '24/7 Notruf wählen',
        mob_msg: 'Anfrage',
        modal_ready: '● 24/7 EINSATZBEREIT',
        modal_highlights: 'LEISTUNGSMERKMALE & VORTEILE',
        modal_close: 'Schließen',
        modal_cta: 'Anfrage für diesen Service starten'
      },
      en: {
        top_emergency: '24/7 Emergency:',
        top_intl: 'International:',
        nav_home: 'Home',
        nav_services: 'Services',
        nav_check: 'Security Assistant',
        nav_tech: 'DJI Matrice 4T',
        nav_about: 'History & ISO',
        nav_contact: 'Contact',
        nav_cta: '24/7 Consultation',
        studio_hero_kicker: 'NATIONAL SECURITY AUSTRIA',
        studio_hero_title: 'Security.\nWith responsibility.',
        studio_hero_copy: 'For people, businesses and what matters most to them. Discreet, experienced and personally here for you.',
        studio_hero_services: 'Explore our services',
        studio_hero_contact: 'Talk to us',
        studio_hero_bottom: 'SECURITY & INVESTIGATION · SINCE 2004',
        studio_scroll: 'DISCOVER MORE',
        studio_emergency: 'HERE FOR YOU IN AN EMERGENCY',
        new_hero_eyebrow: 'SECURITY & INVESTIGATION · SINCE 2004',
        new_hero_title: 'Security with\nforesight.',
        new_hero_description: 'For people, businesses and what matters most to them. With experience, discretion and a clear perspective on every situation.',
        new_hero_services: 'Explore our services',
        new_hero_contact: 'Get in touch',
        new_hero_caption: 'ACROSS AUSTRIA & INTERNATIONALLY',
        new_hero_image_label: 'RESPONSIBILITY SINCE 2004',
        new_hero_image_title: 'Security is built\non trust.',
        new_hero_availability: 'Here for you',
        new_metrics_label: 'NSA IN NUMBERS',
        new_operations_places: 'Vienna & Leobersdorf · At your service',
        hero_badge: 'SINCE 2004 • AUSTRIA’S LARGEST DETECTIVE & SECURITY AGENCY',
        hero_title: 'Security Begins With Trust.',
        hero_subtitle: 'Fast, discreet, and unbureaucratic security solutions – 24/7 across Austria and internationally. Backed by over 22 years of experience and police & criminal investigation expertise, we protect what matters most.',
        hero_cta_primary: 'Request Consultation',
        hero_cta_secondary: '3-Step Security Assistant',
        hero_trust_1: 'Leitbetriebe Austria',
        hero_trust_2: 'Quality Austria ISO Certified',
        hero_trust_3: 'ÖNORM S 2109-4 Certified',
        hud_label: 'OPERATIONS COMMAND AUSTRIA',
        hud_title: 'NSA Command & Control',
        hud_loc1: 'Vienna HQ',
        hud_loc2: 'Lower Austria Hub',
        hud_quick: 'RAPID OPERATIONAL ACCESS',
        hud_q1: '24/7 Emergency Control Center & Alarm Response',
        hud_q2: 'Private Detective & Corporate Investigation',
        hud_q3: 'Property Protection, Industrial & Drone Security',
        quick_kicker: 'NSA SECURITY',
        quick_title: 'How can we help?',
        quick_description: 'Choose how you would like to reach us.',
        quick_phone: 'Call us 24/7',
        quick_email: 'Send an email',
        quick_form_label: 'Your inquiry',
        quick_form: 'Go to contact form',
        quick_button: 'Contact',
        ops_intro: 'Two locations. A direct line to your security.',
        ops_available: 'Here for you 24/7',
        ops_services: 'EXPLORE OUR KEY SERVICES',
        footer_intro_copy: 'Tell us what matters to you. Our team is here to help.',
        principles_badge: 'WHAT MATTERS',
        principles_title: 'What sets us apart.',
        principles_intro: 'Security takes experience, trust and a clear focus on what matters.',
        principle_1_title: 'Prevention',
        principle_1_copy: 'We identify risks early and develop protective measures suited to your situation.',
        principle_2_title: 'Discretion',
        principle_2_copy: 'We handle confidential matters with care and discretion.',
        principle_3_title: 'Availability',
        principle_3_copy: 'Our emergency control centre is available around the clock.',
        footer_direct_prompt: 'A direct line to our team.',
        footer_offices_title: 'Our locations',
        footer_vienna_office: 'Vienna',
        footer_locations: 'Vienna · Leobersdorf · Austria',
        footer_to_top: 'Back to top',
        history_we_are: 'WE ARE',
        m1_date: '11 February 2004',
        history_worldwide: 'WORLDWIDE',
        history_vienna: 'VIENNA',
        history_milestone: 'MILESTONE',
        stat_1_title: 'Years Experience',
        stat_1_sub: 'Founded Feb 11, 2004',
        stat_2_title: 'Completed Projects',
        stat_2_sub: 'National & International',
        stat_3_title: 'Languages',
        stat_3_sub: 'Court-Sworn Interpreters',
        stat_4_title: 'Operational Readiness',
        stat_4_sub: '365 Days Control Center',
        stat_5_title: 'Satisfied Clients',
        stat_5_sub: 'Clients in Austria and abroad value NSA’s services.',
        srv_badge: 'SERVICE PORTFOLIO',
        srv_title: 'Our services.',
        srv_swipe: 'Swipe to explore all services',
        srv_subtitle: 'From our 24/7 emergency control center and corporate detective investigations to certified data destruction and municipal services – comprehensive protection from a single source.',
        cat_all: 'All services',
        cat_guarding: 'Guarding & Protection',
        cat_investigation: 'Investigation & Consulting',
        cat_municipal: 'Municipal & Academy',
        card_details: 'Specifications',
        card_inquire: 'Inquire',
        cfg_badge: '3-STEP SECURITY RISK & SOLUTION CONFIGURATOR',
        cfg_title: 'Generate Your Custom NSA Security Briefing',
        cfg_sub: 'Choose your profile, security needs and timeframe. You will receive an initial overview to include in your inquiry.',
        step1_lbl: 'STEP 01 // CLIENT PROFILE',
        s1_ent: 'Enterprise & Industry',
        s1_priv: 'Private Individual / Family',
        s1_mun: 'Municipality & Authority',
        s1_evt: 'Event Organizer',
        step2_lbl: 'STEP 02 // PRIMARY OBJECTIVE',
        s2_per: 'Property, Industrial & Site Protection',
        s2_det: 'Discreet Investigation & Evidence',
        s2_vip: 'Close Protection, VIP & Event',
        s2_drn: '24/7 Control Center & Drone Patrol',
        step3_lbl: 'STEP 03 // URGENCY & SCALE',
        s3_imm: 'Immediate 24/7 Ops',
        s3_pln: 'Planned Project',
        s3_aud: 'Advisory Briefing',
        drone_badge: 'INNOVATION • SOUTHERN LOWER AUSTRIA',
        drone_title: 'DJI Matrice 4T Drone Command Center',
        drone_desc: 'Across one of the largest industrial zones in Southern Lower Austria, we deploy next-generation autonomous aerial surveillance. The DJI Matrice 4T combines high-resolution thermal imaging with automated patrol routes and direct live integration with on-site response units.',
        wp_label: 'SELECT ACTIVE PATROL WAYPOINT:',
        wp_a: 'Main Gate',
        wp_b: 'Logistics Yard',
        wp_c: 'Perimeter Fence',
        drone_cta: 'Request Drone Security Concept',
        drone_hud_note: 'Direct integration into our 24/7 Control Centers in Leobersdorf & Vienna',
        collage_badge: 'Founded by Wolfgang Höfer – today Austria’s largest detective and security agency.',
        about_badge: 'OUR STANDARD',
        about_title: 'Our Standard: Close to Perfection.',
        about_p1: 'As an established Austrian security agency, we stand for uncompromising quality, absolute discretion, and sustainable protection. Many of our specialists bring extensive backgrounds in police and criminal investigation services.',
        about_p2: 'Our guiding principle is: Prevention before reaction. Through proactive risk assessments, state-of-the-art security technology, and elite personnel, we neutralize threats before damage occurs.',
        bar_1: 'Reliability & Professionalism',
        bar_2: 'Discretion & Trust',
        bar_3: 'Flexibility & Response Speed',
        bar_4: 'Customer Proximity & Tailored Solutions',
        history_since: 'SINCE 2004', history_today: 'TODAY', hist_badge: 'COMPANY HERITAGE SINCE 2004',
        hist_title: 'Austria’s largest detective agency',
        m1_title: 'Founding of NSA Bewachungs-Detektei GmbH',
        m1_desc: 'A leap into self-employment: a gap in the market becomes a business.',
        m2_title: 'Leitbetriebe Austria award',
        m2_desc: 'Foreign Minister Spindelegger presents founder Wolfgang Höfer with the Leitbetriebe Austria certificate, recognising companies with particularly high quality standards.',
        m3_title: 'International demand',
        m3_desc: 'NSA Bewachungs-Detektei expands its services into the international market.',
        m4_title: 'Quality assured',
        m4_desc: 'Quality Austria certifies NSA to high quality standards under internationally recognised ISO standards for management systems.',
        m5_title: 'DJI Matrice 4T Drone Fleet',
        m5_desc: 'Autonomous thermal aerial surveillance of major industrial zones in Southern Lower Austria.',
        clients_badge: 'CLIENTS & PARTNERS',
        clients_title: 'Trusted by Leading Corporations, Municipalities & Institutions',
        cnt_badge: 'CONTACT & LOCATIONS',
        cnt_title: 'Request a Discreet Consultation',
        cnt_sub: 'Our security consultants are available nationwide across Austria and internationally. In urgent emergencies, reach our control center 24/7.',
        cnt_hotline_label: '24/7 EMERGENCY & OPERATIONS CENTER',
        loc_wien_tag: 'VIENNA HEADQUARTERS',
        loc_noe_tag: 'LOWER AUSTRIA / OPERATIONS HUB',
        hours_office: 'Office Hours:',
        hours_ops: 'Operations & Emergency:',
        form_title: 'Send a Confidential Inquiry',
        form_sub: 'All information is treated in strict confidence under GDPR and statutory professional secrecy.',
        lbl_name: 'Full Name / Contact Person *',
        lbl_company: 'Company / Organization',
        lbl_email: 'Email Address *',
        lbl_phone: 'Phone Number *',
        lbl_service: 'Desired Service',
        lbl_urgency: 'Urgency Level',
        urg_1: 'Standard Consultation (Callback within 24h)',
        urg_2: 'Urgent (Immediate callback by Operations Command)',
        urg_3: 'Tender / Long-Term Security Project',
        lbl_msg: 'Your Request / Project Details *',
        lbl_privacy: 'I agree that my details may be processed for confidential contact and handling of my inquiry.',
        btn_submit: 'Prepare email', form_hint: 'Your details will open in your email application, where you can review and send your message.',
        succ_title: 'Inquiry Successfully Transmitted',
        succ_desc: 'Thank you for your trust. A senior security consultant at NSA Bewachungs-Detektei GmbH will contact you discreetly right away.',
        succ_btn: 'Send Another Inquiry',
        footer_kicker_new: 'HERE FOR YOU', footer_headline_new: 'Security starts with a conversation.', footer_cta_new: 'Contact us', footer_about: 'Since 2004, we have supported individuals, businesses and public institutions with security and investigation services in Austria and internationally.',
        footer_srv_title: 'Core Services',
        fs_1: '24/7 Emergency Control Center & Alarm Response',
        fs_2: 'Property & Industrial Site Protection',
        fs_3: 'Executive & VIP Close Protection',
        fs_4: 'Private Detective & Corporate Investigation',
        fs_5: 'Data Destruction ÖNORM S 2109-4',
        footer_nav_title: 'Company',
        footer_legal_title: 'Contact & Legal',
        leg_imp: 'Legal Notice (Impressum)',
        leg_priv: 'Privacy Policy',
        leg_agb: 'Terms (AGB)',
        rights: 'All rights reserved.',
        mob_call: 'Call 24/7 Emergency',
        mob_msg: 'Inquire',
        modal_ready: '● 24/7 DEPLOYMENT READY',
        modal_highlights: 'KEY CAPABILITIES & BENEFITS',
        modal_close: 'Close',
        modal_cta: 'Request This Service'
      }
    };

    // Render all 12 Services (Grid or Matrix View)
    function serviceIcon(id) {
      const paths = [
        '<path d="M4 12a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2h-2v-5h4M4 12v3a2 2 0 0 0 2 2h2v-5H4M18 17a4 4 0 0 1-4 3h-2"/>',
        '<path d="M3 21h18M5 21V6l7-3 7 3v15M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"/>',
        '<path d="M12 3 5 6v5c0 4.5 2.9 8.1 7 10 4.1-1.9 7-5.5 7-10V6l-7-3Z"/><circle cx="12" cy="10" r="2"/><path d="M8.8 16c.5-1.5 1.6-2.3 3.2-2.3s2.7.8 3.2 2.3"/>',
        '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4 4M8 10.5h5M10.5 8v5"/>',
        '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 10h16M8 15h.01M12 15h.01M16 15h.01"/>',
        '<path d="M7 3h8l3 3v5H7V3Zm8 0v3h3M5 13h14v4H5zM8 20v1m4-1v1m4-1v1"/>',
        '<path d="m3 9 9-5 9 5H3Zm2 1v8m5-8v8m4-8v8m5-8v8M3 20h18"/>',
        '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',
        '<path d="M10 3 7 21M17 3l-3 18M4 12h16M4 9l-2 3 2 3M20 9l2 3-2 3"/>',
        '<path d="M4 5h9M8.5 3v2c0 4-1.5 6.5-4 8m2-5c1 2 3.5 4 6 5M14 20l3-8 3 8m-5-2h4"/>',
        '<path d="M4 20h16M6 17v-5m4 5V8m4 9v-3m4 3V5"/><path d="m5 9 4-3 4 3 6-5"/>',
        '<path d="m3 9 9-5 9 5-9 5-9-5Zm4 3v4c2.5 2.5 7.5 2.5 10 0v-4M21 9v6"/>'
      ];
      return '<svg class="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[id % paths.length] + '</svg>';
    }
    function renderServices() {
      const grid = document.getElementById('services-grid');
      const select = document.getElementById('f-service');
      grid.innerHTML = '';

      const previousIndex = select.selectedIndex;
      select.innerHTML = '';
      servicesData.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.title[currentLang];
        opt.textContent = s.title[currentLang];
        select.appendChild(opt);
      });
      if (previousIndex >= 0 && previousIndex < select.options.length) select.selectedIndex = previousIndex;

      const filtered = servicesData.filter(s => {
        const matchesCat = currentCategory === 'all' || s.category === currentCategory;
        const q = currentSearch.trim().toLowerCase();
        const matchesSearch = !q ||
          s.title[currentLang].toLowerCase().includes(q) ||
          s.short[currentLang].toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.className = 'mt-10 grid grid-cols-1';
        grid.innerHTML = `
          <div class="text-center py-12 text-slate-400 glass-panel rounded-2xl">
            ${currentLang === 'de' ? 'Keine Services für Ihre Suche gefunden.' : 'No services matched your search.'}
          </div>
        `;
        return;
      }

      if (currentViewMode === 'grid') {
        grid.className = 'services-photo mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7';
        filtered.forEach(srv => {
          const card = document.createElement('div');
          card.className = 'glass-panel service-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer';
          card.onclick = () => openServiceModal(srv.id);
          card.tabIndex = 0;
          card.setAttribute('role', 'button');
          card.setAttribute('aria-label', srv.title[currentLang]);
          card.addEventListener('keydown', (event) => { if (event.target === card && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openServiceModal(srv.id); } });

          // Subtle 3D tilt on desktop pointer
          card.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 1024) return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-5px)`;
          });
          card.addEventListener('mouseleave', () => {
            card.style.transform = '';
          });

          card.innerHTML = `
            <div>
              <div class="relative h-48 overflow-hidden bg-obsidian-950">
                <img
                  src="${srv.image}"
                  onerror="this.src='https://placehold.co/800x500/0D1015/DC2626?text=NSA+Security'"
                  alt="${srv.title[currentLang]}"
                  class="card-img w-full h-full object-cover opacity-85"
                  loading="lazy"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-obsidian-850 via-obsidian-950/35 to-transparent"></div>
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-obsidian-950/85 backdrop-blur border border-white/10 text-[10px] font-mono uppercase tracking-wider text-champagne-400">
                  ${srv.catLabel[currentLang]}
                </span>
                <span class="service-icon-badge absolute top-3 right-3 px-2 py-1 rounded-lg bg-crimson-600 text-white text-[11px] font-mono font-bold shadow">
                  ${serviceIcon(srv.id)}
                </span>
              </div>

              <div class="p-6 pb-3">
                <h3 class="font-display font-bold text-lg text-white group-hover:text-crimson-400 transition-colors">
                  ${srv.title[currentLang]}
                </h3>
                <p class="text-sm text-slate-400 mt-2.5 leading-relaxed">
                  ${srv.short[currentLang]}
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 pt-3">
              <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold">
                <span class="text-slate-300 group-hover:text-white transition flex items-center gap-1.5">
                  <span>${i18n[currentLang].card_details}</span>
                  <svg class="w-3.5 h-3.5 text-crimson-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </span>
                <span onclick="event.stopPropagation(); selectServiceAndScroll('${srv.title[currentLang].replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-crimson-600 text-slate-200 hover:text-white transition">
                  ${i18n[currentLang].card_inquire}
                </span>
              </div>
            </div>
          `;
          grid.appendChild(card);
        });
      } else {
        // Compact Tactical Matrix View
        grid.className = 'mt-10 grid grid-cols-1 md:grid-cols-2 gap-4';
        filtered.forEach(srv => {
          const row = document.createElement('div');
          row.className = 'service-row glass-panel rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-crimson-500/50 transition cursor-pointer group';
          row.tabIndex = 0;
          row.setAttribute('role', 'button');
          row.setAttribute('aria-label', srv.title[currentLang]);
          row.addEventListener('keydown', event => { if (event.target === row && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openServiceModal(srv.id); } });
          row.onclick = () => openServiceModal(srv.id);

          row.innerHTML = `
            <div class="flex items-center gap-4 min-w-0">
              <img src="${srv.image}" alt="" class="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/10" />
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-mono text-crimson-400 font-bold">#${String(srv.id + 1).padStart(2, '0')}</span>
                  <span class="text-[10px] font-mono text-champagne-400 uppercase truncate">${srv.catLabel[currentLang]}</span>
                </div>
                <h3 class="font-display font-bold text-base text-white group-hover:text-crimson-400 transition truncate mt-0.5">
                  ${srv.title[currentLang]}
                </h3>
                <p class="text-xs text-slate-400 truncate mt-1">${srv.short[currentLang]}</p>
              </div>
            </div>
            <button onclick="event.stopPropagation(); selectServiceAndScroll('${srv.title[currentLang].replace(/'/g, "\\'")}')" class="shrink-0 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-crimson-600 text-xs font-semibold text-white transition">
              ${i18n[currentLang].card_inquire} <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
            </button>
          `;
          grid.appendChild(row);
        });
      }
    }

    function setViewMode(mode) {
      currentViewMode = mode;
      const gBtn = document.getElementById('view-grid-btn');
      const mBtn = document.getElementById('view-matrix-btn');
      if (mode === 'grid') {
        gBtn.className = 'p-2 rounded-lg bg-crimson-600 text-white transition';
        mBtn.className = 'p-2 rounded-lg text-slate-400 hover:text-white transition';
      } else {
        mBtn.className = 'p-2 rounded-lg bg-crimson-600 text-white transition';
        gBtn.className = 'p-2 rounded-lg text-slate-400 hover:text-white transition';
      }
      renderServices();
    }

    function filterServices(category) {
      currentCategory = category;
      document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === category) {
          btn.className = 'filter-btn active px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-crimson-600 text-white shadow-lg shadow-crimson-600/20 transition-all';
        } else {
          btn.className = 'filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-obsidian-800 text-slate-300 hover:text-white border border-white/10 transition-all';
        }
      });
      renderServices();
    }

    function handleSearch(val) {
      currentSearch = val;
      renderServices();
    }

    // 3-Step Configurator Logic
    function setStep(stepNum, val) {
      wizardState[`step${stepNum}`] = val;
      document.querySelectorAll(`.step${stepNum}-btn`).forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.val === val));
        if (btn.dataset.val === val) {
          btn.className = `step${stepNum}-btn p-3 rounded-xl bg-crimson-600 text-white font-semibold text-xs ${stepNum === 2 ? 'text-left' : 'text-center'} shadow-lg shadow-crimson-600/20 transition`;
        } else {
          btn.className = `step${stepNum}-btn p-3 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-white/10 text-slate-300 font-semibold text-xs ${stepNum === 2 ? 'text-left' : 'text-center'} transition`;
        }
      });
      renderBriefing();
    }

    function renderBriefing() {
      const card = document.getElementById('briefing-card');
      const mapObjective = {
        perimeter: { idx: 1, slaDe: 'Sofort-Intervention vor Ort', slaEn: 'Immediate On-Site Intervention' },
        detective: { idx: 3, slaDe: 'Gerichtsverwertbare Beweissicherung', slaEn: 'Court-Admissible Evidence Dossier' },
        vip: { idx: 2, slaDe: 'Bewaffnet / Unbewaffnet 24/7', slaEn: 'Armed / Unarmed 24/7 Escort' },
        drone: { idx: 0, slaDe: 'Live-Alarmaufschaltung & Matrice 4T', slaEn: 'Live Alarm Feed & Matrice 4T' }
      };
      const chosen = mapObjective[wizardState.step2];
      const srv = servicesData[chosen.idx];

      const urgencyTag = wizardState.step3 === 'immediate'
        ? (currentLang === 'de' ? 'PRIORITÄT: SOFORTEINSATZ 24/7' : 'PRIORITY: IMMEDIATE 24/7 OPS')
        : wizardState.step3 === 'planned'
          ? (currentLang === 'de' ? 'PROJEKTPLANUNG & KONZEPT' : 'PROJECT PLANNING & CONCEPT')
          : (currentLang === 'de' ? 'STRATEGISCHE ERSTBERATUNG' : 'STRATEGIC ADVISORY BRIEFING');

      const summaryNote = currentLang === 'de'
        ? `Briefing: Profil [${wizardState.step1.toUpperCase()}] • Ziel [${srv.title.de}] • Status [${urgencyTag}]`
        : `Briefing: Profile [${wizardState.step1.toUpperCase()}] • Objective [${srv.title.en}] • Status [${urgencyTag}]`;

      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-mono uppercase tracking-wider text-champagne-400">NSA TACTICAL BRIEFING</span>
          <span class="px-2.5 py-0.5 rounded bg-crimson-600/25 border border-crimson-500/40 text-[10px] font-mono text-crimson-400">${urgencyTag}</span>
        </div>

        <div>
          <h3 class="font-display font-extrabold text-xl text-white">${srv.title[currentLang]}</h3>
          <p class="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">${srv.short[currentLang]}</p>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="p-3 rounded-xl bg-obsidian-950/90 border border-white/10">
            <span class="text-[10px] font-mono text-slate-400 block">${currentLang === 'de' ? 'EINSATZSTANDARD' : 'DEPLOYMENT SPEC'}</span>
            <span class="text-xs font-semibold text-white mt-0.5 block">${currentLang === 'de' ? chosen.slaDe : chosen.slaEn}</span>
          </div>
          <div class="p-3 rounded-xl bg-obsidian-950/90 border border-white/10">
            <span class="text-[10px] font-mono text-slate-400 block">${currentLang === 'de' ? 'LEITSTELLE' : 'COMMAND HUB'}</span>
            <span class="text-xs font-semibold text-crimson-400 mt-0.5 block">Wien & Leobersdorf 24/7</span>
          </div>
        </div>

        <button onclick="transferBriefingToForm('${srv.title[currentLang].replace(/'/g, "\\'")}', '${summaryNote.replace(/'/g, "\\'")}')" class="w-full py-3.5 px-5 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-crimson-600/25 transition">
          ${currentLang === 'de' ? 'Briefing in Anfrage übernehmen' : 'Transfer Briefing to Inquiry'} <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14 M13 6l6 6-6 6" /></svg>
        </button>
      `;
    }

    function transferBriefingToForm(serviceTitle, summaryText) {
      selectServiceAndScroll(serviceTitle);
      const msgBox = document.getElementById('f-message');
      msgBox.value = summaryText + '\n\n';
      if (wizardState.step3 === 'immediate') {
        document.getElementById('f-urgency').value = 'urgent';
      }
    }

    // DJI Matrice 4T Camera Modes & Waypoints
    function setDroneMode(mode) {
      const img = document.getElementById('drone-feed-img');
      const rgbBtn = document.getElementById('btn-cam-rgb');
      const irBtn = document.getElementById('btn-cam-ir');
      const nvgBtn = document.getElementById('btn-cam-nvg');
      const label = document.getElementById('drone-sensor-label');

      img.classList.remove('mode-thermal', 'mode-nvg');
      [rgbBtn, irBtn, nvgBtn].forEach(b => b.className = 'px-2.5 py-1 rounded text-[10px] font-bold text-slate-400 hover:text-white transition');

      if (mode === 'ir') {
        img.classList.add('mode-thermal');
        irBtn.className = 'px-2.5 py-1 rounded text-[10px] font-bold bg-crimson-600 text-white transition';
        label.textContent = 'SENSOR: RADIOMETRIC THERMAL IR 640×512';
      } else if (mode === 'nvg') {
        img.classList.add('mode-nvg');
        nvgBtn.className = 'px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-600 text-white transition';
        label.textContent = 'SENSOR: STARLIGHT NIGHT VISION NVG';
      } else {
        rgbBtn.className = 'px-2.5 py-1 rounded text-[10px] font-bold bg-crimson-600 text-white transition';
        label.textContent = 'SENSOR: OPTICAL WIDE 4K';
      }
    }

    function setWaypoint(wpKey) {
      const data = waypointsData[wpKey];
      if (!data) return;
      document.getElementById('drone-telemetry-top').textContent = data.telemetry;
      document.getElementById('drone-coords').textContent = data.coords;
      const box = document.getElementById('hud-target-box');
      const txt = document.getElementById('hud-target-text');
      if (box) box.setAttribute('transform', data.targetPos);
      if (txt) txt.textContent = data.targetText;

      document.querySelectorAll('.wp-btn').forEach(btn => {
        if (btn.dataset.wp === wpKey) {
          btn.className = 'wp-btn p-2.5 rounded-xl bg-crimson-600 text-white text-xs font-mono font-bold transition';
        } else {
          btn.className = 'wp-btn p-2.5 rounded-xl bg-obsidian-900 hover:bg-obsidian-800 border border-white/10 text-slate-300 text-xs font-mono font-bold transition';
        }
      });
    }

    // Switch Language (DE <-> EN)
    function setLanguage(lang) {
      currentLang = lang;
      document.getElementById('lang-de').setAttribute('aria-pressed', String(lang === 'de'));
      document.getElementById('lang-en').setAttribute('aria-pressed', String(lang === 'en'));
      document.documentElement.lang = lang;

      const deBtn = document.getElementById('lang-de');
      const enBtn = document.getElementById('lang-en');
      if (lang === 'de') {
        deBtn.className = 'px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all bg-crimson-600 text-white shadow-sm flex items-center gap-1';
        enBtn.className = 'px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all text-slate-400 hover:text-white flex items-center gap-1';
        document.querySelectorAll('.lang-btn-mobile-de').forEach(b => b.className = 'lang-btn-mobile-de px-2 py-1 text-xs font-bold rounded bg-crimson-600 text-white');
        document.querySelectorAll('.lang-btn-mobile-en').forEach(b => b.className = 'lang-btn-mobile-en px-2 py-1 text-xs font-bold rounded text-slate-400');
        document.getElementById('service-search').placeholder = 'Service suchen (z.B. Detektei, ÖNORM)...';
      } else {
        enBtn.className = 'px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all bg-crimson-600 text-white shadow-sm flex items-center gap-1';
        deBtn.className = 'px-2.5 py-1.5 text-xs font-bold rounded-lg transition-all text-slate-400 hover:text-white flex items-center gap-1';
        document.querySelectorAll('.lang-btn-mobile-en').forEach(b => b.className = 'lang-btn-mobile-en px-2 py-1 text-xs font-bold rounded bg-crimson-600 text-white');
        document.querySelectorAll('.lang-btn-mobile-de').forEach(b => b.className = 'lang-btn-mobile-de px-2 py-1 text-xs font-bold rounded text-slate-400');
        document.getElementById('service-search').placeholder = 'Search services (e.g. Detective, ÖNORM)...';
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) {
          el.textContent = i18n[lang][key];
        }
      });

      renderServices();
      renderBriefing();
      refreshHistoryProgress();
    }

    // Service Detail Modal
    function openServiceModal(id) {
      const srv = servicesData.find(s => s.id === id);
      if (!srv) return;

      document.getElementById('modal-img').src = srv.image;
      document.getElementById('modal-category').textContent = srv.catLabel[currentLang];
      document.getElementById('modal-title').textContent = srv.title[currentLang];
      document.getElementById('modal-desc').textContent = srv.full[currentLang];

      const bulletsEl = document.getElementById('modal-bullets');
      bulletsEl.innerHTML = '';
      srv.bullets[currentLang].forEach(b => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2.5';
        li.innerHTML = `
          <svg class="w-4 h-4 text-crimson-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
          <span>${b}</span>
        `;
        bulletsEl.appendChild(li);
      });

      document.getElementById('modal-request-btn').onclick = () => {
        closeServiceModal();
        selectServiceAndScroll(srv.title[currentLang]);
      };

      const modal = document.getElementById('service-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeServiceModal() {
      const modal = document.getElementById('service-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function selectServiceAndScroll(serviceTitle) {
      const select = document.getElementById('f-service');
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value === serviceTitle) {
          select.selectedIndex = i;
          break;
        }
      }
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }

    // Legal Info Modal
    function openLegalModal(type) {
      const titleEl = document.getElementById('legal-title');
      const bodyEl = document.getElementById('legal-body');

      if (type === 'impressum') {
        titleEl.textContent = currentLang === 'de' ? 'Impressum' : 'Legal Notice (Impressum)';
        bodyEl.innerHTML = `
          <p><strong>NSA Bewachungs-Detektei GmbH</strong><br>National Security Austria</p>
          <p><strong>Zentrale Wien:</strong> Kärntner Straße 17/12, A-1010 Wien<br>
          <strong>Standort NÖ:</strong> Aredstraße 7/Top 310, A-2544 Leobersdorf</p>
          <p><strong>Telefon:</strong> +43 (0) 810 977 688 | +43 (0) 1 532 1684<br>
          <strong>E-Mail:</strong> office@nsa-security.at</p>
          <p><strong>Firmenbuchnummer:</strong> FN 244891z | Firmenbuchgericht: Landesgericht Wiener Neustadt<br>
          <strong>Unternehmensgegenstand:</strong> Bewachungsgewerbe und Berufsdetektive gemäß GewO<br>
          <strong>Mitgliedschaft:</strong> Wirtschaftskammer Österreich (WKO), Leitbetriebe Austria</p>
        `;
      } else if (type === 'datenschutz') {
        titleEl.textContent = currentLang === 'de' ? 'Datenschutzerklärung (DSGVO)' : 'Privacy Policy (GDPR)';
        bodyEl.innerHTML = `
          <p>${currentLang === 'de'
            ? 'Der Schutz Ihrer persönlichen Daten und die gesetzliche Verschwiegenheitspflicht haben für die NSA Bewachungs-Detektei GmbH höchste Priorität. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG).'
            : 'Protecting your personal data and upholding statutory confidentiality are top priorities at NSA Bewachungs-Detektei GmbH. We process your data strictly in compliance with GDPR and Austrian telecommunications law.'}</p>
          <p>${currentLang === 'de'
            ? 'Ihre Angaben werden zwecks vertraulicher Bearbeitung Ihrer Anfrage gespeichert und niemals ohne Ihre ausdrückliche Zustimmung an Dritte weitergegeben.'
            : 'Your details are stored confidentially solely to process your inquiry and are never shared with third parties without your explicit consent.'}</p>
        `;
      } else {
        titleEl.textContent = currentLang === 'de' ? 'Allgemeine Geschäftsbedingungen (AGB)' : 'General Terms & Conditions (AGB)';
        bodyEl.innerHTML = `
          <p>${currentLang === 'de'
            ? 'Sämtliche Bewachungs-, Sicherheits-, Beratungs- und Ermittlungsaufträge der NSA Bewachungs-Detektei GmbH erfolgen auf Basis der österreichischen Gewerbeordnung (GewO) sowie der Richtlinien des Fachverbandes der gewerblichen Dienstleister.'
            : 'All guarding, security, consulting, and investigative assignments carried out by NSA Bewachungs-Detektei GmbH are governed by the Austrian Trade Regulation Act (GewO) and the guidelines of the Austrian Federal Economic Chamber.'}</p>
        `;
      }

      const modal = document.getElementById('legal-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeLegalModal() {
      const modal = document.getElementById('legal-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.setAttribute('aria-expanded','true');
        mobileMenuBtn.setAttribute('aria-label', currentLang === 'en' ? 'Close menu' : 'Menü schließen');
        iconOpen.classList.add('hidden');
        iconClose.classList.remove('hidden');
      } else {
        closeMobileMenu();
      }
    });

    function closeMobileMenu() {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded','false');
      mobileMenuBtn.setAttribute('aria-label', currentLang === 'en' ? 'Open menu' : 'Menü öffnen');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
    }

    // Form Submit
    function handleFormSubmit(e) {
      e.preventDefault();
      const value = id => document.getElementById(id).value.trim();
      const subject = (currentLang === 'de' ? 'Sicherheitsanfrage: ' : 'Security enquiry: ') + value('f-service');
      const body = [
        (currentLang === 'de' ? 'Name: ' : 'Name: ') + value('f-name'),
        (currentLang === 'de' ? 'Unternehmen: ' : 'Company: ') + value('f-company'),
        'E-Mail: ' + value('f-email'),
        (currentLang === 'de' ? 'Telefon: ' : 'Phone: ') + value('f-phone'),
        (currentLang === 'de' ? 'Thema: ' : 'Service: ') + value('f-service'),
        (currentLang === 'de' ? 'Dringlichkeit: ' : 'Urgency: ') + value('f-urgency'),
        '', value('f-message')
      ].join('\n');
      window.location.href = 'mailto:office@nsa-security.at?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }

    function resetForm() {
      document.getElementById('consultation-form').reset();
      document.getElementById('form-success').classList.add('hidden');
      document.getElementById('consultation-form').classList.remove('hidden');
    }

    // Observers for Scroll Reveal, Counters & Quality Bars
    function initObservers() {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

      // A scroll-linked timeline with accessible static fallbacks.
      const history = document.querySelector('.history-section');
      if (history && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const heading = history.querySelector('.history-heading');
        const timeline = history.querySelector('.history-list');
        const milestones = Array.from(timeline.querySelectorAll('li'));
        const readout = history.querySelector('.history-current-year');
        const index = history.querySelector('.history-current-index');
        const years = ['2004', '2010', '2016', '2017'];
        history.classList.add('history-motion');
        const historyObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('history-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
        [heading, ...milestones].forEach(item => historyObserver.observe(item));
        let queued = false;
        const update = () => {
          queued = false;
          const rect = timeline.getBoundingClientRect();
          const anchor = window.innerHeight * .62;
          const progress = Math.max(0, Math.min(1, (anchor - rect.top) / Math.max(1, rect.height)));
          timeline.style.setProperty('--history-progress', progress.toFixed(4));
          let active = 0;
          milestones.forEach((item, i) => { if (item.getBoundingClientRect().top < anchor) active = i; });
          milestones.forEach((item, i) => item.classList.toggle('history-current', i === active));
          const text = years[active];
          if (readout.textContent !== text) { readout.textContent = text; readout.classList.remove('year-pop'); void readout.offsetWidth; readout.classList.add('year-pop'); }
          index.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(milestones.length).padStart(2, '0');
        };
        refreshHistoryProgress = update;
        const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        update();
      }

      const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 45));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
              } else {
                el.textContent = current;
              }
            }, 26);
            obs.unobserve(el);
          }
        });
      }, { threshold: 0.4 });
      document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

      const skillsEl = document.getElementById('skills-container');
      if (skillsEl) {
        const skillsObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                bar.style.width = bar.dataset.width;
              });
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.3 });
        skillsObserver.observe(skillsEl);
      }
    }

    // Interactive Mouse-Reactive Radar & Tactical Particle Network Canvas
    function initTacticalCanvas() {
      const canvas = document.getElementById('tacticalCanvas');
      if (!canvas) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = canvas.getContext('2d');
      let width, height, angle = 0;
      const mouse = { x: -9999, y: -9999 };
      const nodes = [];

      function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
        nodes.length = 0;
        const count = width <= 680 ? 7 : Math.min(34, Math.floor(width / 42));
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 1.8 + 1
          });
        }
      }

      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      resize();

      function draw() {
        ctx.clearRect(0, 0, width, height);

        // Radar Sweep on Right Side
        const mobile = width <= 680;
        const cx = width * (mobile ? 0.86 : 0.74);
        const cy = height * (mobile ? 0.37 : 0.45);
        const maxR = Math.min(width, height) * (mobile ? 0.58 : 0.46);

        for (let i = 1; i <= 4; i++) {
          ctx.beginPath();
          ctx.arc(cx, cy, (maxR / 4) * i, 0, Math.PI * 2);
          ctx.strokeStyle = i === 4 ? 'rgba(212, 175, 55, 0.14)' : 'rgba(220, 38, 38, 0.14)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        const grad = ctx.createLinearGradient(0, 0, maxR, 0);
        grad.addColorStop(0, 'rgba(220, 38, 38, 0.24)');
        grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, maxR, -0.24, 0.24);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();

        // Tactical Network Nodes reacting subtly to mouse
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          const dxm = n.x - mouse.x;
          const dym = n.y - mouse.y;
          const distM = Math.hypot(dxm, dym);
          if (distM < 160) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - distM / 160) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const n2 = nodes[j];
            const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
            if (dist < 130) {
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 130) * 0.08})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.55)';
          ctx.fill();
        }

        angle += mobile ? 0.005 : 0.008;
        requestAnimationFrame(draw);
      }
      draw();
    }

    function initQuickTools() {
      const topButton = document.getElementById('back-to-top');
      const toggle = document.getElementById('quick-contact-toggle');
      const panel = document.getElementById('quick-contact-panel');
      const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
      toggle.addEventListener('click', () => { const opening = panel.hidden; panel.hidden = !opening; toggle.setAttribute('aria-expanded', String(opening)); });
      document.getElementById('quick-contact-close').addEventListener('click', close);
      document.getElementById('quick-contact-form').addEventListener('click', close);
      document.addEventListener('click', event => { if (!event.target.closest('.quick-tools')) close(); });
      document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
      const updateTop = () => { topButton.hidden = window.scrollY < 450; };
      topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
      window.addEventListener('scroll', updateTop, { passive: true });
      updateTop();
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeServiceModal();
        closeLegalModal();
      }
    });

    window.addEventListener('DOMContentLoaded', () => {
      renderServices();
      renderBriefing();
      [1, 2, 3].forEach(n => document.querySelectorAll(`.step${n}-btn`).forEach(button => button.setAttribute('aria-pressed', String(button.dataset.val === wizardState[`step${n}`]))));
      initObservers();
      initTacticalCanvas();
      initQuickTools();
    });
  
