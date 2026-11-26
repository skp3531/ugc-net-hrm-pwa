#!/usr/bin/env python3
import json
import os
import re

RAW_PATH = "/Users/sanjayakumarpanda/.gemini/antigravity/brain/a433df4e-e3a6-4c33-a03a-e7ca81b34621/.user_uploaded/media_1795720811796_b818361c.json"
OUTPUT_DIR = "data/gate/ee"
CATALOG_PATH = "data/catalog.json"

TAXONOMY = {
    1: {
        "subject": "General Aptitude",
        "topic": "Verbal Ability - Parts of Speech",
        "tags": ["General Aptitude", "Verbal Ability", "Grammar", "Syntax"]
    },
    2: {
        "subject": "General Aptitude",
        "topic": "Spatial Aptitude - Shape Overlap",
        "tags": ["General Aptitude", "Spatial Aptitude", "Geometry", "Venn Diagrams"]
    },
    3: {
        "subject": "General Aptitude",
        "topic": "Quantitative Aptitude - Quadratic Intersections",
        "tags": ["General Aptitude", "Quantitative Aptitude", "Algebra", "Parabolas"]
    },
    4: {
        "subject": "General Aptitude",
        "topic": "Verbal Ability - Conditional Clauses",
        "tags": ["General Aptitude", "Verbal Ability", "Grammar", "Conditionals"]
    },
    5: {
        "subject": "General Aptitude",
        "topic": "Spatial Aptitude - 2D Rotation",
        "tags": ["General Aptitude", "Spatial Aptitude", "Spatial Reasoning", "Rotation"]
    },
    6: {
        "subject": "General Aptitude",
        "topic": "Verbal Ability - Synonyms & Vocabulary",
        "tags": ["General Aptitude", "Verbal Ability", "Vocabulary", "Synonyms"]
    },
    7: {
        "subject": "General Aptitude",
        "topic": "Quantitative Aptitude - Circle Geometry",
        "tags": ["General Aptitude", "Quantitative Aptitude", "Geometry", "Circles"]
    },
    8: {
        "subject": "General Aptitude",
        "topic": "Analytical Reasoning - Polygon Number Patterns",
        "tags": ["General Aptitude", "Analytical Ability", "Number Patterns", "Polygons"]
    },
    9: {
        "subject": "General Aptitude",
        "topic": "Analytical Reasoning - Logic & Combinatorics",
        "tags": ["General Aptitude", "Logical Reasoning", "Combinatorics", "Algorithms"]
    },
    10: {
        "subject": "General Aptitude",
        "topic": "Quantitative Aptitude - Diophantine Equations",
        "tags": ["General Aptitude", "Quantitative Aptitude", "Number Theory", "Integers"]
    },
    11: {
        "subject": "Signals & Systems",
        "topic": "Discrete-Time Signals - Z-Transform & ROC",
        "tags": ["Signals & Systems", "Z-Transform", "Region of Convergence", "Discrete Time"]
    },
    12: {
        "subject": "Signals & Systems",
        "topic": "Sampling Theorem - Continuous to Discrete Signals",
        "tags": ["Signals & Systems", "Sampling", "Nyquist Rate", "Periodic Signals"]
    },
    13: {
        "subject": "Control Systems",
        "topic": "Time Response - First-Order System Rise Time",
        "tags": ["Control Systems", "Time Response", "Rise Time", "Step Response"]
    },
    14: {
        "subject": "Engineering Mathematics",
        "topic": "Differential Equations - Cauchy-Euler Equations",
        "tags": ["Engineering Mathematics", "Differential Equations", "Cauchy-Euler", "ODE"]
    },
    15: {
        "subject": "Electromagnetic Fields",
        "topic": "Electrostatics - Uniform Ring Charge Field",
        "tags": ["Electromagnetic Fields", "Electrostatics", "Electric Field", "Ring Charge"]
    },
    16: {
        "subject": "Electromagnetic Fields",
        "topic": "Lorentz Force - Charged Particle in E & B Fields",
        "tags": ["Electromagnetic Fields", "Lorentz Force", "Magnetic Field", "Electrodynamics"]
    },
    17: {
        "subject": "Electrical Machines",
        "topic": "Transformers - Autotransformer Rating & kVA",
        "tags": ["Electrical Machines", "Transformers", "Autotransformer", "Power Rating"]
    },
    18: {
        "subject": "Power Systems",
        "topic": "Load Flow - Newton-Raphson Jacobian Dimensions",
        "tags": ["Power Systems", "Load Flow", "Newton-Raphson", "Jacobian Matrix"]
    },
    19: {
        "subject": "Power Systems",
        "topic": "Symmetrical Components - Sequence Voltage Phasors",
        "tags": ["Power Systems", "Symmetrical Components", "Sequence Networks", "Phasors"]
    },
    20: {
        "subject": "Power Electronics",
        "topic": "Cycloconverters - Sub-Harmonic Frequency Conversion",
        "tags": ["Power Electronics", "Cycloconverters", "Frequency Changers", "AC-AC"]
    },
    21: {
        "subject": "Electrical Machines",
        "topic": "Induction Machines - Double Squirrel-Cage Rotor",
        "tags": ["Electrical Machines", "Induction Machines", "Squirrel Cage", "Rotor Design"]
    },
    22: {
        "subject": "Power Systems",
        "topic": "Power System Stability - Equal Area & Synchronous Generator",
        "tags": ["Power Systems", "Power System Stability", "Synchronous Machines", "Power Angle"]
    },
    23: {
        "subject": "Electric Circuits",
        "topic": "Circuit Analysis - Linear & Non-Linear Elements",
        "tags": ["Electric Circuits", "Network Theory", "Linear Elements", "Dependent Sources"]
    },
    24: {
        "subject": "Electric Circuits",
        "topic": "Network Theorems - Thevenin Equivalent Parameters",
        "tags": ["Electric Circuits", "Thevenin Theorem", "Network Theorems", "Equivalent Circuits"]
    },
    25: {
        "subject": "Electric Circuits",
        "topic": "Network Theorems - Reciprocity Theorem",
        "tags": ["Electric Circuits", "Reciprocity Theorem", "Network Theorems", "Two-Port"]
    },
    26: {
        "subject": "Power Electronics",
        "topic": "Harmonics & Power Factor - Distortion Factor",
        "tags": ["Power Electronics", "Power Factor", "Harmonics", "Distortion Factor"]
    },
    27: {
        "subject": "Power Electronics",
        "topic": "Power Diodes - Forward Conduction & Power Loss",
        "tags": ["Power Electronics", "Power Diodes", "Conduction Loss", "Semiconductor Characteristics"]
    },
    28: {
        "subject": "Power Electronics",
        "topic": "Thyristors - SCR Turn-Off Time & Commutation",
        "tags": ["Power Electronics", "Thyristors", "SCR Commutation", "Turn-Off Time"]
    },
    29: {
        "subject": "Control Systems",
        "topic": "Frequency Response - Asymptotic Bode Magnitude Plot",
        "tags": ["Control Systems", "Bode Plot", "Frequency Response", "Transfer Function"]
    },
    30: {
        "subject": "Engineering Mathematics",
        "topic": "Linear Algebra - Matrix Eigenvalues & Eigenvectors",
        "tags": ["Engineering Mathematics", "Linear Algebra", "Eigenvalues", "Eigenvectors"]
    },
    31: {
        "subject": "Electrical Machines",
        "topic": "Transformers - Frequency Scaling & Core Losses",
        "tags": ["Electrical Machines", "Transformers", "Core Losses", "Hysteresis & Eddy Current"]
    },
    32: {
        "subject": "Engineering Mathematics",
        "topic": "Vector Calculus - Gauss Divergence Theorem",
        "tags": ["Engineering Mathematics", "Vector Calculus", "Surface Integral", "Divergence Theorem"]
    },
    33: {
        "subject": "Analog Electronics",
        "topic": "Voltage Regulators - Series Pass Zener-BJT Regulator",
        "tags": ["Analog Electronics", "Voltage Regulators", "Zener Diode", "BJT"]
    },
    34: {
        "subject": "Power Electronics",
        "topic": "Rectifiers - Half-Wave Rectifier Average & RMS",
        "tags": ["Power Electronics", "Rectifiers", "Half-Wave", "Diode Circuits"]
    },
    35: {
        "subject": "Engineering Mathematics",
        "topic": "Linear Algebra - Skew-Symmetric Matrices",
        "tags": ["Engineering Mathematics", "Linear Algebra", "Skew-Symmetric", "Quadratic Forms"]
    },
    36: {
        "subject": "Signals & Systems",
        "topic": "Fourier Series - Waveform Symmetry & Coefficients",
        "tags": ["Signals & Systems", "Fourier Series", "Odd Symmetry", "Harmonics"]
    },
    37: {
        "subject": "Analog Electronics",
        "topic": "Operational Amplifiers - Finite Open-Loop Gain",
        "tags": ["Analog Electronics", "Op-Amps", "Finite Gain", "Inverting Amplifier"]
    },
    38: {
        "subject": "Electrical Machines",
        "topic": "Transformers - 3-Phase Bank Vector Groups",
        "tags": ["Electrical Machines", "Transformers", "Three-Phase", "Vector Groups"]
    },
    39: {
        "subject": "Power Systems",
        "topic": "Symmetrical Components - Zero & Positive Sequence Current",
        "tags": ["Power Systems", "Symmetrical Components", "Sequence Currents", "Unbalanced Faults"]
    },
    40: {
        "subject": "Power Systems",
        "topic": "Protection & Relays - Reactance Relay Characteristics",
        "tags": ["Power Systems", "Power System Protection", "Reactance Relay", "Distance Protection"]
    },
    41: {
        "subject": "Electrical Machines",
        "topic": "Transformers - Complex Transformation Ratio & Phase Shift",
        "tags": ["Electrical Machines", "Transformers", "Phase Angle", "Complex Turns Ratio"]
    },
    42: {
        "subject": "Electric Circuits",
        "topic": "Measurements - AC Power & Wattmeter Reading",
        "tags": ["Electric Circuits", "Electrical Measurements", "Wattmeter", "Reactive Power"]
    },
    43: {
        "subject": "Electric Circuits",
        "topic": "Transient Analysis - First-Order RL Network Response",
        "tags": ["Electric Circuits", "Transient Analysis", "RL Circuits", "Step Response"]
    },
    44: {
        "subject": "Electric Circuits",
        "topic": "Network Theory - Linear Two-Terminal Networks",
        "tags": ["Electric Circuits", "Network Theory", "V-I Characteristics", "Linear Networks"]
    },
    45: {
        "subject": "Digital Electronics",
        "topic": "Combinational Logic - Boolean Simplification",
        "tags": ["Digital Electronics", "Boolean Algebra", "Logic Gates", "K-Maps"]
    },
    46: {
        "subject": "Digital Electronics",
        "topic": "MOSFET Logic - Pass-Transistor & Transmission Gates",
        "tags": ["Digital Electronics", "MOSFET Circuits", "Switch Logic", "CMOS"]
    },
    47: {
        "subject": "Power Electronics",
        "topic": "Inverters - Single-Phase Full-Bridge VSI with L-Load",
        "tags": ["Power Electronics", "Inverters", "VSI", "Inductive Load"]
    },
    48: {
        "subject": "Power Electronics",
        "topic": "DC-DC Converters - Step-Up (Boost) Converter",
        "tags": ["Power Electronics", "DC-DC Converters", "Boost Converter", "Inductor Current"]
    },
    49: {
        "subject": "Engineering Mathematics",
        "topic": "Linear Algebra - Linear Independence & Span",
        "tags": ["Engineering Mathematics", "Linear Algebra", "Linear Independence", "Vector Spaces"]
    },
    50: {
        "subject": "Engineering Mathematics",
        "topic": "Differential Equations - Second-Order Homogeneous ODE",
        "tags": ["Engineering Mathematics", "Differential Equations", "Initial Value Problem", "ODE"]
    },
    51: {
        "subject": "Electromagnetic Fields",
        "topic": "Electromagnetic Induction - Faraday's Law & Moving Loops",
        "tags": ["Electromagnetic Fields", "Faraday's Law", "Electromagnetic Induction", "Magnetic Flux"]
    },
    52: {
        "subject": "Control Systems",
        "topic": "State Space Analysis - Observability & Controllability",
        "tags": ["Control Systems", "State Space", "Observability", "Controllability Matrix"]
    },
    53: {
        "subject": "Control Systems",
        "topic": "State Space Analysis - Transfer Function Derivation",
        "tags": ["Control Systems", "State Space", "Transfer Function", "Matrix Inversion"]
    },
    54: {
        "subject": "Power Systems",
        "topic": "Transmission Lines - Real & Reactive Power Flow",
        "tags": ["Power Systems", "Transmission Lines", "Power Flow", "Voltage Regulation"]
    },
    55: {
        "subject": "Engineering Mathematics",
        "topic": "Linear Algebra - Orthogonal Matrices & Determinants",
        "tags": ["Engineering Mathematics", "Linear Algebra", "Orthogonal Matrix", "Determinants"]
    },
    56: {
        "subject": "Engineering Mathematics",
        "topic": "Linear Algebra - System of Linear Equations & Rank",
        "tags": ["Engineering Mathematics", "Linear Algebra", "Rank of Matrix", "Consistent Systems"]
    },
    57: {
        "subject": "Electric Circuits",
        "topic": "Measurements - Wheatstone Bridge Thevenin Resistance",
        "tags": ["Electric Circuits", "Electrical Measurements", "Wheatstone Bridge", "Bridge Sensitivity"]
    },
    58: {
        "subject": "Power Systems",
        "topic": "Power Generation - Economic Dispatch with Losses",
        "tags": ["Power Systems", "Economic Dispatch", "Incremental Fuel Cost", "Penalty Factor"]
    },
    59: {
        "subject": "Electrical Machines",
        "topic": "Induction Machines - Rotor Copper Loss & Slip",
        "tags": ["Electrical Machines", "Induction Machines", "Slip", "Rotor Copper Loss"]
    },
    60: {
        "subject": "Electric Circuits",
        "topic": "Two-Port Networks - Maximum Power Transfer",
        "tags": ["Electric Circuits", "Two-Port Networks", "Maximum Power Transfer", "Thevenin Resistance"]
    },
    61: {
        "subject": "Power Electronics",
        "topic": "Diode Circuits - Peak Diode Current with DC Bias",
        "tags": ["Power Electronics", "Diode Circuits", "AC-DC", "Peak Current"]
    },
    62: {
        "subject": "Engineering Mathematics",
        "topic": "Complex Variables - Cauchy Residue Theorem",
        "tags": ["Engineering Mathematics", "Complex Variables", "Contour Integration", "Residue Theorem"]
    },
    63: {
        "subject": "Electromagnetic Fields",
        "topic": "Electrostatics - Gauss's Law for Spherical Charge",
        "tags": ["Electromagnetic Fields", "Gauss's Law", "Electrostatics", "Electric Flux"]
    },
    64: {
        "subject": "Engineering Mathematics",
        "topic": "Probability & Statistics - Covariance & Expectation",
        "tags": ["Engineering Mathematics", "Probability & Statistics", "Covariance", "Correlation"]
    },
    65: {
        "subject": "Engineering Mathematics",
        "topic": "Calculus - Definite Integral Evaluation",
        "tags": ["Engineering Mathematics", "Calculus", "Definite Integrals", "Symmetry"]
    }
}

def clean_nat_answer(ans_str):
    if not ans_str:
        return {"display": "", "val": None, "min": None, "max": None}
    s = str(ans_str).strip()
    # Check for range: e.g. "47.5 (47.5 to 48.0)" or "32.49 (32.30 to 32.50)"
    range_match = re.search(r'([-\d.]+)\s*\(([-\d.]+)\s+to\s+([-\d.]+)\)', s)
    if range_match:
        val = float(range_match.group(1))
        min_val = float(range_match.group(2))
        max_val = float(range_match.group(3))
        return {"display": s, "val": val, "min": min_val, "max": max_val}
    # Check simple float / int: e.g. "0" or "-16.66" or "0.09"
    simple_num = re.match(r'^[+-]?\d+(?:\.\d+)?$', s)
    if simple_num:
        val = float(s)
        return {"display": s, "val": val, "min": val, "max": val}
    # Other fallback
    return {"display": s, "val": None, "min": None, "max": None}

def main():
    print(f"Reading raw file from: {RAW_PATH}")
    with open(RAW_PATH, 'r', encoding='utf-8') as f:
        raw_data = json.load(f)

    raw_qs = raw_data.get('questions', [])
    print(f"Loaded {len(raw_qs)} questions.")

    processed_questions = []

    for q in raw_qs:
        num = int(q.get('question_number'))
        qtype = q.get('type', 'MCQ').lower() # 'mcq', 'msq', 'nat'
        
        # Taxonomy lookup
        meta = TAXONOMY.get(num, {
            "subject": "Electrical Engineering",
            "topic": "Core EE",
            "tags": ["GATE EE 2026"]
        })
        
        # Section determination
        section = "Section A: General Aptitude" if num <= 10 else "Section B: Technical (EE & Engg Maths)"
        
        # Marks & Negative marks
        if num <= 5:
            marks = 1
            negative = 0.33
        elif num <= 10:
            marks = 2
            negative = 0.66
        elif num <= 35:
            marks = 1
            negative = 0.33 if qtype == 'mcq' else 0.0
        else:
            marks = 2
            negative = 0.66 if qtype == 'mcq' else 0.0

        # Options normalization
        raw_options = q.get('options', {})
        options = {}
        if isinstance(raw_options, dict):
            for k, v in raw_options.items():
                options[k.upper()] = v

        raw_opt_images = q.get('option_images', {})
        option_images = {}
        if isinstance(raw_opt_images, dict):
            for k, v in raw_opt_images.items():
                option_images[k.upper()] = v

        # Answer normalization
        raw_ans = q.get('answer')
        answer = raw_ans
        nat_data = None
        if qtype == 'mcq':
            if isinstance(raw_ans, str):
                answer = raw_ans.strip().upper()
        elif qtype == 'msq':
            if isinstance(raw_ans, list):
                answer = [x.strip().upper() for x in raw_ans]
            elif isinstance(raw_ans, str):
                answer = [x.strip().upper() for x in raw_ans.split(',') if x.strip()]
        elif qtype == 'nat':
            nat_data = clean_nat_answer(raw_ans)
            answer = str(raw_ans).strip()

        question_obj = {
            "id": f"gate-2026-ee-q{num:02d}",
            "num": num,
            "type": qtype,
            "section": section,
            "subject": meta["subject"],
            "topic": meta["topic"],
            "tags": ["GATE 2026", "GATE EE", meta["subject"]] + meta["tags"],
            "text": q.get('question', '').strip(),
            "question_images": q.get('question_images', []),
            "options": options,
            "option_images": option_images,
            "answer": answer,
            "nat_data": nat_data,
            "marks": marks,
            "negativeMarks": negative,
            "explanation": q.get('solution', '').strip(),
            "solution_images": q.get('solution_images', [])
        }
        processed_questions.append(question_obj)

    # Sort by question number
    processed_questions.sort(key=lambda x: x["num"])

    # 1. Full Master Paper
    master_paper = {
        "examId": "gate",
        "subjectId": "gate-ee",
        "paperId": "pyq-gate-2026-ee",
        "title": "GATE 2026 Electrical Engineering (EE) Solved Paper",
        "subtitle": "Official Forenoon Session Solved Paper (All 65 Questions with LaTeX Formulas, Diagrams & Full Step-by-Step Solutions)",
        "examDate": "2026-02-07",
        "session": "Forenoon",
        "defaultMarks": 1,
        "negativeMarks": 0.33,
        "totalQuestions": len(processed_questions),
        "totalMarks": 100,
        "durationMinutes": 180,
        "sections": [
            {"id": "sec-a", "name": "Section A: General Aptitude", "questionRange": [1, 10], "marks": 15},
            {"id": "sec-b", "name": "Section B: Technical Core & Engg Maths", "questionRange": [11, 65], "marks": 85}
        ],
        "questions": processed_questions
    }

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    master_file_path = os.path.join(OUTPUT_DIR, "pyq-gate-2026-ee.json")
    with open(master_file_path, 'w', encoding='utf-8') as f:
        json.dump(master_paper, f, indent=2, ensure_ascii=False)
    print(f"Saved master PYQ paper to {master_file_path} ({len(processed_questions)} questions)")

    # 2. CBT Mock Test Paper
    mock_paper = dict(master_paper)
    mock_paper["paperId"] = "mock-gate-2026-ee"
    mock_paper["title"] = "GATE 2026 Electrical Engineering Full-Length CBT Mock"
    mock_paper["subtitle"] = "Complete 3-Hour 65-Question CBT Exam Simulator with Official Marking Scheme (+1/-0.33, +2/-0.66, MSQ & NAT)"
    mock_file_path = os.path.join(OUTPUT_DIR, "mock-gate-2026-ee.json")
    with open(mock_file_path, 'w', encoding='utf-8') as f:
        json.dump(mock_paper, f, indent=2, ensure_ascii=False)
    print(f"Saved CBT Mock paper to {mock_file_path}")

    # 3. Subject-wise Practice Question Banks
    subject_groupings = {
        "mcq-gate-ee-machines": {
            "title": "GATE EE: Electrical Machines Subject Practice",
            "subtitle": "Transformers, Induction & Synchronous Machines with Detailed Solutions",
            "filter": lambda q: q["subject"] == "Electrical Machines"
        },
        "mcq-gate-ee-power-systems": {
            "title": "GATE EE: Power Systems Subject Practice",
            "subtitle": "Load Flow, Stability, Transmission Lines, Faults & Protection",
            "filter": lambda q: q["subject"] == "Power Systems"
        },
        "mcq-gate-ee-circuits": {
            "title": "GATE EE: Electric Circuits & Measurements Practice",
            "subtitle": "Network Theorems, Transient Analysis, Two-Port Networks & Bridges",
            "filter": lambda q: q["subject"] == "Electric Circuits"
        },
        "mcq-gate-ee-power-electronics": {
            "title": "GATE EE: Power Electronics & Drives Practice",
            "subtitle": "Rectifiers, Inverters, DC-DC Boost Converters & Thyristor Commutation",
            "filter": lambda q: q["subject"] == "Power Electronics"
        },
        "mcq-gate-ee-maths": {
            "title": "GATE EE: Engineering Mathematics Practice",
            "subtitle": "Linear Algebra, Calculus, Differential Equations, Complex Variables & Probability",
            "filter": lambda q: q["subject"] == "Engineering Mathematics"
        },
        "mcq-gate-ee-control-systems": {
            "title": "GATE EE: Control Systems Practice",
            "subtitle": "Bode Plots, Time Response, State Space Controllability & Observability",
            "filter": lambda q: q["subject"] == "Control Systems"
        },
        "mcq-gate-ee-signals-systems": {
            "title": "GATE EE: Signals & Systems Practice",
            "subtitle": "Continuous & Discrete-Time Signals, Z-Transform, Fourier Series & Sampling",
            "filter": lambda q: q["subject"] == "Signals & Systems"
        },
        "mcq-gate-ee-analog-digital": {
            "title": "GATE EE: Analog & Digital Electronics Practice",
            "subtitle": "Op-Amps, Linear Regulators, Boolean Logic & MOSFET Gates",
            "filter": lambda q: q["subject"] in ["Analog Electronics", "Digital Electronics"]
        },
        "mcq-gate-ee-electromagnetics": {
            "title": "GATE EE: Electromagnetic Fields Practice",
            "subtitle": "Electrostatics, Magnetostatics, Lorentz Force & Faraday's Law",
            "filter": lambda q: q["subject"] == "Electromagnetic Fields"
        },
        "mcq-gate-ee-general-aptitude": {
            "title": "GATE EE: General Aptitude Practice",
            "subtitle": "Verbal Ability, Quantitative Aptitude, Spatial Reasoning & Logic Puzzles",
            "filter": lambda q: q["subject"] == "General Aptitude"
        }
    }

    catalog_mcq_entries = []

    for key, info in subject_groupings.items():
        filtered_qs = [q for q in processed_questions if info["filter"](q)]
        print(f"Subject '{key}': {len(filtered_qs)} questions")
        subj_paper = {
            "examId": "gate",
            "subjectId": "gate-ee",
            "paperId": key,
            "title": info["title"],
            "subtitle": info["subtitle"],
            "examDate": "2026-02-07",
            "defaultMarks": 1,
            "negativeMarks": 0.33,
            "totalQuestions": len(filtered_qs),
            "durationMinutes": max(15, len(filtered_qs) * 3),
            "questions": filtered_qs
        }
        subj_path = os.path.join(OUTPUT_DIR, f"{key}.json")
        with open(subj_path, 'w', encoding='utf-8') as f:
            json.dump(subj_paper, f, indent=2, ensure_ascii=False)
        
        catalog_mcq_entries.append({
            "id": key,
            "title": info["title"],
            "subtitle": info["subtitle"],
            "totalQuestions": len(filtered_qs),
            "durationMinutes": max(15, len(filtered_qs) * 3),
            "marksPerQuestion": 1,
            "negativeMarks": 0.33,
            "file": f"data/gate/ee/{key}.json"
        })

    # Update data/catalog.json
    print(f"Updating catalog at {CATALOG_PATH}")
    with open(CATALOG_PATH, 'r', encoding='utf-8') as f:
        catalog = json.load(f)

    # Check if 'gate' exam already exists
    gate_exam = None
    for ex in catalog.get("exams", []):
        if ex.get("id") == "gate":
            gate_exam = ex
            break

    gate_subject = {
        "id": "gate-ee",
        "name": "Electrical Engineering (EE)",
        "code": "GATE-EE",
        "paper": "GATE 2026 Forenoon Session",
        "description": "Complete GATE 2026 Electrical Engineering question bank with official answers, step-by-step LaTeX derivations, circuit schematics, and granular subject-wise practice modules.",
        "stats": {
            "pyqCount": 1,
            "mcqCount": len(catalog_mcq_entries),
            "mockCount": 1,
            "notesCount": 0
        },
        "categories": {
            "pyq": [
                {
                    "id": "pyq-gate-2026-ee",
                    "title": "GATE 2026 Electrical Engineering Solved Paper",
                    "subtitle": "Official Forenoon Session Solved Paper (All 65 Questions with LaTeX & Circuit Schematics)",
                    "totalQuestions": len(processed_questions),
                    "durationMinutes": 180,
                    "marksPerQuestion": 1,
                    "negativeMarks": 0.33,
                    "file": "data/gate/ee/pyq-gate-2026-ee.json"
                }
            ],
            "mcq": catalog_mcq_entries,
            "mock": [
                {
                    "id": "mock-gate-2026-ee",
                    "title": "GATE 2026 EE Full-Length CBT Mock Simulator",
                    "subtitle": "Complete 3-Hour 65-Question CBT Simulator (MCQ, MSQ, NAT with Virtual Calculator & Section Navigation)",
                    "totalQuestions": len(processed_questions),
                    "durationMinutes": 180,
                    "marksPerQuestion": 1,
                    "negativeMarks": 0.33,
                    "file": "data/gate/ee/mock-gate-2026-ee.json"
                }
            ],
            "notes": []
        }
    }

    if gate_exam:
        gate_exam["subjects"] = [gate_subject]
    else:
        new_exam = {
            "id": "gate",
            "name": "GATE",
            "fullName": "Graduate Aptitude Test in Engineering (GATE)",
            "icon": "⚡",
            "badge": "IIT CBT",
            "accentColor": "#e11d48",
            "subjects": [gate_subject]
        }
        catalog["exams"].append(new_exam)

    with open(CATALOG_PATH, 'w', encoding='utf-8') as f:
        json.dump(catalog, f, indent=2, ensure_ascii=False)

    print("Successfully built all GATE 2026 datasets and updated catalog.json!")

if __name__ == "__main__":
    main()
