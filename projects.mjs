export const projects = [
 {
   slug:'corello-custom-demo',name:'Corello.ai Custom Demo',type:'Manufacturing',label:'Independent prototype · Fictional shop',
   title:'What does the next shift need to know?',
   story:'I built this demo while exploring a role at Corello.ai. A drawing has changed and the new inspection photo is missing. I wanted to see how the same shop records could guide an operator, a quality lead and an estimator.',
   action:'Try the shift handoff',query:'?view=handoff&role=quality&compareTo=pending',hint:'Compare the missing photo with a photo awaiting sign-off. Switch to Estimator and change the quantity to 48.',
   outcome:'A photo alone leaves the job on hold. A signed inspection clears it. The estimator can trace a $7,104 estimate to the prior price of $148 per part.',
   technical:'I built an interface and a versioned HTTP API that read the same job records. The service checks the drawing revision and inspection evidence, then returns a role-specific handoff with sources. The comparison endpoint explains how the decision changes when a record changes.',
   scope:'I made this independent experiment to study Corello’s public product direction. The live example runs locally in the browser. The repository includes a runnable API. All job data is fictional and there is no connection to Corello systems.',
   more:['Download offline edition','/showcase/corello-custom-demo/inspection-offline.zip'],
   source:'server/http.js',test:'tests/api.test.js',stack:'JavaScript · HTTP API · Document retrieval',alt:'Corello.ai Custom Demo with a quality handoff and the source records for a sample manufacturing order.'
 },
 {
   slug:'locallens-orders',name:'LocalLens',type:'Business networks',label:'Persistent agents · Simulated agreements',
   title:'Can three local businesses all come out ahead?',
   story:'LocalLens is a persistent network of business agents. A shared view shows where different businesses can help each other. Here, a venue needs brunch, a bakery has a delivery route and a café has spare capacity.',
   action:'Explore the network',hint:'Approve as the venue. Reload to see the decision persist. Veto as the café, move coffee readiness to 08:15 and revise the terms.',
   outcome:'The agents propose a shared trip worth $75 across the three businesses. When coffee misses pickup, separate deliveries leave $50 in projected gains. Each owner gets another say.',
   technical:'I built a planner that checks supply, schedules and each participant’s alternative. The agents split the projected surplus and reject proposals that leave anyone worse off. The shared event history preserves decisions and invalidates approvals when terms change.',
   scope:'The demo uses deterministic agents and fictional businesses. History persists in this browser. The gains are simulations. In the delivery review below, a shortage tests what happens after agreement.',
   source:'src/network.ts',test:'tests/network.test.ts',stack:'TypeScript · Agent coordination · Order processing',alt:'LocalLens network comparing the venue, bakery and café with separate gains and consent controls.'
 },
 {
   slug:'hilm-studio',name:'Helm · Idea Bank',type:'Product',label:'Idea bank · Recovered Hilm screens',
   title:'Do ideas have value?',
   story:'If an idea has value, how much belongs to the words that compose it? Helm breaks ideas into letters, words and phrases. Give a token one of your ten credits, then follow it into other ideas.',
   action:'Open the idea bank',hint:'Give a credit to “public libraries”. Trace it across rooms. Try assigning a credit to a whole idea instead, then cast a free vote.',
   outcome:'A shared phrase carries its value wherever it appears. A vote belongs to one proposal. You can compare what people support with what they choose to spend scarce credits on.',
   technical:'I built an index of text tokens and their occurrences, a budget for each participant and an independent voting system. The archive preserves screens from Hilm, the original mobile project.',
   scope:'This new browser study explores the underlying idea. The example uses fictional credits, people and votes. It resets on reload. The historical React Native screens are available separately.',
   more:['View the archived screens','https://github.com/danieldemissietadesse/hilm-studio/tree/main/archive'],
   source:'site/bank.mjs',test:'test.mjs',stack:'Tokenization · JavaScript · React Native archive',alt:'Helm idea bank with a phrase shared by multiple ideas and a ten-credit budget.'
 },
 {
   slug:'betoch-approvals',name:'Betoch',type:'Property management',label:'AI-native property management',
   title:'From a tenant’s message to a repair.',
   story:'I built Betoch as an AI-native property management system. A tenant describes a problem in their own words. Betoch suggests the category, urgency and matching repair, then routes the quote to the owner who can authorize it.',
   action:'Try the maintenance inbox',hint:'Choose Lobby door and review the quote. Try approving it as the wrong owner, then switch back.',
   outcome:'The owner of another property cannot approve the work. When details don’t match the property, Betoch sends the case to a manager for review.',
   technical:'A small text classifier runs on the device. Separate rules check priority, ticket scope, ownership and revisions. I recovered the original backend and published a separate, tested approval service with an HTTP adapter.',
   scope:'The model learned from 20 fictional examples. It suggests a route and cannot approve a repair. The public demo uses simulated accounts. Resident records and operational systems remain private.',
   source:'src/triage.ts',test:'tests/triage.test.ts',stack:'TypeScript · Naive Bayes · HTTP API',alt:'Betoch classifies a tenant’s repair request and shows the reasoning and matching quote.'
 },
 {
   slug:'galileo-audio-lab',name:'Galileo · Audio Lab',type:'Machine learning',label:'Research archive · Reproducible experiments',
   title:'What flew overhead?',
   story:'At the Galileo Project I processed microphone recordings, compared models for recognizing sounds and explored how microphones estimate direction. Hear a flyover, add noise and see how the models change their minds.',
   action:'Listen and compare',hint:'Try the airliner at 10 dB. Compare the convolutional KAN with the transformer. Then change one microphone’s clock.',
   outcome:'On Google AudioSet, the transformer ranked aircraft sounds best. In a separate four-microphone simulation, a spline KAN reduced average direction error from 2.24° to 1.92° compared with an MLP.',
   technical:'I recovered four historical confusion matrices and the model input layouts. The new pipeline uses TensorFlow to read AudioSet and encode WAVs. Six PyTorch models train across three seeds. The repository includes checkpoints, per-class metrics and a separate time-delay experiment.',
   scope:'The 2025 matrices preserve aggregate counts. The new AudioSet benchmark, public listening samples and simulated locations are separate from the observatory data. These tests do not establish flight speed.',
   source:'research/train.py',test:'tests/test_research.py',stack:'PyTorch · TensorFlow · AudioSet · Signal processing',alt:'Measured audio model scores next to a waveform and spectrogram of an airliner flying overhead.'
 },
 {
   slug:'asymmetric-lab',name:'Asymmetric',type:'Trading systems',label:'Trading system · Paper simulation',
   title:'When should a trading system pass?',
   story:'I built Asymmetric to connect market evidence, forecasts and trading decisions. A forecast says an index may touch a threshold. The contract pays only if the index closes at or above it. That one word changes the trade.',
   action:'Replay the trade',hint:'Inspect the 13-point forecast conflict, move through the late report and correction, then lower the risk cap.',
   outcome:'A stale report cannot clear the conflict. Once corrected, a simulated position of 25 contracts puts $6.75 at risk including fees. A lower limit can block the trade again.',
   technical:'I connected the original evidence graph and event log to a synthetic market. The system checks the definition of each event, the order of observations, the quoted price and the position limit before showing a paper trade.',
   scope:'All prices, forecasts and events are fictional. This exercise sends no orders, uses no real funds and reports no historical returns.',
   source:'build.py',test:'tests/test_replay.py',stack:'Python · Event contracts · Risk controls',alt:'Asymmetric signal graph showing why a simulated trading position is blocked.'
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
   slug:'updraft-cnn',name:'Updraft · CNN',type:'Reinforcement learning',label:'Neural pilot · Playable experiment',
   title:'Can you outfly a neural network?',
   story:'I wrote a convolutional neural network to play Flappy Bird. Updraft brings my original learning code into a new flight game. Race a glider through twelve rings, watch the pilot’s decisions or train your own.',
   action:'Race the CNN',hint:'Watch the CNN, then start a race and tap to climb. Open the training panel to watch a fresh pilot learn.',
   outcome:'Across 64 held-out courses, the trained pilot averaged 11.97 of 12 rings. The same network before training averaged 1.59.',
   technical:'I implemented the convolution, backpropagation, optimizer and Double DQN learning loop in TypeScript. The model reads a small occupancy grid plus four flight measurements. Replay and a target network help it learn from past attempts.',
   scope:'The historical project supplied the learning code. The scenery, controls and benchmark courses belong to this new game. The scores apply to these simulated courses.',
   source:'src/dqn.ts',test:'tests/pilot.test.mjs',stack:'TypeScript · Deep reinforcement learning · Canvas',alt:'Two gliders racing through illuminated rings over mountains with a live view of the neural pilot.'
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
