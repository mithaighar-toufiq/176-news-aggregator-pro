'use strict';
/* #176 News Aggregator Pro - The Daily Sample
   ALL content is fictional sample data written for this demo. Sources and
   authors are invented. No feeds are fetched; nothing here is real news. */

function $(s){ return document.querySelector(s); }
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function store(key, fallback){
  try{
    var raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  }catch(e){ return fallback; }
}
function save(key, value){
  try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){ /* storage unavailable */ }
}

/* 30 fictional sample articles: 6 categories, 5 each.
   Sources are invented names, used only inside this labelled demo. */
var ARTICLES = [
  {id:'a01', category:'Tech', source:'Example Wire', author:'Priya Nair', date:'2026-12-12T09:30',
   title:'Sample City Trials Driverless Delivery Carts on Quiet Streets',
   summary:'Small autonomous carts began carrying groceries through two sample neighbourhoods this week, moving at walking pace with a human supervisor nearby.',
   tags:['Cities','Transport','Automation'],
   body:[
     'The carts, no taller than a kitchen counter, follow mapped pavements and pause whenever a pedestrian comes within two metres. Organisers say the trial is deliberately boring: fixed routes, daylight hours, and a supervisor who can stop any cart with a single button.',
     'Residents interviewed for this sample report were mostly curious. Shopkeepers liked the idea of deliveries without double-parked vans, while parents asked who is responsible when a cart blocks a driveway. The trial team says every stop and delay is logged and published weekly.',
     'If the three-month pilot finishes without a serious incident, the sample council will vote on expanding it to market streets. Critics want clearer rules first, especially on who owns the camera footage the carts collect.']},
  {id:'a02', category:'Tech', source:'Demo Herald', author:'Tom Alvarez', date:'2026-12-11T14:05',
   title:'New Battery Chemistry Promises Longer Life in Lab Tests',
   summary:'Researchers in this sample study report a cell that kept most of its capacity after two thousand charge cycles, a result that could matter for phones and grid storage alike.',
   tags:['Energy','Research'],
   body:[
     'The team replaced a common electrode material with a cheaper mineral blend and slowed the chemical reactions that usually crack cells from the inside. In laboratory cycling, the sample cells retained about ninety percent of their original capacity.',
     'Independent experts quoted in this fictional report urge caution. Lab cells are small, temperatures are controlled, and manufacturing at scale is where many promising chemistries quietly fail. Cost per unit of stored energy will decide whether factories care.',
     'The group plans a pilot line next year and says the first target is stationary storage, where weight matters less than lifespan. Phone makers, as always, will wait for someone else to go first.']},
  {id:'a03', category:'Tech', source:'The Sample Times', author:'Grace Liu', date:'2026-12-10T08:15',
   title:'Open-Source Weather Models Close Gap With Supercomputers',
   summary:'Community-built forecasting models running on modest hardware now rival national systems on short-range rain prediction, according to this sample analysis.',
   tags:['Climate','Research','Software'],
   body:[
     'Five years ago, serious weather prediction needed a building full of computers. The sample study shows that newer machine-learning models, trained on decades of public observations, match those systems for forecasts up to three days ahead.',
     'The catch is extremes. Rare storms are exactly where training data is thin, and the open models still miss the worst events more often. Forecasters in the study describe the tools as a second opinion, not a replacement.',
     'For farmers and small towns without access to national forecast centres, even a good-enough local model could change planting and flood decisions. The code and data in this sample are free to download.']},
  {id:'a04', category:'Tech', source:'Fictional Post', author:'Omar Haddad', date:'2026-12-08T17:40',
   title:'Hospitals Test Voice Notes That Write Themselves',
   summary:'Doctors in this sample pilot dictate as usual while software drafts the clinical note, cutting paperwork time but raising questions about accuracy and consent.',
   tags:['Health Research','Automation','Software'],
   body:[
     'The system listens to the consultation, separates speakers, and produces a structured draft that the doctor edits and signs. In the sample trial, note-writing time fell by roughly a third, and most doctors said they looked at patients more.',
     'Errors were the concern. The software occasionally invented details that sounded plausible, which is why every draft requires human sign-off. Patient consent forms also had to be rewritten to explain where recordings are stored.',
     'Administrators in this fictional report see a path to wider use if audits stay clean. Doctors are blunter: the tool is welcome, but the signature at the bottom is still theirs.']},
  {id:'a05', category:'Tech', source:'Placeholder Journal', author:'Ingrid Voss', date:'2026-12-06T11:20',
   title:'The Return of the Repairable Laptop',
   summary:'Screws instead of glue, batteries you can swap, and manuals in the box: a small maker in this sample story is betting that repairable laptops are back.',
   tags:['Cities','Environment','Hardware'],
   body:[
     'The machine is not the thinnest or the fastest, and that is the point. Every part from the keyboard to the charging port can be replaced with a single screwdriver, and spare parts are guaranteed for seven years.',
     'Repair shops quoted here say the economics finally work: a battery swap costs a fraction of a new laptop, and students keep machines through an entire degree. The maker admits the design costs more upfront.',
     'Whether repairability stays a niche or becomes a rule depends on regulators. Several sample jurisdictions are drafting right-to-repair laws, and the big manufacturers are suddenly publishing manuals they once kept secret.']},
  {id:'a06', category:'Business', source:'Mock Gazette', author:'Ruth Okafor', date:'2026-12-12T07:45',
   title:'Small Bakeries Find Big Margins in Subscription Bread',
   summary:'Weekly bread subscriptions give small bakeries predictable income and almost no unsold loaves, turning the oldest business model into the newest trend in this sample report.',
   tags:['Small Business','Food'],
   body:[
     'Subscribers pay monthly and collect a loaf on set days, so bakers know exactly how much dough to mix. Waste, once the silent killer of bakery margins, nearly disappears when every loaf already has a name on it.',
     'The model also changes the relationship. Bakers learn which families like seeded crusts and which need gluten-free Fridays, and customers stop treating bread as an afterthought bought at a supermarket.',
     'The risk is churn: a subscription is easy to cancel in a tight month. Owners in this fictional piece keep prices modest and add a pause button, betting that habit beats discounts.']},
  {id:'a07', category:'Business', source:'Example Wire', author:'Daniel Kim', date:'2026-12-10T13:30',
   title:'Regional Airports Bet on Cargo as Passenger Traffic Shifts',
   summary:'Smaller airports in this sample analysis are converting quiet terminals into freight hubs, chasing e-commerce parcels instead of holiday flights.',
   tags:['Transport','Trade'],
   body:[
     'Passenger numbers at regional airports swing with seasons and airline moods. Cargo, by contrast, arrives every night. The sample airports are building warehouses where departure lounges used to be and hiring forklift drivers instead of check-in staff.',
     'Local councils like the steady jobs but worry about night noise. The airports counter that freight flights are fewer than the passenger schedules they replace, and newer aircraft are quieter.',
     'Analysts in this fictional report call it a sensible hedge, not a gold rush. Parcel volumes grow, but the big hubs still take the best routes, and small airports must compete on speed and land prices.']},
  {id:'a08', category:'Business', source:'The Sample Times', author:'Meera Joshi', date:'2026-12-09T10:10',
   title:'Four-Day Week Pilot Reports Steady Output at Sample Firms',
   summary:'Companies in this fictional six-month trial kept revenue flat while sick days fell, though customer-facing teams found the schedule hardest to run.',
   tags:['Work','Small Business'],
   body:[
     'Forty sample firms across accounting, design and manufacturing cut one working day without cutting pay. Output held steady in most, largely because meetings shrank and staff protected their remaining hours fiercely.',
     'The strain showed in support roles. Clients still called on the fifth day, so firms staggered days off and hired part-time cover, eating into the savings. Two companies quietly returned to five days.',
     'Researchers caution that volunteers for such pilots are already well managed. The honest lesson from this sample: a four-day week rewards organised companies and exposes disorganised ones.']},
  {id:'a09', category:'Business', source:'Demo Herald', author:'Felix Grant', date:'2026-12-07T16:25',
   title:'Street Markets Go Cashless, Slowly',
   summary:'Card readers and phone payments are spreading through traditional markets in this sample story, one reluctant stallholder at a time.',
   tags:['Small Business','Cities','Money'],
   body:[
     'The turning point, traders say, was not technology but customers. When shoppers stopped carrying cash, even the most sceptical stallholder bought a card reader. Fees still sting on small sales, so many set a minimum for card payments.',
     'Cash has not vanished. Older customers prefer it, networks fail on busy days, and some traders simply trust notes more than apps. Most stalls now take both and grumble about each.',
     'Market associations in this fictional report are negotiating group rates with payment firms. Their argument is simple: thousands of tiny transactions should add up to one big customer.']},
  {id:'a10', category:'Business', source:'Fictional Post', author:'Sara Lindqvist', date:'2026-12-05T09:00',
   title:'Warehouse Robots Learn to Share the Aisle',
   summary:'New coordination software in this sample report lets rival brands of warehouse robots work the same floor without traffic jams.',
   tags:['Automation','Trade'],
   body:[
     'Warehouses used to choose one robot vendor and live with it, because machines from different makers could not predict each other. A shared traffic protocol in this sample story changes that, letting fleets negotiate right of way like polite drivers.',
     'Operators say the real gain is flexibility: peak season can be handled by renting extra robots from whichever supplier is cheapest that month. The software keeps a single map of every shelf and aisle.',
     'Workers quoted here are cautiously positive. Fewer robot traffic jams mean fewer alarms to clear, though nobody pretends the long-term jobs question has gone away.']},
  {id:'a11', category:'Sports', source:'Mock Gazette', author:'Chris Dube', date:'2026-12-12T21:15',
   title:'Underdogs Stun Champions in Sample League Final',
   summary:'A team that finished eighth in the regular season lifted the fictional trophy after a final decided in the last two minutes.',
   tags:['Football','Championship'],
   body:[
     'Nobody in this sample final expected a contest. The champions had lost once all season, while the underdogs needed a favour from another result just to reach the playoffs. By half-time, the favourites led and the script seemed written.',
     'Two substitutions changed everything. Fresh legs pressed higher, a deflection levelled the score, and with two minutes left a counter-attack finished the job. The champions hit the post in stoppage time and ran out of road.',
     'Coaches in this fictional report called it a reminder that knockout sport does not care about league tables. The underdogs, meanwhile, have already been warned: next season, everyone will take them seriously.']},
  {id:'a12', category:'Sports', source:'The Sample Times', author:'Ana Petrova', date:'2026-12-11T06:30',
   title:'Marathon Fields Grow as Night Races Catch On',
   summary:'Evening marathons under city lights are drawing first-time runners who would never enter a dawn race, organisers in this sample story say.',
   tags:['Running','Cities'],
   body:[
     'Starting at sunset solves two problems at once: cooler air and no 4 AM alarm. The sample night marathon sold out in days, with half the field running their first marathon and many citing the atmosphere over the finish time.',
     'Cities like the spectacle but must manage road closures during evening traffic. Organisers respond with looped courses, bright marshals and finish-line festivals that keep crowds in one place.',
     'Physiologists quoted here note that night racing suits people who train after work. The body clock, it turns out, does not care about tradition.']},
  {id:'a13', category:'Sports', source:'Example Wire', author:'Arjun Malhotra', date:'2026-12-09T19:50',
   title:'Young Spinner Announces Arrival With Five-Wicket Haul',
   summary:'A nineteen-year-old leg-spinner in this fictional match turned a flat pitch into a highlight reel, taking five wickets on debut.',
   tags:['Cricket','Championship'],
   body:[
     'The pitch offered nothing and the senior bowlers had managed one wicket all day. Then the debutant came on, tossed the ball higher than anyone expected, and watched batters swing at deliveries that were not there.',
     'Coaches in this sample report praise the control more than the turn. Five wickets included two stumpings, the surest sign that batters were beaten in the air before the ball even landed.',
     'Selectors will preach patience, and they should. One match makes a story, not a career. But crowds remember arrivals, and this fictional crowd went home talking about a teenager.']},
  {id:'a14', category:'Sports', source:'Demo Herald', author:'Julia Brandt', date:'2026-12-07T12:40',
   title:'Data Teams Reshape How Clubs Scout Teenagers',
   summary:'Video tracking and school-league statistics now decide which young players get trials, changing who gets seen in this sample analysis.',
   tags:['Football','Research'],
   body:[
     'Scouts once drove to muddy pitches hoping to spot talent. Now software flags teenagers whose sprint and passing numbers stand out across thousands of recorded school matches, and humans visit only the shortlist.',
     'The upside is reach: a gifted player in a small town is no longer invisible. The downside is bias toward what sensors measure. Vision, courage and leadership still hide from the spreadsheet.',
     'Academy directors in this fictional piece insist the final call stays human. The data opens the door; it does not pick the team.']},
  {id:'a15', category:'Sports', source:'Placeholder Journal', author:'Nia Thompson', date:'2026-12-04T15:55',
   title:'Comeback Trail: Veteran Sprinter Targets One More Season',
   summary:'After two injury-hit years, a thirty-four-year-old sprinter in this sample profile is rebuilding speed one careful session at a time.',
   tags:['Running','Health Research'],
   body:[
     'The comeback began with walking. Then jogging on grass, then strides at half pace while a physio watched every landing. For an athlete used to chasing hundredths of a second, patience was the hardest training block.',
     'Coaches adjusted everything: fewer races, more strength work, and a hard rule that pain ends the session. Times in training suggest the speed is returning, if not quite the fearlessness.',
     'The sprinter in this fictional story is clear-eyed about the odds. One more season, one more final, and then coaching. Some endings deserve to be chosen, not imposed.']},
  {id:'a16', category:'India', source:'The Sample Times', author:'Kavitha Reddy', date:'2026-12-12T08:20',
   title:'Monsoon Preparedness Drills Begin in Coastal Districts',
   summary:'Sample districts are running evacuation and relief drills ahead of the rainy season, testing sirens, shelters and boat teams.',
   tags:['Climate','Cities'],
   body:[
     'The drills in this sample report start with a siren and a stopwatch. Village teams practise moving families to cyclone shelters, while officials check that boats, torches and drinking water are where the register says they should be.',
     'Past seasons taught hard lessons about the last mile: warnings that never reached fishing hamlets, shelters without ramps, lists of elderly residents that nobody updated. This year the checklists are public, pinned outside panchayat offices.',
     'Officials stress that a drill is not a guarantee. But when the real warning comes at midnight, the difference between panic and procedure is whether people have done it before.']},
  {id:'a17', category:'India', source:'Demo Herald', author:'Ravi Shankar', date:'2026-12-10T09:45',
   title:'Village Libraries Get Solar Reading Rooms',
   summary:'Rooftop solar panels and battery lights are keeping sample village libraries open after dark, and students are filling the extra hours.',
   tags:['Education','Energy','Cities'],
   body:[
     'The reading rooms in this fictional report are simple: a roof, panels, a battery, and long tables with lamps. What changed is time. Students who work in fields or shops during the day can now study until nine at night.',
     'Librarians say exam season brings queues for seats, so villages have started rotas and volunteer invigilators. Donated books still matter, but light, it turns out, was the scarcest resource.',
     'The sample programme plans a hundred more rooms, funded partly by former students of the same villages. Each room carries a plaque with their names, which locals say is the real curriculum.']},
  {id:'a18', category:'India', source:'Fictional Post', author:'Ananya Bose', date:'2026-12-08T13:10',
   title:'Handloom Weavers Take Designs Direct to Buyers Online',
   summary:'Weaver cooperatives in this sample story are selling through their own online storefronts, keeping margins that once went to layers of middlemen.',
   tags:['Small Business','Trade'],
   body:[
     'The cooperative photographs each saree on the loom, lists the weaver by name, and ships directly to buyers. Prices are higher than wholesale but lower than city boutiques, and the difference now stays in the village.',
     'The hard parts are unglamorous: packaging, returns, and answering messages in three languages. Younger family members have become the digital department, learning photography between college classes.',
     'Elders in this fictional piece approve for a practical reason. When buyers know the weaver, they stop bargaining as if the cloth made itself.']},
  {id:'a19', category:'India', source:'Example Wire', author:'Vikram Rao', date:'2026-12-06T18:30',
   title:'Metro Extension Promises Shorter Commutes in Sample City',
   summary:'A new sample metro line linking the airport road to the old city could cut cross-town journeys from ninety minutes to thirty-five.',
   tags:['Transport','Cities'],
   body:[
     'Anyone who has crossed the sample city at rush hour knows the arithmetic: ninety minutes if lucky, two hours if not. The new line, mostly elevated, threads through the densest neighbourhoods rather than around them.',
     'Shopkeepers along the route fear construction dust and lost parking; commuters just want the opening date to stop moving. Engineers say tunnelling under the old city is the slow part and refuse to promise a month.',
     'Transport planners in this fictional report add a warning. A metro line works when buses feed it and pavements reach it. Tracks alone do not move a city.']},
  {id:'a20', category:'India', source:'Mock Gazette', author:'Sunita Patil', date:'2026-12-03T07:25',
   title:'Farmers Test Drought-Tolerant Millet Varieties',
   summary:'Sample farm trials compare traditional millets against new varieties bred to yield on less rain, with results measured in grain and in fodder.',
   tags:['Climate','Food','Research'],
   body:[
     'The trial plots in this sample report sit side by side: the millet farmers have grown for generations, and two newer varieties selected for deep roots and early maturity. All three got the same uncertain rain.',
     'Early results favour the newcomers in dry spells, but farmers ask harder questions. Does the fodder suit cattle? Does the grain mill well? Will buyers pay the same price? A variety that wins in the field can still lose in the kitchen.',
     'Researchers say the goal is not to replace local seed but to widen the choice. In a changing climate, they argue, options are a form of insurance.']},
  {id:'a21', category:'World', source:'Placeholder Journal', author:'Henrik Dahl', date:'2026-12-11T16:00',
   title:'Island Nations Sign Pact on Shared Ocean Research',
   summary:'A group of fictional island states will pool research vessels and data to track warming seas and protect fisheries.',
   tags:['Climate','Research'],
   body:[
     'No single island nation in this sample pact could afford a modern research fleet. Together, they can keep two vessels at sea year-round, measuring temperature, acidity and fish stocks across a shared ocean.',
     'The agreement also settles a quieter fight: data. Measurements taken in one country waters will be open to all signatories, ending years of duplicated surveys and guarded spreadsheets.',
     'Fishing communities quoted here want the science translated into seasons and quotas they can plan around. The pact promises public dashboards in local languages, not just journal papers.']},
  {id:'a22', category:'World', source:'The Sample Times', author:'Clara Fontaine', date:'2026-12-09T11:35',
   title:'Historic Library Reopens After Decade-Long Restoration',
   summary:'Craftspeople rebuilt the reading room of a fictional nineteenth-century library stone by stone, and the first readers queued before dawn.',
   tags:['Education','Cities'],
   body:[
     'The restoration in this sample story refused shortcuts. Damaged carvings were copied by hand, the glass roof was rebuilt pane by pane, and the catalogue survived on index cards while computers were still being argued about.',
     'Librarians used the closure to digitise fragile manuscripts, so the reopened building serves two publics: readers at the long oak tables and researchers on other continents.',
     'The first book issued, by tradition, was the same title borrowed on the day the doors closed ten years ago. The borrower, now a grandmother, brought her granddaughter to return it.']},
  {id:'a23', category:'World', source:'Demo Herald', author:'Pavel Novak', date:'2026-12-07T20:15',
   title:'Night Trains Return to Busy Continental Routes',
   summary:'Sleeper trains in this sample report are selling out weeks ahead as travellers trade red-eye flights for a berth and a breakfast.',
   tags:['Transport','Climate'],
   body:[
     'The maths is seductive: board after dinner, sleep through the boring part, arrive in the city centre before the first meeting. Operators in this fictional story say younger travellers, raised on budget flights, are the surprise converts.',
     'The constraint is rolling stock. Sleeper carriages are expensive, and every route that sells out argues for carriages that do not exist yet. Manufacturers report order books stretching years ahead.',
     'Rail advocates call it a climate win; airlines call it a niche. Either way, the sample timetable keeps growing, and the dining car is full.']},
  {id:'a24', category:'World', source:'Example Wire', author:'Layla Mansour', date:'2026-12-05T14:50',
   title:'Desert Solar Plant Begins Feeding Regional Grid',
   summary:'A vast fictional solar farm has started supplying power to three cities, with battery storage smoothing the evening peak.',
   tags:['Energy','Climate'],
   body:[
     'From the air, the plant in this sample report looks like a dark lake in the sand. On the ground, crews clean panels in rotation, because desert dust is the tax every solar farm pays.',
     'Batteries are the real story. They store the midday surplus and release it through the evening, when air conditioners and cooking push demand to its peak. Grid operators say the sunset ramp is now manageable.',
     'Local towns negotiated jobs and a water pipeline into the deal. In the desert, residents note, a power plant that ignores water will not be forgiven.']},
  {id:'a25', category:'World', source:'Fictional Post', author:'Marco Reyes', date:'2026-12-02T10:05',
   title:'Cities Race to Cool Streets With Trees and Shade',
   summary:'Sample cities are mapping their hottest streets and planting accordingly, treating shade as infrastructure rather than decoration.',
   tags:['Cities','Climate','Health Research'],
   body:[
     'The heat maps in this fictional analysis are blunt: treeless avenues run several degrees hotter than shaded ones, and the hottest streets are usually in the poorest districts. Planting budgets are being rewritten around that fact.',
     'Trees are slow infrastructure. A sapling planted today shades a bus stop in five years, so cities are pairing planting with awnings, lighter pavements and shaded schoolyards for immediate relief.',
     'Urban foresters quoted here insist on the right species in the right pit, with water for the first summers. A dead tree, they say, is just an expensive stick.']},
  {id:'a26', category:'Health', source:'Mock Gazette', author:'Dr. Helen Brooks', date:'2026-12-12T06:40',
   title:'Walking After Meals Shows Steady Blood Sugar Benefits',
   summary:'Short walks after eating blunted glucose spikes in this sample study, a finding as old as grandmothers and now measured by sensors.',
   tags:['Health Research','Food'],
   body:[
     'Volunteers in the fictional trial wore glucose sensors and alternated weeks: sitting after meals one week, walking fifteen minutes the next. The walking weeks showed smaller, shorter spikes, especially after dinner.',
     'The mechanism is simple. Working muscles soak up glucose without needing as much insulin, so the post-meal surge has somewhere to go. Timing mattered more than speed; a stroll beat a later workout.',
     'Doctors quoted here like advice that costs nothing and needs no equipment. The best exercise, one says, is the one that survives contact with a Tuesday.']},
  {id:'a27', category:'Health', source:'The Sample Times', author:'George Adeyemi', date:'2026-12-10T15:20',
   title:'Sleep Clinics Report Surge in Younger Patients',
   summary:'Patients in their twenties now fill sample sleep clinic waiting rooms, blaming phones, shift work and anxiety in roughly equal measure.',
   tags:['Health Research','Work'],
   body:[
     'The typical patient in this sample report is not who clinics were built for. Young workers arrive exhausted, having tried apps, supplements and podcasts, and want someone to take the problem seriously.',
     'Specialists find a familiar pattern: irregular schedules, bright screens until midnight, and caffeine used as a structural material. Treatment starts with boring consistency before any medication is discussed.',
     'Clinics are adapting with evening appointments and group sessions. The waiting list, everyone agrees, is itself a symptom.']},
  {id:'a28', category:'Health', source:'Demo Herald', author:'Fatima Noor', date:'2026-12-08T09:55',
   title:'Community Nurses Bring Screening to Doorsteps',
   summary:'Door-to-door blood pressure and diabetes screening in this sample programme found hundreds of people who did not know they were at risk.',
   tags:['Health Research','Cities'],
   body:[
     'The nurses in this fictional report carry a cuff, a glucose kit and a list of streets. Most people they meet have not seen a doctor in years, not from neglect but from work hours and bus fares.',
     'Screening is only the first step. The programme books follow-up appointments on the spot and sends reminders by phone, because a worrying number without a next step helps nobody.',
     'Health officials say the model costs less than the hospital admissions it prevents. Residents say something simpler: the clinic finally came to them.']},
  {id:'a29', category:'Health', source:'Placeholder Journal', author:'Walter Hughes', date:'2026-12-05T17:35',
   title:'Strength Training Gains Ground With Older Adults',
   summary:'Gym programmes designed for over-seventies in this sample story focus on balance, grip and getting up from chairs, and waiting lists are growing.',
   tags:['Health Research','Running'],
   body:[
     'The class in this fictional report begins with chair stands and farmer carries, not barbells. Coaches progress loads slowly and celebrate milestones like carrying shopping up stairs without stopping.',
     'Doctors refer patients because muscle is protective: stronger legs mean fewer falls, and falls are where independence is lost. Participants report sleeping better and, to their surprise, enjoying it.',
     'The barrier is confidence, not capability. Programmes that start gently and measure progress in daily tasks keep members long after January resolutions elsewhere have faded.']},
  {id:'a30', category:'Health', source:'Example Wire', author:'Irene Costa', date:'2026-12-01T12:00',
   title:'Clean Water Filters Reach Remote Clinics',
   summary:'Gravity-fed filters that need no electricity are supplying safe water to sample rural clinics, cutting waterborne illness among patients and staff.',
   tags:['Health Research','Energy'],
   body:[
     'The filter in this sample report is deliberately low-tech: water poured in the top, gravity doing the work, clean water below. No pumps, no power, and parts a local technician can replace.',
     'Clinics noticed the change first in their own staff. Fewer nurses sick meant steadier rosters, and maternity wards could finally guarantee clean water for every delivery.',
     'The programme trains two caretakers per clinic and stocks spare membranes in the district town. Technology, the organisers say, is the easy half; maintenance is the product.']}
];

var CATEGORIES = ['Tech','Business','Sports','India','World','Health'];

function articleById(id){
  for(var i=0;i<ARTICLES.length;i++){ if(ARTICLES[i].id === id) return ARTICLES[i]; }
  return null;
}
function sources(){
  var seen = {};
  ARTICLES.forEach(function(a){ seen[a.source] = true; });
  return Object.keys(seen).sort();
}
function wordCount(article){
  var text = article.title + ' ' + article.summary + ' ' + article.body.join(' ');
  return text.trim().split(/\s+/).length;
}
function readingMinutes(article){
  return Math.max(1, Math.round(wordCount(article) / 200));
}
function formatDate(iso){
  var d = new Date(iso);
  if(isNaN(d.getTime())) return iso;
  var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var hh = d.getHours(), mm = d.getMinutes();
  var ampm = hh >= 12 ? 'PM' : 'AM';
  var h12 = hh % 12 === 0 ? 12 : hh % 12;
  return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() +
    ', ' + h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ampm + ' (sample date)';
}
function trendingTags(limit){
  var counts = {};
  ARTICLES.forEach(function(a){
    a.tags.forEach(function(t){ counts[t] = (counts[t] || 0) + 1; });
  });
  return Object.keys(counts)
    .map(function(t){ return {tag:t, count:counts[t]}; })
    .sort(function(a,b){ return b.count - a.count || a.tag.localeCompare(b.tag); })
    .slice(0, limit || 8);
}

/* ---------------- persistent state ---------------- */
var savedIds = store('p176_saved', []);
var readIds = store('p176_read', []);
var theme = store('p176_theme', 'light');
var readerFont = store('p176_reader_font', 18);
if(!Array.isArray(savedIds)) savedIds = [];
if(!Array.isArray(readIds)) readIds = [];
if(theme !== 'dark' && theme !== 'light') theme = 'light';
if(typeof readerFont !== 'number' || readerFont < 15 || readerFont > 24) readerFont = 18;

var categoryFilter = 'All';
var sourceFilter = 'All sources';
var sortMode = 'newest';
var searchText = '';
var savedOnly = false;
var activeTag = '';
var readerId = null;

function isSaved(id){ return savedIds.indexOf(id) >= 0; }
function isRead(id){ return readIds.indexOf(id) >= 0; }
function toggleSaved(id){
  if(!articleById(id)) return false;
  if(isSaved(id)) savedIds = savedIds.filter(function(x){ return x !== id; });
  else savedIds.push(id);
  save('p176_saved', savedIds);
  renderAll();
  return true;
}
function markRead(id){
  if(!articleById(id) || isRead(id)) return false;
  readIds.push(id);
  save('p176_read', readIds);
  return true;
}

/* ---------------- filtering / sorting ---------------- */
function visibleArticles(){
  var q = searchText.trim().toLowerCase();
  var list = ARTICLES.filter(function(a){
    if(categoryFilter !== 'All' && a.category !== categoryFilter) return false;
    if(sourceFilter !== 'All sources' && a.source !== sourceFilter) return false;
    if(savedOnly && !isSaved(a.id)) return false;
    if(activeTag && a.tags.indexOf(activeTag) < 0) return false;
    if(!q) return true;
    var hay = (a.title + ' ' + a.summary + ' ' + a.source + ' ' + a.author + ' ' +
      a.category + ' ' + a.tags.join(' ') + ' ' + a.body.join(' ')).toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  list.sort(function(a,b){
    if(sortMode === 'oldest') return a.date < b.date ? -1 : 1;
    if(sortMode === 'title') return a.title.localeCompare(b.title);
    if(sortMode === 'reading') return readingMinutes(a) - readingMinutes(b) || (a.date < b.date ? 1 : -1);
    return a.date < b.date ? 1 : -1;   /* newest */
  });
  return list;
}
function clearFilters(){
  categoryFilter = 'All';
  sourceFilter = 'All sources';
  sortMode = 'newest';
  searchText = '';
  savedOnly = false;
  activeTag = '';
  $('#searchInput').value = '';
  $('#sourceSelect').value = 'All sources';
  $('#sortSelect').value = 'newest';
  renderAll();
}

/* ---------------- reader ---------------- */
function openReader(id){
  var article = articleById(id);
  if(!article) return false;
  readerId = id;
  markRead(id);
  $('#readerCategory').textContent = article.category;
  $('#readerTitle').textContent = article.title;
  $('#readerSummary').textContent = article.summary;
  $('#readerMeta').innerHTML =
    'By <strong>' + esc(article.author) + '</strong> | ' + esc(article.source) +
    ' (fictional source) | ' + esc(formatDate(article.date)) +
    ' | ' + readingMinutes(article) + ' min read | ' + wordCount(article) + ' words';
  $('#readerBody').innerHTML = article.body.map(function(p){
    return '<p>' + esc(p) + '</p>';
  }).join('');
  $('#readerBody').style.fontSize = readerFont + 'px';
  $('#readerTags').innerHTML = article.tags.map(function(t){
    return '<button type="button" class="tagbtn" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
  }).join('');
  var saveBtn = $('#readerSave');
  saveBtn.textContent = isSaved(id) ? 'Saved' : 'Save article';
  saveBtn.classList.toggle('saved', isSaved(id));
  var overlay = $('#readerOverlay');
  overlay.hidden = false;
  overlay.scrollTop = 0;
  $('#readerProgressBar').style.width = '0%';
  document.body.style.overflow = 'hidden';
  updateReaderNav();
  renderGrid();
  renderStats();
  return true;
}
function closeReader(){
  readerId = null;
  $('#readerOverlay').hidden = true;
  document.body.style.overflow = '';
  renderAll();
}
function readerStep(delta){
  var list = visibleArticles();
  var idx = -1;
  list.forEach(function(a, i){ if(a.id === readerId) idx = i; });
  if(idx < 0) return false;
  var next = idx + delta;
  if(next < 0 || next >= list.length) return false;
  return openReader(list[next].id);
}
function updateReaderNav(){
  var list = visibleArticles();
  var idx = -1;
  list.forEach(function(a, i){ if(a.id === readerId) idx = i; });
  $('#readerPrev').disabled = idx <= 0;
  $('#readerNext').disabled = idx < 0 || idx >= list.length - 1;
}
function setReaderFont(px){
  readerFont = Math.min(24, Math.max(15, px));
  save('p176_reader_font', readerFont);
  $('#readerBody').style.fontSize = readerFont + 'px';
  return readerFont;
}
function setTheme(next){
  theme = next === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  save('p176_theme', theme);
  $('#themeBtn').textContent = theme === 'dark' ? 'Light reading mode' : 'Dark reading mode';
  return theme;
}

/* ---------------- rendering ---------------- */
function renderChips(){
  var counts = {All: ARTICLES.length};
  CATEGORIES.forEach(function(c){
    counts[c] = ARTICLES.filter(function(a){ return a.category === c; }).length;
  });
  var chips = ['All'].concat(CATEGORIES);
  $('#categoryChips').innerHTML = chips.map(function(c){
    return '<button type="button" class="chip' + (categoryFilter === c ? ' active' : '') +
      '" data-cat="' + esc(c) + '">' + esc(c) + '<span class="count">' + counts[c] + '</span></button>';
  }).join('');
  $('#trendingTags').innerHTML = trendingTags(8).map(function(t){
    return '<button type="button" class="tagbtn" data-tag="' + esc(t.tag) + '">' +
      esc(t.tag) + '<span class="count">' + t.count + '</span></button>';
  }).join('');
  var tagEl = $('#activeTag');
  if(activeTag){
    tagEl.hidden = false;
    tagEl.innerHTML = 'Showing articles tagged <strong>' + esc(activeTag) + '</strong>' +
      '<button type="button" class="btn small" id="clearTagBtn">Clear tag</button>';
    var btn = $('#clearTagBtn');
    if(btn) btn.addEventListener('click', function(){ activeTag = ''; renderAll(); });
  }else{
    tagEl.hidden = true;
    tagEl.innerHTML = '';
  }
  var toggle = $('#savedToggle');
  toggle.classList.toggle('on', savedOnly);
  toggle.setAttribute('aria-pressed', String(savedOnly));
  toggle.textContent = savedOnly ? 'Showing saved only' : 'Saved only';
}
function renderGrid(){
  var list = visibleArticles();
  var noFilters = categoryFilter === 'All' && sourceFilter === 'All sources' &&
    !savedOnly && !activeTag && !searchText.trim();
  $('#articleGrid').innerHTML = list.map(function(a, i){
    return '<article class="card' + (noFilters && i === 0 ? ' featured' : '') + '" data-id="' + a.id + '">' +
      '<div><span class="cattag">' + esc(a.category) + '</span>' +
      (isRead(a.id) ? '<span class="readlabel">Read</span>' : '') + '</div>' +
      '<h3>' + esc(a.title) + '</h3>' +
      '<p class="summary">' + esc(a.summary) + '</p>' +
      '<div class="meta"><strong>' + esc(a.source) + '</strong> | By ' + esc(a.author) + '<br>' +
      esc(formatDate(a.date)) + ' | ' + readingMinutes(a) + ' min read' +
      '<div class="tags">' + a.tags.map(function(t){
        return '<span class="minitag">' + esc(t) + '</span>';
      }).join('') + '</div></div>' +
      '<div class="actions">' +
        '<button type="button" class="btn" data-act="read" data-id="' + a.id + '">Read article</button>' +
        '<button type="button" class="btn' + (isSaved(a.id) ? ' saved' : '') + '" data-act="save" data-id="' + a.id + '">' +
          (isSaved(a.id) ? 'Saved' : 'Save') + '</button>' +
      '</div></article>';
  }).join('');
  var empty = $('#emptyState');
  if(!list.length){
    empty.hidden = false;
    empty.textContent = savedOnly && !savedIds.length
      ? 'No saved articles yet. Use the Save button on any article, then come back here.'
      : 'No sample articles match your filters. Try clearing the search or choosing another category.';
  }else{
    empty.hidden = true;
  }
  $('#resultCount').textContent = list.length + (list.length === 1 ? ' article' : ' articles') + ' shown';
}
function renderStats(){
  $('#statArticles').textContent = ARTICLES.length;
  $('#statSources').textContent = sources().length;
  $('#statSaved').textContent = savedIds.length;
  $('#statRead').textContent = readIds.length;
}
function renderAll(){
  renderChips();
  renderGrid();
  renderStats();
}

/* ---------------- events ---------------- */
function init(){
  setTheme(theme);
  var sourceSelect = $('#sourceSelect');
  sourceSelect.innerHTML = '<option>All sources</option>' + sources().map(function(s){
    return '<option>' + esc(s) + '</option>';
  }).join('');
  sourceSelect.addEventListener('change', function(){
    sourceFilter = sourceSelect.value;
    renderAll();
  });
  $('#sortSelect').addEventListener('change', function(e){
    sortMode = e.target.value;
    renderAll();
  });
  $('#searchInput').addEventListener('input', function(e){
    searchText = e.target.value;
    renderAll();
  });
  $('#categoryChips').addEventListener('click', function(e){
    var chip = e.target.closest('[data-cat]');
    if(!chip) return;
    categoryFilter = chip.getAttribute('data-cat');
    renderAll();
  });
  $('#trendingTags').addEventListener('click', function(e){
    var btn = e.target.closest('[data-tag]');
    if(!btn) return;
    activeTag = btn.getAttribute('data-tag');
    renderAll();
  });
  $('#savedToggle').addEventListener('click', function(){
    savedOnly = !savedOnly;
    renderAll();
  });
  $('#clearBtn').addEventListener('click', clearFilters);
  $('#themeBtn').addEventListener('click', function(){
    setTheme(theme === 'dark' ? 'light' : 'dark');
  });
  $('#articleGrid').addEventListener('click', function(e){
    var btn = e.target.closest('[data-act]');
    if(!btn) return;
    var id = btn.getAttribute('data-id');
    if(btn.getAttribute('data-act') === 'read') openReader(id);
    else if(btn.getAttribute('data-act') === 'save') toggleSaved(id);
  });
  $('#readerClose').addEventListener('click', closeReader);
  $('#readerPrev').addEventListener('click', function(){ readerStep(-1); });
  $('#readerNext').addEventListener('click', function(){ readerStep(1); });
  $('#readerSave').addEventListener('click', function(){
    if(readerId){
      toggleSaved(readerId);
      var saveBtn = $('#readerSave');
      saveBtn.textContent = isSaved(readerId) ? 'Saved' : 'Save article';
      saveBtn.classList.toggle('saved', isSaved(readerId));
    }
  });
  $('#fontUp').addEventListener('click', function(){ setReaderFont(readerFont + 1); });
  $('#fontDown').addEventListener('click', function(){ setReaderFont(readerFont - 1); });
  $('#readerTags').addEventListener('click', function(e){
    var btn = e.target.closest('[data-tag]');
    if(!btn) return;
    activeTag = btn.getAttribute('data-tag');
    closeReader();
  });
  $('#readerOverlay').addEventListener('scroll', function(e){
    var el = e.target;
    var max = el.scrollHeight - el.clientHeight;
    var pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
    $('#readerProgressBar').style.width = pct + '%';
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && readerId) closeReader();
  });
  renderAll();
}
document.addEventListener('DOMContentLoaded', init);

window.__app176 = {
  ARTICLES: ARTICLES, CATEGORIES: CATEGORIES,
  visibleArticles: visibleArticles, trendingTags: trendingTags,
  readingMinutes: readingMinutes, wordCount: wordCount,
  toggleSaved: toggleSaved, isSaved: isSaved, isRead: isRead,
  openReader: openReader, closeReader: closeReader, readerStep: readerStep,
  setTheme: setTheme, clearFilters: clearFilters,
  getState: function(){
    return {saved: savedIds.slice(), read: readIds.slice(), theme: theme,
      category: categoryFilter, source: sourceFilter, sort: sortMode,
      savedOnly: savedOnly, activeTag: activeTag, readerId: readerId};
  },
  setSearch: function(v){ searchText = String(v || ''); renderAll(); },
  setCategory: function(v){ categoryFilter = v; renderAll(); },
  setSource: function(v){ sourceFilter = v; renderAll(); },
  setSort: function(v){ sortMode = v; renderAll(); },
  setSavedOnly: function(v){ savedOnly = !!v; renderAll(); },
  setTag: function(v){ activeTag = v || ''; renderAll(); }
};
