/** A list line of a document: plain, or with a bold opening, and with sub-lines under it. */
export type DocItem = string | { lead?: string; text: string; lines?: string[]; tail?: string };

export type DocBlock = { type: 'p'; text: string; email?: string } | { type: 'list'; items: DocItem[] };

export interface DocSection {
	title: string;
	blocks: DocBlock[];
}

/** The privacy notice, as rewritten for the new site. The Finnish one is translated from the English. */
export const privacy = {
	en: {
		browserTitle: 'Privacy – Arctic AI Association',
		description:
			'How Arctic AI Association ry handles personal data: membership, events, volunteering, forms, payments and website analytics.',
		title: 'Privacy',
		/* The date of the latest update, shown under the heading. */
		eyebrow: 'Drawn up on 2 November 2026, updated on 8 December 2026',
		intro:
			'Privacy and register notice of Arctic AI Association ry, drawn up under the EU General Data Protection Regulation (GDPR) and the Finnish Associations Act (503/1989).',
		contentsLabel: 'Contents',
		sections: [
			{
				title: '1. Controller',
				blocks: [
					{ type: 'p', text: 'Arctic AI Association ry. Business ID 3663885-8. Domicile Oulu.' },
					{
						type: 'p',
						text: 'The contact person for data protection is Elina Heikkinen, chair of the board:',
						email: 'info@arcai.fi',
					},
				],
			},
			{
				title: '2. Name of the register',
				blocks: [
					{ type: 'p', text: 'The member, event, stakeholder and volunteer register of Arctic AI Association ry.' },
				],
			},
			{
				title: '3. Why we process personal data, and on what legal basis',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Legal obligation',
								text: '(GDPR Article 6(1)(c)): the Finnish Associations Act, section 11, requires us to keep a list of our members. The Accounting Act requires us to keep the vouchers relating to membership fees.',
							},
							{
								lead: 'Membership relationship and legitimate interest',
								text: '(GDPR Article 6(1)(b) and (f)): handling membership applications, invoicing membership fees, communicating with members, and organising training, workshops and events.',
							},
							{
								lead: 'Consent',
								text: '(GDPR Article 6(1)(a)): sending newsletters to people other than members, measuring the use of this website with Google Analytics, and any publication of photographs or lists of participants in connection with events.',
							},
							{
								lead: 'Volunteering',
								text: "(consent, GDPR Article 6(1)(a)): if you sign up as a volunteer, we use your data to tell you about volunteer tasks and event shifts, to agree on tasks, to keep the volunteer pool up to date and, if you ask, to write you a volunteer certificate. You can withdraw your consent at any time. The minimum age for volunteering is 15. If you are 15–17, we ask for a guardian's approval before your first task.",
							},
							{
								lead: 'Arctic AI Week 2028 interest form',
								text: '(legitimate interest, GDPR Article 6(1)(f)): we use your answers to get back to you and to plan the week, and we never hand your contact details to a partner.',
							},
							{
								lead: 'Partners, Alliance associates and other stakeholders',
								text: '(legitimate interest, GDPR Article 6(1)(f)): agreeing on and running our cooperation with organisations, and keeping in touch with their contact persons.',
							},
						],
					},
				],
			},
			{
				title: '4. What data we hold',
				blocks: [
					{
						type: 'list',
						items: [
							{ lead: 'Individual members:', text: 'full name and domicile, which the Associations Act requires.' },
							{
								lead: 'Company and other organisation members:',
								text: "the organisation's official name, domicile and business ID, which the Associations Act requires, and the name and title of the contact person.",
							},
							{ lead: 'Contact details:', text: 'email address, telephone number and invoicing or postal address.' },
							{
								lead: 'Membership and activities:',
								text: 'member class, the start and end dates of membership, records of fee payments, and attendance at our events.',
							},
							{ lead: 'Event tickets:', text: 'what you give when you get a ticket.' },
							{
								lead: 'Volunteers:',
								text: '',
								lines: [
									'name and email address',
									'how you would like to take part: start now, join the volunteer pool, or both',
									'the kind of task you prefer and your areas of interest',
									'language skills',
									'a free description of your skills',
									'where you heard about us',
									'if you are under 18, your age and whether a guardian has approved',
									'newsletter subscription',
									'notes on your volunteering, such as agreed tasks and shifts and the dates of contacts',
								],
							},
							{
								lead: 'Arctic AI Week 2028 interest form:',
								text: 'name and email address, how you would like to take part and how ready you would be to commit, and if you give them, your organisation and your role in it, city and country, phone number and your own description.',
							},
							{
								lead: 'Contact persons of partners, Alliance associates and other stakeholders:',
								text: 'name, title, organisation, email address and telephone number, and our correspondence.',
							},
						],
					},
				],
			},
			{
				title: '5. Where the data comes from',
				blocks: [
					{
						type: 'p',
						text: 'From you, or from the representative of your organisation: through the membership form or the Arctic AI Week 2028 interest form, by email, or when you get a ticket or register for an event or a workshop.',
					},
					{
						type: 'p',
						text: "Volunteers' data comes from the volunteers themselves: through the volunteer form, by email or at events. For volunteers under 18, the guardian's approval comes from the guardian.",
					},
				],
			},
			{
				title: '6. The services we use, and transfers outside the EU or the EEA',
				blocks: [
					{ type: 'p', text: 'We do not sell your data or disclose it to outside parties for commercial purposes.' },
					{
						type: 'p',
						text: 'We use cloud services in our administration, such as Google Workspace, and tools for financial administration. Our membership form, our volunteer form and the Arctic AI Week 2028 interest form are Google Forms. These service providers may also process data outside the EU or the EEA, for example in the United States. Such transfers rely on the standard contractual clauses approved by the European Commission or on the EU–US Data Privacy Framework.',
					},
					{
						type: 'p',
						text: 'The Arctic AI Pulse survey is also a Google Form. It is anonymous: it asks for no name or contact details, collects no email addresses and needs no sign-in. We ask you not to write names or other identifying details in your answers, and we remove any that appear. Only the board and the people whose role in the association needs them can see the answers. We use them to see what people need and where AI gets difficult. Twice a year we publish combined results and pass the message on to our Arctic AI Alliance and to decision-makers, always in a form where no one can be identified and never for a group of fewer than ten answers. Google, which runs the form, may process technical data such as IP addresses. We do not receive it.',
					},
					{
						type: 'p',
						text: 'Volunteer form and Arctic AI Week 2028 interest form responses are stored in Google Workspace (Google Forms and Google Sheets).',
					},
					{
						type: 'p',
						text: 'Event tickets are sold and membership fees are paid through Holvi, which handles the payment.',
					},
					{
						type: 'p',
						text: 'Joining our WhatsApp community and our Discord server is voluntary, and you join on your own initiative through a link we share. In the WhatsApp community your phone number is visible to the other members. In these services your data is processed by the service providers (WhatsApp / Meta and Discord) under their own terms. We do not transfer data from these services into the volunteer register.',
					},
				],
			},
			{
				title: '7. Cookies, analytics and server logs on this website',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Google Analytics, only with your consent.',
								text: 'Google Analytics runs only if you accept it in the cookie banner. Then it sets cookies and measures how the site is used. If you have not accepted, it sets no cookies and nothing is measured. You can change your choice at any time from "Cookie settings" at the bottom of every page.',
							},
							{
								lead: 'No marketing cookies.',
								text: 'Apart from Google Analytics, the site uses no tracking or marketing cookies.',
							},
							{
								lead: 'Server logs.',
								text: 'The site is published on GitHub Pages. The provider may collect technical server logs, such as the IP address, browser type and time of the visit, for the operation and security of the service. These logs are not combined with our member register. The provider decides how long the logs are kept.',
							},
						],
					},
				],
			},
			{
				title: '8. How long we keep the data',
				blocks: [
					{
						type: 'list',
						items: [
							'Member data is kept for as long as the membership lasts. After it ends, the data is removed from the member register within one year at the latest.',
							"If the board does not accept a membership application, the applicant's data is deleted immediately after the decision.",
							'Invoicing data relating to membership fees is kept for six years from the end of the calendar year in which the financial year ended, as the Accounting Act requires.',
							"Volunteers' data: we check every year whether you still want to be in the volunteer pool. The data is deleted when you ask for it or withdraw your consent, and at the latest 24 months after the last contact. If you ask, the data needed for a volunteer certificate (name, tasks and period) may be kept longer.",
							'Arctic AI Week 2028 interest form answers are deleted when you ask, and at the latest when we no longer need them to plan and hold the week.',
							'The data of contact persons of partners, Alliance associates and other stakeholders is kept while the cooperation lasts, and deleted when we no longer need it to keep in touch.',
							'Arctic AI Pulse answers are kept for as long as we need them to follow how views change over the years. After each half-year report we remove names and other identifying details from the open answers. We publish only combined results, in which no one can be recognised.',
						],
					},
				],
			},
			{
				title: '9. How the data is protected',
				blocks: [
					{
						type: 'p',
						text: 'The register is handled confidentially. The electronic systems are protected by personal user accounts, strong passwords and two-factor authentication. Access is limited to the board members and officers whose duties require it, such as handling membership applications and invoicing. Only the board and a designated volunteer coordinator have access to the volunteer register.',
					},
				],
			},
			{
				title: '10. Artificial intelligence and automated decisions',
				blocks: [
					{
						type: 'p',
						text: 'We use AI tools in our administrative routines and communications. Personal data from the member register is never entered as training data for public AI models. Personal data is not used for automated decision-making or profiling that would have legal effects on you. Membership applications are always considered and accepted by the board.',
					},
				],
			},
			{
				title: '11. Your rights',
				blocks: [
					{ type: 'p', text: 'Under the GDPR you have the right to:' },
					{
						type: 'list',
						items: [
							'See the personal data we hold about you.',
							'Ask us to correct or erase data that is inaccurate, incomplete or outdated.',
							'Restrict or object to the processing of your data.',
							'Withdraw a consent at any time, for example a newsletter subscription, your place in the volunteer pool or Google Analytics.',
							'Lodge a complaint with the supervisory authority, the Office of the Data Protection Ombudsman (tietosuoja.fi), if you consider that the processing of your personal data infringes data protection law.',
						],
					},
					{
						type: 'p',
						text: 'Send requests about your personal data in writing to the contact person named in section 1.',
					},
				],
			},
		] as DocSection[],
	},
	fi: {
		browserTitle: 'Tietosuoja – Arctic AI Association',
		description:
			'Miten Arctic AI Association ry käsittelee henkilötietoja: jäsenyys, tapahtumat, vapaaehtoistoiminta, lomakkeet, maksut ja verkkosivuston analytiikka.',
		title: 'Tietosuoja',
		/* The date of the latest update, shown under the heading. */
		eyebrow: 'Laadittu 2.11.2026, päivitetty 8.12.2026',
		intro:
			'Arctic AI Association ry:n tietosuoja- ja rekisteriseloste, laadittu EU:n yleisen tietosuoja-asetuksen (GDPR) ja yhdistyslain (503/1989) mukaisesti.',
		contentsLabel: 'Sisällys',
		sections: [
			{
				title: '1. Rekisterinpitäjä',
				blocks: [
					{ type: 'p', text: 'Arctic AI Association ry. Y-tunnus 3663885-8. Kotipaikka Oulu.' },
					{
						type: 'p',
						text: 'Tietosuoja-asioiden yhteyshenkilö on hallituksen puheenjohtaja Elina Heikkinen:',
						email: 'info@arcai.fi',
					},
				],
			},
			{
				title: '2. Rekisterin nimi',
				blocks: [{ type: 'p', text: 'Arctic AI Association ry:n jäsen-, tapahtuma-, sidosryhmä- ja vapaaehtoisrekisteri.' }],
			},
			{
				title: '3. Henkilötietojen käsittelyn tarkoitus ja oikeusperuste',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Lakisääteinen velvoite',
								text: '(GDPR 6 art. 1 c): yhdistyslain 11 § velvoittaa meitä pitämään luetteloa jäsenistämme. Kirjanpitolaki velvoittaa meitä säilyttämään jäsenmaksuihin liittyvät tositteet.',
							},
							{
								lead: 'Jäsensuhde ja oikeutettu etu',
								text: '(GDPR 6 art. 1 b ja f): jäsenhakemusten käsittely, jäsenmaksujen laskutus, jäsenviestintä sekä koulutusten, työpajojen ja tapahtumien järjestäminen.',
							},
							{
								lead: 'Suostumus',
								text: '(GDPR 6 art. 1 a): uutiskirjeiden lähettäminen muille kuin jäsenille, tämän verkkosivuston käytön mittaaminen Google Analyticsilla sekä mahdollinen valokuvien tai osallistujaluetteloiden julkaiseminen tapahtumien yhteydessä.',
							},
							{
								lead: 'Vapaaehtoistoiminta',
								text: '(suostumus, GDPR 6 art. 1 a): jos ilmoittaudut vapaaehtoiseksi, käytämme tietojasi kertoaksemme vapaaehtoistehtävistä ja tapahtumavuoroista, sopiaksemme tehtävistä, pitääksemme vapaaehtoispoolin ajan tasalla ja kirjoittaaksemme sinulle pyynnöstä vapaaehtoistodistuksen. Voit peruuttaa suostumuksesi milloin tahansa. Vapaaehtoistoiminnan ikäraja on 15 vuotta. Jos olet 15–17-vuotias, pyydämme huoltajan suostumuksen ennen ensimmäistä tehtävääsi.',
							},
							{
								lead: 'Arctic AI Week 2028 -kiinnostuslomake',
								text: '(oikeutettu etu, GDPR 6 art. 1 f): käytämme vastauksiasi yhteydenottoon ja viikon suunnitteluun, emmekä koskaan luovuta yhteystietojasi kumppaneille.',
							},
							{
								lead: 'Kumppanit, allianssijäsenet ja muut sidosryhmät',
								text: '(oikeutettu etu, GDPR 6 art. 1 f): yhteistyöstä sopiminen ja sen toteuttaminen organisaatioiden kanssa sekä yhteydenpito niiden yhteyshenkilöihin.',
							},
						],
					},
				],
			},
			{
				title: '4. Mitä tietoja säilytämme',
				blocks: [
					{
						type: 'list',
						items: [
							{ lead: 'Henkilöjäsenet:', text: 'täydellinen nimi ja kotipaikka, joita yhdistyslaki edellyttää.' },
							{
								lead: 'Yritys- ja muut organisaatiojäsenet:',
								text: 'organisaation virallinen nimi, kotipaikka ja Y-tunnus, joita yhdistyslaki edellyttää, sekä yhteyshenkilön nimi ja titteli.',
							},
							{ lead: 'Yhteystiedot:', text: 'sähköpostiosoite, puhelinnumero sekä laskutus- tai postiosoite.' },
							{
								lead: 'Jäsenyys ja toiminta:',
								text: 'jäsenluokka, jäsenyyden alkamis- ja päättymispäivä, maksutiedot sekä osallistuminen tapahtumiimme.',
							},
							{ lead: 'Tapahtumaliput:', text: 'tiedot, jotka annat lipun hankkimisen yhteydessä.' },
							{
								lead: 'Vapaaehtoiset:',
								text: '',
								lines: [
									'nimi ja sähköpostiosoite',
									'miten haluat osallistua: aloittaa nyt, liittyä vapaaehtoispooliin tai molemmat',
									'millaisista tehtävistä olet kiinnostunut ja kiinnostuksen kohteesi',
									'kielitaito',
									'vapaa kuvaus osaamisestasi',
									'mistä kuulit meistä',
									'jos olet alle 18-vuotias, ikäsi ja tieto huoltajan suostumuksesta',
									'uutiskirjeen tilaus',
									'muistiinpanot vapaaehtoistoiminnastasi, kuten sovitut tehtävät ja vuorot sekä yhteydenottojen päivämäärät',
								],
							},
							{
								lead: 'Arctic AI Week 2028 -kiinnostuslomake:',
								text: 'nimi ja sähköpostiosoite, miten haluaisit osallistua ja kuinka valmis olisit sitoutumaan sekä, jos annat ne, organisaatiosi ja roolisi siinä, kaupunki ja maa, puhelinnumero ja oma kuvauksesi.',
							},
							{
								lead: 'Kumppanien, allianssijäsenten ja muiden sidosryhmien yhteyshenkilöt:',
								text: 'nimi, titteli, organisaatio, sähköpostiosoite ja puhelinnumero sekä keskinäinen kirjeenvaihtomme.',
							},
						],
					},
				],
			},
			{
				title: '5. Mistä tiedot saadaan',
				blocks: [
					{
						type: 'p',
						text: 'Sinulta itseltäsi tai organisaatiosi edustajalta: jäsenhakemuslomakkeen tai Arctic AI Week 2028 -kiinnostuslomakkeen kautta, sähköpostitse tai kun hankit lipun tai ilmoittaudut tapahtumaan tai työpajaan.',
					},
					{
						type: 'p',
						text: 'Vapaaehtoisten tiedot saadaan vapaaehtoisilta itseltään: vapaaehtoislomakkeen kautta, sähköpostitse tai tapahtumissa. Alle 18-vuotiaiden vapaaehtoisten osalta huoltajan suostumus saadaan huoltajalta.',
					},
				],
			},
			{
				title: '6. Käyttämämme palvelut ja tietojen siirto EU:n tai ETA:n ulkopuolelle',
				blocks: [
					{ type: 'p', text: 'Emme myy tietojasi emmekä luovuta niitä ulkopuolisille kaupallisiin tarkoituksiin.' },
					{
						type: 'p',
						text: 'Käytämme hallinnossamme pilvipalveluita, kuten Google Workspacea, sekä taloushallinnon työkaluja. Jäsenhakemuslomakkeemme, vapaaehtoislomakkeemme ja Arctic AI Week 2028 -kiinnostuslomakkeemme ovat Google Forms -lomakkeita. Nämä palveluntarjoajat voivat käsitellä tietoja myös EU:n tai ETA:n ulkopuolella, esimerkiksi Yhdysvalloissa. Tällaiset siirrot perustuvat Euroopan komission hyväksymiin vakiolausekkeisiin tai EU:n ja Yhdysvaltojen väliseen tietosuojakehykseen (Data Privacy Framework).',
					},
					{
						type: 'p',
						text: 'Myös Arctic AI Pulse -kysely on Google Forms -lomake. Se on nimetön: se ei kysy nimeä eikä yhteystietoja, ei kerää sähköpostiosoitteita eikä vaadi kirjautumista. Pyydämme, ettet kirjoita vastauksiisi nimiä tai muita tunnistettavia tietoja, ja poistamme ne, jos niitä tulee. Vastaukset näkevät vain hallitus ja ne, joiden tehtävä yhdistyksessä sitä edellyttää. Käytämme vastauksia nähdäksemme, mitä ihmiset tarvitsevat ja missä tekoäly tuntuu vaikealta. Julkaisemme yhdistetyt tulokset kahdesti vuodessa ja viemme viestin eteenpäin Arctic AI Alliancellemme ja päättäjille, aina muodossa, josta ketään ei voi tunnistaa, emmekä koskaan ryhmästä, jossa on alle kymmenen vastausta. Lomaketta ylläpitävä Google voi käsitellä teknisiä tietoja, kuten IP-osoitteita. Me emme saa niitä.',
					},
					{
						type: 'p',
						text: 'Vapaaehtoislomakkeen ja Arctic AI Week 2028 -kiinnostuslomakkeen vastaukset tallennetaan Google Workspaceen (Google Forms ja Google Sheets).',
					},
					{
						type: 'p',
						text: 'Tapahtumaliput myydään ja jäsenmaksut maksetaan Holvin kautta, joka käsittelee maksutapahtumat.',
					},
					{
						type: 'p',
						text: 'Liittyminen WhatsApp-yhteisöömme ja Discord-palvelimellemme on vapaaehtoista, ja liityt niihin oma-aloitteisesti jakamamme linkin kautta. WhatsApp-yhteisössä puhelinnumerosi näkyy muille jäsenille. Näissä palveluissa tietojasi käsittelevät palveluntarjoajat (WhatsApp / Meta ja Discord) omien ehtojensa mukaisesti. Emme siirrä tietoja näistä palveluista vapaaehtoisrekisteriin.',
					},
				],
			},
			{
				title: '7. Evästeet, analytiikka ja palvelinlokit tällä verkkosivustolla',
				blocks: [
					{
						type: 'list',
						items: [
							{
								lead: 'Google Analytics, vain suostumuksellasi.',
								text: 'Google Analytics on käytössä vain, jos hyväksyt sen evästebannerissa. Tällöin se asettaa evästeitä ja mittaa sivuston käyttöä. Jos et ole hyväksynyt sitä, evästeitä ei aseteta eikä mitään mitata. Voit muuttaa valintaasi milloin tahansa jokaisen sivun alalaidassa olevasta "Evästeasetukset"-linkistä.',
							},
							{
								lead: 'Ei markkinointievästeitä.',
								text: 'Google Analyticsin lisäksi sivusto ei käytä seuranta- tai markkinointievästeitä.',
							},
							{
								lead: 'Palvelinlokit.',
								text: 'Sivusto on julkaistu GitHub Pages -palvelussa. Palveluntarjoaja voi kerätä teknisiä palvelinlokeja, kuten IP-osoitteen, selaintyypin ja vierailun ajankohdan, palvelun toiminnan ja tietoturvan varmistamiseksi. Näitä lokeja ei yhdistetä jäsenrekisteriimme. Palveluntarjoaja päättää lokien säilytysajasta.',
							},
						],
					},
				],
			},
			{
				title: '8. Kuinka kauan säilytämme tietoja',
				blocks: [
					{
						type: 'list',
						items: [
							'Jäsentietoja säilytetään niin kauan kuin jäsenyys kestää. Jäsenyyden päätyttyä tiedot poistetaan jäsenrekisteristä viimeistään vuoden kuluessa.',
							'Jos hallitus ei hyväksy jäsenhakemusta, hakijan tiedot poistetaan välittömästi päätöksen jälkeen.',
							'Jäsenmaksuihin liittyviä laskutustietoja säilytetään kuusi vuotta sen kalenterivuoden lopusta, jonka aikana tilikausi on päättynyt, kirjanpitolain mukaisesti.',
							'Vapaaehtoisten tiedot: tarkistamme vuosittain, haluatko edelleen olla mukana vapaaehtoispoolissa. Tiedot poistetaan pyynnöstäsi tai suostumuksesi peruuttaessasi, ja viimeistään 24 kuukauden kuluttua viimeisestä yhteydenotosta. Pyynnöstäsi vapaaehtoistodistukseen tarvittavat tiedot (nimi, tehtävät ja ajanjakso) voidaan säilyttää pidempään.',
							'Arctic AI Week 2028 -kiinnostuslomakkeen vastaukset poistetaan pyynnöstäsi ja viimeistään, kun emme enää tarvitse niitä viikon suunnitteluun ja järjestämiseen.',
							'Kumppanien, allianssijäsenten ja muiden sidosryhmien yhteyshenkilöiden tiedot säilytetään yhteistyön ajan, ja ne poistetaan, kun emme enää tarvitse niitä yhteydenpitoon.',
							'Arctic AI Pulse -vastauksia säilytetään niin kauan kuin tarvitsemme niitä seurataksemme, miten näkemykset muuttuvat vuosien mittaan. Jokaisen puolivuotisraportin jälkeen poistamme avoimista vastauksista nimet ja muut tunnistettavat tiedot. Julkaisemme vain yhdistettyjä tuloksia, joista ketään ei voi tunnistaa.',
						],
					},
				],
			},
			{
				title: '9. Miten tiedot suojataan',
				blocks: [
					{
						type: 'p',
						text: 'Rekisteriä käsitellään luottamuksellisesti. Sähköiset järjestelmät on suojattu henkilökohtaisilla käyttäjätunnuksilla, vahvoilla salasanoilla ja kaksivaiheisella tunnistautumisella. Pääsy tietoihin on rajattu vain niille hallituksen jäsenille ja toimihenkilöille, joiden tehtävät sitä edellyttävät, kuten jäsenhakemusten käsittelyyn ja laskutukseen. Vapaaehtoisrekisteriin on pääsy vain hallituksella ja nimetyllä vapaaehtoiskoordinaattorilla.',
					},
				],
			},
			{
				title: '10. Tekoäly ja automaattinen päätöksenteko',
				blocks: [
					{
						type: 'p',
						text: 'Käytämme tekoälytyökaluja hallinnollisissa rutiineissamme ja viestinnässämme. Jäsenrekisterin henkilötietoja ei koskaan syötetä julkisten tekoälymallien koulutusdataksi. Henkilötietoja ei käytetä automaattiseen päätöksentekoon tai profilointiin, jolla olisi sinuun kohdistuvia oikeusvaikutuksia. Hallitus käsittelee ja hyväksyy jäsenhakemukset aina manuaalisesti.',
					},
				],
			},
			{
				title: '11. Oikeutesi',
				blocks: [
					{ type: 'p', text: 'GDPR:n nojalla sinulla on oikeus:' },
					{
						type: 'list',
						items: [
							'Nähdä henkilötiedot, joita meillä on sinusta.',
							'Pyytää meitä oikaisemaan tai poistamaan virheelliset, puutteelliset tai vanhentuneet tiedot.',
							'Rajoittaa tietojesi käsittelyä tai vastustaa sitä.',
							'Peruuttaa suostumus milloin tahansa, esimerkiksi uutiskirjeen tilauksen, vapaaehtoispoolissa mukanaolon tai Google Analyticsin osalta.',
							'Tehdä valitus valvontaviranomaiselle, tietosuojavaltuutetun toimistolle (tietosuoja.fi), jos katsot, että henkilötietojesi käsittely rikkoo tietosuojalainsäädäntöä.',
						],
					},
					{
						type: 'p',
						text: 'Lähetä henkilötietojasi koskevat pyynnöt kirjallisesti kohdassa 1 mainitulle yhteyshenkilölle.',
					},
				],
			},
		] as DocSection[],
	},
};
