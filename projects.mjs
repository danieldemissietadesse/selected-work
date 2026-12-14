export const projects = [
 {
   slug:'locallens-orders', name:'LocalLens', type:'Business software', label:'Tested prototype',
   title:'Two boxes are missing. Who can approve the credit?',
   story:'I built a way for three businesses to settle one order. The venue received 18 of 20 pastry boxes. The café supplied coffee, so only the bakery can approve the $10 credit.',
   action:'Review the delivery', hint:'Request $10, try approving as the café, then switch to the bakery.',
   outcome:'The invoice falls from $250 to $240. The venue saves $110 against its alternative, while the café loses $30 on its part of the order.',
   technical:'I separated the count on the receiving log from the rules that change the amount due. The order engine checks the participant, the affected item and the current revision before it applies a credit. Every participant can see what changed.',
   scope:'A public extract of the LocalLens order engine. The businesses and amounts are fictional. The extracted values are saved examples and can be corrected. The demo simulates identities and confirmations in one browser.',
   source:'shared/commands.ts',test:'tests/order.test.ts',stack:'TypeScript · Order processing',alt:'The LocalLens delivery desk with a count of 18 out of 20 boxes and a proposed ten dollar adjustment.'
 },
 {
   slug:'hilm-studio', name:'Hilm',type:'Product',label:'2021 app · Rebuilt demo',
   title:'What happens when someone changes their vote?',
   story:'I worked on a mobile discussion app where people shared ideas in groups called spheres. I recovered the original screens and rebuilt the voting flow so you can try both sides of the conversation.',
   action:'Join a room',hint:'Post an idea as Mina. Switch to Owen to vote, then change his vote.',
   outcome:'The chart changes immediately. A changed vote replaces the old choice and the total stays the same.',
   technical:'The recovered React Native screens show the original ballot, idea composer and live sphere. The browser version keeps one vote per participant per idea and separates the rooms. It also lets you see why authors cannot vote on their own posts.',
   scope:'The archive contains May 2021 development screens. The later public listing documents a different point in the product’s history. Participants and votes in this reconstruction exist only in the current tab.',
   more:['View the archived screens','https://github.com/danieldemissietadesse/hilm-studio/tree/main/archive'],
   source:'site/room.mjs',test:'test.mjs',stack:'React Native archive · JavaScript',alt:'Hilm voting screen showing a public library proposal and a circular chart for the group.'
 },
 {
   slug:'inspection-desk',name:'Inspection Desk',type:'Manufacturing',label:'Independent experiment',
   title:'Can this order leave the shop?',
   story:'A repeat order for 36 parts has a new inspection requirement. I built a workspace that links each answer to the exact row, drawing or shift note behind it.',
   action:'Check job 1842',query:'?scenario=inspection',hint:'Change Missing photo to Photo attached, then Quality signed. Try Records conflict next.',
   outcome:'A photo alone leaves the job on hold. The signed example clears inspection. Contradictory records send it back for review.',
   technical:'I linked the drawing, traveler, quote, shift note and inspection checklist. The reader validates each sample CSV against this job and revision. A separate worksheet shows that 36 units at the previous $148 rate would total $5,328.',
   scope:'A fictional shop and prepared documents. The graph links are curated. Search and decision rules run locally. This example cannot approve a shipment or write to a factory system.',
   more:['Download offline edition','/showcase/inspection-desk/inspection-offline.zip'],
   source:'dist/release.js',test:'tests/release.test.js',stack:'JavaScript · Document retrieval · CSV',alt:'Inspection Desk with a sample impeller drawing, job assistant and source inspector.'
 },
 {
   slug:'betoch-approvals',name:'Betoch',type:'Property management',label:'Recovered backend · Public example',
   title:'Can the wrong owner approve a repair?',
   story:'A manager needs a decision on a leaking pump. I built an approval process that checks which property a repair belongs to and who has authority to act.',
   action:'Review a repair',hint:'Try as the other owner, then approve the repair as the owner of Olive Court.',
   outcome:'The first request is denied. The authorized decision records the owner, time and revision. A second request cannot silently overwrite it.',
   technical:'I recovered the original property management backend and extracted the approval rules. The public API checks the caller and ticket and rejects conflicting decisions. The tests include simultaneous requests and a forged identity.',
   scope:'The hosted example runs the service in the browser with two sample properties. The source includes a local HTTP server. The original tenant data and production integrations stay private.',
   source:'src/approvals.ts',test:'tests/http.test.ts',stack:'TypeScript · HTTP API',alt:'The Betoch owner portal showing an open maintenance quote and decision history.'
 },
 {
   slug:'galileo-audio-lab',name:'Galileo · Audio lab',type:'Machine learning',label:'Public-data study',
   title:'Can a model recognize a digit from a new speaker?',
   story:'My work on the Galileo Project led me to study how models learn from sound. For this independent experiment I compared two ways to recognize spoken digits, keeping each test speaker out of training.',
   action:'Listen and compare',hint:'Choose a speaker, play a digit and add noise. Compare the two predictions.',
   outcome:'Across 3,000 recordings, the Kolmogorov–Arnold network scored 75.84% on clean audio. The conventional network scored 76.19%. The new approach showed no advantage here.',
   technical:'Both models use the same acoustic features. I compared learned spline functions against a conventional neural network over six held-out speakers and three training seeds. The repository includes the training script, predictions and reproducible data download.',
   scope:'This study uses the Free Spoken Digit Dataset. It contains no observatory recordings or institutional results. A single recording illustrates model behavior. The reported scores aggregate all 36 fits.',
   source:'benchmark.py',test:'tests/test_lab.py',stack:'Python · NumPy · Browser inference',alt:'Spoken digit comparison with an audio waveform, frequency spectrum and two model predictions.'
 },
 {
   slug:'vervet-regtest',name:'Vervet Computation',type:'Infrastructure',label:'Field case · Lab reconstruction',
   title:'A site is back online. Is it ready for work?',
   story:'I founded Vervet and set up a private network for distributed Bitcoin mining at three sites in Ethiopia. I rebuilt an outage scenario to show how a returning machine catches up with its peers.',
   action:'Replay the outage',hint:'Press Play run. Watch the number of online nodes and the height of the chain.',
   outcome:'One site goes offline at block 12. The others reach 16. The returning site verifies the same block before taking more work. All three finish at block 20.',
   technical:'A Python controller starts three independent Bitcoin Core processes, assigns work and stops one worker. It verifies the exact block hash across the active nodes at each step. The viewer replays data captured from a real local run.',
   scope:'The field experience dates to 2022–24. This recreation uses fictional names and an isolated Bitcoin test network. It runs without real funds, production hardware or historical performance data.',
   source:'fleet.py',test:'test_fleet.py',stack:'Python · Bitcoin Core · Regtest',alt:'A network diagram with one site offline and two nodes at block 16.'
 },
 {
   slug:'asymmetric-lab',name:'Asymmetric',type:'Data systems',label:'Synthetic case study',
   title:'Which of two conflicting reports should you trust?',
   story:'I built a graph to connect related signals and trace where they came from. In this example, a port delay of at least 48 hours appears more likely than a delay of at least 24 hours.',
   action:'Trace the reports',hint:'Follow the delay signals. Step through the late report and the correction.',
   outcome:'The two estimates disagree by 13 percentage points. An older observation arrives late, but the warning stays visible until the correct record is updated.',
   technical:'I extracted the original graph and event log, then created a small logistics scenario. The example separates related signals from explicit constraints. A path suggests a connection. The timing rule is what proves the two figures cannot both be right.',
   scope:'The port, observations and probability estimates are fictional. The exercise uses no accounts, live markets or trading connections.',
   source:'build.py',test:'tests/test_replay.py',stack:'Python · Graph traversal · Event log',alt:'A graph of fictional shipping indicators with a timeline of changes.'
 },
 {
   slug:'campus-exchange',name:'Campus Exchange',type:'Marketplace',label:'Interactive demo',
   title:'Can a buyer and seller arrange a pickup?',
   story:'I built a student marketplace for listing, finding and exchanging used items. The demo lets you switch between buyer and seller so you can follow a conversation from both sides.',
   action:'Browse the market',hint:'Choose the yellow desk lamp, message its seller, then switch to Eli and open the inbox.',
   outcome:'The seller sees the buyer’s message and can reply. Listing, search, saved items and message history work together in one sample marketplace.',
   technical:'I separated the sample experience from the Firebase-backed application. Tests exercise search, saved listings, photo uploads, messages, selling and relisting. The server tests also run against a local Firestore emulator.',
   scope:'The public demo uses fictional accounts and browser storage. It sends no messages to real students. The repository documents the separate backend setup.',
   more:['Open the standalone site','https://campus-exchange-4323b.web.app/'],
   source:'src/lib/market.js',test:'tests/systems/marketplace.test.js',stack:'Next.js · Express · Firebase',alt:'The marketplace grid with an illustrated yellow lamp, camera, chair and textbooks.'
 }
]
