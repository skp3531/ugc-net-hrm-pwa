const fs = require('fs');
const path = require('path');

const rawQuestions = [
  {
    "num": 1,
    "topic": "Scientific Management & Gilbreths",
    "text": "Frank Gilbreth is known primarily for his work on ______.",
    "options": {
      "A": "Time and Motion Studies",
      "B": "Theory of Bureaucracy",
      "C": "Hawthorne Effect",
      "D": "Management by Objectives"
    },
    "answer": "A",
    "explanation": "Frank B. Gilbreth, along with his wife Lillian Gilbreth, is best known for pioneering Time and Motion Studies, a technique used to analyze and improve work efficiency. Their studies focused on breaking down work tasks into small, measurable motions to identify unnecessary movements and reduce fatigue, thereby increasing productivity. This work laid the foundation for Scientific Management, initially developed by Frederick W. Taylor. (B) Theory of Bureaucracy was proposed by Max Weber. (C) Hawthorne Effect was discovered by Elton Mayo during the Hawthorne experiments. (D) Management by Objectives (MBO) was introduced by Peter F. Drucker."
  },
  {
    "num": 2,
    "topic": "Executive Functions & Chester Barnard",
    "text": "Who among the following is the author of the book \"The Functions of the Executive\", 1938?",
    "options": {
      "A": "Peter F. Drucker",
      "B": "Henri Fayol",
      "C": "Chester Barnard",
      "D": "Robert Waterman"
    },
    "answer": "C",
    "explanation": "Chester I. Barnard authored the influential book \"The Functions of the Executive\" (1938), which is considered a classic in management and organizational theory. In this work, Barnard analyzed how organizations function as cooperative systems and emphasized the importance of leadership, communication, and the willingness to cooperate among members. He viewed the executive's main roles as: maintaining a system of communication, securing essential services from individuals, and formulating organizational purposes and objectives."
  },
  {
    "num": 3,
    "topic": "Hawthorne Studies & Bank Wiring Room",
    "text": "Which among the following is a breakthrough finding of the \"Bank Wiring Observation Room\" experiment?",
    "options": {
      "A": "Those who produced less than the group norms were reported to supervisors.",
      "B": "Those workers who tried to produce more than the group norms were punished by the group in several ways.",
      "C": "Those workers who produced more than the group were appreciated by the group members.",
      "D": "Those workers who produced as per group norms were less consistent in their productivity."
    },
    "answer": "B",
    "explanation": "The Bank Wiring Observation Room experiment was a part of the Hawthorne Studies conducted at the Western Electric Company (USA) by Elton Mayo and his associates. This phase aimed to study social relationships and group behaviour among workers. The key finding was that informal group norms strongly influenced individual productivity. Workers informally agreed on an acceptable level of output (a \"group norm\"), and those who tried to produce more than this norm were pressured or punished (called \"rate busters\"), those who produced less were also criticized, and the group valued cooperation and harmony over individual performance. This showed that social factors and group dynamics, not just financial incentives, significantly impact productivity—a major insight that contributed to the development of the Human Relations Movement."
  },
  {
    "num": 4,
    "topic": "Management Approaches & Contingency Theory",
    "text": "The Contingency approach is also known as ______.",
    "options": {
      "A": "Systems Approach",
      "B": "Qualitative Approach",
      "C": "Behavioural Approach",
      "D": "If-then Approach"
    },
    "answer": "D",
    "explanation": "The Contingency Approach to management is also known as the \"If-Then Approach\" because it suggests that \"if\" a particular situation exists, \"then\" a specific managerial action is most appropriate. This approach rejects the idea of a single best way to manage (as proposed by classical theorists) and emphasizes that the effectiveness of a management style or organizational structure depends on the specific context or situation—such as the nature of the task, the environment, technology, or employee behaviour."
  },
  {
    "num": 5,
    "topic": "Personality Testing & Thematic Apperception Test",
    "text": "In the Thematic Apperception Test (TAT) the interview candidate is asked to ______.",
    "options": {
      "A": "Handwrite a story based on a series of scenes/pictures.",
      "B": "Describe what he/she visualizes in a series of ambiguous inkblots.",
      "C": "Reflect on scenarios close to workplace situations.",
      "D": "Look at a series of ambiguous scenes and tell a story describing the scene"
    },
    "answer": "D",
    "explanation": "The Thematic Apperception Test (TAT) is a projective psychological test developed by Henry A. Murray and Christiana D. Morgan at Harvard University. In this test, the candidate is shown a series of ambiguous pictures or scenes (usually depicting people in various situations) and is asked to create a story about what is happening in each picture—including what led up to the scene, what the characters are thinking and feeling, and how the situation will end. The purpose is to uncover the individual's underlying motives, drives, emotions, and personality traits, particularly their needs for achievement, power, and affiliation."
  },
  {
    "num": 6,
    "topic": "Recruitment Process Outsourcing (RPO)",
    "text": "Which of the following is true about Recruitment Process Outsourcing (RPO)?",
    "options": {
      "A": "It uses only employee referrals for sourcing candidates.",
      "B": "It uses only e-recruitment services for identifying the candidates.",
      "C": "It includes outsourcing of all recruitment activities for at least some levels of employees.",
      "D": "It sources candidates only through employment exchanges."
    },
    "answer": "C",
    "explanation": "Recruitment Process Outsourcing (RPO) is a form of Business Process Outsourcing (BPO) where an organization transfers all or part of its recruitment functions to an external service provider. In RPO, the external firm manages activities such as job profiling and advertisement, candidate sourcing and screening, interview scheduling and coordination, and offer management and onboarding support. This helps companies reduce recruitment costs, improve hiring efficiency, and focus on core business activities."
  },
  {
    "num": 7,
    "topic": "Selection & Assessment Centres",
    "text": "In the context of the selection process the 'assessment centre' is a ______.",
    "options": {
      "A": "Technique for selecting and promoting managers",
      "B": "Location for measuring managerial health concerns",
      "C": "Personality test for assessing senior level executives",
      "D": "Fitness assessment technique for employees in IT sector"
    },
    "answer": "A",
    "explanation": "An Assessment Centre is a comprehensive evaluation technique used primarily for selecting, promoting, and developing managerial and executive-level employees. In this method, candidates participate in a series of simulations, exercises, and tests designed to evaluate their managerial potential, interpersonal skills, leadership abilities, and decision-making capabilities. Common activities include group discussions and case studies, in-basket (in-tray) exercises, role plays and simulations, and interviews and psychometric tests. These are observed by trained assessors who rate participants on specific competencies such as leadership, communication, teamwork, and problem-solving."
  },
  {
    "num": 8,
    "topic": "Diversity, Equity & Inclusion (DEI)",
    "text": "After Donald Trump took over as president of the USA for the second term he signed which of the following memorandums that is expected to have a cascading effect across global workplaces?",
    "options": {
      "A": "A memorandum removing racial Diversity, Equity and Inclusion (DEI) from Foreign Service.",
      "B": "A memorandum prioritizing racist based recruitments on merit.",
      "C": "A memorandum prioritizing gender sensitivity in educational institutes.",
      "D": "A memorandum for both public and private institutions to remove affirmative action."
    },
    "answer": "A",
    "explanation": "After beginning his second term in January 2025, Donald Trump signed executive orders to dismantle Diversity, Equity, and Inclusion (DEI) policies across the federal government. This action is expected to have a cascading effect beyond public institutions, particularly impacting U.S. government contractors and potentially influencing private companies globally. The memorandum expected to have this broad impact is option (A): A memorandum removing racial Diversity, Equity and Inclusion (DEI) from Foreign Service."
  },
  {
    "num": 9,
    "topic": "International HRM Dimensions (Dowling & Welch)",
    "text": "Which is not one of the three dimensions of IHRM according to Peter J. Dowling and Denice E. Welch?",
    "options": {
      "A": "Three human resource activities (procurement, allocation and utilization)",
      "B": "Three national categories (host country, parent country and third country)",
      "C": "Three categories of employees (HCNs, PCNs, TCNs)",
      "D": "Three Cs of HRM (competence, commitment, culture)"
    },
    "answer": "D",
    "explanation": "According to Peter J. Dowling and Denice E. Welch, International Human Resource Management (IHRM) involves managing people across international boundaries. They identified three key dimensions of IHRM: (1) Three HR Activities — Procurement, Allocation, and Utilization of human resources; (2) Three National Categories — Parent-country, Host-country, and Third-country nationals involved in international operations; (3) Three Categories of Employees — PCNs (Parent Country Nationals), HCNs (Host Country Nationals), and TCNs (Third Country Nationals). Option (D), Three Cs of HRM (competence, commitment, culture), is not part of Dowling and Welch's model; it relates to Storey's framework for HRM effectiveness in domestic contexts."
  },
  {
    "num": 10,
    "topic": "Strategic HRM & Dave Ulrich Framework",
    "text": "Which is not a part of Dave Ulrich's HR framework?",
    "options": {
      "A": "Strategic partner",
      "B": "Change agent",
      "C": "Employee champion",
      "D": "Multicultural teams"
    },
    "answer": "D",
    "explanation": "Dave Ulrich's HR Model identifies four key roles for Human Resource professionals: (1) Strategic Partner — Aligning HR strategies with business objectives to ensure long-term success; (2) Change Agent — Managing transformation and ensuring smooth organizational change; (3) Administrative Expert (or Functional Expert) — Improving efficiency in HR processes and systems; (4) Employee Champion (or Employee Advocate) — Representing employee needs and ensuring engagement and motivation. Later, Ulrich added the fifth role — Human Capital Developer. Option (D), Multicultural teams, is not part of Dave Ulrich's HR framework; it is a concept in International HRM (IHRM)."
  },
  {
    "num": 11,
    "topic": "Positive Organizational Behaviour (POB)",
    "passage": {
      "title": "Read the passage carefully and answer the questions:",
      "paragraphs": [
        "A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB. It studies how organizations develop human strengths, foster vitality and resilience and unlock potential—it studies what is good about them. The aim is to create a positive work environment for its employees. Some key topics in positive OB research are engagement, hope, optimism and resilience. Positive organizational scholars have studied a concept called 'reflected best-self' by asking employees to think about when they were at their personal best in order to understand how to exploit their strengths. Although positive organizational scholarship does not deny the value of the negative (such as critical feedback) it does challenge researchers to exploit employees' strengths rather than dwell on their limitations. One aspect of a positive work environment is the organization's culture that influences employee behaviour strongly."
      ]
    },
    "text": "As per the passage, which of the following is NOT a part of positive OB?",
    "options": {
      "A": "It pushes researchers to exploit employees' strengths",
      "B": "It pushes researchers to dwell on employees' limitations",
      "C": "It studies how organizations foster vitality and unlock potentials",
      "D": "It studies what is good about organizations"
    },
    "answer": "B",
    "explanation": "Positive Organizational Behaviour challenges researchers to exploit employees' strengths rather than dwell on their limitations. Hence, option (B) represents what is not a part of positive OB."
  },
  {
    "num": 12,
    "topic": "MNC Cultural Orientations (EPRG Framework)",
    "text": "Which are the four cultural predispositions of MNCs?",
    "options": {
      "A": "Regional, state, national and international",
      "B": "Culture, language, region and religion",
      "C": "Ethnocentric, polycentric, regiocentric and geocentric",
      "D": "Culture, region, regulation and market"
    },
    "answer": "C",
    "explanation": "The four cultural predispositions (management orientations) of Multinational Corporations (MNCs) were proposed by Howard V. Perlmutter in his famous EPRG Framework: (1) Ethnocentric Orientation — Headquarters' culture and policies dominate; home-country practices are considered superior; (2) Polycentric Orientation — Each host country is treated as unique; subsidiaries operate based on local culture and practices; (3) Regiocentric Orientation — Operations are organized by geographic regions allowing regional coordination; (4) Geocentric Orientation — A truly global approach where the best talent and practices are chosen from anywhere in the world."
  },
  {
    "num": 13,
    "topic": "Employee On-boarding & Socialization",
    "text": "Which of the following is typically the first HR intervention with employee upon joining an organisation?",
    "options": {
      "A": "Mentoring",
      "B": "Medical examination",
      "C": "Counselling",
      "D": "On-boarding"
    },
    "answer": "D",
    "explanation": "The first HR intervention after an employee joins an organization is on-boarding (or orientation). It familiarizes the new hire with the company's culture, policies, team, and job responsibilities. This stage helps in reducing anxiety, improving retention, and speeding up adjustment to the new role. Mentoring and counselling come later as part of development and support processes, while medical examination usually occurs before joining as part of the selection process."
  },
  {
    "num": 14,
    "topic": "Employee Well-being & Workplace Trends",
    "text": "Which among the following is not a contributor to employee wellbeing at the workplace?",
    "options": {
      "A": "Gender sensitivity",
      "B": "Hybrid work",
      "C": "Moonlighting",
      "D": "Employee discipline"
    },
    "answer": "C",
    "explanation": "Employee well-being focuses on ensuring employees are physically, mentally, and emotionally healthy at work. Factors that contribute positively include gender sensitivity (promotes respect and inclusivity), hybrid work (supports flexibility and work-life balance), and employee discipline (ensures fairness and a positive environment). Moonlighting (holding a second job alongside the primary one) often causes stress, fatigue, and conflict of interest—hence, it reduces employee well-being."
  },
  {
    "num": 15,
    "topic": "Operant Conditioning & Behaviour Modification",
    "text": "Elimination of any reinforcement that is maintaining a behaviour is called:",
    "options": {
      "A": "Extinction",
      "B": "Punishment",
      "C": "Negative reinforcement",
      "D": "Looking busy"
    },
    "answer": "A",
    "explanation": "In Behavioural Psychology (based on B.F. Skinner's Operant Conditioning), Extinction refers to eliminating the reinforcement that maintains a particular behaviour. When a behaviour is no longer reinforced, it gradually decreases or disappears over time. Punishment means applying an unpleasant consequence to reduce a behaviour, while negative reinforcement means removing an unpleasant stimulus to strengthen a behaviour."
  },
  {
    "num": 16,
    "topic": "Leadership Theories & Trait Theory",
    "text": "______ theories of leadership consider personal qualities and characteristics that differentiate leaders from non-leaders.",
    "options": {
      "A": "Trait",
      "B": "Behavioural",
      "C": "Contingency",
      "D": "Situational"
    },
    "answer": "A",
    "explanation": "Trait theories of leadership focus on identifying the personal characteristics and qualities—such as confidence, integrity, intelligence, and charisma—that distinguish leaders from non-leaders. Behavioural theories focus on what leaders do, not who they are. Contingency/Situational theories emphasize matching leadership style to the situation."
  },
  {
    "num": 17,
    "topic": "Stress Management & Cognitive Appraisal",
    "text": "Which among the following moderates the relationship between potential stressors and experienced stress?",
    "options": {
      "A": "Individual's interpretation of a potential stress situation",
      "B": "Individual who possesses professional degree from reputed institutions",
      "C": "Individuals who are workaholics",
      "D": "Individuals who are able to devote maximum time to their work"
    },
    "answer": "A",
    "explanation": "According to the Cognitive Appraisal Theory of stress (Lazarus and Folkman), the individual's perception or interpretation of a situation determines whether it is experienced as stressful. The same event can cause high stress for one person but little or none for another, depending on how it is evaluated (as a threat or a challenge). Hence, interpretation moderates the relationship between stressors and experienced stress."
  },
  {
    "num": 18,
    "topic": "Industrial Relations Perspectives: Unitary vs Pluralist",
    "text": "The unitary approach to industrial relations views conflict as ______.",
    "options": {
      "A": "Inevitable",
      "B": "Desirable",
      "C": "Unnecessary",
      "D": "Beneficial"
    },
    "answer": "C",
    "explanation": "The Unitary approach to industrial relations views the organization as an integrated and harmonious system with a common goal. It assumes that employers and employees share the same interests, and conflicts are abnormal or unnecessary, arising only from poor communication or misunderstanding. In contrast, the Pluralistic approach sees conflict as inevitable and sometimes beneficial, while the Marxist approach considers conflict structural and inherent to capitalist systems."
  },
  {
    "num": 19,
    "topic": "Dunlop's Industrial Relations Systems Theory",
    "text": "In his systems framework, Dunlop analyses industrial relations as ______.",
    "options": {
      "A": "Working class has to join hands with intellectuals for a new order",
      "B": "Presence of non-violent communism",
      "C": "Co-existence of pessimistic and optimistic approaches",
      "D": "A subsystem of society"
    },
    "answer": "D",
    "explanation": "In his Systems Framework of Industrial Relations, John T. Dunlop (1958) viewed industrial relations as a subsystem of society. According to him, an industrial relations system consists of three key components: Actors (managers, workers and their representatives, and government agencies), Context (technology, market constraints, and power distribution in society), and Ideology (a shared set of beliefs that bind the system together)."
  },
  {
    "num": 20,
    "topic": "Code of Discipline in Industry (1958)",
    "text": "In which year was the code of discipline framed and introduced?",
    "options": {
      "A": "1942",
      "B": "1958",
      "C": "1960",
      "D": "1956"
    },
    "answer": "B",
    "explanation": "The Code of Discipline was formulated and adopted in 1958 during the 16th Session of the Indian Labour Conference. Its origin lies in the 15th Indian Labour Conference (1957), and it was finalized in 1958 under the guidance of Gulzari Lal Nanda, then Union Labour Minister. Its core principles included no strikes or lockouts without notice, no unilateral actions on industrial matters, using established machinery for dispute settlement, avoiding coercion or go-slow, and encouraging responsible trade unionism."
  },
  {
    "num": 21,
    "topic": "Trade Unions Act 1926: Amalgamation",
    "text": "Amalgamation of two or more trade unions requires approval from ______.",
    "options": {
      "A": "Only Registrar",
      "B": "At least 50% of the members of each union",
      "C": "All members of each union",
      "D": "The Central Government"
    },
    "answer": "B",
    "explanation": "Under the Trade Unions Act, 1926, any two or more Trade Unions may become amalgamated together as one Trade Union provided that the votes of at least 50% of the members of each or every Trade Union entitled to vote are recorded, and that at least 60% of the votes recorded are in favour of the proposal of amalgamation."
  },
  {
    "num": 22,
    "topic": "Forms of Industrial Action: Gherao",
    "text": "Confinement of managerial personnel in their offices by the agitating workers is known as ______.",
    "options": {
      "A": "Go-slow Strike",
      "B": "Gherao",
      "C": "Sit-down strike",
      "D": "Hunger Strike"
    },
    "answer": "B",
    "explanation": "Gherao is an Indian form of industrial protest in which workers physically surround and confine managerial personnel inside their offices or workplaces to press for their demands. Other options: (A) Go-slow strike — employees deliberately reduce work speed while remaining on duty; (C) Sit-down strike — workers stop working but stay at their workplace without leaving; (D) Hunger strike — workers fast to protest against management decisions."
  },
  {
    "num": 23,
    "topic": "Standing Orders Act 1946: Subsistence Allowance",
    "text": "Payment of subsistence allowance is dealt in which section of the Industrial Employment (Standing Orders) Act, 1946?",
    "options": {
      "A": "Section 10 (A)",
      "B": "Section 11 (1)",
      "C": "Section 15 (A)",
      "D": "Section 3 (2)"
    },
    "answer": "A",
    "explanation": "Under the Industrial Employment (Standing Orders) Act, 1946, Section 10A deals with payment of subsistence allowance to an employee who is suspended pending inquiry. The provision ensures that a suspended employee receives 50% of wages during the first 90 days of suspension, and 75% of such wages for the remaining period of suspension."
  },
  {
    "num": 24,
    "topic": "Industrial Disputes Settlement Machinery",
    "text": "Which among the following is not a method of settling industrial disputes without state intervention?",
    "options": {
      "A": "Collective bargaining without conciliation",
      "B": "Collective bargaining with conciliation",
      "C": "Voluntary arbitration",
      "D": "Compulsory conciliation and mediation"
    },
    "answer": "D",
    "explanation": "Methods of settling industrial disputes without state intervention include collective bargaining (direct negotiation between management and union) and voluntary arbitration (mutually agreed third-party settlement). In contrast, compulsory conciliation and mediation involve state intervention under the Industrial Disputes Act, 1947, where a government-appointed Conciliation Officer or Board of Conciliation intervenes to resolve disputes."
  },
  {
    "num": 25,
    "topic": "Industrial Disputes Act 1947: Second Schedule",
    "text": "The Second Schedule of the Industrial Dispute Act, 1947 deals with which of the following disputes within the jurisdiction of Labour Court?",
    "options": {
      "A": "Rights disputes",
      "B": "Interest disputes",
      "C": "Personal disputes",
      "D": "Civil court disputes"
    },
    "answer": "A",
    "explanation": "The Second Schedule of the Industrial Disputes Act, 1947 deals with matters within the jurisdiction of Labour Courts, which fall under the category of Rights Disputes (such as propriety/legality of orders under standing orders, discharge/dismissal of workmen, withdrawal of customary concessions, illegality of strike or lock-out). The Third Schedule deals with matters within the jurisdiction of Industrial Tribunals, classified as Interest Disputes (such as wages, allowances, hours of work, bonus, retrenchment)."
  },
  {
    "num": 26,
    "topic": "Factories Act 1948: Child Employment (Sec 67)",
    "text": "Which of the following is contained in section 67 of the Factories Act, 1948?",
    "options": {
      "A": "Restrictions on employment of woman",
      "B": "Prohibition of employment of young children",
      "C": "Restrictions on double employment",
      "D": "Prohibition on night work"
    },
    "answer": "B",
    "explanation": "Under Section 67 of the Factories Act, 1948: \"No child who has not completed his fourteenth year shall be required or allowed to work in any factory.\" This section prohibits employment of young children below 14 years, ensuring their protection and promoting education."
  },
  {
    "num": 27,
    "topic": "Mines Act 1952: Women Employment (Sec 46)",
    "text": "Which of the following is listed under section 46 of the Mines Act, 1952?",
    "options": {
      "A": "Employment of women below ground between 6 am - 7 pm",
      "B": "Employment of women above ground between 6 am - 7 pm",
      "C": "Employment of young persons below ground between 6 am - 7 pm",
      "D": "Employment of young persons above ground between 6 am - 7 pm"
    },
    "answer": "B",
    "explanation": "Section 46 of the Mines Act, 1952 prohibits the employment of women in any part of a mine below ground, and restricts their employment above ground to the hours between 6 a.m. and 7 p.m. This ensures the safety and welfare of women employees working in mining operations."
  },
  {
    "num": 28,
    "topic": "Contract Labour (R&A) Act 1970: Contractor Obligations",
    "text": "Which is not an obligation of a contractor as per the Contract Labour (Regulation and Abolition) Act, 1970?",
    "options": {
      "A": "The contractor shall pay his own taxes as per the provisions of statutory Act.",
      "B": "Every contractor shall send a half yearly return to the licensing officer within 30 days of the closing of the half years.",
      "C": "Grievance handling of contract labour must be done by the contractor only.",
      "D": "The contractor shall employ the workforce as per his requirement and he can also exceed the number of workman shown in the license."
    },
    "answer": "D",
    "explanation": "Under the Contract Labour (Regulation and Abolition) Act, 1970, a contractor cannot exceed the number of contract workers specified in the license issued under Section 12. Valid obligations include paying statutory taxes (A), submitting half-yearly returns within 30 days under Rule 82(2) (B), and handling grievances of contract labour (C). Exceeding the licensed number of workers is a violation of the Act."
  },
  {
    "num": 29,
    "topic": "Labour Legislation vs Social Legislation",
    "text": "Which is the correct difference between social legislations and labour legislations?",
    "options": {
      "A": "Labour legislations regards individuals as workers while social legislations considers them primarily as citizens.",
      "B": "Labour legislations deals with social evils whereas Social Legislations protects workers.",
      "C": "Labour legislations protects the interests of citizens while Social Legislations considers workers' rights and interests.",
      "D": "Labour legislations directly concerned with workers in the informal sector while Social Legislations concerned with workers in the formal sector."
    },
    "answer": "A",
    "explanation": "Labour Legislations are concerned specifically with workers and their employment relationship—wages, working hours, safety, trade unions, industrial relations (e.g., Industrial Disputes Act, Factories Act). Social Legislations are broader in scope, aimed at the general welfare of citizens, removing social evils, and improving living conditions (e.g., Dowry Prohibition Act, Protection of Civil Rights Act). Thus, labour laws focus on individuals as workers, while social laws treat them primarily as citizens."
  },
  {
    "num": 30,
    "topic": "Labour Welfare Theories: Functional / Efficiency",
    "text": "The functional theory of labour welfare is also known as ______.",
    "options": {
      "A": "Association theory",
      "B": "Responsibility theory",
      "C": "Efficiency theory",
      "D": "Effective theory"
    },
    "answer": "C",
    "explanation": "The Functional Theory of Labour Welfare is also known as the Efficiency Theory. This theory states that welfare activities are undertaken to increase worker efficiency and productivity. Welfare measures like housing, medical aid, recreation, and canteens are viewed as functional investments for efficiency and profitability rather than purely humanitarian acts."
  },
  {
    "num": 31,
    "topic": "National Commission on Labour (1966)",
    "text": "The National Commission on Labour was appointed in the year ______.",
    "options": {
      "A": "1900",
      "B": "1902",
      "C": "1966",
      "D": "2000"
    },
    "answer": "C",
    "explanation": "The First National Commission on Labour (NCL) was appointed in 1966 under the chairmanship of Justice P.B. Gajendragadkar. It submitted its report in 1969."
  },
  {
    "num": 32,
    "topic": "ILO Convention 102: Social Security Standards",
    "text": "The Social Security (Minimum Standards) convention (No.102) adopted by International Labour Organization (ILO) classifies ______ branches of social security benefits.",
    "options": {
      "A": "02",
      "B": "06",
      "C": "07",
      "D": "09"
    },
    "answer": "D",
    "explanation": "The ILO Convention No. 102 (1952) — Social Security (Minimum Standards) Convention — classifies nine branches of social security benefits: (1) Medical care, (2) Sickness benefit, (3) Unemployment benefit, (4) Old-age benefit, (5) Employment injury benefit, (6) Family benefit, (7) Maternity benefit, (8) Invalidity benefit, and (9) Survivors' benefit."
  },
  {
    "num": 33,
    "topic": "Labour Welfare Theories: Philanthropic Theory",
    "text": "Which of the following theories suggest that labour welfare is provided out of love and compassion for fellow human being?",
    "options": {
      "A": "Philanthropic theory",
      "B": "Trusteeship theory",
      "C": "Placating theory",
      "D": "Public relation theory"
    },
    "answer": "A",
    "explanation": "The Philanthropic Theory of Labour Welfare suggests that welfare activities are provided out of love, compassion, and sympathy for fellow human beings. It emphasizes the humanitarian and moral duty of employers to improve workers' living and working conditions. This approach is voluntary and altruistic, not driven by legislation or profit motives."
  },
  {
    "num": 34,
    "topic": "Social Security: Sir William Beveridge",
    "text": "The statement \"Social Security is an attack on the five giants of want, disease, ignorance, squalor and idleness\" is attributed to?",
    "options": {
      "A": "Sir William Beveridge",
      "B": "Weber and Cohen",
      "C": "Walter A Friedlander",
      "D": "Karl Marx"
    },
    "answer": "A",
    "explanation": "The statement \"Social Security is an attack on the five giants of want, disease, ignorance, squalor, and idleness\" is attributed to Sir William Beveridge. He proposed the Beveridge Report (1942) in the United Kingdom, which became the foundation of the modern welfare state."
  },
  {
    "num": 35,
    "topic": "Employee's Compensation Act 1923",
    "text": "Which among the following is a principal law of social security in India?",
    "options": {
      "A": "The Employee's Compensation Act, 1923",
      "B": "The Child Labour (Prohibition and Abolition) Act, 1986",
      "C": "The Contract Labour (Regulation and Abolition) Act, 1970",
      "D": "The Payment of Bonus Act, 1965"
    },
    "answer": "A",
    "explanation": "The Employee's Compensation Act, 1923 (earlier called the Workmen's Compensation Act) is one of the principal social security legislations in India. It provides compensation to workers for injury, disablement, or death arising out of and in the course of employment."
  },
  {
    "num": 36,
    "topic": "Payment of Wages Act 1936: Core Objectives",
    "text": "Which among the following is an objective of Payment of Wages Act, 1936?",
    "options": {
      "A": "To avoid unnecessary delay in the payment of wages",
      "B": "To provide a basic wage structure in India",
      "C": "To provide for the payment of equal remuneration to men and women workforce",
      "D": "To protect the dignity of the Indian workforce through preventing wage discrimination"
    },
    "answer": "A",
    "explanation": "The Payment of Wages Act, 1936 was enacted to ensure that wages are paid on time (avoiding unnecessary delay) and without unauthorized deductions. It applies to employees earning below a specified wage limit and covers both public and private sector establishments."
  },
  {
    "num": 37,
    "topic": "Minimum Wages Act 1948: Wage Fixing Methods",
    "text": "Which of the following is a method for fixing minimum rates of wages as per the Minimum Wages Act, 1948?",
    "options": {
      "A": "Notification method",
      "B": "Tripartite notification method",
      "C": "Bipartite negotiation method",
      "D": "Labour welfare fund method"
    },
    "answer": "A",
    "explanation": "Under the Minimum Wages Act, 1948, there are two methods prescribed for fixing minimum rates of wages: (1) Committee Method — a committee of employers, employees, and independent persons is appointed to inquire and recommend minimum wage rates; (2) Notification Method — the government publishes proposed wage rates in the Official Gazette and invites objections before finalizing them."
  },
  {
    "num": 38,
    "topic": "Payment of Wages Act 1936: Enforcement Date",
    "text": "The Payment of Wages Act came into force on:",
    "options": {
      "A": "27th March 1936",
      "B": "28th March 1937",
      "C": "29th March 1938",
      "D": "30th March 1939"
    },
    "answer": "B",
    "explanation": "The Payment of Wages Act, 1936 was enacted to regulate the timely payment of wages and prevent unauthorized deductions from employees' wages. Date of enactment: 23rd April 1936; Came into force: 28th March 1937."
  },
  {
    "num": 39,
    "topic": "Industrial Relations Code 2020: Amalgamation",
    "text": "Which is not part of New Code on Industrial Relations 2020?",
    "options": {
      "A": "Industrial Disputes Act, 1947",
      "B": "Trade Union Act, 1926",
      "C": "Industrial Employment (Standing Orders) Act, 1946",
      "D": "Payment of Wages Act, 1936"
    },
    "answer": "D",
    "explanation": "The Industrial Relations Code, 2020 consolidates and replaces three major labour laws related to industrial relations: (1) Trade Unions Act, 1926, (2) Industrial Employment (Standing Orders) Act, 1946, and (3) Industrial Disputes Act, 1947. The Payment of Wages Act, 1936 is not part of this code; it is merged into the Code on Wages, 2019."
  },
  {
    "num": 40,
    "topic": "ILO Labour Inspection Convention 81",
    "text": "With reference to labour market governance, India has ratified the labour inspection convention in ______.",
    "options": {
      "A": "1945",
      "B": "1946",
      "C": "1949",
      "D": "1948"
    },
    "answer": "C",
    "explanation": "India has ratified 6 out of 8 core/fundamental ILO Conventions (No. 29, 100, 105, 111, 138, 182; not ratified No. 87 and No. 98). India has also ratified 3 Priority/Governance Conventions: Labour Inspection Convention (No. 81) ratified in 1949, Tripartite Consultations Convention (No. 144) ratified in 1978, and Employment Policy Convention (No. 122) ratified in 1998. Labour Inspection (Agriculture) Convention (No. 129) is not ratified by India."
  },
  {
    "num": 41,
    "topic": "Indian Labour Market Characteristics",
    "text": "Which of the following is not a key feature of labour market in India?",
    "options": {
      "A": "Formal sector dominance",
      "B": "Rising gig economy",
      "C": "Female work participation rate",
      "D": "Supply and demand dynamics"
    },
    "answer": "A",
    "explanation": "The Indian labour market is primarily characterized by dominance of the informal sector (employing over 80% of the workforce), a rising gig and platform economy, low female work participation rate (especially in urban areas), and demand-supply dynamics/imbalances. Thus, formal sector dominance is not a characteristic of the Indian labour market."
  },
  {
    "num": 42,
    "topic": "Managerial Decision Making Process",
    "text": "Sequentially arrange the Managerial Decision Making Process:",
    "statements": [
      "A. Identifying alternatives",
      "B. Choosing an alternative",
      "C. Evaluating alternatives",
      "D. Premising"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, C, B, D",
      "B": "D, A, C, B",
      "C": "B, A, D, C",
      "D": "C, B, A, D"
    },
    "answer": "B",
    "explanation": "The Managerial Decision-Making Process follows these sequential steps: (1) Premising (D) — establishing assumptions and objectives; (2) Identifying alternatives (A) — listing possible courses of action; (3) Evaluating alternatives (C) — assessing each alternative's pros and cons; (4) Choosing an alternative (B) — selecting the most suitable option. Hence, the correct sequence is D → A → C → B."
  },
  {
    "num": 43,
    "topic": "Managerial Transformation Process (PODC)",
    "text": "Sequentially arrange the following managerial transformation process:",
    "statements": [
      "A. Planning",
      "B. Organizing",
      "C. Staffing",
      "D. Leading"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, B, C, D",
      "B": "B, A, D, C",
      "C": "D, A, B, C",
      "D": "C, D, B, A"
    },
    "answer": "A",
    "explanation": "The Managerial Transformation Process (sequence of managerial functions) proceeds as follows: (1) Planning (A) — setting goals and deciding how to achieve them; (2) Organizing (B) — arranging resources and activities to implement plans; (3) Staffing (C) — recruiting, selecting, and training people for roles; (4) Leading (D) — motivating and guiding employees toward objectives. Thus, the correct order is A → B → C → D."
  },
  {
    "num": 44,
    "topic": "Strategic Management Process",
    "text": "Sequentially arrange the strategic management process:",
    "statements": [
      "A. Environmental scanning",
      "B. Strategic formulations",
      "C. Strategy implementation",
      "D. Evaluation and control"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, B, C, D",
      "B": "A, C, D, B",
      "C": "B, A, C, D",
      "D": "C, B, A, D"
    },
    "answer": "A",
    "explanation": "The correct sequential arrangement of the strategic management process is: (1) Environmental scanning (A) — gathering and analyzing external and internal information to identify opportunities and threats; (2) Strategic formulation (B) — establishing mission, vision, objectives, and selecting strategies; (3) Strategy implementation (C) — putting the formulated strategy into practice; (4) Evaluation and control (D) — monitoring results and taking corrective actions."
  },
  {
    "num": 45,
    "topic": "Talent Management & Hiring Process",
    "text": "Sequentially arrange the talent management process:",
    "statements": [
      "A. Build a pool of job applicants by recruiting internal or external candidates",
      "B. Use selection tools like tests, interviews, background checks, and physical examination to identify viable candidates",
      "C. Obtain application forms and perhaps have initial screening interviews",
      "D. Decide what position to fill, through job analysis, personnel planning and HR forecasting"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, B, C, D",
      "B": "B, D, A, C",
      "C": "D, A, C, B",
      "D": "C, A, B, D"
    },
    "answer": "C",
    "explanation": "The Talent Management (Hiring) Process follows this logical order: (1) Decide what position to fill (D) through job analysis and HR planning; (2) Build a pool of applicants (A) by recruiting internal or external candidates; (3) Obtain applications and initial screening (C) to shortlist potential candidates; (4) Use selection tools (B) like tests, interviews, and medical checks. Hence, the correct order is D → A → C → B."
  },
  {
    "num": 46,
    "topic": "Evolution of HRM in India",
    "text": "Sequentially arrange the evolution of HRM in India:",
    "statements": [
      "A. Promising",
      "B. Achieving sophistication",
      "C. Struggling for recognition",
      "D. Beginning"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "C, A, B, D",
      "B": "B, D, A, C",
      "C": "D, C, B, A",
      "D": "A, B, C, D"
    },
    "answer": "C",
    "explanation": "The Evolution of HRM in India has developed through four phases: Beginning (D) — initial phase focusing on welfare and administration; Struggling for Recognition (C) — gaining acceptance as a professional function; Achieving Sophistication (B) — adopting systematic HR practices and technology; Promising (A) — becoming a strategic partner contributing to business growth. Hence, the correct sequence is D → C → B → A."
  },
  {
    "num": 47,
    "topic": "Action Research Model (Kurt Lewin)",
    "text": "Sequentially arrange the action research process:",
    "statements": [
      "A. The change agent analyses information into primary concerns, problem areas and possible actions.",
      "B. The change agent asks questions, reviews, records and interviews employees.",
      "C. The change agent shares his analysis with employees and makes action plans jointly.",
      "D. The change agent and employers carry out the specific actions and address the problem and evaluate its effectiveness."
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "C, A, B, D",
      "B": "A, C, B, D",
      "C": "B, A, C, D",
      "D": "D, B, C, A"
    },
    "answer": "C",
    "explanation": "The Action Research Process, developed by Kurt Lewin, follows this sequence: (B) The change agent gathers data through observation, interviews, and record review; (A) The data are analyzed to identify key problems and possible actions; (C) The analysis is shared with employees to jointly plan corrective actions; (D) The planned actions are implemented, and their effectiveness is evaluated. Thus, the correct sequence is B → A → C → D."
  },
  {
    "num": 48,
    "topic": "Change Management Process (Kurt Lewin)",
    "text": "Sequentially arrange the change process:",
    "statements": [
      "A. Movement or change",
      "B. Refreezing",
      "C. Unfreezing",
      "D. Equilibrium"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "B, C, A, D",
      "B": "C, A, B, D",
      "C": "D, C, A, B",
      "D": "D, B, C, A"
    },
    "answer": "C",
    "explanation": "The Change Process as per Kurt Lewin's model proceeds as: (D) Equilibrium — the initial stable state before change begins; (C) Unfreezing — creating awareness about the need for change and breaking resistance; (A) Movement or Change — implementing new processes or behaviours; (B) Refreezing — stabilizing and reinforcing the new behaviour to form a new equilibrium. Hence, the correct order is D → C → A → B."
  },
  {
    "num": 49,
    "topic": "Domestic Enquiry & Disciplinary Procedure",
    "text": "Sequentially arrange the following disciplinary action procedure:",
    "statements": [
      "A. Charge-sheeting",
      "B. Findings and Report",
      "C. Decision Implementation",
      "D. Domestic enquiry"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "D, A, C, B",
      "B": "B, A, D, C",
      "C": "C, B, D, A",
      "D": "A, D, B, C"
    },
    "answer": "D",
    "explanation": "The Disciplinary Action Procedure follows this logical order: (A) Charge-sheeting — the employee is formally charged with misconduct; (D) Domestic Enquiry — an internal investigation is conducted to ensure natural justice; (B) Findings and Report — the enquiry officer submits the findings to management; (C) Decision Implementation — management takes disciplinary action based on the report. Thus, the correct sequence is A → D → B → C."
  },
  {
    "num": 50,
    "topic": "Organisational Planning Process",
    "text": "Sequentially arrange the organisational planning process:",
    "statements": [
      "A. Establishing goals to be achieved",
      "B. Establishing planning premises",
      "C. Deciding the planning period",
      "D. Finding alternative courses of action",
      "E. Selecting a course of action"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "E, B, C, D, A",
      "B": "D, A, C, B, E",
      "C": "B, D, E, A, C",
      "D": "A, B, C, D, E"
    },
    "answer": "D",
    "explanation": "The Organisational Planning Process involves these sequential steps: (A) Establishing goals to be achieved; (B) Establishing planning premises (assumptions and environment); (C) Deciding the planning period (short-term or long-term); (D) Finding alternative courses of action; (E) Selecting the best course of action. Hence, the correct order is A → B → C → D → E."
  },
  {
    "num": 51,
    "topic": "Chronology of Wage Legislations",
    "text": "Sequentially arrange the following legislations from oldest to latest:",
    "statements": [
      "A. The Payment of Wages Act",
      "B. The Payment of Gratuity Act",
      "C. The Minimum Wages Act",
      "D. The Equal Remuneration Act",
      "E. The Payment of Bonus Act"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, C, E, B, D",
      "B": "B, A, C, D, E",
      "C": "D, B, E, C, A",
      "D": "E, A, D, B, C"
    },
    "answer": "A",
    "explanation": "Chronological order from oldest to latest: (A) The Payment of Wages Act — 1936; (C) The Minimum Wages Act — 1948; (E) The Payment of Bonus Act — 1965; (B) The Payment of Gratuity Act — 1972; (D) The Equal Remuneration Act — 1976. Thus, the correct order is A → C → E → B → D."
  },
  {
    "num": 52,
    "topic": "POSH Act 2013 Inquiry Process",
    "text": "Sequentially arrange the inquiry process under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
    "statements": [
      "A. Instituting the enquiry",
      "B. Studying the evidence",
      "C. Conciliation",
      "D. Submitting the recommendations"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "D, A, C, B",
      "B": "C, B, A, D",
      "C": "A, C, B, D",
      "D": "B, D, A, C"
    },
    "answer": "B",
    "explanation": "Under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, the sequence given is: (C) Conciliation — before an inquiry, the aggrieved woman may request conciliation (without monetary settlement); (B) Studying the evidence — the Internal Committee (IC) examines documents, witnesses, and evidence; (A) Instituting the enquiry — a formal inquiry is initiated if conciliation fails; (D) Submitting the recommendations — the IC submits its findings and recommendations to the employer for action. Hence, the correct order is C → B → A → D."
  },
  {
    "num": 53,
    "topic": "Chronology of Social Security Legislations",
    "text": "Sequentially arrange the following legislations from oldest to latest:",
    "statements": [
      "A. Maternity Benefit Act",
      "B. Employees Compensation Act",
      "C. Employees State Insurance Act",
      "D. Payment of Gratuity Act"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "B, C, A, D",
      "B": "A, D, B, C",
      "C": "C, A, B, D",
      "D": "C, D, A, B"
    },
    "answer": "A",
    "explanation": "Chronological order of legislations: (B) Employees' Compensation Act (formerly Workmen's Compensation Act) — 1923; (C) Employees' State Insurance Act — 1948; (A) Maternity Benefit Act — 1961; (D) Payment of Gratuity Act — 1972. Thus, the correct order is B → C → A → D."
  },
  {
    "num": 54,
    "topic": "Historical Evolution of Labour Welfare in India",
    "text": "Sequentially arrange the historical evolution of voluntary action in the field of labour welfare.",
    "statements": [
      "A. The Amalgamated Society of Railway Servants of India & Burma",
      "B. The Bombay Postal Union",
      "C. The Kamgar Hitvardhak Sabha",
      "D. The Printers Union, Calcutta"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "D, A, B, C",
      "B": "C, B, A, D",
      "C": "B, D, A, C",
      "D": "A, D, B, C"
    },
    "answer": "D",
    "explanation": "Chronological order of early Indian labour organizations: (A) Amalgamated Society of Railway Servants of India and Burma (1897); (D) Printers' Union, Calcutta (1905); (B) Bombay Postal Union (1907); (C) Kamgar Hitvardhak Sabha, Bombay (1910). Thus, the correct sequence is A → D → B → C."
  },
  {
    "num": 55,
    "topic": "Employee Selection Process",
    "text": "Sequentially arrange the following selection process.",
    "statements": [
      "A. Application blank",
      "B. Physical examination",
      "C. Reference check",
      "D. Job offer",
      "E. Job placement"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "D, A, C, B, E",
      "B": "E, B, A, D, C",
      "C": "C, B, E, D, A",
      "D": "A, C, B, D, E"
    },
    "answer": "D",
    "explanation": "Typical Selection Process sequence: (A) Application blank — candidate fills in details about qualifications and experience; (C) Reference check — employer verifies candidate's background and past conduct; (B) Physical examination — ensures fitness for the job role; (D) Job offer — issued after successful assessment; (E) Job placement — the candidate joins and is placed in the role. Thus, the correct order is A → C → B → D → E."
  },
  {
    "num": 56,
    "topic": "Collective Bargaining Process Steps",
    "text": "Sequentially arrange the steps involved in the collective bargaining process:",
    "statements": [
      "A. Preparing for negotiations",
      "B. Negotiation of agreement",
      "C. Identification of the problems",
      "D. Implementation of agreement"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "B, C, A, D",
      "B": "C, A, B, D",
      "C": "A, C, B, D",
      "D": "D, A, B, C"
    },
    "answer": "B",
    "explanation": "The Collective Bargaining Process involves: (C) Identification of the problems — recognizing the issues to be negotiated; (A) Preparing for negotiations — collecting data and setting objectives; (B) Negotiation of agreement — discussing terms and reaching an understanding; (D) Implementation of agreement — enforcing and monitoring the agreement terms. Thus, the correct order is C → A → B → D."
  },
  {
    "num": 57,
    "topic": "Human Relations Movement & Hawthorne Experiments",
    "text": "Human relations movement is helping managers to deal more effectively with the people side of their organisations. Which of the following are part of the human relations movement?",
    "statements": [
      "A. Illumination Experiments",
      "B. Relay Assembly",
      "C. Interviewing Programme",
      "D. Bank Wiring Test Room",
      "E. One Best Way"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, C, D and E only",
      "B": "A, B, C and E only",
      "C": "A, B and E only",
      "D": "A, B, C and D only"
    },
    "answer": "D",
    "explanation": "The Human Relations Movement emerged from the Hawthorne Experiments (1924–1932) under Elton Mayo and his associates: Illumination Experiments (A), Relay Assembly Test Room (B), Interviewing Programme (C), and Bank Wiring Observation Room (D). 'One Best Way' (E) belongs to Scientific Management (F.W. Taylor), not the Human Relations Movement."
  },
  {
    "num": 58,
    "topic": "Controlling Function of Management",
    "text": "Which of the following pertain to the controlling function of management?",
    "statements": [
      "A. Setting performance standards",
      "B. Measuring performance",
      "C. Evaluation",
      "D. Corrective action",
      "E. Actuating"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, B and E only",
      "B": "B, C and E only",
      "C": "A, B, C and D only",
      "D": "A, B, D and E only"
    },
    "answer": "C",
    "explanation": "The Controlling Function of management involves: (A) Setting performance standards, (B) Measuring performance, (C) Evaluation (analyzing deviations), and (D) Corrective action. (E) Actuating refers to leading or motivating, which belongs to the directing function, not controlling."
  },
  {
    "num": 59,
    "topic": "HRP Demand & Supply Forecasting Techniques",
    "text": "Which among the following are forecasting techniques of human resource planning?",
    "statements": [
      "A. Managerial discussion",
      "B. Ratio-trend analysis",
      "C. Regression analysis",
      "D. Delphi technique",
      "E. Dispersion analysis"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "B, C and D only",
      "B": "A, C, D and E only",
      "C": "B and D only",
      "D": "B, C, D and E only"
    },
    "answer": "A",
    "explanation": "Forecasting Techniques of Human Resource Planning (HRP) include: (B) Ratio-trend analysis (uses ratios such as staff-to-sales to project future manpower needs), (C) Regression analysis (statistical method to forecast HR demand based on variables like production or sales), and (D) Delphi technique (expert consensus-based forecasting method)."
  },
  {
    "num": 60,
    "topic": "Job Analysis Information Dimensions",
    "text": "What among the following are types of information collected through job analysis?",
    "statements": [
      "A. Workflow analysis",
      "B. Work activities",
      "C. Human requirements",
      "D. Job context",
      "E. Job forecasting"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "B, C and D only",
      "B": "A, B and C only",
      "C": "B, D and E only",
      "D": "B, C and E only"
    },
    "answer": "A",
    "explanation": "Job Analysis systematically collects information to prepare job descriptions and job specifications, including: (B) Work activities (tasks and duties performed), (C) Human requirements (knowledge, skills, abilities, qualifications), and (D) Job context (physical and social environment). (A) Workflow analysis is a broader organizational tool, and (E) Job forecasting relates to manpower planning."
  },
  {
    "num": 61,
    "topic": "International Staffing Policies",
    "text": "Which among the following pertain to international staffing policy?",
    "statements": [
      "A. Geocentric",
      "B. Expatriates",
      "C. Repatriates",
      "D. Employee leasing",
      "E. Career portability"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A, B and C only",
      "B": "A, D and E only",
      "C": "B, C and D only",
      "D": "C, D and E only"
    },
    "answer": "A",
    "explanation": "International Staffing Policies (from Perlmutter's EPRG Model and IHRM literature) include: (A) Geocentric (selecting the best talent globally regardless of nationality), (B) Expatriates (employees sent from the home country to work abroad), and (C) Repatriates (returning expatriates after completing overseas assignments). (D) Employee leasing and (E) Career portability are not part of international staffing policy frameworks."
  },
  {
    "num": 62,
    "topic": "Psychological Contract",
    "text": "Which of the following factors are true about psychological contract?",
    "statements": [
      "A. It is an expressed agreement that exists between employees and employers",
      "B. This agreement sets out mutual expectations",
      "C. Perceptions of psychological contracts vary across cultures",
      "D. Violations of psychological contract leads to negative effects",
      "E. It is derived from one's formal structural position in the organisation"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "(A), (B) and (E) only",
      "B": "(B), (C) and (D) only",
      "C": "(C), and (D) only",
      "D": "(A), (C) and (E) only"
    },
    "answer": "B",
    "explanation": "A psychological contract is an unwritten, implicit understanding between employees and employers. (B) It sets out mutual expectations; (C) Perceptions vary across cultures; (D) Violations lead to negative consequences like reduced motivation and trust. Incorrect: (A) It is implicit/informal, not an expressed written agreement; (E) It is derived from perceived mutual obligations, not one's formal structural position."
  },
  {
    "num": 63,
    "topic": "Cross-Cultural Communication: High-Context Cultures",
    "text": "Which among the following are true about high-context cultures?",
    "statements": [
      "A. They rely essentially on spoken and written words to convey meaning",
      "B. People rely heavily on nonverbal and subtle situational cues in communication",
      "C. One's official status and reputation carry considerable weight",
      "D. Implies considerably more trust by both the parties",
      "E. Managers are expected to be explicit and precise in conveying intended meaning"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "(A), (B), (C) and (D) only",
      "B": "(A), (D) and (E) only",
      "C": "(B), (C) and (D) only",
      "D": "(A), (B), (C) and (D) only"
    },
    "answer": "C",
    "explanation": "In high-context cultures (like Japan, China, and India): (B) Communication relies heavily on non-verbal and subtle situational cues; (C) Official status and reputation carry considerable weight; (D) Communication implies considerably more trust and long-term relationship orientation. Statements (A) and (E) describe low-context cultures (such as the U.S. or Germany)."
  },
  {
    "num": 64,
    "topic": "Workers' Participation in Management (WPM)",
    "text": "Which among the following pertain to workers' participation?",
    "statements": [
      "A. Works Committee",
      "B. Joint Management Councils",
      "C. Trade Unions",
      "D. Joint council in Government services",
      "E. Domestic Enquiry Committee"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "(A), (B), (C) and (E) only",
      "B": "(A), (B), (D) and (E) only",
      "C": "(A), (B), (C) and (D) only",
      "D": "(C), (D) and (E) only"
    },
    "answer": "C",
    "explanation": "Workers' participation in management (WPM) includes: (A) Works Committees (under the Industrial Disputes Act, 1947), (B) Joint Management Councils, (C) Trade Unions (representing workers collectively), and (D) Joint Councils in Government Services. (E) Domestic Enquiry Committees deal with disciplinary misconduct, not worker participation."
  },
  {
    "num": 65,
    "topic": "Human Resource Audit Approaches",
    "text": "Which among the following are approaches to HR Audit?",
    "statements": [
      "A. Implementation Timeline Approach",
      "B. Outside Authority Approach",
      "C. Comparative Approach",
      "D. Centralized Databasing Approach",
      "E. Statistical Approach"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "(A), (B), (C), (D) and (E)",
      "B": "(A), (D) and (E) only",
      "C": "(B), (C), (D) and (E) only",
      "D": "(B), (C) and (E) only"
    },
    "answer": "D",
    "explanation": "Recognized approaches to HR Audit include: (B) Outside Authority Approach (using external experts/consultants), (C) Comparative Approach (comparing HR performance against benchmarks or competitors), and (E) Statistical Approach (using quantitative measures and ratios). (A) Implementation Timeline Approach and (D) Centralized Databasing Approach are not recognized HR audit approaches."
  },
  {
    "num": 66,
    "topic": "Radical / Marxist Perspective of Industrial Relations",
    "text": "Which among the following radical perspectives concerning industrial relations is true?",
    "statements": [
      "A. Radical perspective is otherwise known as trusteeship approach",
      "B. It argues that class conflict is essential for increased profits",
      "C. It sees industrial conflict as synonymous with political and social conflicts",
      "D. It believes in mutuality and reciprocal influence of trade unions and management",
      "E. It favours transformation of trade unions into revolutionary organisations"
    ],
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "(A), (B), (C) and (D) only",
      "B": "(A), (B) and (D) only",
      "C": "(C) and (E) only",
      "D": "(C) and (D) only"
    },
    "answer": "C",
    "explanation": "The Radical (Marxist) Perspective on Industrial Relations: (C) Views industrial conflict as synonymous with broader political and social conflicts between capital and labour; (E) Favours transformation of trade unions into revolutionary organizations to challenge capitalist exploitation. Incorrect: (A) refers to the Gandhian approach, (B) class conflict is a result of exploitation, and (D) mutuality is part of the pluralist perspective."
  },
  {
    "num": 67,
    "topic": "Unfair Labour Practices (Fifth Schedule, ID Act)",
    "text": "Which among the following have been specified as Unfair Labour Practices by Employers and Employers' Associations in the Industrial Disputes Act, 1947?",
    "statements": [
      "A. Granting wage increase to workmen at crucial periods of trade union organization",
      "B. Taking active interest in organizing a trade union of his workmen",
      "C. To abolish the work of a regular nature being done by workmen and give such work to contractors during industrial unrest",
      "D. To support families of workmen to join or refrain from joining a trade union",
      "E. To indulge in promoting activities favoring certification of a bargaining executive"
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(A), (B) and (C) Only",
      "B": "(A), (B), (D) and (E) Only",
      "C": "(C), (D) and (E) Only",
      "D": "(A), (B), (C), (D) and (E)"
    },
    "answer": "A",
    "explanation": "Under the Fifth Schedule of the Industrial Disputes Act, 1947, Unfair Labour Practices (ULPs) by employers include: (A) Granting wage increases at crucial periods of union organization to undermine unions; (B) Taking active interest in organizing or controlling a trade union of their workmen; (C) Abolishing regular work during industrial unrest and giving it to contractors. (D) and (E) are not specified as ULPs under the Act."
  },
  {
    "num": 68,
    "topic": "Trade Unions Act 1926: Statutory Provisions",
    "text": "Which among the following are true as per the Trade Union Act, 1926?",
    "statements": [
      "A. The Act does not apply to Societies Registration Act, 1860",
      "B. Executive members and office bearers of the trade union hold office for a maximum period of three years",
      "C. General funds of the trade union may be spent on book publications authored by trade union office bearers",
      "D. For a trade union to be registered, a minimum of 7% of the workmen of the establishment have to be its members at the time of application",
      "E. Registration of trade unions is compulsory"
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(A), (D) and (E) Only",
      "B": "(B), (C) and (D) Only",
      "C": "(A), (B), (C), (D) and (E)",
      "D": "(A), (B) and (C) Only"
    },
    "answer": "D",
    "explanation": "As per the Trade Unions Act, 1926: (A) The Act does not apply to bodies registered under the Societies Registration Act, 1860, Co-operative Societies Act, or Companies Act; (B) Office bearers hold office for a maximum of three years; (C) General funds may be spent on publications promoting trade union objectives. Incorrect: (D) Minimum requirement is 7 or more members (and at least 10% or 100 workmen, whichever is less, subject to minimum 7), not 7%; (E) Registration is voluntary, not compulsory."
  },
  {
    "num": 69,
    "topic": "Wage Theories: Fair, Living & Minimum Wages",
    "text": "Which among the following are true about wages?",
    "statements": [
      "A. The fair wage was something between minimum wage and living wage",
      "B. The Surplus Value Theory is associated with Maurice Dobb",
      "C. As per the Wages Fund Theory there exists pre-determined fund for the payment of wages",
      "D. Living wage provides workers and their families to live on some level considered adequate",
      "E. According to the \"Bargaining Theory\" there is an upper and lower limit on wage rates and the actual rates are determined by the capitalist"
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(B), (D) and (E) Only",
      "B": "(A), (C) and (D) Only",
      "C": "(A), (C), (D) and (E) Only",
      "D": "(A), (B), (C) and (D) Only"
    },
    "answer": "B",
    "explanation": "(A) Fair wage lies between minimum wage (floor) and living wage (ceiling/ideal); (C) Wages Fund Theory states there is a pre-determined fund for paying wages; (D) Living wage allows a worker and family to maintain an adequate standard of living. Incorrect: (B) Surplus Value Theory is associated with Karl Marx, not Maurice Dobb; (E) Bargaining Theory says actual wage rates are determined by relative bargaining power between workers and employers, not solely by the capitalist."
  },
  {
    "num": 70,
    "topic": "Principles of Labour Welfare",
    "text": "Which among the following are true about principles of labour welfare?",
    "statements": [
      "A. Labour legislations were enacted to protect those workers unable to do so on their own",
      "B. To establish equality in social relationships especially among discriminated groups of labour",
      "C. To regulate workers' organizations from misusing their strengths",
      "D. To promote employer efficiency and profit making ability",
      "E. To nullify international conventions and recommendations ratified by nations"
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(B), (C), (D) and (E) Only",
      "B": "(C), (D) and (E) Only",
      "C": "(A), (B) and (C) Only",
      "D": "(A), (D) and (E) Only"
    },
    "answer": "C",
    "explanation": "Principles of Labour Welfare include: (A) Enacting laws to protect workers unable to protect themselves; (B) Establishing social equality, particularly for discriminated groups of labour; (C) Ensuring responsible functioning of workers' organizations and preventing misuse of strength. Incorrect: (D) Profit-making is a management goal, not a labour welfare objective; (E) Labour welfare aligns with international conventions rather than nullifying them."
  },
  {
    "num": 71,
    "topic": "Child & Adolescent Labour Act 1986",
    "text": "Which among the following are true about the Child and Adolescent Labour (Prohibition and Regulation) Act, 1986.",
    "statements": [
      "A. It prohibits engagement of children and adolescents in all occupations",
      "B. Adolescent means any person who has completed 14 years of age",
      "C. A child can help his/her family enterprise (other than non-hazardous) after his/her school hours",
      "D. A Technical Advisory Committee shall be formulated by every State Government",
      "E. In the absence of birth certificate, age can be determined by ossification test"
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(C) and (E) Only",
      "B": "(A), (B) and (D) Only",
      "C": "(A), (C) and (E) Only",
      "D": "(B), (D) Only"
    },
    "answer": "A",
    "explanation": "According to the Child and Adolescent Labour (Prohibition and Regulation) Act, 1986 (amended 2016): (C) A child (below 14) may help in a family enterprise (non-hazardous) after school hours or during vacations; (E) In the absence of a birth certificate, age can be determined by medical/ossification test. Incorrect: (A) Adolescents (14–18) may work in non-hazardous occupations; (B) Adolescent means a person who has completed 14 years but not completed 18 years; (D) A Central Technical Advisory Committee is constituted by the Central Government, not every State Government."
  },
  {
    "num": 72,
    "topic": "Statutory Labour Enactments: Bonus, Wages & EPF",
    "text": "Given below are the provisions from labour legislations. Find out which are true:",
    "statements": [
      "A. Every employee who has worked for a minimum of 50 working days in a year shall be entitled for bonus as per the Payment of Bonus Act, 1965.",
      "B. As per the Minimum Wages Act, 1948 payment of the wages shall be made in cash.",
      "C. The provisions of the Equal Remuneration Act, 1976 have been extended only to unskilled and semiskilled trades.",
      "D. The employer contribution towards EPF is tax-free as per the Employees' Provident Funds and Miscellaneous Provisions Act, 1952."
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(A) and (C) Only",
      "B": "(B) and (D) Only",
      "C": "(A), (B) and (C) Only",
      "D": "(C) and (D) Only"
    },
    "answer": "B",
    "explanation": "(B) As per the Minimum Wages Act, 1948, wages shall ordinarily be paid in cash (cheque/bank transfer is permitted with authorization); (D) Employer's contribution towards EPF is tax-free for employees under the EPF & MP Act, 1952. Incorrect: (A) Minimum working days for bonus eligibility under the Payment of Bonus Act, 1965 is 30 days, not 50; (C) The Equal Remuneration Act, 1976 applies to all workers irrespective of skill level."
  },
  {
    "num": 73,
    "topic": "Employment & PLFS Trends in India",
    "text": "Which of the following statements on employment and unemployment scenario in India are true?",
    "statements": [
      "A. The Ministry of Statistics and Programme Implementation conducts Periodic Labour Force Survey (PLFS).",
      "B. As per the PLFS (2022-23) report, the Labour Force Participation Rate (LFPR) in the rural area has increased.",
      "C. For the PLFS data is collected from persons age 18 years and above.",
      "D. Majority of the Indian workforce is concentrated in the unorganized sector."
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(A), (B) and (D) Only",
      "B": "(A), (B), (C) and (D) Only",
      "C": "(C) and (D) Only",
      "D": "(A) and (D) Only"
    },
    "answer": "A",
    "explanation": "(A) The Periodic Labour Force Survey (PLFS) is conducted by MoSPI through the National Statistical Office (NSO); (B) As per PLFS 2022-23, rural LFPR increased compared to earlier years; (D) Majority of the Indian workforce (around 80–85%) is in the unorganized/informal sector. Incorrect: (C) PLFS data is collected for persons aged 15 years and above, not 18."
  },
  {
    "num": 74,
    "topic": "Occupational Safety & Health Provisions",
    "text": "Which of the following legal provisions on occupational health and safety are true?",
    "statements": [
      "A. As per the Mines Act, 1952 the chief inspector may undertake safety and occupational health survey in a mine.",
      "B. As per the Maternity Benefit Act, 1961 a woman suffering illness out of pregnancy is not entitled to any additional leave.",
      "C. As per the Factories Act, 1948 a young person engaged in dangerous operations are required to be periodically examined by medical doctors.",
      "D. No woman worker shall be employed in any plantation between 7 pm and 7 am."
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "B and C Only",
      "B": "B, C and D Only",
      "C": "A and C Only",
      "D": "A, B and D Only"
    },
    "answer": "C",
    "explanation": "(A) Under the Mines Act, 1952, the Chief Inspector has authority to undertake safety and occupational health surveys in any mine; (C) The Factories Act, 1948 (Section 87) requires periodic medical examinations for young persons engaged in hazardous/dangerous work. Incorrect: (B) Under Section 10 of the Maternity Benefit Act, 1961, a woman suffering illness from pregnancy/delivery is entitled to up to one month's additional leave; (D) Under the Plantations Labour Act, 1951, women are prohibited from working between 7 PM and 6 AM, not 7 AM."
  },
  {
    "num": 75,
    "topic": "Labour Law Regulations & Origins in India",
    "text": "Which of the following statements are true about labour law regulations in India?",
    "statements": [
      "A. India has established relatively comprehensive legal frameworks for the labour market.",
      "B. It extends to laws affecting labour migration, privatization and economic restructuring.",
      "C. The origin of these core laws in India may be traced back to strong American influence.",
      "D. Many workers fall outside its sphere of application."
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "(C) and (D) Only",
      "B": "(A), (B) and (C) Only",
      "C": "(A), (B), (C) and (D)",
      "D": "(A), (B), (D) Only"
    },
    "answer": "D",
    "explanation": "(A) India has a comprehensive legal framework for regulating industrial relations, social security, and employment conditions; (B) Labour laws extend to migration, privatization, and economic restructuring; (D) Despite extensive legislation, many workers (especially in the informal sector) remain outside its sphere of application. Incorrect: (C) The origin of India's core labour laws is primarily influenced by British (colonial) legislation, not American influence."
  },
  {
    "num": 76,
    "topic": "National Commissions on Labour (First & Second)",
    "text": "Which of the following statements are true about the National Commissions on Labour in India?",
    "statements": [
      "A. The chairperson of the first National Commission on Labour (NCL) was Justice P.B. Gajendragadkar.",
      "B. Most of the recommendations of the first NCL were implemented by the Government of India.",
      "C. The Second National Commission on Labour was set up to recommend an umbrella law for the unorganized sector.",
      "D. The second NCL recommended definition for 'worker' in all groups of laws."
    ],
    "prompt": "Choose the most appropriate answer from the options given below:",
    "options": {
      "A": "A and D Only",
      "B": "B and C Only",
      "C": "A, B and C Only",
      "D": "C and D Only"
    },
    "answer": "A",
    "explanation": "(A) The First National Commission on Labour (1966–1969) was chaired by Justice P.B. Gajendragadkar; (D) The Second NCL recommended a uniform definition of 'worker' across all labour laws to reduce ambiguity. Incorrect: (B) Most recommendations of the first NCL were not fully implemented; (C) The Second NCL (1999–2002) focused primarily on rationalizing and consolidating existing labour laws."
  },
  {
    "num": 77,
    "topic": "Matching: HR Functions & Domain",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (HR Functions)",
        "List-II (Domain)"
      ],
      "rows": [
        [
          "A. Hiring System",
          "I. Streamline technology HR with task"
        ],
        [
          "B. Training and Development",
          "II. Use of Advance Data Mining"
        ],
        [
          "C. HR automation",
          "III. Assessment of Competencies"
        ],
        [
          "D. HR analytics",
          "IV. Human Resource Planning"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(III), B-(I), C-(II), D-(IV)",
      "B": "A-(II), B-(IV), C-(III), D-(I)",
      "C": "A-(I), B-(IV), C-(II), D-(III)",
      "D": "A-(IV), B-(III), C-(I), D-(II)"
    },
    "answer": "D",
    "explanation": "A. Hiring System — IV. Human Resource Planning (recruitment and hiring are integral to HR planning); B. Training & Development — III. Assessment of Competencies (focuses on building and assessing competencies); C. HR Automation — I. Streamline technology HR with task (digitizes HR processes); D. HR Analytics — II. Use of Advanced Data Mining (derives HR insights)."
  },
  {
    "num": 78,
    "topic": "Matching: Perlmutter EPRG Framework",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (IHRM Framework)",
        "List-II (Orientation)"
      ],
      "rows": [
        [
          "A. Ethnocentric",
          "I. World as single market"
        ],
        [
          "B. Geocentric",
          "II. Treat region as distinct market"
        ],
        [
          "C. Polycentric",
          "III. Tailor strategies to each host country"
        ],
        [
          "D. Regiocentric",
          "IV. Focus on home country"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(IV), B-(I), C-(III), D-(II)",
      "B": "A-(I), B-(III), C-(II), D-(IV)",
      "C": "A-(III), B-(I), C-(II), D-(IV)",
      "D": "A-(II), B-(IV), C-(I), D-(III)"
    },
    "answer": "A",
    "explanation": "Perlmutter's EPRG Framework: A. Ethnocentric — IV. Focus on home country; B. Geocentric — I. World as single market; C. Polycentric — III. Tailor strategies to each host country; D. Regiocentric — II. Treat region as distinct market."
  },
  {
    "num": 79,
    "topic": "Matching: Trade Union Thinkers & Contributions",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Contributors)",
        "List-II (Trade Union Movements)"
      ],
      "rows": [
        [
          "A. Karl Marx",
          "I. Trusteeship theory"
        ],
        [
          "B. Sydney and Beatrice Webb",
          "II. Communist Manifesto"
        ],
        [
          "C. M.K. Gandhi",
          "III. American Capitalist System"
        ],
        [
          "D. Robert Hoxie",
          "IV. Socialist Pattern"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(II), B-(IV), C-(I), D-(III)",
      "B": "A-(II), B-(I), C-(III), D-(IV)",
      "C": "A-(II), B-(III), C-(I), D-(IV)",
      "D": "A-(IV), B-(I), C-(III), D-(II)"
    },
    "answer": "A",
    "explanation": "A. Karl Marx — II. Communist Manifesto (advocated class struggle and workers' revolution); B. Sydney & Beatrice Webb — IV. Socialist Pattern (pioneered Fabian Socialism); C. M.K. Gandhi — I. Trusteeship Theory (moral responsibility of employers towards workers); D. Robert Hoxie — III. American Capitalist System (analyzed American trade unions and industrial capitalism)."
  },
  {
    "num": 80,
    "topic": "Matching: Industrial Relations Authors & Approaches",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Author)",
        "List-II (Approaches)"
      ],
      "rows": [
        [
          "A. Robert Dubin",
          "I. Multi Dimensional, interactive model of Industrial relations"
        ],
        [
          "B. Robert Cox",
          "II. Collective bargaining to full spectrum of present day Industrial relations"
        ],
        [
          "C. Kenneth Walker",
          "III. The Peasant-Lord System"
        ],
        [
          "D. John T. Dunlop",
          "IV. Harbinger of Systems approach"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(IV), B-(III), C-(I), D-(II)",
      "B": "A-(I), B-(II), C-(III), D-(IV)",
      "C": "A-(II), B-(IV), C-(I), D-(III)",
      "D": "A-(III), B-(II), C-(I), D-(IV)"
    },
    "answer": "A",
    "explanation": "A. Robert Dubin — IV. Harbinger of Systems approach (laid the foundation for systems theorists); B. Robert Cox — III. The Peasant-Lord System (one of his 9 IR systems in 'Approaches to Industrial Relations', 1971); C. Kenneth Walker — I. Multi-Dimensional, interactive model of IR (incorporated social, psychological, and political factors); D. John T. Dunlop — II. Collective bargaining to full spectrum of present-day IR (Systems Model of IR, 1958)."
  },
  {
    "num": 81,
    "topic": "Matching: Standing Orders Act Sections",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Industrial Employment (Standing Orders) Act, 1946)",
        "List-II (Section)"
      ],
      "rows": [
        [
          "A. Appeal",
          "I. Section-13"
        ],
        [
          "B. Register of Standing Order",
          "II. Section-6"
        ],
        [
          "C. Penalties and procedures",
          "III. Section-9"
        ],
        [
          "D. Posting of Standing orders",
          "IV. Section-8"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(II), B-(IV), C-(I), D-(III)",
      "B": "A-(I), B-(II), C-(IV), D-(III)",
      "C": "A-(III), B-(IV), C-(I), D-(II)",
      "D": "A-(IV), B-(I), C-(II), D-(III)"
    },
    "answer": "A",
    "explanation": "Under the Industrial Employment (Standing Orders) Act, 1946: A. Appeal — Section 6 (II); B. Register of Standing Orders — Section 8 (IV); C. Penalties and procedures — Section 13 (I); D. Posting of Standing Orders — Section 9 (III)."
  },
  {
    "num": 82,
    "topic": "Matching: Constitution of India Fundamental Rights",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I",
        "List-II"
      ],
      "rows": [
        [
          "A. Right to Equality",
          "I. Article 19-22"
        ],
        [
          "B. Right to Freedom",
          "II. Article 14-18"
        ],
        [
          "C. Right against Exploitation",
          "III. Article 32"
        ],
        [
          "D. Right to Constitutional Remedies",
          "IV. Article 23-24"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(I), B-(II), C-(III), D-(IV)",
      "B": "A-(IV), B-(II), C-(I), D-(III)",
      "C": "A-(II), B-(I), C-(IV), D-(III)",
      "D": "A-(III), B-(I), C-(II), D-(IV)"
    },
    "answer": "C",
    "explanation": "Fundamental Rights under the Constitution of India: A. Right to Equality — Articles 14–18 (II); B. Right to Freedom — Articles 19–22 (I); C. Right against Exploitation — Articles 23–24 (IV); D. Right to Constitutional Remedies — Article 32 (III)."
  },
  {
    "num": 83,
    "topic": "Matching: Classification of Labour Laws",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Classification of Labour Laws)",
        "List-II (Domains)"
      ],
      "rows": [
        [
          "A. Working Conditions",
          "I. The Trade Union Act, 1926"
        ],
        [
          "B. Equality and Empowerment of Women",
          "II. The Shops and Commercial Establishments (Regulation and Conditions of Service) Act, 1961"
        ],
        [
          "C. Wages",
          "III. The Equal Remuneration Act, 1976"
        ],
        [
          "D. Industrial relations",
          "IV. The Minimum Wages Act, 1948"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(II), B-(III), C-(IV), D-(I)",
      "B": "A-(IV), B-(III), C-(I), D-(II)",
      "C": "A-(I), B-(IV), C-(II), D-(III)",
      "D": "A-(III), B-(I), C-(II), D-(IV)"
    },
    "answer": "A",
    "explanation": "A. Working Conditions — II. Shops & Commercial Establishments Act, 1961; B. Equality and Empowerment of Women — III. Equal Remuneration Act, 1976; C. Wages — IV. Minimum Wages Act, 1948; D. Industrial Relations — I. Trade Union Act, 1926."
  },
  {
    "num": 84,
    "topic": "Matching: Labour Enactment Years",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Act)",
        "List-II (Year of Enactment)"
      ],
      "rows": [
        [
          "A. Interstate Migrant Workmen (Regulation of Employment and Conditions of Service) Act",
          "I. 1952"
        ],
        [
          "B. The Contract Labour (Regulation & Abolition) Act",
          "II. 1996"
        ],
        [
          "C. The Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Act",
          "III. 1970"
        ],
        [
          "D. The Mines Act",
          "IV. 1979"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(III), B-(I), C-(IV), D-(II)",
      "B": "A-(I), B-(IV), C-(II), D-(III)",
      "C": "A-(II), B-(III), C-(IV), D-(I)",
      "D": "A-(IV), B-(III), C-(II), D-(I)"
    },
    "answer": "D",
    "explanation": "A. Interstate Migrant Workmen Act — 1979 (IV); B. Contract Labour (Regulation & Abolition) Act — 1970 (III); C. Building and Other Construction Workers Act — 1996 (II); D. Mines Act — 1952 (I)."
  },
  {
    "num": 85,
    "topic": "Matching: Wage Theories & Classical Thinkers",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Wage Theories)",
        "List-II (Thinkers)"
      ],
      "rows": [
        [
          "A. Subsistence Theory",
          "I. Karl Marx"
        ],
        [
          "B. Surplus Value Theory",
          "II. Adam Smith"
        ],
        [
          "C. Wages Fund Theory",
          "III. JB Clark"
        ],
        [
          "D. Marginal Productivity Theory",
          "IV. David Ricardo"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(I), B-(III), C-(IV), D-(II)",
      "B": "A-(III), B-(I), C-(IV), D-(II)",
      "C": "A-(II), B-(I), C-(IV), D-(III)",
      "D": "A-(IV), B-(I), C-(II), D-(III)"
    },
    "answer": "D",
    "explanation": "A. Subsistence Theory — IV. David Ricardo; B. Surplus Value Theory — I. Karl Marx; C. Wages Fund Theory — II. Adam Smith; D. Marginal Productivity Theory — III. J.B. Clark."
  },
  {
    "num": 86,
    "topic": "Matching: Management Thought Pioneers",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Author)",
        "List-II (Major Contribution to Management)"
      ],
      "rows": [
        [
          "A. Henry Fayol",
          "I. Human Relations School"
        ],
        [
          "B. F.W. Taylor",
          "II. Theory of Organization and Executive Functions"
        ],
        [
          "C. Elton Mayo",
          "III. Scientific Management"
        ],
        [
          "D. Chester Barnard",
          "IV. Functional Approach"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(III), B-(IV), C-(I), D-(II)",
      "B": "A-(II), B-(I), C-(IV), D-(III)",
      "C": "A-(IV), B-(III), C-(I), D-(II)",
      "D": "A-(I), B-(III), C-(II), D-(IV)"
    },
    "answer": "C",
    "explanation": "A. Henry Fayol — IV. Functional Approach (14 principles and 5 functions of management); B. F.W. Taylor — III. Scientific Management; C. Elton Mayo — I. Human Relations School (Hawthorne experiments); D. Chester Barnard — II. Theory of Organization and Executive Functions."
  },
  {
    "num": 87,
    "topic": "Matching: Directive Principles of State Policy",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Directive Principles/Articles)",
        "List-II (Social Security Provisions)"
      ],
      "rows": [
        [
          "A. Article 38",
          "I. To secure to all workers work, a living wage, conditions of work"
        ],
        [
          "B. Article 39",
          "II. Promote welfare of people, a social order with justice, socioeconomic and political prevails"
        ],
        [
          "C. Article 42",
          "III. Policy towards health & children, aged are not abused to enter avocations unsuited to their age"
        ],
        [
          "D. Article 43",
          "IV. Securing just and human conditions of work and maternity relief"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(IV), B-(III), C-(II), D-(I)",
      "B": "A-(III), B-(I), C-(II), D-(IV)",
      "C": "A-(II), B-(III), C-(IV), D-(I)",
      "D": "A-(I), B-(III), C-(II), D-(IV)"
    },
    "answer": "C",
    "explanation": "Directive Principles of State Policy (DPSP): A. Article 38 — II. Promote welfare of people and a just social order; B. Article 39 — III. Policy towards health & protection of children/aged; C. Article 42 — IV. Just and humane conditions of work and maternity relief; D. Article 43 — I. Living wage and decent work conditions."
  },
  {
    "num": 88,
    "topic": "Matching: Labour & Management Organizations",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Organization)",
        "List-II (Year of Establishment)"
      ],
      "rows": [
        [
          "A. International Labour Organization",
          "I. 1920"
        ],
        [
          "B. National Institute of Personnel Management",
          "II. 1988"
        ],
        [
          "C. The Associated Chambers of Commerce and Industry in India",
          "III. 1980"
        ],
        [
          "D. National Association of Software and Services Companies",
          "IV. 1919"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(I), B-(III), C-(II), D-(IV)",
      "B": "A-(III), B-(I), C-(II), D-(IV)",
      "C": "A-(II), B-(III), C-(IV), D-(I)",
      "D": "A-(IV), B-(III), C-(I), D-(II)"
    },
    "answer": "D",
    "explanation": "A. International Labour Organization (ILO) — 1919 (IV); B. National Institute of Personnel Management (NIPM) — 1980 (III); C. ASSOCHAM — 1920 (I); D. NASSCOM — 1988 (II)."
  },
  {
    "num": 89,
    "topic": "Matching: Job Design (Analysis, Enlargement, Rotation, Enrichment)",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Jobs)",
        "List-II (Roles/Functions)"
      ],
      "rows": [
        [
          "A. Job Analysis",
          "I. Systematic moving workers from one job to another"
        ],
        [
          "B. Job Enlargement",
          "II. Redesigning the job"
        ],
        [
          "C. Job Rotation",
          "III. Duties of companies' position and characteristics of people to hire"
        ],
        [
          "D. Job Enrichment",
          "IV. Assigning workers additional same level activities"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(IV), B-(II), C-(I), D-(III)",
      "B": "A-(III), B-(IV), C-(I), D-(II)",
      "C": "A-(I), B-(II), C-(III), D-(IV)",
      "D": "A-(III), B-(II), C-(IV), D-(I)"
    },
    "answer": "B",
    "explanation": "A. Job Analysis — III. Identifies duties of a position and characteristics of people to hire; B. Job Enlargement — IV. Assigning additional same-level activities; C. Job Rotation — I. Systematically moving workers from one job to another; D. Job Enrichment — II. Redesigning the job for greater autonomy and challenge."
  },
  {
    "num": 90,
    "topic": "Matching: Macro, Micro & Organizational Factors",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Factors)",
        "List-II (Roles/Functions)"
      ],
      "rows": [
        [
          "A. Macro environmental factors",
          "I. Strategy, HR inventory & HR mobility"
        ],
        [
          "B. Micro environmental factors",
          "II. Economic, Labour Market, Demographic"
        ],
        [
          "C. Company specific factors",
          "III. Trend Analysis & Workload Analysis"
        ],
        [
          "D. Quantitative factors",
          "IV. Industry Growth, Industry Attractiveness & Technology"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(I), B-(IV), C-(II), D-(III)",
      "B": "A-(II), B-(IV), C-(I), D-(III)",
      "C": "A-(III), B-(I), C-(II), D-(IV)",
      "D": "A-(IV), B-(II), C-(I), D-(III)"
    },
    "answer": "B",
    "explanation": "A. Macro Environmental Factors — II. Economic, Labour Market, Demographic; B. Micro Environmental Factors — IV. Industry Growth, Industry Attractiveness & Technology; C. Company-Specific Factors — I. Strategy, HR inventory & HR mobility; D. Quantitative Factors — III. Trend Analysis & Workload Analysis."
  },
  {
    "num": 91,
    "topic": "Matching: Industrial Relations Approaches",
    "text": "Match the LIST-I with LIST-II:",
    "table": {
      "headers": [
        "List-I (Approach)",
        "List-II (Focus)"
      ],
      "rows": [
        [
          "A. Action Theory Approach",
          "I. Power of control and dispersal"
        ],
        [
          "B. The Pluralist Approach",
          "II. Diverse management studies"
        ],
        [
          "C. HRM Approach",
          "III. Resolution of conflicts"
        ],
        [
          "D. Social Action Approach",
          "IV. Collective regulations of industrial labour"
        ]
      ]
    },
    "prompt": "Choose the correct answer from the options given below:",
    "options": {
      "A": "A-(II), B-(I), C-(IV), D-(III)",
      "B": "A-(III), B-(I), C-(II), D-(IV)",
      "C": "A-(I), B-(III), C-(IV), D-(II)",
      "D": "A-(IV), B-(III), C-(II), D-(I)"
    },
    "answer": "D",
    "explanation": "A. Action Theory Approach — IV. Collective regulations of industrial labour; B. The Pluralist Approach — III. Resolution of conflicts; C. HRM Approach — II. Diverse management studies; D. Social Action Approach — I. Power of control and dispersal."
  },
  {
    "num": 92,
    "topic": "Case Study: Social Security (Universal Human Rights & Currents)",
    "passage": {
      "title": "Read the passage carefully and answer the questions (92 - 96):",
      "paragraphs": [
        "Social Security is an instrument of social and economic justice; a wise investment which yields good dividend in the long run. Social security has wider aims than the prevention or relief of poverty. Where social security programmes did have as an objective the fight against poverty, the effort was mainly concentrated on those not at work. The objective of social security is compensation, restoration and prevention. Access to social security has now become a fundamental human right to which every individual is entitled as a member of the society. The right to social security is recognized in numerous human rights instruments such as International Labour Organization, UDHR and International Covenant on Economic, Social and Cultural Rights and is a basic human right.",
        "There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other. Tax-financed social benefits are usually targeted at the needy, and are often awarded based on an income or assets test. The other component is financed by contributions and its benefits are awarded when a specific risk or contingency occurs. The statutory social security schemes cater only for a small proportion of the population.",
        "The ultimate goal of social security is to ensure that everyone has the means of livelihood. Effective social security means secure access to benefits and services that maintain and enhance an individual's employability and the guarantee of at least a minimum income level, including adequate and secure pensions when no longer active, together with basic social services (including healthcare). Currently, social security schemes in many countries have come under increasing financial, structural and budgetary pressures."
      ]
    },
    "text": "Where social security programmes did have as an objective the fight against poverty, its efforts are focused upon:",
    "options": {
      "A": "Marginalized sections amongst organized sectors",
      "B": "Marginalized sections amongst unorganized sectors",
      "C": "Those individuals not at work",
      "D": "Marginalized women amongst organized sectors"
    },
    "answer": "C",
    "explanation": "The passage clearly states that where social security programs aimed to fight poverty, \"the effort was mainly concentrated on those not at work.\" Hence, the focus was on unemployed individuals."
  },
  {
    "num": 93,
    "topic": "Case Study: Social Security (Universal Human Rights & Currents)",
    "passage": {
      "title": "Read the passage carefully and answer the questions (92 - 96):",
      "paragraphs": [
        "Social Security is an instrument of social and economic justice; a wise investment which yields good dividend in the long run. Social security has wider aims than the prevention or relief of poverty. Where social security programmes did have as an objective the fight against poverty, the effort was mainly concentrated on those not at work. The objective of social security is compensation, restoration and prevention. Access to social security has now become a fundamental human right to which every individual is entitled as a member of the society. The right to social security is recognized in numerous human rights instruments such as International Labour Organization, UDHR and International Covenant on Economic, Social and Cultural Rights and is a basic human right.",
        "There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other. Tax-financed social benefits are usually targeted at the needy, and are often awarded based on an income or assets test. The other component is financed by contributions and its benefits are awarded when a specific risk or contingency occurs. The statutory social security schemes cater only for a small proportion of the population.",
        "The ultimate goal of social security is to ensure that everyone has the means of livelihood. Effective social security means secure access to benefits and services that maintain and enhance an individual's employability and the guarantee of at least a minimum income level, including adequate and secure pensions when no longer active, together with basic social services (including healthcare). Currently, social security schemes in many countries have come under increasing financial, structural and budgetary pressures."
      ]
    },
    "text": "The right to social security is recognized in numerous human rights instruments, excluding:",
    "options": {
      "A": "The Universal Declaration of Human Rights",
      "B": "International Covenant on Economic, Social and Cultural Rights (ICESCR)",
      "C": "International Labour Organization (ILO)",
      "D": "World Health Organization"
    },
    "answer": "D",
    "explanation": "The passage mentions that the right to social security is recognized in the International Labour Organization (ILO), UDHR, and International Covenant on Economic, Social and Cultural Rights (ICESCR). World Health Organization (WHO) is not mentioned."
  },
  {
    "num": 94,
    "topic": "Case Study: Social Security (Universal Human Rights & Currents)",
    "passage": {
      "title": "Read the passage carefully and answer the questions (92 - 96):",
      "paragraphs": [
        "Social Security is an instrument of social and economic justice; a wise investment which yields good dividend in the long run. Social security has wider aims than the prevention or relief of poverty. Where social security programmes did have as an objective the fight against poverty, the effort was mainly concentrated on those not at work. The objective of social security is compensation, restoration and prevention. Access to social security has now become a fundamental human right to which every individual is entitled as a member of the society. The right to social security is recognized in numerous human rights instruments such as International Labour Organization, UDHR and International Covenant on Economic, Social and Cultural Rights and is a basic human right.",
        "There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other. Tax-financed social benefits are usually targeted at the needy, and are often awarded based on an income or assets test. The other component is financed by contributions and its benefits are awarded when a specific risk or contingency occurs. The statutory social security schemes cater only for a small proportion of the population.",
        "The ultimate goal of social security is to ensure that everyone has the means of livelihood. Effective social security means secure access to benefits and services that maintain and enhance an individual's employability and the guarantee of at least a minimum income level, including adequate and secure pensions when no longer active, together with basic social services (including healthcare). Currently, social security schemes in many countries have come under increasing financial, structural and budgetary pressures."
      ]
    },
    "text": "Which are the two main currents in the movement towards social security?",
    "options": {
      "A": "Social protection and social compensation",
      "B": "Social assurance and social assistance",
      "C": "Social assistance and social insurance",
      "D": "Social restoration and social prevention"
    },
    "answer": "C",
    "explanation": "The passage explicitly states: \"There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other.\""
  },
  {
    "num": 95,
    "topic": "Case Study: Social Security (Universal Human Rights & Currents)",
    "passage": {
      "title": "Read the passage carefully and answer the questions (92 - 96):",
      "paragraphs": [
        "Social Security is an instrument of social and economic justice; a wise investment which yields good dividend in the long run. Social security has wider aims than the prevention or relief of poverty. Where social security programmes did have as an objective the fight against poverty, the effort was mainly concentrated on those not at work. The objective of social security is compensation, restoration and prevention. Access to social security has now become a fundamental human right to which every individual is entitled as a member of the society. The right to social security is recognized in numerous human rights instruments such as International Labour Organization, UDHR and International Covenant on Economic, Social and Cultural Rights and is a basic human right.",
        "There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other. Tax-financed social benefits are usually targeted at the needy, and are often awarded based on an income or assets test. The other component is financed by contributions and its benefits are awarded when a specific risk or contingency occurs. The statutory social security schemes cater only for a small proportion of the population.",
        "The ultimate goal of social security is to ensure that everyone has the means of livelihood. Effective social security means secure access to benefits and services that maintain and enhance an individual's employability and the guarantee of at least a minimum income level, including adequate and secure pensions when no longer active, together with basic social services (including healthcare). Currently, social security schemes in many countries have come under increasing financial, structural and budgetary pressures."
      ]
    },
    "text": "What is tax-financed social benefits for the needy that are awarded based on an income or assets test called?",
    "options": {
      "A": "Social welfare",
      "B": "Social assistance",
      "C": "Social insurance",
      "D": "Social defence"
    },
    "answer": "B",
    "explanation": "According to the passage, tax-financed social benefits targeted at the needy and awarded based on an income or assets test refer to Social Assistance (non-contributory aid)."
  },
  {
    "num": 96,
    "topic": "Case Study: Social Security (Universal Human Rights & Currents)",
    "passage": {
      "title": "Read the passage carefully and answer the questions (92 - 96):",
      "paragraphs": [
        "Social Security is an instrument of social and economic justice; a wise investment which yields good dividend in the long run. Social security has wider aims than the prevention or relief of poverty. Where social security programmes did have as an objective the fight against poverty, the effort was mainly concentrated on those not at work. The objective of social security is compensation, restoration and prevention. Access to social security has now become a fundamental human right to which every individual is entitled as a member of the society. The right to social security is recognized in numerous human rights instruments such as International Labour Organization, UDHR and International Covenant on Economic, Social and Cultural Rights and is a basic human right.",
        "There are two main currents in the movement towards social security—social insurance and social assistance. Both are complementary to each other. Tax-financed social benefits are usually targeted at the needy, and are often awarded based on an income or assets test. The other component is financed by contributions and its benefits are awarded when a specific risk or contingency occurs. The statutory social security schemes cater only for a small proportion of the population.",
        "The ultimate goal of social security is to ensure that everyone has the means of livelihood. Effective social security means secure access to benefits and services that maintain and enhance an individual's employability and the guarantee of at least a minimum income level, including adequate and secure pensions when no longer active, together with basic social services (including healthcare). Currently, social security schemes in many countries have come under increasing financial, structural and budgetary pressures."
      ]
    },
    "text": "A social security funded by contributions and its benefits awarded to cover a specific risk or contingency is called:",
    "options": {
      "A": "Social benefit",
      "B": "Voluntary compensation",
      "C": "Social protection",
      "D": "Social insurance"
    },
    "answer": "D",
    "explanation": "The passage explains that the other component financed by contributions, whose benefits are awarded when a specific risk or contingency occurs, refers to Social Insurance."
  },
  {
    "num": 97,
    "topic": "Case Study: Positive Organizational Behaviour & Reflected Best-Self",
    "passage": {
      "title": "Read the passage carefully and answer the questions (97 - 100):",
      "paragraphs": [
        "A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB. It studies how organizations develop human strengths, foster vitality and resilience and unlock potential—it studies what is good about them. The aim is to create a positive work environment for its employees. Some key topics in positive OB research are engagement, hope, optimism and resilience. Positive organizational scholars have studied a concept called 'reflected best-self' by asking employees to think about when they were at their personal best in order to understand how to exploit their strengths. Although positive organizational scholarship does not deny the value of the negative (such as critical feedback) it does challenge researchers to exploit employees' strengths rather than dwell on their limitations. One aspect of a positive work environment is the organization's culture that influences employee behaviour strongly."
      ]
    },
    "text": "What is the upcoming growth area in organizational behaviour called?",
    "options": {
      "A": "Positive scholarship",
      "B": "Positive organizational scholarship",
      "C": "Organizational learning",
      "D": "Strengths-based organizational behaviour"
    },
    "answer": "B",
    "explanation": "The passage states: \"A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB.\""
  },
  {
    "num": 98,
    "topic": "Case Study: Positive Organizational Behaviour & Reflected Best-Self",
    "passage": {
      "title": "Read the passage carefully and answer the questions (97 - 100):",
      "paragraphs": [
        "A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB. It studies how organizations develop human strengths, foster vitality and resilience and unlock potential—it studies what is good about them. The aim is to create a positive work environment for its employees. Some key topics in positive OB research are engagement, hope, optimism and resilience. Positive organizational scholars have studied a concept called 'reflected best-self' by asking employees to think about when they were at their personal best in order to understand how to exploit their strengths. Although positive organizational scholarship does not deny the value of the negative (such as critical feedback) it does challenge researchers to exploit employees' strengths rather than dwell on their limitations. One aspect of a positive work environment is the organization's culture that influences employee behaviour strongly."
      ]
    },
    "text": "What is the objective of the researchers in this new focus to Organizational Behaviour?",
    "options": {
      "A": "Researchers hope to identify what is wrong with organizations and their employees",
      "B": "Researchers hope to help organizations create positive work environments for employees",
      "C": "Researchers wish to study about the problematic employees",
      "D": "Researchers want to study ways to enhancing productivity at minimum labour cost"
    },
    "answer": "B",
    "explanation": "The passage clearly states that the aim of positive organizational scholarship is \"to create a positive work environment for its employees.\""
  },
  {
    "num": 99,
    "topic": "Case Study: Positive Organizational Behaviour & Reflected Best-Self",
    "passage": {
      "title": "Read the passage carefully and answer the questions (97 - 100):",
      "paragraphs": [
        "A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB. It studies how organizations develop human strengths, foster vitality and resilience and unlock potential—it studies what is good about them. The aim is to create a positive work environment for its employees. Some key topics in positive OB research are engagement, hope, optimism and resilience. Positive organizational scholars have studied a concept called 'reflected best-self' by asking employees to think about when they were at their personal best in order to understand how to exploit their strengths. Although positive organizational scholarship does not deny the value of the negative (such as critical feedback) it does challenge researchers to exploit employees' strengths rather than dwell on their limitations. One aspect of a positive work environment is the organization's culture that influences employee behaviour strongly."
      ]
    },
    "text": "According to the passage, which of the following is NOT a key topic of research in positive OB?",
    "options": {
      "A": "Hope",
      "B": "Engagement",
      "C": "Resilience",
      "D": "Optimization"
    },
    "answer": "D",
    "explanation": "The key topics mentioned in the passage are engagement, hope, optimism, and resilience. \"Optimization\" is not mentioned (optimism is, not optimization)."
  },
  {
    "num": 100,
    "topic": "Case Study: Positive Organizational Behaviour & Reflected Best-Self",
    "passage": {
      "title": "Read the passage carefully and answer the questions (97 - 100):",
      "paragraphs": [
        "A real growth area in the Organizational Behaviour research is positive organizational scholarship, also called positive OB. It studies how organizations develop human strengths, foster vitality and resilience and unlock potential—it studies what is good about them. The aim is to create a positive work environment for its employees. Some key topics in positive OB research are engagement, hope, optimism and resilience. Positive organizational scholars have studied a concept called 'reflected best-self' by asking employees to think about when they were at their personal best in order to understand how to exploit their strengths. Although positive organizational scholarship does not deny the value of the negative (such as critical feedback) it does challenge researchers to exploit employees' strengths rather than dwell on their limitations. One aspect of a positive work environment is the organization's culture that influences employee behaviour strongly."
      ]
    },
    "text": "According to the passage, what does 'reflected best-self' denote?",
    "options": {
      "A": "How an employee feels when they are at their personal best",
      "B": "How organizations develop human strengths",
      "C": "Situations in which individuals are required to define right and wrong conduct",
      "D": "The set of action employees take to safeguard themselves from adverse situations"
    },
    "answer": "A",
    "explanation": "The passage defines 'reflected best-self' as asking employees \"to think about when they were at their personal best in order to understand how to exploit their strengths.\""
  }
];

// Enrich and normalize questions
const processedQuestions = rawQuestions.map(q => {
  let type = 'mcq';
  if (q.table) type = 'match';
  else if (q.statements) type = 'statements';
  else if (q.passage) type = 'comprehension';

  let passageTitle = '';
  let passageText = '';
  if (q.passage) {
    passageTitle = q.passage.title || 'Comprehension Case Study';
    passageText = Array.isArray(q.passage.paragraphs) ? q.passage.paragraphs.join('\n\n') : (q.passage.text || '');
  }

  return {
    id: `pyq-jun25-${String(q.num).padStart(2, '0')}`,
    num: q.num,
    type: type,
    topic: q.topic || 'General',
    text: q.text,
    prompt: q.prompt || (q.table ? 'Choose the correct answer from the options given below:' : (q.statements ? 'Choose the correct answer from the options given below:' : '')),
    table: q.table || null,
    statements: q.statements || null,
    passageTitle: passageTitle || undefined,
    passageText: passageText || undefined,
    options: q.options,
    answer: q.answer,
    marks: 2,
    negativeMarks: 0,
    explanation: q.explanation
  };
});

const paperData = {
  examId: "ugc-net",
  subjectId: "hrm-code-55",
  paperId: "pyq-june-2025",
  title: "UGC NET June 2025 Solved Paper",
  subtitle: "Paper II: Labour Welfare / HRM (Code 55) - Official Solved Paper with Explanations",
  examDate: "June 2025",
  defaultMarks: 2,
  negativeMarks: 0,
  totalQuestions: processedQuestions.length,
  durationMinutes: 120,
  questions: processedQuestions
};

const outPath = path.resolve(__dirname, '../data/ugc-net/hrm-code-55/pyq-june-2025.json');
fs.writeFileSync(outPath, JSON.stringify(paperData, null, 2));
console.log(`Successfully generated ${outPath} with ${processedQuestions.length} questions!`);
