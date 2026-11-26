import json

# Questions 1 to 100 from UGC NET Dec 2024 HRM & Labour Welfare (Code 55)
questions_raw = [
    {
      "id": 1,
      "type": "Match List",
      "question": "Match List - I with List II.\nList - I (Appraisal Error)\n(A) Halo effect\n(B) Primacy effect\n(C) Spillover effect\n(D) Perceptual set\n\nList - II (Description)\n(I) Rater's assessment is influenced by one aspect of an employee's performance\n(II) Rater's assessment is influenced by past performance rating of an employee\n(III) Rater's assessment is influenced by previously held beliefs about an employee\n(IV) Rater's assessment is influenced by behaviour exhibited by the employee during the early stages\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "B": "(A)-(I), (B)-(II), (C)-(IV), (D)-(III)",
        "C": "(A)-(I), (B)-(IV), (C)-(III), (D)-(II)",
        "D": "(A)-(I), (B)-(IV), (C)-(II), (D)-(III)"
      },
      "answer": "D",
      "answerText": "(A)-(I), (B)-(IV), (C)-(II), (D)-(III)",
      "solution": "The correct match is given below.\nHalo Effect -> Rater's assessment is influenced by one aspect of an employee's performance.\nPrimacy Effect -> Rater's assessment is influenced by behavior exhibited by the employee during early stages.\nSpillover Effect -> Rater's assessment is influenced by past performance ratings of an employee.\nPerceptual Set -> Rater's assessment is influenced by previously held beliefs about an employee."
    },
    {
      "id": 2,
      "type": "Multiple Statements",
      "question": "Henry Fayol classified all the business activities into 6 categories. Which of the following are included in that?\n(A) Financial\n(B) Marketing\n(C) Accounting\n(D) Security\n(E) Technical\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (C) only",
        "B": "(A), (B), (D), and (E) only",
        "C": "(A), (B), (C), and (E) only",
        "D": "(A), (C), (D), and (E) only"
      },
      "answer": "D",
      "answerText": "(A), (C), (D), and (E) only",
      "solution": "Fayol classified business activities into six types:\nTechnical (Production & Manufacturing)\nCommercial (Buying & Selling)\nFinancial (Capital Management)\nSecurity (Protection of Property & Employees)\nAccounting (Record Keeping & Financial Statements)\nManagerial (Planning, Organizing, Commanding, Coordinating, and Controlling)"
    },
    {
      "id": 3,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the members' behaviours in the stages of group development:\n(A) Confront the differences, hostilities, feel frustrated, lot of competition\n(B) Eager, anxious, gather information about members\n(C) Interdependence in personal relations, tendency to get involved in and problem-solving\n(D) Less dissatisfied and a feeling of belongingness to the group\n(E) Upset and depressed\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (C), (D), (E)",
        "B": "(B), (A), (D), (C), (E)",
        "C": "(B), (A), (C), (D), (E)",
        "D": "(E), (A), (B), (C), (D)"
      },
      "answer": "B",
      "answerText": "(B), (A), (D), (C), (E)",
      "solution": "The sequence follows Tuckman's Model of group development:\nForming - (B) Eager, anxious, gathering information about members.\nStorming - (A) Confront differences, hostilities, frustration, competition.\nNorming - (D) Less dissatisfaction, feeling of belongingness.\nPerforming - (C) Interdependence, problem-solving, teamwork.\nAdjourning - (E) Upset, depressed (when the group disbands)."
    },
    {
      "id": 4,
      "type": "Single Choice",
      "question": "The power to extend the Maternity Benefit Act, 1961 to agriculture has been conferred on the State Governments by:",
      "options": {
        "A": "Section 1 of the Act",
        "B": "Section 1(C) of the Act",
        "C": "Section 2(A) of the Act",
        "D": "Section 2(B) of the Act"
      },
      "answer": "C",
      "answerText": "Section 2(A) of the Act",
      "solution": "Section 2(A) of the Maternity Benefit Act, 1961 empowers state governments to extend the provisions of the act to agricultural establishments."
    },
    {
      "id": 5,
      "type": "Single Choice",
      "question": "Tata Workers Union is appropriate example of which of the following Union?",
      "options": {
        "A": "Craft Union",
        "B": "Staff Union",
        "C": "Industrial Union",
        "D": "General Union"
      },
      "answer": "C",
      "answerText": "Industrial Union",
      "solution": "An Industrial Union represents workers from an entire industry rather than a single trade or craft. Tata Workers Union includes employees across different job categories within Tata industries."
    },
    {
      "id": 6,
      "type": "Multiple Statements",
      "question": "As proposed by Albert Bandura, self-efficacy can be increased in which of the following ways?\n(A) Enactive mastery\n(B) Vicarious modelling\n(C) Verbal persuasion\n(D) Continuous reinforcement\n(E) Arousal\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (D) only",
        "B": "(B), (C), and (D) only",
        "C": "(A), (B), (C), and (D) only",
        "D": "(A), (B), (C), and (E) only"
      },
      "answer": "D",
      "answerText": "(A), (B), (C), and (E) only",
      "solution": "Self-efficacy, a concept introduced by psychologist Albert Bandura, refers to an individual's belief in their capacity to execute behaviors necessary to produce specific performance outcomes. It's the confidence in one's ability to influence events and control over one's environment.\nPeople's beliefs in their efficacy are developed by four primary sources of influence, including -\n(i) Enactive Mastery - Gaining experience and success in tasks.\n(ii) Vicarious Modeling - Observing others successfully complete tasks.\n(iii) Verbal Persuasion - Encouragement from others.\n(iv) Arousal - Managing emotions to improve confidence."
    },
    {
      "id": 7,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Leadership Style)\n(A) Exploitative Autocratic\n(B) Benevolent Autocratic\n(C) Participative\n(D) Democratic\n\nList - II (Level of Confidence on Followers)\n(I) Leaders have condescending confidence in subordinates\n(II) Leaders have full confidence in subordinates\n(III) Leaders have no confidence in subordinates\n(IV) Leaders have substantial but not total confidence in subordinates\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "B": "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
        "C": "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "D": "(A)-(III), (B)-(IV), (C)-(II), (D)-(I)"
      },
      "answer": "C",
      "answerText": "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
      "solution": "The correct match is given below.\nExploitative Autocratic -> No confidence in subordinates.\nBenevolent Autocratic -> Condescending confidence in subordinates.\nParticipative -> Substantial but not total confidence in subordinates.\nDemocratic -> Full confidence in subordinates."
    },
    {
      "id": 8,
      "type": "Single Choice",
      "question": "The \"Model Grievance Procedure\" in India has been worked out by:",
      "options": {
        "A": "Standing Labour Committee",
        "B": "Indian Labour Conference",
        "C": "International Labour Organisation",
        "D": "Central Board for Workers Education"
      },
      "answer": "B",
      "answerText": "Indian Labour Conference",
      "solution": "The Indian Labour Conference (ILC) framed the Model Grievance Procedure to resolve industrial disputes systematically."
    },
    {
      "id": 9,
      "type": "Single Choice",
      "question": "The management position questionnaire contains how many items relating to managerial characteristics?",
      "options": {
        "A": "178",
        "B": "194",
        "C": "208",
        "D": "400"
      },
      "answer": "C",
      "answerText": "208",
      "solution": "The Management Position Questionnaire (MPQ) contains 208 items related to managerial characteristics and job responsibilities."
    },
    {
      "id": 10,
      "type": "Single Choice",
      "question": "Which of the following is correct relating to overall Motivating Potential Score (MPS)?",
      "options": {
        "A": "MPS = (Task Identity + Task Significance + Autonomy) ÷ 3 × (Skill Variety) × (Feedback)",
        "B": "MPS = (Task Identity + Task Significance + Skill Variety) ÷ 3 × (Autonomy) × (Feedback)",
        "C": "MPS = (Skill Variety + Autonomy + Task Identity) ÷ 3 × (Task Significance) × (Feedback)",
        "D": "MPS = (Skill Variety + Task Identity + Feedback) ÷ 3 × (Task Significance) × (Autonomy)"
      },
      "answer": "B",
      "answerText": "MPS = (Task Identity + Task Significance + Skill Variety) ÷ 3 × (Autonomy) × (Feedback)",
      "solution": "The formula used in Hackman & Oldham's Job Characteristics Model is:\nMPS = [(Task Identity + Task Significance + Skill Variety) / 3] × Autonomy × Feedback"
    },
    {
      "id": 11,
      "type": "Comprehension",
      "passage": "Human resource management encounters a multitude of challenges in the contemporary business environment, as indicated by various studies. The primary challenge faced by human resource development is workforce diversity. This involves dimensions such as age, ethnicity, ancestry, gender, physical abilities/qualities, race, sexual orientation, educational background, geographical location, income, marital status, military experience, religious beliefs, parental status, and work experience. The success of any organization relies on the managerial quality of top and middle-level teams that bring innovative ideas, perspectives, and views to their work.\nEffectively managing and valuing diversity is considered a crucial component of effective people management, leading to improved workplace productivity. Managing diversity goes beyond acknowledging differences; it entails recognizing their value, combating discrimination, and promoting inclusiveness. Managers may face challenges related to workplace losses and decreased productivity due to prejudice and discrimination, as well as complaints and legal actions against the organization. However, these challenges and difficulties related to workplace diversity can be transformed into a strategic organizational asset. By leveraging the talents of individuals from diverse cultural backgrounds, genders, ages, and lifestyles, an organization can fully exploit business opportunities, especially in the global arena. Failure to handle diversity successfully in the organizational environment may lead to the loss of talented employees, benefiting competitors and resulting in low productivity and a downturn in the fiscal system.\nThis is particularly relevant for multinational companies with international operations that recruit individuals from different nations, ethnicities, and cultural backgrounds. Therefore, HR managers need to be vigilant and adopt a \"Think Global, Act Local\" approach in various business situations. This approach involves adopting a global perspective in formulating the company's vision, long-term goals, and objectives, and devising an effective strategy to achieve them. However, adaptations are made in each market according to the culture and specifications of that specific market.",
      "question": "How many workplace diversity become a strategic organisational asset as per the passage?",
      "options": {
        "A": "By standardising employment practices across all markets",
        "B": "By enforcing uniformity in employee behaviour",
        "C": "By reducing the need for cross-cultural training",
        "D": "By leveraging the unique talents and perspectives of a diverse workforce"
      },
      "answer": "D",
      "answerText": "By leveraging the unique talents and perspectives of a diverse workforce",
      "solution": "Workplace diversity becomes a strategic asset when an organization leverages the unique talents and perspectives of diverse employees, enabling innovation and competitive advantage in global markets."
    },
    {
      "id": 12,
      "type": "Single Choice",
      "question": "Experienced advertisers use the guide AIDA to construct their advertisement. Here AIDA refers to:",
      "options": {
        "A": "Attract, Interest, Develop, Action",
        "B": "Attract, Involve, Desire, Action",
        "C": "Attention, Interest, Desire, Action",
        "D": "Attention, Involve, Develop, Action"
      },
      "answer": "C",
      "answerText": "Attention, Interest, Desire, Action",
      "solution": "AIDA stands for:\nAttention - Grabbing the audience's interest.\nInterest - Engaging them with information.\nDesire - Creating a need for the product.\nAction - Encouraging purchase."
    },
    {
      "id": 13,
      "type": "Sequence / Order",
      "question": "Arrange in a sequence the schemes of participation in accordance with their formation/ creation in ascending order:\n(A) Institutions of Employees participation in management for public sector undertaking\n(B) Board level participation\n(C) Shop councils and joint councils under old 20 point programme\n(D) Joint Management Councils\n(E) Works Committee\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(E), (D), (A), (B), (C)",
        "B": "(E), (D), (B), (C), (A)",
        "C": "(E), (B), (D), (A), (C)",
        "D": "(C), (E), (D), (A), (B)"
      },
      "answer": "B",
      "answerText": "(E), (D), (B), (C), (A)",
      "solution": "The order of introduction:\nWorks Committee (E) - 1947 (Industrial Disputes Act).\nJoint Management Councils (D) - 1958.\nBoard Level Participation (B) - 1970s.\nShop Councils & Joint Councils (C) - 20-Point Programme, 1975.\nInstitutions of Employee Participation in Public Sector (A) - 1980s."
    },
    {
      "id": 14,
      "type": "Single Choice",
      "question": "Which of the following is NOT correct relating to the classical approach of management?",
      "options": {
        "A": "An organisation is a socio technical system",
        "B": "Functions, principles and skills of management are considered universal",
        "C": "Formal education and training are emphasised for developing managerial skills",
        "D": "Emphasis is placed on economic efficiency"
      },
      "answer": "A",
      "answerText": "An organisation is a socio technical system",
      "solution": "The classical approach focuses on structure, efficiency, and authority. The idea that an organization is a socio-technical system comes from the modern systems approach, not classical theory."
    },
    {
      "id": 15,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following steps of designing a structured situational interview:\n(A) Analyse the job\n(B) Appoint the interview panel and conduct the interview\n(C) Create interview questions\n(D) Create benchmark answers\n(E) Rate the job's main duties\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(B), (A), (C), (D), (E)",
        "B": "(A), (E), (C), (D), (B)",
        "C": "(B), (E), (A), (C), (D)",
        "D": "(A), (C), (D), (E), (B)"
      },
      "answer": "B",
      "answerText": "(A), (E), (C), (D), (B)",
      "solution": "The correct order is given below.\nAnalyze the Job (A) - Understand role requirements.\nRate the Job's Main Duties (E) - Identify key tasks.\nCreate Interview Questions (C) - Develop situational questions.\nCreate Benchmark Answers (D) - Define evaluation criteria.\nAppoint Panel & Conduct Interview (B) - Execute the process."
    },
    {
      "id": 16,
      "type": "Single Choice",
      "question": "Who was the founder of All India Manufacturer's Organisation?",
      "options": {
        "A": "M. Vishesvarayya",
        "B": "G.D. Birla",
        "C": "Purshottam Takkar",
        "D": "Mahatma Gandhi"
      },
      "answer": "A",
      "answerText": "M. Vishesvarayya",
      "solution": "Sir M. Visvesvaraya founded AIMO in 1941 to promote industrial growth in India."
    },
    {
      "id": 17,
      "type": "Single Choice",
      "question": "Indifference curves have a number of important properties. Which among the following is a wrong statement about the property of an indifference curve?",
      "options": {
        "A": "Indifference curves are downward sloping",
        "B": "Higher indifference curves indicate higher levels of utility",
        "C": "Indifference curves are concave to the origin",
        "D": "Indifference curves do not intersect"
      },
      "answer": "C",
      "answerText": "Indifference curves are concave to the origin",
      "solution": "The correct answer is option C.\nCorrect Properties:\nDownward sloping - Higher quantity of one good reduces the need for another.\nHigher ICs mean higher utility - More goods lead to better satisfaction.\nDo not intersect - Each IC represents a different level of satisfaction.\nIncorrect: ICs are convex, not concave, due to the law of diminishing marginal rate of substitution."
    },
    {
      "id": 18,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the steps of the controlling process:\n(A) Measurement of performance\n(B) Establishment of standard\n(C) Comparison of performance with standard\n(D) Take corrective action\n(E) Analysis of deviations\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(B), (A), (C), (D), (E)",
        "B": "(A), (B), (C), (E), (D)",
        "C": "(B), (A), (E), (C), (D)",
        "D": "(B), (A), (C), (E), (D)"
      },
      "answer": "D",
      "answerText": "(B), (A), (C), (E), (D)",
      "solution": "The correct steps of controlling process is given below.\nEstablish Standard (B) - Define goals.\nMeasure Performance (A) - Collect data.\nCompare with Standard (C) - Identify gaps.\nAnalyze Deviations (E) - Understand reasons.\nTake Corrective Action (D) - Implement solutions."
    },
    {
      "id": 19,
      "type": "Single Choice",
      "question": "\"An approach to managing international operations in which top management and other key positions are filled by people from the home country\" is called:",
      "options": {
        "A": "Ethnocentric approach",
        "B": "Polycentric approach",
        "C": "Geocentric approach",
        "D": "Wholly owned subsidiary approach"
      },
      "answer": "A",
      "answerText": "Ethnocentric approach",
      "solution": "Ethnocentric: Key positions are filled by home-country nationals.\nPolycentric: Local employees manage subsidiaries.\nGeocentric: Best talent hired, regardless of nationality.\nWholly Owned Subsidiary: A company operates independently but is fully owned by the parent company."
    },
    {
      "id": 20,
      "type": "Multiple Statements",
      "question": "As per the provisions of the Payment of Gratuity Act, 1972, for determination of the amount of gratuity, the controlling authority shall conduct an inquiry in respect of the following matters:\n(A) Enforcing the attendance of any person or examining him on oath\n(B) Requiring the discovery and production of documents\n(C) Requiring to be represented by a legal practitioner\n(D) Receiving evidence on affidavits\n(E) Issuing commission for the examination of witnesses\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (C), and (D) only",
        "B": "(A), (B), (C), and (E) only",
        "C": "(A), (B), (D), and (E) only",
        "D": "(B), (C), (D), and (E) only"
      },
      "answer": "C",
      "answerText": "(A), (B), (D), and (E) only",
      "solution": "The Controlling Authority has powers to:\n(A) Enforce attendance and examine people on oath.\n(B) Demand production of documents.\n(D) Accept evidence through affidavits.\n(E) Issue commissions for witness examination.\nLegal representation (C) is not a requirement in this inquiry."
    },
    {
      "id": 21,
      "type": "Single Choice",
      "question": "Who has defined organisational health as:\nThe promotion and maintenance of physical, mental, and social well-being of workers in all occupations\nPrevention among workers of ill-health caused by working conditions\nProtection of workers in their employment from risks resulting from factors adverse to health\nPlacing and maintenance of the worker in an occupational environment adapted to his physical and psychological equipment\n\nSelect the correct answer using the codes given below.",
      "options": {
        "A": "International Labour Organisation",
        "B": "World Health Organisation",
        "C": "Indian Labour Conference",
        "D": "Joint Committee of I.L.O. and W.H.O. on Organisational Health held in 1950"
      },
      "answer": "D",
      "answerText": "Joint Committee of I.L.O. and W.H.O. on Organisational Health held in 1950",
      "solution": "The ILO-WHO Joint Committee (1950) defined occupational health as maintaining the well-being of workers, preventing work-related illnesses, and adapting the work environment to human capabilities."
    },
    {
      "id": 22,
      "type": "Sequence / Order",
      "question": "Arrange the following employer's federations according to their formation from earlier to later:\n(A) All India Organisation of Employers\n(B) All India Manufacturer's Organisation\n(C) Federation of Indian Chambers of Commerce\n(D) Employer's Federation of India\n(E) Council of Indian Employers\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (D), (C), (E)",
        "B": "(C), (A), (D), (B), (E)",
        "C": "(B), (A), (C), (D), (E)",
        "D": "(A), (C), (B), (E), (D)"
      },
      "answer": "B",
      "answerText": "(C), (A), (D), (B), (E)",
      "solution": "Chronological order:\nFederation of Indian Chambers of Commerce (C) - 1927\nAll India Organisation of Employers (A) - 1932\nEmployer's Federation of India (D) - 1933\nAll India Manufacturer's Organisation (B) - 1941\nCouncil of Indian Employers (E) - 1956"
    },
    {
      "id": 23,
      "type": "Single Choice",
      "question": "In which of the following, the criteria for recognition of trade unions have been laid down?",
      "options": {
        "A": "The Industrial Disputes Act, 1947",
        "B": "The Trade Unions Act, 1926",
        "C": "Code of Discipline",
        "D": "The Industrial Employment (Standing Orders) Act, 1946"
      },
      "answer": "C",
      "answerText": "Code of Discipline",
      "solution": "The Code of Discipline (1958) lays down voluntary guidelines for recognizing trade unions and maintaining industrial peace."
    },
    {
      "id": 24,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (HRD Framework)\n(A) The Integrated HRD System Approach\n(B) Human Capital Appraisal Approach\n(C) The Strategic HR Framework Approach\n(D) The Integrative Framework\n\nList - II (Developers/Formulators)\n(I) Friedman\n(II) Uday Pareek and T.V. Rao\n(III) Ulrich and Lake\n(IV) Yeung and Berman\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(III), (B)-(II), (C)-(I), (D)-(IV)",
        "B": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
        "C": "(A)-(I), (B)-(III), (C)-(IV), (D)-(II)",
        "D": "(A)-(IV), (B)-(II), (C)-(III), (D)-(I)"
      },
      "answer": "B",
      "answerText": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
      "solution": "The correct match is given below.\n(i) Integrated HRD System Approach (A) -> Uday Pareek & T.V. Rao\n(ii) Human Capital Appraisal Approach (B) -> Friedman\n(iii) Strategic HR Framework Approach (C) -> Ulrich & Lake\n(iv) Integrative Framework (D) -> Yeung & Berman"
    },
    {
      "id": 25,
      "type": "Single Choice",
      "question": "Which among the following is not an indirect cost of an accident?",
      "options": {
        "A": "Loss of earning power",
        "B": "Loss of production",
        "C": "Cost of breaking in a new worker",
        "D": "Rehabilitation expenses"
      },
      "answer": "D",
      "answerText": "Rehabilitation expenses",
      "solution": "Indirect costs include lost production, retraining, and reduced efficiency. Rehabilitation expenses are a direct cost."
    },
    {
      "id": 26,
      "type": "Multiple Statements",
      "question": "Which of the following matters should be contained in the rules of a Trade Union as per the provisions of the Trade Unions Act, 1926?\n(A) The whole object for which the Trade Union has been established\n(B) The Political Party to which the Trade Union is affiliated\n(C) The whole of the purposes for which the general funds of the Trade Union shall be applicable\n(D) The manner in which the members of the executive and other office bearers of the Trade Union shall be elected or removed\n(E) The manner in which the rules shall be amended, varied, or rescinded\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (D) only",
        "B": "(A), (B), and (C) only",
        "C": "(A), (B), (D), and (E) only",
        "D": "(A), (C), (D), and (E) only"
      },
      "answer": "D",
      "answerText": "(A), (C), (D), and (E) only",
      "solution": "Affiliation to a political party is not required under the Act."
    },
    {
      "id": 27,
      "type": "Sequence / Order",
      "question": "Arrange the following employment generation programmes of the Government from earliest to latest:\n(A) Food for Work Programme\n(B) Jawahar Gram Samridhi Yojana\n(C) National Rural Employment Programme\n(D) Jawahar Rojgar Yojana\n(E) Rural Landless Employment Guarantee Programme\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (C), (E), (D), (B)",
        "B": "(A), (B), (C), (D), (E)",
        "C": "(C), (B), (A), (D), (E)",
        "D": "(A), (B), (D), (C), (E)"
      },
      "answer": "A",
      "answerText": "(A), (C), (E), (D), (B)",
      "solution": "The correct sequence is given below.\nFood for Work Programme (A) - 1977\nNational Rural Employment Programme (C) - 1980\nRural Landless Employment Guarantee Programme (E) - 1983\nJawahar Rozgar Yojana (D) - 1989\nJawahar Gram Samridhi Yojana (B) - 1999"
    },
    {
      "id": 28,
      "type": "Single Choice",
      "question": "Who has formulated \"The Strategic HR Framework Approach\" of HRD?",
      "options": {
        "A": "Ulrich and Lake",
        "B": "T.V. Rao",
        "C": "Udai Pareek",
        "D": "Friedman"
      },
      "answer": "A",
      "answerText": "Ulrich and Lake",
      "solution": "Ulrich & Lake developed the Strategic HR Framework Approach, which integrates HR practices with business strategies."
    },
    {
      "id": 29,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (HR Metrics)\n(A) ROI\n(B) HR expense factor\n(C) Effectiveness of each employee\n(D) Hiring cost\n\nList - II (Significance)\n(I) Shows the cost incurred on HR functions compared to the total operating cost of the company\n(II) HR value addition is determined\n(III) Gives a picture about how much the company incurs on recruitment and selection\n(IV) Shows how far an employee is useful to the organization\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(III), (C)-(II), (D)-(IV)",
        "B": "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "C": "(A)-(III), (B)-(II), (C)-(I), (D)-(IV)",
        "D": "(A)-(IV), (B)-(III), (C)-(I), (D)-(II)"
      },
      "answer": "B",
      "answerText": "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
      "solution": "The correct match is given below.\nROI (A) -> (II) HR value addition\nHR Expense Factor (B) -> (I) Cost of HR functions vs. total operating cost\nEffectiveness of Employee (C) -> (IV) Employee's contribution to organization\nHiring Cost (D) -> (III) Company's recruitment expenses"
    },
    {
      "id": 30,
      "type": "Sequence / Order",
      "question": "Arrange the provisions of the Maternity Benefit Act, 1961 in proper sequence from earlier to later:\n(A) Employment of or work by, women prohibited during certain periods\n(B) Inspectors to be public servants\n(C) Dismissal during absence of pregnancy\n(D) Creche facility\n(E) Leave for miscarriage\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (E), (D), (C), (B)",
        "B": "(A), (B), (D), (C), (E)",
        "C": "(B), (C), (E), (A), (D)",
        "D": "(D), (C), (A), (B), (E)"
      },
      "answer": "A",
      "answerText": "(A), (E), (D), (C), (B)",
      "solution": "The correct sequence is given below.\nEmployment of or work by, women prohibited during certain periods - Sec. 4\nLeave for miscarriage, etc. - Sec. 9\nCreche Facility - Sec. 11A\nDismissal during absence of pregnancy - Sec. 12\nInspectors to be public servants - Sec. 16"
    },
    {
      "id": 31,
      "type": "Multiple Statements",
      "question": "As per the provisions of the Inter-State Migrant Workmen (Regulation of Employment and Conditions of Service) Act, 1979, the contractor is required to issue a passbook with a photo of the workman and which of the following information?\nA. The name and place of establishment where the workman is employed\nB. The period of employment\nC. The proposed rates and modes of payment of wages\nD. The medical expenses\nE. The deductions made\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "A, B, C, and D only",
        "B": "A, B, C, and E only",
        "C": "B, C, D and E only",
        "D": "A, B, D, and E only"
      },
      "answer": "B",
      "answerText": "A, B, C, and E only",
      "solution": "As per Section 12, it is the duty of the Contractor to issue to every inter-State migrant workman, a pass book affixed with a passport size photograph of the workman and indicating in Hindi and English languages or local language of the workman:\n(i) the name and place of the establishment wherein the workman is employed;\n(ii) the period of employment;\n(iii) the proposed rates and modes of payment of wages;\n(iv) the displacement allowance payable;\n(v) the return fare payable to the workman on the expiry of the period of his employment and in such contingencies as may be prescribed and in such other contingencies as may be specified in the contract of employment;\n(vi) deductions made; and\n(vii) such other particulars as may be prescribed"
    },
    {
      "id": 32,
      "type": "Single Choice",
      "question": "The Government of India became concerned about occupational health after the recommendations of the:",
      "options": {
        "A": "Royal Commission on Labour in 1931",
        "B": "First National Commission on Labour",
        "C": "Report of the Rage Committee",
        "D": "Second National Commission on Labour"
      },
      "answer": "A",
      "answerText": "Royal Commission on Labour in 1931",
      "solution": "The Royal Commission on Labour (1931) was instrumental in recommending improvements in labour welfare, including occupational health and safety measures in India."
    },
    {
      "id": 33,
      "type": "Multiple Statements",
      "question": "Wage rates may be fixed directly:\n(A) by legislation\n(B) by high courts\n(C) by industrial tribunals\n(D) by process of arbitration\n(E) by supreme court\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (C) Only",
        "B": "(A), (C), and (D) Only",
        "C": "(A), (B), and (E) Only",
        "D": "(B), (C), and (D) Only"
      },
      "answer": "B",
      "answerText": "(A), (C), and (D) Only",
      "solution": "Wage rates can be directly fixed by:\n(A) Legislation (e.g., Minimum Wages Act, 1948)\n(C) Industrial Tribunals (for dispute resolution)\n(D) Arbitration (settling wage disputes outside courts)"
    },
    {
      "id": 34,
      "type": "Single Choice",
      "question": "Let the total population be represented as (P); size of labour force as (LF); Persons considered to be employed as (E) and number of persons considered unemployed as (U). The unemployment rate is given as:",
      "options": {
        "A": "LF = E + U",
        "B": "LF / P",
        "C": "E / P",
        "D": "U / LF"
      },
      "answer": "D",
      "answerText": "U / LF",
      "solution": "The correct answer is option D.\nUnemployment Rate (UR) = (Unemployed / Labour Force) × 100\nwhere Labour Force (LF) = Employed (E) + Unemployed (U)."
    },
    {
      "id": 35,
      "type": "Single Choice",
      "question": "Demand for labour of a firm is:",
      "options": {
        "A": "Direct demand",
        "B": "Derived demand",
        "C": "Hidden demand",
        "D": "Open demand"
      },
      "answer": "B",
      "answerText": "Derived demand",
      "solution": "Labour demand is \"derived\" from the demand for goods and services. Firms hire workers based on the demand for their output."
    },
    {
      "id": 36,
      "type": "Multiple Statements",
      "question": "Which of the following are standing plans?\n(A) Policy\n(B) Programme\n(C) Procedure\n(D) Projects\n(E) Rules\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B) and (C) Only",
        "B": "(A), (C) and (E) Only",
        "C": "(A), (B), (C) and (E) Only",
        "D": "(A), (B), (C) and (D) Only"
      },
      "answer": "B",
      "answerText": "(A), (C) and (E) Only",
      "solution": "Standing plans are long-term frameworks guiding repeated decisions and include:\n(A) Policies - General guidelines\n(C) Procedures - Steps in a process\n(E) Rules - Strict regulations\n(B) Programmes & (D) Projects are single-use plans for specific tasks."
    },
    {
      "id": 37,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Statutory Provisions)\n(A) Appointment of certifying surgeon by State Government\n(B) Safeguarding Health of Young persons\n(C) Dangerous operations in factories\n(D) Obligation of the manager of the factory to send notice whenever any worker contracts disease specified in schedule\n\nList - II (Sections of Factories Act)\n(I) Section 87\n(II) Section 89\n(III) Section 10\n(IV) Section 69\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "B": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "C": "(A)-(III), (B)-(II), (C)-(I), (D)-(IV)",
        "D": "(A)-(IV), (B)-(II), (C)-(III), (D)-(I)"
      },
      "answer": "A",
      "answerText": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
      "solution": "The correct match is given below.\n(A) Appointment of certifying surgeon -> Section 10\n(B) Health of young persons -> Section 69\n(C) Dangerous operations -> Section 87\n(D) Notice of occupational disease -> Section 89"
    },
    {
      "id": 38,
      "type": "Multiple Statements",
      "question": "The concept of Labour Welfare:\n(A) is elastic\n(B) is inflexible\n(C) differs from time to time\n(D) remains identical for all regions\n(E) depends on socio-economic development of people\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (C) Only",
        "B": "(A), (C), and (D) Only",
        "C": "(A), (C), and (E) Only",
        "D": "(B), (D), and (E) Only"
      },
      "answer": "C",
      "answerText": "(A), (C), and (E) Only",
      "solution": "Labour welfare is:\n(A) Elastic - Adapts to different situations.\n(C) Changes over time - Evolves with socio-economic progress.\n(E) Depends on socio-economic development - Welfare measures improve with economic growth."
    },
    {
      "id": 39,
      "type": "Multiple Statements",
      "question": "Which of the following stages of growth and process of the human resource management function was identified by C.K. Prahalad?\nA. The Reactive Function\nB. The Independent HRD Function\nC. The Supportive HRD Function\nD. The Integrative HRD Function\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "A and B Only",
        "B": "C and D Only",
        "C": "A, B, and C Only",
        "D": "A, B, C, and D Only"
      },
      "answer": "D",
      "answerText": "A, B, C, and D Only",
      "solution": "C.K. Prahalad identified different stages in HRM evolution, including:\nReactive HR Function - HR only responds to issues.\nIndependent HRD Function - HRD emerges as a distinct field.\nSupportive HRD Function - HR aligns with business strategy.\nIntegrative HRD Function - HR fully integrates with business goals."
    },
    {
      "id": 40,
      "type": "Multiple Statements",
      "question": "Dark Triad consists of which of the following traits?\n(A) Machiavellianism\n(B) Locus of control\n(C) Narcissism\n(D) Psychopathy\n(E) Self-Esteem\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (E) Only",
        "B": "(A), (B), and (C) Only",
        "C": "(A), (C), and (D) Only",
        "D": "(A), (B), (C), and (E) Only"
      },
      "answer": "C",
      "answerText": "(A), (C), and (D) Only",
      "solution": "The Dark Triad includes:\n(A) Machiavellianism - Manipulative behavior\n(C) Narcissism - Excessive self-importance\n(D) Psychopathy - Lack of empathy & impulsivity"
    },
    {
      "id": 41,
      "type": "Sequence / Order",
      "question": "Arrange the following schemes of the Employees Provident Fund and Miscellaneous Provisions Act, 1952 in a sequence according to their enactment, from the earliest to latest:\n(A) Employees Pension Scheme\n(B) Employees Provident Fund Scheme\n(C) Family Pension Scheme\n(D) Deposit Linked Insurance Scheme\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(B), (A), (C), (D)",
        "B": "(B), (C), (D), (A)",
        "C": "(A), (D), (C), (B)",
        "D": "(A), (B), (D), (C)"
      },
      "answer": "B",
      "answerText": "(B), (C), (D), (A)",
      "solution": "The correct sequence is given below.\nEmployees Provident Fund Scheme (1952) - Core scheme under the Act.\nFamily Pension Scheme (1971) - Provided pension benefits.\nDeposit Linked Insurance Scheme (1976) - Life insurance linked to EPF accounts.\nEmployees Pension Scheme (1995) - Replaced Family Pension Scheme with a comprehensive pension structure."
    },
    {
      "id": 42,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Feature of Incentive Scheme)\n(A) Earnings vary in the same proportion as output\n(B) Earnings vary less proportionately than output\n(C) Earnings vary at different levels of output\n(D) Earnings vary proportionately more than output\n\nList - II (Name of the Scheme)\n(I) Rowan plan\n(II) High piece rate system\n(III) Standard hour system\n(IV) Emerson plan\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "B": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "C": "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
        "D": "(A)-(II), (B)-(IV), (C)-(I), (D)-(III)"
      },
      "answer": "C",
      "answerText": "(A)-(III), (B)-(I), (C)-(IV), (D)-(II)",
      "solution": "The correct match is given below.\n(A) Standard hour system -> Earnings vary in proportion to output.\n(B) Rowan plan -> Earnings vary less than output.\n(C) Emerson plan -> Earnings vary at different output levels.\n(D) High piece rate system -> Earnings increase more than output."
    },
    {
      "id": 43,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following steps of the validation process of Employment Test:\n(A) Choose the tests\n(B) Analyse the job\n(C) Administer the test\n(D) Cross validation and Revalidation\n(E) Relate your test scores and criteria\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(B), (A), (C), (D), (E)",
        "B": "(A), (C), (B), (E), (D)",
        "C": "(B), (A), (D), (C), (E)",
        "D": "(B), (A), (C), (E), (D)"
      },
      "answer": "D",
      "answerText": "(B), (A), (C), (E), (D)",
      "solution": "The correct steps in Employment Test Validation are -\nAnalyse the job - Understand role requirements.\nChoose the tests - Select relevant employment tests.\nAdminister the test - Conduct tests on employees.\nRelate test scores & criteria - Compare performance vs. test results.\nCross-validation & revalidation - Confirm reliability."
    },
    {
      "id": 44,
      "type": "Multiple Statements",
      "question": "As per the Mines Act, 1952, the medical practitioner attending the person employed in a mine and suffering from notified diseases shall send a report to the chief inspector stating which of the following?\n(A) The name and address of the patient\n(B) The disease from which the patient is suffering\n(C) The name and address of the trade union to which the patient is a member\n(D) The name and address of the mine in which, the patient is or was last employed\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (C), and (D) Only",
        "B": "(A), (B), and (C) Only",
        "C": "(A), (B), and (D) Only",
        "D": "(B), (C), and (D) Only"
      },
      "answer": "C",
      "answerText": "(A), (B), and (D) Only",
      "solution": "A medical practitioner must report:\nA. Name and address of the patient\nB. The disease diagnosed\nD. Name and address of the mine where the patient worked"
    },
    {
      "id": 45,
      "type": "Single Choice",
      "question": "An increased commitment to a previous decision despite negative information is known as:",
      "options": {
        "A": "Anchoring bias",
        "B": "Confirmative bias",
        "C": "Risk aversion",
        "D": "Escalation of commitment"
      },
      "answer": "D",
      "answerText": "Escalation of commitment",
      "solution": "This refers to continuing a failed decision despite negative evidence, due to psychological biases like sunk cost fallacy."
    },
    {
      "id": 46,
      "type": "Multiple Statements",
      "question": "Which of the following are the past-oriented performance appraisal methods that evaluate employees only on the basis of past performance?\nA. Critical Incidents Method\nB. Behaviourally Anchored Rating Scales\nC. Management by Objectives\nD. Forced Distribution Method\nE. Assessment Centres\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "A and D Only",
        "B": "A, B and D Only",
        "C": "A, B, C and D Only",
        "D": "A, B, D and E Only"
      },
      "answer": "B",
      "answerText": "A, B and D Only",
      "solution": "Past-oriented methods evaluate employees based on previous actions, including:\nCritical Incidents Method - Records significant job behaviors.\nBehaviourally Anchored Rating Scales (BARS) - Past behavior-based ratings.\nForced Distribution Method - Ranks employees into performance groups."
    },
    {
      "id": 47,
      "type": "Single Choice",
      "question": "Who is to be consulted if any inflammable material such as petroleum products are to be stored or handled in the premises of the factory?",
      "options": {
        "A": "State Labour Commissioner",
        "B": "Chief Labour Commissioner (Central)",
        "C": "Department of Explosives, Government of India through Chief Controller of Explosives",
        "D": "Chief Inspector of Factories"
      },
      "answer": "C",
      "answerText": "Department of Explosives, Government of India through Chief Controller of Explosives",
      "solution": "The Chief Controller of Explosives is responsible for approving storage & handling of hazardous substances like petroleum."
    },
    {
      "id": 48,
      "type": "Single Choice",
      "question": "Who authored the book titled \"The Human Side of Enterprise\"?",
      "options": {
        "A": "Douglas McGregor",
        "B": "Elton Mayo",
        "C": "Chris Argyris",
        "D": "Herbert A Simon"
      },
      "answer": "A",
      "answerText": "Douglas McGregor",
      "solution": "Douglas McGregor introduced Theory X and Theory Y in the book titled \"The Human Side of Enterprise\", explaining different managerial approaches to motivation."
    },
    {
      "id": 49,
      "type": "Single Choice",
      "question": "Which of the following is mentioned in Sec. 7 of the Industrial Employment (Standing Orders) Act, 1946?",
      "options": {
        "A": "Conditions for certification of standing order",
        "B": "Submission of draft standing order",
        "C": "Certification of standing order",
        "D": "Date of operation of standing orders"
      },
      "answer": "D",
      "answerText": "Date of operation of standing orders",
      "solution": "Section 7 deals with the date from which certified standing orders become effective."
    },
    {
      "id": 50,
      "type": "Single Choice",
      "question": "As per the provisions of the Employees Provident Fund and Miscellaneous Provisions Act, 1952, an establishment employing how many persons may apply to maintain a provident fund account in relation to the establishment with the consent of majority of employees?",
      "options": {
        "A": "Five hundred or more",
        "B": "Two hundred or more",
        "C": "One hundred or more",
        "D": "Fifty or more"
      },
      "answer": "C",
      "answerText": "One hundred or more",
      "solution": "Under the Employees Provident Fund and Miscellaneous Provisions Act, 1952, an establishment with 100 or more employees can opt to maintain its own PF account with employee consent."
    },
    {
      "id": 51,
      "type": "Multiple Statements",
      "question": "Which of the following matters are to be dealt with by shop councils under the scheme of workers' participation of 1975?\nA. Assist management in achieving monthly/yearly production targets\nB. Assist in maintaining general discipline in the shop/department\nC. Safety measures\nD. Preparation of schedules of working hours and holidays\nE. Physical conditions of working\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "A, B, C and E Only",
        "B": "B, C, D and E Only",
        "C": "A, C, D and E Only",
        "D": "A, B, D and E Only"
      },
      "answer": "A",
      "answerText": "A, B, C and E Only",
      "solution": "The 1975 scheme of workers' participation in management assigned shop councils the role of assisting in production targets, discipline, safety measures, and working conditions but not scheduling holidays."
    },
    {
      "id": 52,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Title)\n(A) The Hours of Work (Industry) Convention (No. 1)\n(B) The Minimum Wage Fixing Machinery Convention (No. 26)\n(C) The Prevention of Industrial Accident Recommendation (No. 31)\n(D) The Equal Remuneration Convention (No. 100)\n\nList - II (Year of adoption)\n(I) 1928\n(II) 1951\n(III) 1929\n(IV) 1919\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(III), (C)-(IV), (D)-(II)",
        "B": "(A)-(IV), (B)-(I), (C)-(III), (D)-(II)",
        "C": "(A)-(III), (B)-(IV), (C)-(II), (D)-(I)",
        "D": "(A)-(IV), (B)-(III), (C)-(I), (D)-(II)"
      },
      "answer": "B",
      "answerText": "(A)-(IV), (B)-(I), (C)-(III), (D)-(II)",
      "solution": "These conventions and recommendations were adopted in the respective years: Hours of Work (1919), Minimum Wage Fixing Machinery (1928), Prevention of Industrial Accidents (1929), and Equal Remuneration (1951)."
    },
    {
      "id": 53,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Deductions)\n(A) Deductions for recovery of loans\n(B) Deductions made from wages\n(C) Deductions for service rendered\n(D) Deductions for absence from duty\n\nList - II (Sections of The Payment of Wages Act, 1936)\n(I) Sec. 11\n(II) Sec. 9\n(III) Sec. 12 A\n(IV) Sec. 7\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "B": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "C": "(A)-(II), (B)-(IV), (C)-(III), (D)-(I)",
        "D": "(A)-(IV), (B)-(II), (C)-(I), (D)-(III)"
      },
      "answer": "A",
      "answerText": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
      "solution": "The correct match is given below.\nDeductions for recovery of loans - Sec 12A\nDeductions which may be made from wages - Sec. 7\nDeductions for services rendered - Sec. 11\nDeductions for absence from duty - Sec. 9"
    },
    {
      "id": 54,
      "type": "Single Choice",
      "question": "An Organisation Development (OD) approach that seeks to identify the unique qualities and special strengths of an organisation, which can then be built on to improve performance is called as:",
      "options": {
        "A": "Appreciative Inquiry",
        "B": "Process consultation",
        "C": "Survey Feedback",
        "D": "Team Building"
      },
      "answer": "A",
      "answerText": "Appreciative Inquiry",
      "solution": "Appreciative Inquiry focuses on identifying and leveraging an organization's strengths to enhance performance and innovation."
    },
    {
      "id": 55,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following steps of the strategic planning process:\n(A) Environmental Analysis\n(B) Mission and Objectives\n(C) Strategic Decision Making\n(D) Self-Appraisal\n(E) Strategy Implementation and Control\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (D), (C), (E)",
        "B": "(B), (A), (D), (C), (E)",
        "C": "(A), (D), (B), (C), (E)",
        "D": "(B), (D), (A), (E), (C)"
      },
      "answer": "B",
      "answerText": "(B), (A), (D), (C), (E)",
      "solution": "Strategic planning starts with mission-setting, followed by environmental analysis, self-appraisal, decision-making, and implementation."
    },
    {
      "id": 56,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Learning Styles)\n(A) Accommodator\n(B) Converger\n(C) Diverger\n(D) Assimilator\n\nList - II (Actions)\n(I) Learns by observing and thinking\n(II) Learns by doing and thinking\n(III) Learns by doing and feeling\n(IV) Learns by observing and feeling\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(II), (B)-(III), (C)-(I), (D)-(IV)",
        "B": "(A)-(III), (B)-(II), (C)-(IV), (D)-(I)",
        "C": "(A)-(II), (B)-(IV), (C)-(III), (D)-(I)",
        "D": "(A)-(III), (B)-(IV), (C)-(II), (D)-(I)"
      },
      "answer": "B",
      "answerText": "(A)-(III), (B)-(II), (C)-(IV), (D)-(I)",
      "solution": "Learning styles define how individuals process information - Accommodators learn by doing and feeling, Convergers by doing and thinking, Divergers by observing and feeling, and Assimilators by observing and thinking."
    },
    {
      "id": 57,
      "type": "Single Choice",
      "question": "Under the provision of the Industrial Disputes Act, 1947 for an industrial establishment employing one hundred or more workmen, who is empowered to issue order to the employer to constitute a works committee?",
      "options": {
        "A": "The inspector",
        "B": "The appropriate Government",
        "C": "The Board of Conciliation",
        "D": "The Chief Labour Commissioner"
      },
      "answer": "B",
      "answerText": "The appropriate Government",
      "solution": "The Industrial Disputes Act, 1947 mandates that the appropriate government (central/state) can direct establishments with 100+ workers to form a works committee."
    },
    {
      "id": 58,
      "type": "Multiple Statements",
      "question": "Deductions which may be made from wages as per the Payment of Wages Act, 1936 are:\n(A) Deductions for absence from duty\n(B) Deductions for house accommodation supplied by the employer\n(C) Deduction for supply of tools required for the employment\n(D) Deduction of income tax payable by the employed person\n(E) Deductions for payment of insurance premium or fidelity guarantee bonds\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(C), (A), (B) and (D) Only",
        "B": "(A), (B), (C) and (E) Only",
        "C": "(A), (B), (D) and (E) Only",
        "D": "(B), (C), (D) and (E) Only"
      },
      "answer": "C",
      "answerText": "(A), (B), (D) and (E) Only",
      "solution": "The Payment of Wages Act, 1936 permits deductions for absence, accommodation, income tax, and insurance but not for supply of tools."
    },
    {
      "id": 59,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following provisions of the Industrial Disputes Act, 1947 in ascending order:\n(A) Compensation to workmen in case of transfer of undertaking\n(B) Sixty days' notice to be given of intention to close down\n(C) Compensation to workmen in case of closing down of undertakings\n(D) Conditions precedent to retrenchment of workmen\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (C), (B), (D)",
        "B": "(D), (A), (B), (C)",
        "C": "(B), (C), (A), (D)",
        "D": "(A), (B), (C), (D)"
      },
      "answer": "B",
      "answerText": "(D), (A), (B), (C)",
      "solution": "The correct answer is given below.\nSec. 25FF - Compensation to workmen in case of transfer of undertakings\nSec. 25FFA - Sixty days' notice to be given of intention to close down any undertaking.\nSec. 25FFF - Compensation to workmen in case of closing down of undertakings\nSec. 25F - Conditions precedent to retrenchment of workmen."
    },
    {
      "id": 60,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Wage Theory)\n(A) Subsistence Theory\n(B) Standard of Living Theory\n(C) Wage Fund Theory\n(D) Kalecki's Theory of Wages\n\nList - II (Explanation)\n(I) Wages appeared as a residual, the level of real wage depending upon on what was left of the total production after capitalist class has its cut\n(II) Wages depend upon the relationship which exists between supply of the population and the capital available to employ workers\n(III) Wages tend to conform to the standard of living to which the worker has become habituated\n(IV) Wages tend to settle at a level just sufficient to maintain the worker and his family at minimum subsistence\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "B": "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
        "C": "(A)-(IV), (B)-(I), (C)-(III), (D)-(II)",
        "D": "(A)-(I), (B)-(III), (C)-(II), (D)-(IV)"
      },
      "answer": "B",
      "answerText": "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
      "solution": "These wage theories explain different perspectives on wage determination - subsistence wages focus on survival, standard of living on habitual needs, wage fund on capital supply, and Kalecki's theory on leftover production."
    },
    {
      "id": 61,
      "type": "Multiple Statements",
      "question": "Which of the following is/are major dimensions to culture as concluded by Geert Hofstede?\n(A) Power distance\n(B) Individualism\n(C) Uncertainty avoidance\n(D) Masculinity/Femininity\n(E) Long term/short term orientation\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), and (C) only",
        "B": "(C), (D), and (E) only",
        "C": "(A), (B), (C), and (D) only",
        "D": "(A), (B), (C), (D), and (E)"
      },
      "answer": "D",
      "answerText": "(A), (B), (C), (D), and (E)",
      "solution": "Hofstede identified six cultural dimensions:\nPower Distance - Acceptance of inequality in power.\nIndividualism vs. Collectivism - Focus on self vs. group.\nUncertainty Avoidance - Tolerance for ambiguity.\nMasculinity vs. Femininity - Competitive vs. nurturing cultures.\nLong-term vs. Short-term Orientation - Future vs. present focus.\nIndulgence vs. Restraint."
    },
    {
      "id": 62,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Holland's Personality Type)\n(A) Realistic\n(B) Investigative\n(C) Conventional\n(D) Enterprising\n\nList - II (Activities)\n(I) Prefer verbal activities in which there are opportunities to influence others\n(II) Prefers physical activities that require skill, strength, and coordination\n(III) Prefers activities that involve thinking, organizing, and understanding\n(IV) Prefers rule-regulated, orderly, and unambiguous activities\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(II), (B)-(I), (C)-(IV), (D)-(III)",
        "B": "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)",
        "C": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
        "D": "(A)-(IV), (B)-(III), (C)-(I), (D)-(II)"
      },
      "answer": "B",
      "answerText": "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)",
      "solution": "The correct match is given below.\nHolland's Personality Types classify individuals based on career preferences - Realistic (physical skills), Investigative (thinking and analyzing), Conventional (structured tasks), and Enterprising (persuasion and leadership)."
    },
    {
      "id": 63,
      "type": "Multiple Statements",
      "question": "Which of the following are theories of Labour Welfare?\n(A) Adequacy of Wage Theory\n(B) Police Theory\n(C) Placating Theory\n(D) Association of Democratic Values Theory\n(E) Functional Theory\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B) and (C) Only",
        "B": "(B), (C) and (E) Only",
        "C": "(B), (C) and (D) Only",
        "D": "(A), (C) and (D) Only"
      },
      "answer": "B",
      "answerText": "(B), (C) and (E) Only",
      "solution": "Labour welfare theories include Police Theory (state intervention for order), Placating Theory (welfare to appease workers), and Functional Theory (welfare for productivity)."
    },
    {
      "id": 64,
      "type": "Single Choice",
      "question": "\"A business enterprise, which has entered into an agreement with the trade union that a worker will have to become the member of the union within a specified period of them securing employment in the enterprise and that they will continue union membership in order to retain the job is called:",
      "options": {
        "A": "Closed shop",
        "B": "Union shop",
        "C": "Agency shop",
        "D": "Maintenance of membership shop"
      },
      "answer": "B",
      "answerText": "Union shop",
      "solution": "In a union shop, workers must join the union within a certain period after employment and remain members to retain their job."
    },
    {
      "id": 65,
      "type": "Single Choice",
      "question": "Who has developed the concept of 'synergy'?",
      "options": {
        "A": "Peter F. Drucker",
        "B": "Chester I. Barnard",
        "C": "Micheal E. Porter",
        "D": "H. Igor Ansoff"
      },
      "answer": "D",
      "answerText": "H. Igor Ansoff",
      "solution": "H. Igor Ansoff introduced the concept of synergy, where combined efforts yield greater results than individual contributions."
    },
    {
      "id": 66,
      "type": "Multiple Statements",
      "question": "Which of the following matters under dispute shall be within the jurisdiction of the labour courts under the Industrial Disputes Act, 1947?\n(A) The application and interpretation of standing orders\n(B) Illegality or otherwise of a strike or lock-out\n(C) Withdrawal of any customary concession or privilege\n(D) Retrenchment of workmen and closure of establishment\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B) and (C) Only",
        "B": "(B), (C) and (D) Only",
        "C": "(C), (D) and (A) Only",
        "D": "(A), (C) and (D) Only"
      },
      "answer": "A",
      "answerText": "(A), (B) and (C) Only",
      "solution": "Retrenchment of workmen and closure of establishment is not within the jurisdiction of the labour courts under the Industrial Disputes Act, 1947."
    },
    {
      "id": 67,
      "type": "Single Choice",
      "question": "The Warwick Model of HRM was developed by:",
      "options": {
        "A": "Hendry and Pettigrew",
        "B": "David Guest",
        "C": "Fombrun, Tichy and Devanna",
        "D": "Dave Ulrich"
      },
      "answer": "A",
      "answerText": "Hendry and Pettigrew",
      "solution": "The Warwick Model, developed by Hendry and Pettigrew, integrates internal HR policies with external business strategy."
    },
    {
      "id": 68,
      "type": "Single Choice",
      "question": "Establishments performing work for less than how many days shall not be covered under the Contract Labour (Regulation and Abolition) Act, 1970?",
      "options": {
        "A": "One hundred and eighty days",
        "B": "Two hundred and forty days",
        "C": "One hundred and twenty days",
        "D": "Ninety-five days"
      },
      "answer": "C",
      "answerText": "One hundred and twenty days",
      "solution": "As per Section 1(5)(b) establishments working for less than 120 days are exempt from the Contract Labour (Regulation and Abolition) Act, 1970."
    },
    {
      "id": 69,
      "type": "Single Choice",
      "question": "How many continuous periods of work must be performed by a building worker before attaining the age of sixty years to be eligible for all benefits mentioned under the Building and Other Construction Workers (Regulation of Employment and Conditions of Service) Act, 1996?",
      "options": {
        "A": "For atleast one year",
        "B": "For atleast two years",
        "C": "For atleast three years",
        "D": "For atleast ninety days"
      },
      "answer": "C",
      "answerText": "For atleast three years",
      "solution": "A building worker must work continuously for three years before age 60 to be eligible for all benefits under the BoCW Act 1996."
    },
    {
      "id": 70,
      "type": "Single Choice",
      "question": "A mine employing how many persons is required to provide and maintain adequate and suitable shelters for taking food with provisions for drinking water?",
      "options": {
        "A": "One hundred and fifty",
        "B": "One hundred",
        "C": "Fifty",
        "D": "Thirty"
      },
      "answer": "C",
      "answerText": "Fifty",
      "solution": "A mine with 50+ workers must provide shelters with drinking water under safety and welfare provisions."
    },
    {
      "id": 71,
      "type": "Single Choice",
      "question": "The maximum weekly hours of work for a worker, including overtime, shall not exceed how many hours under the provision \"Power to make exempting orders\" of the Factories Act, 1948?",
      "options": {
        "A": "Forty-eight hours",
        "B": "Fifty hours",
        "C": "Fifty-four hours",
        "D": "Sixty hours"
      },
      "answer": "D",
      "answerText": "Sixty hours",
      "solution": "Under the Factories Act, 1948, the maximum weekly working hours, including overtime, should not exceed 60 hours (Sec. 64)."
    },
    {
      "id": 72,
      "type": "Single Choice",
      "question": "Which of the following is not correct as per Woodward's task technology approach to organisation design?",
      "options": {
        "A": "Complex technologies lead to tall organisational structures",
        "B": "Span of management for first-level managers increases as organisation moves from unit to mass production",
        "C": "Increasing technological complexities reduce clerical and administrative staff in the organisation",
        "D": "Complex technologies require more supervision and coordination"
      },
      "answer": "C",
      "answerText": "Increasing technological complexities reduce clerical and administrative staff in the organisation",
      "solution": "Woodward's approach states that complex technologies require more administration, not less, due to increased supervision and coordination."
    },
    {
      "id": 73,
      "type": "Single Choice",
      "question": "The degree to which employees believe an organisation values their contribution and cares about their well-being is:",
      "options": {
        "A": "Employee proprietary engagement",
        "B": "Perceived organisation support",
        "C": "Psychological empowerment",
        "D": "Job satisfaction"
      },
      "answer": "B",
      "answerText": "Perceived organisation support",
      "solution": "Perceived organisation support concept refers to employees' belief that their organization values their contributions and cares about their well-being."
    },
    {
      "id": 74,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following provisions as per their sections under the Factories Act, 1948 in ascending order:\n(A) Striking gear and devices for cutting off powers\n(B) Safety of buildings and machinery\n(C) Precaution against dangerous fumes, gases etc.\n(D) Pressure plant\n(E) Hoists and lifts\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (C), (B), (D), (E)",
        "B": "(A), (E), (D), (C), (B)",
        "C": "(D), (C), (B), (A), (E)",
        "D": "(A), (C), (D), (E), (B)"
      },
      "answer": "B",
      "answerText": "(A), (E), (D), (C), (B)",
      "solution": "The correct sequence is given below.\nSec. 24: Striking gear and devices for cutting off power\nSec. 28: Hoists and lifts.\nSec. 31: Pressure plant\nSec. 36: Precautions against dangerous fumes, gases, etc.\nSec. 40: Safety of buildings and machinery"
    },
    {
      "id": 75,
      "type": "Multiple Statements",
      "question": "Economists have classified the labour market in two ways-theoretical and empirical classification. Which are the theoretical classifications?\n(A) Industrial Labour Market\n(B) Organised Labour Market\n(C) White Collar Labour Market\n(D) Unorganised Labour Market\n(E) Blue Collar Labour Market\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(B) and (D) Only",
        "B": "(A), and (C) Only",
        "C": "(A), (C) and (E) Only",
        "D": "(B), (C) and (D) Only"
      },
      "answer": "A",
      "answerText": "(B) and (D) Only",
      "solution": "Theoretical classifications of the labor market include Organised and Unorganised Labor Markets, which define structured and informal sectors, respectively."
    },
    {
      "id": 76,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Author)\n(A) Harold J. Laski\n(B) Robert F. Hoxie\n(C) Frank Tennenbaum\n(D) Karl Marx\n\nList - II (Book)\n(I) Trade Unionism in the United States\n(II) Trade Unionism in the New Society\n(III) A Philosophy of Labour\n(IV) The Communist Manifesto\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "B": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
        "C": "(A)-(III), (B)-(II), (C)-(I), (D)-(IV)",
        "D": "(A)-(IV), (B)-(III), (C)-(I), (D)-(II)"
      },
      "answer": "B",
      "answerText": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
      "solution": "The correct match is given below.\n(A) Harold J. Laski - (II) Trade Unionism in the New Society\n(B) Robert F. Hoxie - (I) Trade Unionism in the United States\n(C) Frank Tennenbaum - (III) A Philosophy of Labour\n(D) Karl Marx - (IV) The Communist Manifesto"
    },
    {
      "id": 77,
      "type": "Single Choice",
      "question": "Which of the following is NOT a type of organisational commitment?",
      "options": {
        "A": "Affective commitment",
        "B": "Cognitive commitment",
        "C": "Continuous commitment",
        "D": "Normative commitment"
      },
      "answer": "B",
      "answerText": "Cognitive commitment",
      "solution": "Organisational commitment is categorized into affective (emotional attachment), continuous (cost-based), and normative (duty-based). Cognitive commitment is not a recognized type."
    },
    {
      "id": 78,
      "type": "Sequence / Order",
      "question": "Arrange the stages in Data Analytics in proper sequence from beginning to end:\n(A) Collect data into a database and ascertain validity\n(B) Map the identified impact factors affecting the organization\n(C) Map categories to identify correlations and trends that are useful to measure\n(D) Formulating the algorithm that analyzes the various factors\n(E) Validate the predictions using statistical tools or other methodologies for utility\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (C), (E), (D)",
        "B": "(A), (C), (B), (D), (E)",
        "C": "(B), (A), (C), (D), (E)",
        "D": "(A), (B), (D), (E), (C)"
      },
      "answer": "B",
      "answerText": "(A), (C), (B), (D), (E)",
      "solution": "The data analytics process starts with data collection, correlation analysis, identifying factors, developing algorithms, and validating predictions."
    },
    {
      "id": 79,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Provisions)\n(A) Constitution of Site Appraisal Committees\n(B) Workers Participation in Safety Management\n(C) Compulsory disclosure of information by the occupier\n(D) Power of the Central Government to appoint inquiry committee\n\nList - II (Sections of the Factory Act, 1948)\n(I) Sec. 41 A\n(II) Sec. 41 B\n(III) Sec. 41 D\n(IV) Sec. 41 G\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "B": "(A)-(I), (B)-(III), (C)-(IV), (D)-(II)",
        "C": "(A)-(I), (B)-(IV), (C)-(II), (D)-(III)",
        "D": "(A)-(II), (B)-(III), (C)-(IV), (D)-(I)"
      },
      "answer": "C",
      "answerText": "(A)-(I), (B)-(IV), (C)-(II), (D)-(III)",
      "solution": "The correct match is given below.\nSec. 41A: Constitution of Site Appraisal Committees\nSec. 41G: Workers' participation in safety management\nSec. 41B: Compulsory disclosure of information by the occupier\nSec. 41D: Power of the Central Government to appoint Inquiry Committee"
    },
    {
      "id": 80,
      "type": "Single Choice",
      "question": "As per Industrial Dispute Act 1947, for the purpose of Chapter VA, if the question arises whether an industrial establishment is of a seasonal character or whether work is performed therein only intermittently, the decision of which authority shall be final?",
      "options": {
        "A": "appropriate Government",
        "B": "Labour Court",
        "C": "Industrial Tribunal",
        "D": "Central Government"
      },
      "answer": "A",
      "answerText": "appropriate Government",
      "solution": "As per Sec. 25A, if the question arises whether an industrial establishment is of a seasonal character or whether work is performed therein only intermittently, the decision of appropriate Government shall be final."
    },
    {
      "id": 81,
      "type": "Single Choice",
      "question": "\"Quality of work life refers to programmes designed to create a workplace that enhances employee well-being.\" Who said this?",
      "options": {
        "A": "Thomas S. Bateman and Scott A. Snell",
        "B": "Wheelen and Hunger",
        "C": "T.V. Rao",
        "D": "R.E. Walton"
      },
      "answer": "A",
      "answerText": "Thomas S. Bateman and Scott A. Snell",
      "solution": "Thomas S. Bateman and Scott A. Snell defined quality of work life as workplace programs that enhance employee well-being."
    },
    {
      "id": 82,
      "type": "Single Choice",
      "question": "The principle of equal pay for equal work is contained in which article of the Constitution of India?",
      "options": {
        "A": "Article 38",
        "B": "Article 39(d)",
        "C": "Article 39A",
        "D": "Article 41"
      },
      "answer": "B",
      "answerText": "Article 39(d)",
      "solution": "The principle of equal pay for equal work is contained in Article 39(d) of the Constitution of India."
    },
    {
      "id": 83,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Authorities/Provision)\n(A) The Labour Court\n(B) The Notice of Change\n(C) Industries declared to be the Public Utility Services\n(D) The Industrial Tribunal\n\nList - II (Schedule)\n(I) Schedule III\n(II) Schedule I\n(III) Schedule IV\n(IV) Schedule II\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(I), (B)-(II), (C)-(III), (D)-(IV)",
        "B": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)",
        "C": "(A)-(III), (B)-(IV), (C)-(I), (D)-(II)",
        "D": "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)"
      },
      "answer": "D",
      "answerText": "(A)-(IV), (B)-(III), (C)-(II), (D)-(I)",
      "solution": "The Industrial Disputes Act schedules classify labor authorities and provisions such as labor courts, notices of change, and public utility services.\nThe correct order is given below.\nThe First Schedule.- Industries which may be declared to be public utility services under sub-clause (vi) of clause (n) of section 2.\nThe Second Schedule.-Matters within the jurisdiction of labour courts.\nThe Third Schedule.-Matters within the jurisdiction of industrial tribunals.\nThe Fourth Schedule.-Conditions of service for change of which notice is to be given.\nThe Fifth Schedule.-Unfair labour practices."
    },
    {
      "id": 84,
      "type": "Single Choice",
      "question": "\"An appraisal device that seeks performance feedback from such sources as oneself, bosses, peers, team members, customers, and suppliers\" is termed as:",
      "options": {
        "A": "Rate Selectivity",
        "B": "360° Appraisal",
        "C": "Balance Scorecard",
        "D": "Peer Evaluation"
      },
      "answer": "B",
      "answerText": "360° Appraisal",
      "solution": "A 360° appraisal collects feedback from multiple sources, including the individual, supervisors, peers, and external stakeholders, providing a comprehensive assessment of performance."
    },
    {
      "id": 85,
      "type": "Single Choice",
      "question": "The appropriate government with effect from 1st October 1987 notified that every employer of an establishment other than an employer or establishment belonging to the Central Government or State Government shall obtain which of the following for his liability to pay gratuity?",
      "options": {
        "A": "Voluntary Insurance from any Insurance Company",
        "B": "Investing certain percentage of the wage bill of employees in share market",
        "C": "Compulsory Insurance from the Life Insurance Corporation of India",
        "D": "Compulsory Insurance from any Insurance Companies"
      },
      "answer": "C",
      "answerText": "Compulsory Insurance from the Life Insurance Corporation of India",
      "solution": "As per Payment of Gratuity Act 1972, Section 4A, as per the government notification effective from October 1, 1987, employers (except those under the Central or State Government) must obtain compulsory insurance from the Life Insurance Corporation of India to cover their gratuity liabilities."
    },
    {
      "id": 86,
      "type": "Sequence / Order",
      "question": "Sequentially arrange the following communication channels from low to high:\n(A) Letters\n(B) Telephone conversations\n(C) Electronic mail\n(D) Face-to-face conversations\n(E) Voice mail\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B), (C), (E), (D)",
        "B": "(C), (E), (A), (B), (D)",
        "C": "(A), (C), (E), (B), (D)",
        "D": "(A), (B), (D), (C), (E)"
      },
      "answer": "C",
      "answerText": "(A), (C), (E), (B), (D)",
      "solution": "The correct sequence from lowest to highest is: letters, electronic mail, voicemail, telephone conversations, and face-to-face conversations."
    },
    {
      "id": 87,
      "type": "Single Choice",
      "question": "The Provision of which section of the Equal Remuneration Act, 1976 shall not affect any priority or reservation for Scheduled Castes or Scheduled Tribes, ex-service men, retrenched employees or any class or category of persons in the matter of recruitment to the posts in an establishment or employment?",
      "options": {
        "A": "Section 3",
        "B": "Section 5",
        "C": "Section 6",
        "D": "Section 7"
      },
      "answer": "B",
      "answerText": "Section 5",
      "solution": "Section 5 of the Equal Remuneration Act, 1976, ensures that its provisions do not interfere with any existing priority or reservation policies for Scheduled Castes, Scheduled Tribes, ex-servicemen, retrenched employees, or specific categories of persons in recruitment."
    },
    {
      "id": 88,
      "type": "Multiple Statements",
      "question": "Which of the following are simulation forms of training?\n(A) Lecture\n(B) Case study\n(C) Business games\n(D) Role playing\n(E) Sensitivity training\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (B) and (D) Only",
        "B": "(B), (C) and (D) Only",
        "C": "(B), (C), (D) and (E) Only",
        "D": "(A), (B), (D) and (E) Only"
      },
      "answer": "B",
      "answerText": "(B), (C) and (D) Only",
      "solution": "Simulation training methods include case studies, business games, and role-playing, which allow trainees to engage in realistic, interactive learning experiences that mimic workplace challenges."
    },
    {
      "id": 89,
      "type": "Single Choice",
      "question": "The general funds of a registered trade union shall not be spent for which of the following purposes as per the Trade Unions Act, 1926?",
      "options": {
        "A": "The payment of salaries, allowances and expenses to office bearers of the trade union",
        "B": "The conduct of trade disputes on behalf of the Trade Union or member thereof",
        "C": "The payment of affiliation fee to the political party",
        "D": "The compensation of members for loss arising out of trade disputes"
      },
      "answer": "C",
      "answerText": "The payment of affiliation fee to the political party",
      "solution": "Under the Trade Unions Act, 1926, general trade union funds cannot be used for political party affiliation fees, as their purpose is to support trade-related activities and welfare. A separate fund is constituted for this purpose u/s 16."
    },
    {
      "id": 90,
      "type": "Sequence / Order",
      "question": "Arrange the stages of internationalisation of firms operations in proper sequence from earlier to later:\n(A) Multinational operations\n(B) Export operations\n(C) Domestic operations\n(D) Subsidiaries or Joint ventures\n(E) Transnational operations\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A), (C), (B), (D), (E)",
        "B": "(C), (B), (D), (A), (E)",
        "C": "(C), (B), (A), (E), (D)",
        "D": "(A), (B), (C), (D), (E)"
      },
      "answer": "B",
      "answerText": "(C), (B), (D), (A), (E)",
      "solution": "The stages of internationalization progress from domestic operations to exports, then subsidiaries or joint ventures, followed by multinational operations, and finally transnational operations, reflecting increasing global engagement."
    },
    {
      "id": 91,
      "type": "Match List",
      "question": "Match List - I with List - II.\nList - I (Book)\n(A) Competing for the Future\n(B) Insearch of Excellence\n(C) The Nature of Managerial Work\n(D) Corporate Strategy\n\nList - II (Author)\n(I) Tom Peters and Bob Waterman\n(II) Henry Mintzberg\n(III) C.K. Prahalad and Gray Hamel\n(IV) H. Igor Ansoff\n\nChoose the correct answer from the options given below:",
      "options": {
        "A": "(A)-(IV), (B)-(I), (C)-(III), (D)-(II)",
        "B": "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)",
        "C": "(A)-(IV), (B)-(II), (C)-(I), (D)-(III)",
        "D": "(A)-(II), (B)-(I), (C)-(III), (D)-(IV)"
      },
      "answer": "B",
      "answerText": "(A)-(III), (B)-(I), (C)-(II), (D)-(IV)",
      "solution": "The correct author-book match is:\n(A) Competing for the Future - C.K. Prahalad and Gary Hamel\n(B) In Search of Excellence - Tom Peters and Bob Waterman\n(C) The Nature of Managerial Work - Henry Mintzberg\n(D) Corporate Strategy - H. Igor Ansoff"
    },
    {
      "id": 92,
      "type": "Comprehension",
      "passage": "In modern times, the most pressing problem in a developing country is unemployment i.e., the inability of a person willing and able to work under reasonable circumstances to find suitable work which they are not getting. It is really a loss to the nation as the unemployed do not contribute anything in building the nation. The immediate effect of unemployment is obviously a reduced income, and as savings are usually insufficient to support the family for any length of time, the result is a fall in the standard of living. Thus, unemployment threatens great privation in food, clothing, etc., and causes misery not only to the man directly affected but also to his family. Therefore, an all-round effort is needed to solve the problem of unemployment. Development of a nation's resources with more investments, capital equipment, an increase in the pace of industrialization both in large-scale and small-scale sectors, agricultural reorganization, a job-oriented educational system, manpower planning, checks on the growth of population, sound monetary and fiscal policies, etc., can be some of the remedies to tackle the problem of unemployment, particularly in a country with a developing economy. In this connection, it is also suggested that a labour exchange should be established to bring about equilibrium between demand and supply of labour and provide more regular work for the labourer and minimize the evils of casual labour. The public demand for labour can be increased by undertaking public work programs like the construction of public buildings, railways, roads, canals, etc. This will not only give employment to those who are employed in such works but will stimulate private enterprise by creating demands for goods on the part of those workers.",
      "question": "Which of the following is not mentioned as a remedy to reduce unemployment?",
      "options": {
        "A": "Creation of job-oriented education system",
        "B": "Providing tax incentives for small business",
        "C": "Reorganisation of agricultural practices",
        "D": "Sound monetary and fiscal policies"
      },
      "answer": "B",
      "answerText": "Providing tax incentives for small business",
      "solution": "Providing tax incentives for small businesses is not mentioned in the passage as a remedy to reduce unemployment. The passage focuses on industrialization, agricultural reorganization, monetary policies, and job-oriented education."
    },
    {
      "id": 93,
      "type": "Comprehension",
      "passage": "In modern times, the most pressing problem in a developing country is unemployment i.e., the inability of a person willing and able to work under reasonable circumstances to find suitable work which they are not getting. It is really a loss to the nation as the unemployed do not contribute anything in building the nation. The immediate effect of unemployment is obviously a reduced income, and as savings are usually insufficient to support the family for any length of time, the result is a fall in the standard of living. Thus, unemployment threatens great privation in food, clothing, etc., and causes misery not only to the man directly affected but also to his family. Therefore, an all-round effort is needed to solve the problem of unemployment. Development of a nation's resources with more investments, capital equipment, an increase in the pace of industrialization both in large-scale and small-scale sectors, agricultural reorganization, a job-oriented educational system, manpower planning, checks on the growth of population, sound monetary and fiscal policies, etc., can be some of the remedies to tackle the problem of unemployment, particularly in a country with a developing economy. In this connection, it is also suggested that a labour exchange should be established to bring about equilibrium between demand and supply of labour and provide more regular work for the labourer and minimize the evils of casual labour. The public demand for labour can be increased by undertaking public work programs like the construction of public buildings, railways, roads, canals, etc. This will not only give employment to those who are employed in such works but will stimulate private enterprise by creating demands for goods on the part of those workers.",
      "question": "What is one suggested benefit of public work programmes in relation to unemployment according to the passage?",
      "options": {
        "A": "They stimulate private enterprise",
        "B": "They reduce income disparity",
        "C": "They decrease taxation",
        "D": "They limit population growth"
      },
      "answer": "A",
      "answerText": "They stimulate private enterprise",
      "solution": "Public work programs help stimulate private enterprise by creating demand for goods, as workers employed in such projects have purchasing power, which in turn benefits businesses."
    },
    {
      "id": 94,
      "type": "Comprehension",
      "passage": "In modern times, the most pressing problem in a developing country is unemployment i.e., the inability of a person willing and able to work under reasonable circumstances to find suitable work which they are not getting. It is really a loss to the nation as the unemployed do not contribute anything in building the nation. The immediate effect of unemployment is obviously a reduced income, and as savings are usually insufficient to support the family for any length of time, the result is a fall in the standard of living. Thus, unemployment threatens great privation in food, clothing, etc., and causes misery not only to the man directly affected but also to his family. Therefore, an all-round effort is needed to solve the problem of unemployment. Development of a nation's resources with more investments, capital equipment, an increase in the pace of industrialization both in large-scale and small-scale sectors, agricultural reorganization, a job-oriented educational system, manpower planning, checks on the growth of population, sound monetary and fiscal policies, etc., can be some of the remedies to tackle the problem of unemployment, particularly in a country with a developing economy. In this connection, it is also suggested that a labour exchange should be established to bring about equilibrium between demand and supply of labour and provide more regular work for the labourer and minimize the evils of casual labour. The public demand for labour can be increased by undertaking public work programs like the construction of public buildings, railways, roads, canals, etc. This will not only give employment to those who are employed in such works but will stimulate private enterprise by creating demands for goods on the part of those workers.",
      "question": "According to the passage, what would be the impact of unemployment on a family's standard of living?",
      "options": {
        "A": "A shift in family structure due to migration for work",
        "B": "Decreased access to essential services such as healthcare and education",
        "C": "Privation in basic needs like food and clothing due to diminished savings",
        "D": "Increased reliance on government assistance for basic needs"
      },
      "answer": "C",
      "answerText": "Privation in basic needs like food and clothing due to diminished savings",
      "solution": "The passage states that unemployment leads to reduced income and savings, causing privation in essential needs like food and clothing, which directly affects the standard of living."
    },
    {
      "id": 95,
      "type": "Comprehension",
      "passage": "In modern times, the most pressing problem in a developing country is unemployment i.e., the inability of a person willing and able to work under reasonable circumstances to find suitable work which they are not getting. It is really a loss to the nation as the unemployed do not contribute anything in building the nation. The immediate effect of unemployment is obviously a reduced income, and as savings are usually insufficient to support the family for any length of time, the result is a fall in the standard of living. Thus, unemployment threatens great privation in food, clothing, etc., and causes misery not only to the man directly affected but also to his family. Therefore, an all-round effort is needed to solve the problem of unemployment. Development of a nation's resources with more investments, capital equipment, an increase in the pace of industrialization both in large-scale and small-scale sectors, agricultural reorganization, a job-oriented educational system, manpower planning, checks on the growth of population, sound monetary and fiscal policies, etc., can be some of the remedies to tackle the problem of unemployment, particularly in a country with a developing economy. In this connection, it is also suggested that a labour exchange should be established to bring about equilibrium between demand and supply of labour and provide more regular work for the labourer and minimize the evils of casual labour. The public demand for labour can be increased by undertaking public work programs like the construction of public buildings, railways, roads, canals, etc. This will not only give employment to those who are employed in such works but will stimulate private enterprise by creating demands for goods on the part of those workers.",
      "question": "According to the passage, unemployment is a 'Loss to the Nation' primarily because:",
      "options": {
        "A": "It requires the government to allocate funds for welfare",
        "B": "Unemployed individuals do not contribute to national development",
        "C": "It increases the population below the poverty line",
        "D": "It leads to inflation due to decreased productivity"
      },
      "answer": "B",
      "answerText": "Unemployed individuals do not contribute to national development",
      "solution": "Unemployment is termed a \"loss to the nation\" because unemployed individuals do not contribute to national development, making them economically unproductive."
    },
    {
      "id": 96,
      "type": "Comprehension",
      "passage": "In modern times, the most pressing problem in a developing country is unemployment i.e., the inability of a person willing and able to work under reasonable circumstances to find suitable work which they are not getting. It is really a loss to the nation as the unemployed do not contribute anything in building the nation. The immediate effect of unemployment is obviously a reduced income, and as savings are usually insufficient to support the family for any length of time, the result is a fall in the standard of living. Thus, unemployment threatens great privation in food, clothing, etc., and causes misery not only to the man directly affected but also to his family. Therefore, an all-round effort is needed to solve the problem of unemployment. Development of a nation's resources with more investments, capital equipment, an increase in the pace of industrialization both in large-scale and small-scale sectors, agricultural reorganization, a job-oriented educational system, manpower planning, checks on the growth of population, sound monetary and fiscal policies, etc., can be some of the remedies to tackle the problem of unemployment, particularly in a country with a developing economy. In this connection, it is also suggested that a labour exchange should be established to bring about equilibrium between demand and supply of labour and provide more regular work for the labourer and minimize the evils of casual labour. The public demand for labour can be increased by undertaking public work programs like the construction of public buildings, railways, roads, canals, etc. This will not only give employment to those who are employed in such works but will stimulate private enterprise by creating demands for goods on the part of those workers.",
      "question": "The passage suggests that labour exchanges should be established for which primary purpose?",
      "options": {
        "A": "To reduce the burden on the private sector for job creation",
        "B": "To improve the overall skill set of labours",
        "C": "To balance demand and supply of labour",
        "D": "To provide financial aid to the unemployed individuals"
      },
      "answer": "C",
      "answerText": "To balance demand and supply of labour",
      "solution": "Labour exchanges are suggested to balance the demand and supply of labour, ensuring more regular work opportunities and reducing casual employment issues."
    },
    {
      "id": 97,
      "type": "Comprehension",
      "passage": "Human resource management encounters a multitude of challenges in the contemporary business environment, as indicated by various studies. The primary challenge faced by human resource development is workforce diversity. This involves dimensions such as age, ethnicity, ancestry, gender, physical abilities/qualities, race, sexual orientation, educational background, geographical location, income, marital status, military experience, religious beliefs, parental status, and work experience. The success of any organization relies on the managerial quality of top and middle-level teams that bring innovative ideas, perspectives, and views to their work.\nEffectively managing and valuing diversity is considered a crucial component of effective people management, leading to improved workplace productivity. Managing diversity goes beyond acknowledging differences; it entails recognizing their value, combating discrimination, and promoting inclusiveness. Managers may face challenges related to workplace losses and decreased productivity due to prejudice and discrimination, as well as complaints and legal actions against the organization. However, these challenges and difficulties related to workplace diversity can be transformed into a strategic organizational asset. By leveraging the talents of individuals from diverse cultural backgrounds, genders, ages, and lifestyles, an organization can fully exploit business opportunities, especially in the global arena. Failure to handle diversity successfully in the organizational environment may lead to the loss of talented employees, benefiting competitors and resulting in low productivity and a downturn in the fiscal system.\nThis is particularly relevant for multinational companies with international operations that recruit individuals from different nations, ethnicities, and cultural backgrounds. Therefore, HR managers need to be vigilant and adopt a \"Think Global, Act Local\" approach in various business situations. This approach involves adopting a global perspective in formulating the company's vision, long-term goals, and objectives, and devising an effective strategy to achieve them. However, adaptations are made in each market according to the culture and specifications of that specific market.",
      "question": "According to the passage, which of the following best describes the \"Think Global Act Local\" approach in HR management?",
      "options": {
        "A": "Applying universal company culture across all international markets",
        "B": "Adapting global strategies to the cultural and market-specific needs of each location",
        "C": "Developing independent business strategies for each regional market",
        "D": "Prioritising local market goals over global company objective"
      },
      "answer": "B",
      "answerText": "Adapting global strategies to the cultural and market-specific needs of each location",
      "solution": "The \"Think Global, Act Local\" approach means adapting global strategies to local cultural and market-specific needs while maintaining a unified vision. It ensures that HR policies remain globally aligned yet locally relevant."
    },
    {
      "id": 98,
      "type": "Comprehension",
      "passage": "Human resource management encounters a multitude of challenges in the contemporary business environment, as indicated by various studies. The primary challenge faced by human resource development is workforce diversity. This involves dimensions such as age, ethnicity, ancestry, gender, physical abilities/qualities, race, sexual orientation, educational background, geographical location, income, marital status, military experience, religious beliefs, parental status, and work experience. The success of any organization relies on the managerial quality of top and middle-level teams that bring innovative ideas, perspectives, and views to their work.\nEffectively managing and valuing diversity is considered a crucial component of effective people management, leading to improved workplace productivity. Managing diversity goes beyond acknowledging differences; it entails recognizing their value, combating discrimination, and promoting inclusiveness. Managers may face challenges related to workplace losses and decreased productivity due to prejudice and discrimination, as well as complaints and legal actions against the organization. However, these challenges and difficulties related to workplace diversity can be transformed into a strategic organizational asset. By leveraging the talents of individuals from diverse cultural backgrounds, genders, ages, and lifestyles, an organization can fully exploit business opportunities, especially in the global arena. Failure to handle diversity successfully in the organizational environment may lead to the loss of talented employees, benefiting competitors and resulting in low productivity and a downturn in the fiscal system.\nThis is particularly relevant for multinational companies with international operations that recruit individuals from different nations, ethnicities, and cultural backgrounds. Therefore, HR managers need to be vigilant and adopt a \"Think Global, Act Local\" approach in various business situations. This approach involves adopting a global perspective in formulating the company's vision, long-term goals, and objectives, and devising an effective strategy to achieve them. However, adaptations are made in each market according to the culture and specifications of that specific market.",
      "question": "The passage suggests that workforce diversity encompasses a wide range of characteristics. Which of the following best explains the need for HR to manage these characteristics effectively?",
      "options": {
        "A": "To create a standard cultural environment in the workplace",
        "B": "To prevent loss of productivity due to discrimination and prejudice",
        "C": "To ensure that the company meets Government employment quotas",
        "D": "To avoid market-specific cultural adaptations"
      },
      "answer": "B",
      "answerText": "To prevent loss of productivity due to discrimination and prejudice",
      "solution": "Managing workforce diversity effectively helps prevent productivity loss due to discrimination and prejudice, ensuring an inclusive and efficient work environment."
    },
    {
      "id": 99,
      "type": "Comprehension",
      "passage": "Human resource management encounters a multitude of challenges in the contemporary business environment, as indicated by various studies. The primary challenge faced by human resource development is workforce diversity. This involves dimensions such as age, ethnicity, ancestry, gender, physical abilities/qualities, race, sexual orientation, educational background, geographical location, income, marital status, military experience, religious beliefs, parental status, and work experience. The success of any organization relies on the managerial quality of top and middle-level teams that bring innovative ideas, perspectives, and views to their work.\nEffectively managing and valuing diversity is considered a crucial component of effective people management, leading to improved workplace productivity. Managing diversity goes beyond acknowledging differences; it entails recognizing their value, combating discrimination, and promoting inclusiveness. Managers may face challenges related to workplace losses and decreased productivity due to prejudice and discrimination, as well as complaints and legal actions against the organization. However, these challenges and difficulties related to workplace diversity can be transformed into a strategic organizational asset. By leveraging the talents of individuals from diverse cultural backgrounds, genders, ages, and lifestyles, an organization can fully exploit business opportunities, especially in the global arena. Failure to handle diversity successfully in the organizational environment may lead to the loss of talented employees, benefiting competitors and resulting in low productivity and a downturn in the fiscal system.\nThis is particularly relevant for multinational companies with international operations that recruit individuals from different nations, ethnicities, and cultural backgrounds. Therefore, HR managers need to be vigilant and adopt a \"Think Global, Act Local\" approach in various business situations. This approach involves adopting a global perspective in formulating the company's vision, long-term goals, and objectives, and devising an effective strategy to achieve them. However, adaptations are made in each market according to the culture and specifications of that specific market.",
      "question": "Which factor is not mentioned as part of the challenges HR managers face in managing a diverse workforce?",
      "options": {
        "A": "Handling workforce losses due to prejudice",
        "B": "Addressing decreased productivity from discrimination",
        "C": "Ensuring uniformity in employee opinions and beliefs",
        "D": "Managing legal actions against the organisation"
      },
      "answer": "C",
      "answerText": "Ensuring uniformity in employee opinions and beliefs",
      "solution": "Ensuring uniformity in employee opinions and beliefs is not mentioned as a challenge. Instead, the passage emphasizes valuing diverse perspectives to drive innovation and productivity."
    },
    {
      "id": 100,
      "type": "Comprehension",
      "passage": "Human resource management encounters a multitude of challenges in the contemporary business environment, as indicated by various studies. The primary challenge faced by human resource development is workforce diversity. This involves dimensions such as age, ethnicity, ancestry, gender, physical abilities/qualities, race, sexual orientation, educational background, geographical location, income, marital status, military experience, religious beliefs, parental status, and work experience. The success of any organization relies on the managerial quality of top and middle-level teams that bring innovative ideas, perspectives, and views to their work.\nEffectively managing and valuing diversity is considered a crucial component of effective people management, leading to improved workplace productivity. Managing diversity goes beyond acknowledging differences; it entails recognizing their value, combating discrimination, and promoting inclusiveness. Managers may face challenges related to workplace losses and decreased productivity due to prejudice and discrimination, as well as complaints and legal actions against the organization. However, these challenges and difficulties related to workplace diversity can be transformed into a strategic organizational asset. By leveraging the talents of individuals from diverse cultural backgrounds, genders, ages, and lifestyles, an organization can fully exploit business opportunities, especially in the global arena. Failure to handle diversity successfully in the organizational environment may lead to the loss of talented employees, benefiting competitors and resulting in low productivity and a downturn in the fiscal system.\nThis is particularly relevant for multinational companies with international operations that recruit individuals from different nations, ethnicities, and cultural backgrounds. Therefore, HR managers need to be vigilant and adopt a \"Think Global, Act Local\" approach in various business situations. This approach involves adopting a global perspective in formulating the company's vision, long-term goals, and objectives, and devising an effective strategy to achieve them. However, adaptations are made in each market according to the culture and specifications of that specific market.",
      "question": "Which of the following aspect is not mentioned in the passage as a dimension of workforce diversity?",
      "options": {
        "A": "Political beliefs",
        "B": "Parental status",
        "C": "Educational background",
        "D": "Military experience"
      },
      "answer": "A",
      "answerText": "Political beliefs",
      "solution": "Political beliefs are not listed as a dimension of workforce diversity in the passage. Other dimensions such as parental status, education, and military experience are mentioned."
    }
]

# Topic mapper based on keywords in questions
def get_topic(q_text, solution, q_id):
    combined = (q_text + " " + solution).lower()
    if "factories act" in combined or "certifying surgeon" in combined or "pressure plant" in combined:
        return "Labour Legislation: Factories Act, 1948"
    if "industrial disputes act" in combined or "works committee" in combined or "retrenchment" in combined:
        return "Labour Legislation: Industrial Disputes Act, 1947"
    if "maternity benefit" in combined:
        return "Labour Legislation: Maternity Benefit Act, 1961"
    if "trade union" in combined or "union shop" in combined or "tata workers" in combined:
        return "Industrial Relations & Trade Unionism"
    if "payment of wages" in combined or "deduction" in combined:
        return "Labour Legislation: Payment of Wages Act, 1936"
    if "gratuity" in combined:
        return "Social Security: Payment of Gratuity Act, 1972"
    if "provident fund" in combined or "epf" in combined:
        return "Social Security: EPF & MP Act, 1952"
    if "mines act" in combined:
        return "Labour Legislation: Mines Act, 1952"
    if "bocw" in combined or "building and other construction" in combined:
        return "Labour Legislation: BOCW Act, 1996"
    if "contract labour" in combined:
        return "Labour Legislation: Contract Labour (R&A) Act, 1970"
    if "migrant workmen" in combined:
        return "Labour Legislation: Inter-State Migrant Workmen Act, 1979"
    if "equal remuneration" in combined or "equal pay" in combined:
        return "Labour Legislation: Equal Remuneration Act, 1976"
    if "wage" in combined or "subsistence" in combined or "piece rate" in combined or "emerson" in combined or "rowan" in combined:
        return "Wage Theories & Incentive Systems"
    if "unemployment" in combined or "labour market" in combined:
        return "Labour Economics & Employment"
    if "bandura" in combined or "self-efficacy" in combined or "fayol" in combined or "tuckman" in combined or "group development" in combined or "hofstede" in combined or "dark triad" in combined or "personality" in combined or "holland" in combined or "commitment" in combined:
        return "Organizational Behaviour & Management Principles"
    if "appraisal" in combined or "hrd" in combined or "warwick" in combined or "interview" in combined or "simulation" in combined or "training" in combined or "diversity" in combined or "metrics" in combined:
        return "Human Resource Management & Development"
    if "welfare" in combined or "ilo" in combined or "occupational health" in combined:
        return "Labour Welfare & Social Security"
    return "Labour Legislation & Industrial Relations"

# Build final questions
final_questions = []

for q in questions_raw:
    qid_num = q["id"]
    qid_str = f"pyq-dec24-{qid_num:02d}" if qid_num < 100 else f"pyq-dec24-{qid_num}"
    
    raw_type = q.get("type", "Single Choice")
    app_type = "mcq"
    if raw_type == "Match List":
        app_type = "match"
    elif raw_type == "Multiple Statements" or raw_type == "Sequence / Order":
        app_type = "statements"
    elif raw_type == "Comprehension":
        app_type = "comprehension"

    q_text = q.get("question", "")
    topic = get_topic(q_text, q.get("solution", ""), qid_num)
    
    # Process question text and prompt
    prompt = ""
    clean_text = q_text
    
    if "Choose the correct answer from the options given below:" in clean_text:
        parts = clean_text.split("Choose the correct answer from the options given below:")
        clean_text = parts[0].strip()
        prompt = "Choose the correct answer from the options given below:"
    elif "Select the correct answer using the codes given below." in clean_text:
        parts = clean_text.split("Select the correct answer using the codes given below.")
        clean_text = parts[0].strip()
        prompt = "Select the correct answer using the codes given below:"

    item = {
        "id": qid_str,
        "num": qid_num,
        "type": app_type,
        "topic": topic,
        "text": clean_text,
        "prompt": prompt,
        "options": q.get("options", {}),
        "answer": q.get("answer", "A"),
        "marks": 2,
        "negativeMarks": 0,
        "explanation": q.get("solution", "")
    }

    if q.get("passage"):
        item["passageText"] = q["passage"]
        item["passageTitle"] = "Comprehension Passage"

    final_questions.append(item)

paper_data = {
    "examId": "ugc-net",
    "subjectId": "hrm-code-55",
    "paperId": "pyq-dec-2024",
    "title": "UGC NET Dec 2024 Solved Paper",
    "subtitle": "Paper II: Labour Welfare / HRM (Code 55) - Official Solved Paper (All 100 Questions)",
    "examDate": "December 2024",
    "defaultMarks": 2,
    "negativeMarks": 0,
    "totalQuestions": len(final_questions),
    "durationMinutes": 120,
    "questions": final_questions
}

with open("data/ugc-net/hrm-code-55/pyq-dec-2024.json", "w", encoding="utf-8") as f:
    json.dump(paper_data, f, indent=2, ensure_ascii=False)

print(f"Successfully generated data/ugc-net/hrm-code-55/pyq-dec-2024.json with {len(final_questions)} questions!")
