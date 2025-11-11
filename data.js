/// data.js — careers (56), questions (15), weights (15 x 56)
window.DP = (function(){
  const careers = [
    {id:1, name:"Software Engineer", desc:"Logic, coding, problem solving.", detail:"Develop software applications; debug and optimize code; skills: C/C++, Java, Python, data structures, algorithms."},
    {id:2, name:"Web Developer", desc:"Websites & frontend/backend.", detail:"Build websites, responsive design, JS/HTML/CSS frameworks; skills: React, Node, APIs."},
    {id:3, name:"Game Developer", desc:"Games & interactive systems.", detail:"Design & code games, gameplay systems, graphics, engines like Unity/Unreal."},
    {id:4, name:"Graphic Designer", desc:"Visual design & branding.", detail:"Design logos, posters, UI; tools: Photoshop, Illustrator; portfolio focused."},
    {id:5, name:"UI/UX Designer", desc:"User experience & interface design.", detail:"Wireframes, prototypes, user research, interaction design, usability testing."},
    {id:6, name:"Data Scientist", desc:"Data analysis & ML.", detail:"Analyze datasets, build ML models, statistics and Python/R skills."},
    {id:7, name:"AI Engineer", desc:"AI models & production.", detail:"Develop machine learning and AI pipelines, model deployment."},
    {id:8, name:"Cyber Security Expert", desc:"Security & ethical hacking.", detail:"Pen tests, security audits, network defense, incident response."},
    {id:9, name:"Software Tester", desc:"QA & testing.", detail:"Manual & automated testing, test cases, CI/CD integration."},
    {id:10, name:"Mobile App Developer", desc:"Mobile apps (Android/iOS).", detail:"Build mobile applications, UI, native & cross-platform frameworks."},
    {id:11, name:"Mechanical Engineer", desc:"Machines & design.", detail:"Design mechanical systems, CAD, manufacturing processes."},
    {id:12, name:"Electrical Engineer", desc:"Circuits & electronics.", detail:"Design circuits, PCB, power systems, electronics troubleshooting."},
    {id:13, name:"Civil Engineer", desc:"Structures & construction.", detail:"Design buildings, bridges, project management, surveying."},
    {id:14, name:"Chemical Engineer", desc:"Industrial chemistry & processes.", detail:"Process design, chemical production, safety management."},
    {id:15, name:"Architect", desc:"Building design.", detail:"Architectural planning, drafting, design coordination."},
    {id:16, name:"Doctor (MBBS)", desc:"Medical diagnosis & treatment.", detail:"Clinical practice, diagnose & treat patients, medical ethics."},
    {id:17, name:"Nurse", desc:"Patient care & support.", detail:"Patient monitoring, care plans, bedside skills."},
    {id:18, name:"Pharmacist", desc:"Medicines & formulation.", detail:"Dispense medicines, pharmacology knowledge, patient counseling."},
    {id:19, name:"Dentist", desc:"Oral health & treatment.", detail:"Dental procedures, oral surgery basics, patient care."},
    {id:20, name:"Veterinarian", desc:"Animal health care.", detail:"Diagnose & treat animals, surgeries, veterinary medicine."},
    {id:21, name:"Psychologist", desc:"Mental health & counseling.", detail:"Therapy, assessments, behavior analysis, counseling."},
    {id:22, name:"Psychiatrist", desc:"Medical mental health.", detail:"Medical diagnosis of mental disorders, therapy, medication."},
    {id:23, name:"Teacher", desc:"Teaching & mentoring.", detail:"Plan lessons, teach students, evaluate learning."},
    {id:24, name:"Professor / Researcher", desc:"Academic research & teaching.", detail:"Conduct research, publish papers, teach at university level."},
    {id:25, name:"Economist", desc:"Markets & policy.", detail:"Economic analysis, forecasting, policy advisory."},
    {id:26, name:"Accountant", desc:"Finance & bookkeeping.", detail:"Manage books, taxes, financial statements."},
    {id:27, name:"Banker", desc:"Bank operations & finance.", detail:"Lending, operations, financial products."},
    {id:28, name:"Business Manager", desc:"Leadership & operations.", detail:"Manage teams, strategy, operations management."},
    {id:29, name:"Entrepreneur", desc:"Startups & business creation.", detail:"Build startups, find product-market fit, manage growth."},
    {id:30, name:"Human Resource Manager", desc:"People & recruitment.", detail:"Recruitment, employee relations, HR policies."},
    {id:31, name:"Digital Marketer", desc:"Online marketing & growth.", detail:"SEO, ads, social media, analytics."},
    {id:32, name:"Content Creator / YouTuber", desc:"Video & content production.", detail:"Video production, editing, content strategy, audience growth."},
    {id:33, name:"Photographer", desc:"Photography & editing.", detail:"Photoshoots, editing, lighting and composition."},
    {id:34, name:"Animator", desc:"Animation & motion design.", detail:"2D/3D animation, storytelling, rigging."},
    {id:35, name:"3D Model Artist", desc:"3D modelling & assets.", detail:"Modeling, texturing, rendering for games/film."},
    {id:36, name:"Video Editor", desc:"Editing & storytelling.", detail:"Edit footage, color grading, motion graphics."},
    {id:37, name:"Fashion Designer", desc:"Clothing design & trends.", detail:"Design garments, pattern making, styling."},
    {id:38, name:"Interior Designer", desc:"Interior spaces & styling.", detail:"Space planning, color, materials."},
    {id:39, name:"Chef", desc:"Culinary arts.", detail:"Menu creation, cooking techniques, kitchen management."},
    {id:40, name:"Hotel Manager", desc:"Hospitality operations.", detail:"Manage hotel operations, guest experience."},
    {id:41, name:"Event Planner", desc:"Event management.", detail:"Plan events, logistics, vendor coordination."},
    {id:42, name:"Travel Guide / Agent", desc:"Travel & tours.", detail:"Tour planning, guiding, travel logistics."},
    {id:43, name:"Social Worker", desc:"Community & welfare.", detail:"Support communities, welfare projects."},
    {id:44, name:"Police Officer", desc:"Law enforcement.", detail:"Public safety, investigations, patrols."},
    {id:45, name:"Army Officer", desc:"Defense & leadership.", detail:"Military leadership, operations."},
    {id:46, name:"Pilot", desc:"Aviation & flying.", detail:"Fly aircraft, navigation, aviation safety."},
    {id:47, name:"Sports Coach", desc:"Athlete training & strategy.", detail:"Train athletes, tactics, fitness."},
    {id:48, name:"Fitness Trainer", desc:"Health & training.", detail:"Design workouts, coach clients."},
    {id:49, name:"Musician", desc:"Music & performance.", detail:"Compose and perform music."},
    {id:50, name:"Actor / Performer", desc:"Acting & expression.", detail:"Act on stage/film, perform."},
    {id:51, name:"Script Writer", desc:"Writing for screen/stage.", detail:"Write scripts, storytelling, dialogue."},
    {id:52, name:"Journalist", desc:"Reporting & writing.", detail:"Investigate and report news, articles."},
    {id:53, name:"Real Estate Agent", desc:"Property sales & listing.", detail:"Sell/buy properties, client relations."},
    {id:54, name:"Dentist (specialized)", desc:"Specialized dental care.", detail:"Advanced dentistry and treatment."},
    {id:55, name:"Veterinary Specialist", desc:"Advanced animal care.", detail:"Specialized vet care."},
    {id:56, name:"Librarian", desc:"Library & information science.", detail:"Manage collections, information services."}
  ];

  const questions = [
    "Do you enjoy mathematics?",
    "Do you like coding and problem solving?",
    "Do you enjoy drawing or designing?",
    "Are you good at communication?",
    "Do you like helping people?",
    "Do you enjoy experiments or scientific research?",
    "Do you like managing or leading a team?",
    "Are you interested in business?",
    "Do you enjoy writing or reporting?",
    "Do you like working with machines or electronics?",
    "Do you enjoy teaching others?",
    "Are you interested in health & medicine?",
    "Do you enjoy sports & physical training?",
    "Do you enjoy creative arts (music, acting, photography)?",
    "Do you enjoy planning & organizing events?"
  ];

  // weights[questionIndex][careerIndex] -> 15 x 56
  // I used a mapping inspired by your C program; you can replace these numbers with your exact C matrix later.
  const weights = [
    // Q1: mathematics
    [2,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // Q2: coding
    [3,2,0,0,1,3,2,1,2,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // Q3: drawing/design
    [0,0,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,3,3,3,3,3,3,3,2,2,3,3,2,0,0,0,3,3,3,3,3,3,3,2,2,0],
    // Q4: communication
    [0,0,0,2,1,0,0,0,3,1,0,0,0,0,0,0,0,0,0,0,3,2,3,2,2,2,2,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,2,3,3,3,0,0,0,0,0,0,0,0,0,2],
    // Q5: helping people
    [0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,3,3,3,2,3,3,3,2,0,0,0,0,0,0,0,0,3,0,0,3,3,2,2,3,3,0,0,3,3,3,3,0,0,3,3,3,3,3,3,3,3],
    // Q6: experiments/research
    [0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,2,3,0,3,3,0,0,0,0,0,0,0,0,0,3,3,3,2,0,0,3,0,3,3,0,0,0,0,3,3,3,0,0,0,0],
    // Q7: managing/leading
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,2,3,2,3,3,3,3,0,0,0,0,0,0,0,0,0,3,2,0,0,3,3,3,3,3,3,2,3,3,0,3,0],
    // Q8: interested in business
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,3,3,0,0,3,2,3,3,3,3,3,3,3,3,3,3],
    // Q9: writing/reporting
    [0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,0,0,3,3,3,3,3,3,0,0,3,3,3,3,3,3,3,3],
    // Q10: machines/electronics
    [0,0,0,0,0,0,0,0,0,0,3,3,3,3,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // Q11: teaching
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // Q12: health & medicine
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,0,0,0,0,0,0,0,0,3,3,3,0,3,3,3],
    // Q13: sports & physical training
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,0,0,0,0,3,3,3,3,3,3,0,0,0,0,0,0],
    // Q14: creative arts
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
    // Q15: planning & organizing events
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3]
  ];

  // ensure each weights row has length 56
  for(let i=0;i<weights.length;i++){
    while(weights[i].length < 56) weights[i].push(0);
  }

  return { careers, questions, weights };
})();
