const fs = require('fs');
const path = require('path');

const targetDir = path.resolve(__dirname, '../data/gate/ee');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 1. NOTES DATA
const notesMeta = JSON.parse(fs.readFileSync(path.join(__dirname, 'metadata_toc.json'), 'utf-8'));

// Build complete chapters object
const chapter1 = {
  chapter_number: 1,
  title: "Vector Analysis",
  book_pages: "1-32",
  pdf_pages: "2-18",
  sections: [
    {
      section_id: "1.1",
      title: "Introduction",
      book_page: 1,
      notes: [
        "This introductory chapter provides an elegant mathematical language in which electromagnetic (EM) theory is conveniently expressed and best understood. The quantities of interest appearing in the study of EM theory can almost be classified as either a scalar or a vector.",
        "Quantities that can be described by a magnitude alone are called scalars. Distance, temperature, mass etc. are examples of scalar quantities. Other quantities, called vectors, require both a magnitude and a direction to fully characterize them. Examples of vector quantities include velocity, force, acceleration etc.",
        "In electromagnetics, we frequently use the concept of a field. A field is a function that assigns a particular physical quantity to every point in a region. In general, a field varies with both position and time. There are scalar fields and vector fields. Temperature distribution in a room and electric potential are examples of scalar fields. Electric field and magnetic flux density are examples of vector fields."
      ],
      callouts: [
        {
          type: "NOTE",
          text: "Vectors are denoted by an arrow over a letter ($\\vec{A}$) and scalars are denoted by a simple letter ($A$)."
        }
      ],
      subsections: [
        {
          section_id: "1.1.1",
          title: "Unit Vector",
          book_page: 1,
          notes: [
            "A unit vector $\\hat{a}_A$ along $\\vec{A}$ is defined as a vector whose magnitude is unity (i.e., 1) and its direction is along $\\vec{A}$."
          ],
          equations: [
            {
              number: "1.1",
              latex: "\\hat{a}_A = \\frac{\\vec{A}}{|\\vec{A}|} = \\frac{\\vec{A}}{A}",
              description: "Definition of unit vector"
            },
            {
              number: "1.2",
              latex: "\\vec{A} = A\\hat{a}_A = |\\vec{A}|\\hat{a}_A",
              description: "Vector expressed as magnitude times unit vector"
            }
          ],
          callouts: [
            {
              type: "Remember",
              text: "Any vector can be written as the product of its magnitude and its unit vector."
            }
          ]
        },
        {
          section_id: "1.1.2",
          title: "Vector Addition and Subtraction",
          book_pages: "1-2",
          notes: [
            "Two vectors $\\vec{A}$ and $\\vec{B}$ can be added together to give another vector $\\vec{C}$.",
            "Vector subtraction is similarly carried out as $\\vec{D} = \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})$."
          ],
          equations: [
            {
              number: "1.3",
              latex: "\\vec{C} = \\vec{A} + \\vec{B}",
              description: "Vector addition"
            },
            {
              number: "1.4",
              latex: "\\vec{D} = \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})",
              description: "Vector subtraction"
            }
          ],
          callouts: [
            {
              type: "NOTE",
              text: "$\\vec{A} + \\vec{B} = \\vec{B} + \\vec{A}$ (Commutative law); $(\\vec{A} + \\vec{B}) + \\vec{C} = \\vec{A} + (\\vec{B} + \\vec{C})$ (Associative law)."
            },
            {
              type: "Remember",
              text: "Graphically, vector addition and subtraction are obtained by either the parallelogram rule or the head-to-tail rule as portrayed in Figure 1.1."
            },
            {
              type: "NOTE",
              text: "$k(\\vec{A} + \\vec{B}) = k\\vec{A} + k\\vec{B}$ and $\\frac{\\vec{A} + \\vec{B}}{k} = \\frac{1}{k}\\vec{A} + \\frac{1}{k}\\vec{B}$ (Distributive law)."
            }
          ],
          diagrams: [
            {
              id: "fig-1.1",
              figure_number: "Figure 1.1",
              caption: "Vector addition (a) parallelogram rule, (b) head-to-tail rule.",
              book_page: 2,
              pdf_page: 3,
              description: "Two diagrams showing vector C = A + B using (a) parallelogram rule with vectors A and B from the same origin, and (b) head-to-tail rule placing B at the tip of A.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 210\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.1: Vector addition</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"30\" y1=\"150\" x2=\"115\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"30\" y1=\"150\" x2=\"70\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"70\" y1=\"85\" x2=\"155\" y2=\"85\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><line x1=\"115\" y1=\"150\" x2=\"155\" y2=\"85\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><line x1=\"30\" y1=\"150\" x2=\"153\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><text x=\"72\" y=\"168\">B</text><text x=\"38\" y=\"112\">A</text><text x=\"88\" y=\"110\" fill=\"#2563eb\">C = A + B</text><text x=\"82\" y=\"195\">(a)</text><line x1=\"190\" y1=\"150\" x2=\"230\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"230\" y1=\"85\" x2=\"310\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"190\" y1=\"150\" x2=\"308\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><text x=\"195\" y=\"115\">A</text><text x=\"265\" y=\"77\">B</text><text x=\"248\" y=\"132\" fill=\"#2563eb\">C = A + B</text><text x=\"248\" y=\"195\">(b)</text></svg>"
            }
          ]
        },
        {
          section_id: "1.1.3",
          title: "Position and Distance Vectors",
          book_pages: "2-3",
          notes: [
            "A point $P$ in Cartesian coordinates may be represented by $(x, y, z)$. The position vector $\\vec{r}_P$ (or radius vector) of point $P$ is defined as the directed distance from origin $O$ to $P$.",
            "The distance vector is the displacement from one point to another. Consider point $P$ with position vector $\\vec{r}_P$ and point $Q$ with position vector $\\vec{r}_Q$. The displacement from $P$ to $Q$ is written as $\\vec{R}_{PQ} = \\vec{r}_Q - \\vec{r}_P$."
          ],
          equations: [
            {
              number: "1.5",
              latex: "\\vec{r}_P = x\\hat{a}_x + y\\hat{a}_y + z\\hat{a}_z",
              description: "Position vector of point P(x, y, z)"
            },
            {
              number: "1.6",
              latex: "\\vec{R}_{PQ} = \\vec{r}_Q - \\vec{r}_P",
              description: "Distance vector from point P to point Q"
            }
          ],
          diagrams: [
            {
              id: "fig-1.2",
              figure_number: "Figure 1.2",
              caption: "Illustration of position vector $\\vec{r}_P = x\\hat{a}_x + y\\hat{a}_y + z\\hat{a}_z$.",
              book_page: 2,
              pdf_page: 3,
              description: "3D Cartesian coordinate axes (x, y, z) showing position vector r_P directed from origin O to point P(x, y, z).",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.2: Position vector r_P</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"120\" y1=\"140\" x2=\"260\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"120\" y1=\"140\" x2=\"55\" y2=\"195\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"120\" y1=\"140\" x2=\"205\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><circle cx=\"205\" cy=\"75\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"115\" y=\"18\">z</text><text x=\"266\" y=\"144\">y</text><text x=\"42\" y=\"202\">x</text><text x=\"106\" y=\"148\">O</text><text x=\"155\" y=\"102\" fill=\"#2563eb\">r_P</text><text x=\"212\" y=\"75\">P(x, y, z)</text></svg>"
            },
            {
              id: "fig-1.3",
              figure_number: "Figure 1.3",
              caption: "Vector distance $\\vec{R}_{PQ}$.",
              book_page: 2,
              pdf_page: 3,
              description: "3D axes showing position vectors r_P and r_Q from origin to points P and Q, with distance vector R_PQ pointing from P to Q.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.3: Distance vector R_PQ</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"110\" y1=\"150\" x2=\"110\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"150\" x2=\"265\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"150\" x2=\"45\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"150\" x2=\"165\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"1.8\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"150\" x2=\"230\" y2=\"105\" stroke=\"#1e293b\" stroke-width=\"1.8\" marker-end=\"url(#arrow)\"/><line x1=\"165\" y1=\"85\" x2=\"228\" y2=\"104\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><text x=\"105\" y=\"18\">z</text><text x=\"272\" y=\"154\">y</text><text x=\"34\" y=\"210\">x</text><text x=\"158\" y=\"76\">P</text><text x=\"236\" y=\"108\">Q</text><text x=\"122\" y=\"112\">r_P</text><text x=\"172\" y=\"138\">r_Q</text><text x=\"192\" y=\"88\" fill=\"#2563eb\">R_PQ</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.1",
              book_page: 3,
              question: "Point $P$ and $Q$ are located at $(0, 2, 4)$ and $(-3, 1, 5)$. Calculate: (a) The position vector $P$, (b) The distance vector from $P$ to $Q$, (c) The distance between $P$ and $Q$, (d) A vector parallel to $PQ$ with magnitude of 10.",
              solution: [
                "(a) $\\vec{r}_P = 0\\hat{a}_x + 2\\hat{a}_y + 4\\hat{a}_z = 2\\hat{a}_y + 4\\hat{a}_z$",
                "(b) $\\vec{R}_{PQ} = \\vec{r}_Q - \\vec{r}_P = (-3, 1, 5) - (0, 2, 4) = (-3, -1, 1) = -3\\hat{a}_x - \\hat{a}_y + \\hat{a}_z$",
                "(c) The distance between $P$ and $Q$ is the magnitude of $\\vec{R}_{PQ}$: $d = |\\vec{R}_{PQ}| = \\sqrt{(-3)^2 + (-1)^2 + 1^2} = \\sqrt{9 + 1 + 1} = 3.317$",
                "(d) Let the required vector be $\\vec{A}$, then $\\vec{A} = A\\hat{a}_A$ where $A = 10$ and $\\hat{a}_A = \\pm \\frac{\\vec{R}_{PQ}}{|\\vec{R}_{PQ}|} = \\pm \\frac{(-3, -1, 1)}{3.317}$. Therefore, $\\vec{A} = \\pm \\frac{10(-3, -1, 1)}{3.317} = \\pm(-9.045\\hat{a}_x - 3.015\\hat{a}_y + 3.015\\hat{a}_z)$."
              ]
            }
          ]
        },
        {
          section_id: "1.1.4",
          title: "Vector Multiplication",
          book_pages: "3-7",
          notes: [
            "When two vectors are multiplied, the result is either a scalar or a vector depending on how they are multiplied. There are two types of multiplication of two vectors: (1) Scalar (or dot) product: $\\vec{A}\\cdot\\vec{B}$, (2) Vector (or cross) product: $\\vec{A}\\times\\vec{B}$. Multiplication of three vectors $\\vec{A}, \\vec{B}, \\vec{C}$ can result in either: (3) Scalar triple product: $\\vec{A}\\cdot(\\vec{B}\\times\\vec{C})$, or (4) Vector triple product: $\\vec{A}\\times(\\vec{B}\\times\\vec{C})$.",
            "Dot Product: The dot product, or scalar product of two vectors $\\vec{A}$ and $\\vec{B}$, written as $\\vec{A}\\cdot\\vec{B}$, is defined geometrically as the product of the magnitudes of $\\vec{A}$ and $\\vec{B}$ and the cosine of the smaller angle $\\theta_{AB}$ between them.",
            "Cross Product: The cross product of two vectors $\\vec{A}$ and $\\vec{B}$, written as $\\vec{A}\\times\\vec{B}$, is a vector quantity whose magnitude is the area of the parallelogram formed by $\\vec{A}$ and $\\vec{B}$ and is in the direction of advance of a right-handed screw as $\\vec{A}$ is turned into $\\vec{B}$.",
            "Scalar Triple Product: Given three vectors $\\vec{A}, \\vec{B}, \\vec{C}$, $\\vec{A}\\cdot(\\vec{B}\\times\\vec{C})$ gives the volume of a parallelepiped having $\\vec{A}, \\vec{B}, \\vec{C}$ as edges and is obtained by the determinant of the $3\\times 3$ matrix formed by their components.",
            "Vector Triple Product: Obtained using the 'bac-cab' rule: $\\vec{A}\\times(\\vec{B}\\times\\vec{C}) = \\vec{B}(\\vec{A}\\cdot\\vec{C}) - \\vec{C}(\\vec{A}\\cdot\\vec{B})$."
          ],
          equations: [
            {
              number: "1.7",
              latex: "\\vec{A} \\cdot \\vec{B} = AB\\cos\\theta_{AB}",
              description: "Geometric definition of dot product"
            },
            {
              number: "1.8",
              latex: "\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z",
              description: "Component form of dot product"
            },
            {
              number: "1.9",
              latex: "\\vec{A} \\cdot \\vec{B} = \\vec{B} \\cdot \\vec{A}",
              description: "Commutative law for dot product"
            },
            {
              number: "1.10",
              latex: "\\vec{A} \\cdot (\\vec{B} + \\vec{C}) = \\vec{A}\\cdot\\vec{B} + \\vec{A}\\cdot\\vec{C}",
              description: "Distributive law for dot product"
            },
            {
              number: "1.11",
              latex: "\\vec{A} \\cdot \\vec{A} = |\\vec{A}|^2 = A^2",
              description: "Self dot product"
            },
            {
              number: "1.12",
              latex: "\\hat{a}_x \\cdot \\hat{a}_y = \\hat{a}_y \\cdot \\hat{a}_z = \\hat{a}_z \\cdot \\hat{a}_x = 0",
              description: "Orthogonal unit vector dot products"
            },
            {
              number: "1.13",
              latex: "\\hat{a}_x \\cdot \\hat{a}_x = \\hat{a}_y \\cdot \\hat{a}_y = \\hat{a}_z \\cdot \\hat{a}_z = 1",
              description: "Parallel unit vector dot products"
            },
            {
              number: "1.14",
              latex: "\\vec{A} \\times \\vec{B} = AB\\sin\\theta_{AB}\\,\\hat{a}_n",
              description: "Geometric definition of cross product"
            },
            {
              number: "1.15",
              latex: "\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{a}_x & \\hat{a}_y & \\hat{a}_z \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix}",
              description: "Determinant form of cross product"
            },
            {
              number: "1.16",
              latex: "\\vec{A} \\times \\vec{B} = (A_y B_z - A_z B_y)\\hat{a}_x + (A_z B_x - A_x B_z)\\hat{a}_y + (A_x B_y - A_y B_x)\\hat{a}_z",
              description: "Expanded Cartesian cross product"
            },
            {
              number: "1.17",
              latex: "\\vec{A} \\times \\vec{B} = -(\\vec{B} \\times \\vec{A})",
              description: "Non-commutative property of cross product"
            },
            {
              number: "1.18",
              latex: "\\vec{A} \\times (\\vec{B} \\times \\vec{C}) \\neq (\\vec{A} \\times \\vec{B}) \\times \\vec{C}",
              description: "Non-associative property of cross product"
            },
            {
              number: "1.19",
              latex: "\\vec{A} \\times (\\vec{B} + \\vec{C}) = \\vec{A} \\times \\vec{B} + \\vec{A} \\times \\vec{C}",
              description: "Distributive property of cross product"
            },
            {
              number: "1.20",
              latex: "\\hat{a}_x \\times \\hat{a}_y = \\hat{a}_z",
              description: "Cyclic cross product x × y"
            },
            {
              number: "1.21",
              latex: "\\hat{a}_y \\times \\hat{a}_z = \\hat{a}_x",
              description: "Cyclic cross product y × z"
            },
            {
              number: "1.22",
              latex: "\\hat{a}_z \\times \\hat{a}_x = \\hat{a}_y",
              description: "Cyclic cross product z × x"
            },
            {
              number: "1.23",
              latex: "\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = \\vec{B}\\cdot(\\vec{C}\\times\\vec{A}) = \\vec{C}\\cdot(\\vec{A}\\times\\vec{B})",
              description: "Cyclic identity of scalar triple product"
            },
            {
              number: "1.24",
              latex: "\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = \\begin{vmatrix} A_x & A_y & A_z \\\\ B_x & B_y & B_z \\\\ C_x & C_y & C_z \\end{vmatrix}",
              description: "Determinant form of scalar triple product"
            },
            {
              number: "1.25",
              latex: "\\vec{A}\\times(\\vec{B}\\times\\vec{C}) = \\vec{B}(\\vec{A}\\cdot\\vec{C}) - \\vec{C}(\\vec{A}\\cdot\\vec{B})",
              description: "Vector triple product (bac-cab rule)"
            }
          ],
          callouts: [
            {
              type: "NOTE",
              text: "Two vectors $\\vec{A}$ and $\\vec{B}$ are said to be orthogonal (or perpendicular) with each other if $\\vec{A}\\cdot\\vec{B} = 0$."
            },
            {
              type: "NOTE",
              text: "$\\vec{A}\\times\\vec{B} \\neq \\vec{B}\\times\\vec{A}$ and $\\vec{A}\\times\\vec{A} = 0$."
            },
            {
              type: "NOTE",
              text: "If $\\vec{A}\\times\\vec{B} = 0$, then $\\theta_{AB} = 0^\\circ$ or $180^\\circ$; this shows that $\\vec{A}$ and $\\vec{B}$ are parallel or antiparallel to each other."
            }
          ],
          diagrams: [
            {
              id: "fig-1.4",
              figure_number: "Figure 1.4",
              caption: "The cross product of $\\vec{A}$ and $\\vec{B}$ is a vector with magnitude equal to the area of parallelogram and the direction as indicated.",
              book_page: 4,
              pdf_page: 4,
              description: "Parallelogram spanned by vectors A and B separated by angle θ_AB, with vector A × B pointing perpendicularly upward.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.4: Cross product of A and B</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><polygon points=\"80,155 190,155 235,105 125,105\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-dasharray=\"3,3\"/><line x1=\"80\" y1=\"155\" x2=\"190\" y2=\"155\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"80\" y1=\"155\" x2=\"125\" y2=\"105\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"80\" y1=\"155\" x2=\"80\" y2=\"40\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><path d=\"M 110 155 A 30 30 0 0 0 98 135\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"135\" y=\"172\">A</text><text x=\"90\" y=\"122\">B</text><text x=\"115\" y=\"145\">θ_AB</text><text x=\"88\" y=\"55\" fill=\"#2563eb\">A × B</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.2",
              book_pages: "5-6",
              question: "Given vectors $\\vec{A} = 3\\hat{a}_x + 4\\hat{a}_y + \\hat{a}_z$ and $\\vec{B} = 2\\hat{a}_y - 5\\hat{a}_z$, find the angle between $\\vec{A}$ and $\\vec{B}$.",
              solution: [
                "Using dot product: $\\vec{A}\\cdot\\vec{B} = (3, 4, 1)\\cdot(0, 2, -5) = 0 + 8 - 5 = 3$.",
                "$|\\vec{A}| = \\sqrt{3^2 + 4^2 + 1^2} = \\sqrt{26}$, $|\\vec{B}| = \\sqrt{0^2 + 2^2 + (-5)^2} = \\sqrt{29}$.",
                "$\\cos\\theta_{AB} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}||\\vec{B}|} = \\frac{3}{\\sqrt{26 \\times 29}} = 0.1092 \\implies \\theta_{AB} = \\cos^{-1}(0.1092) = 83.73^\\circ$.",
                "Alternatively, using cross product: $\\vec{A}\\times\\vec{B} = \\begin{vmatrix} \\hat{a}_x & \\hat{a}_y & \\hat{a}_z \\\\ 3 & 4 & 1 \\\\ 0 & 2 & -5 \\end{vmatrix} = (-20-2)\\hat{a}_x + (0+15)\\hat{a}_y + (6-0)\\hat{a}_z = (-22, 15, 6)$.",
                "$|\\vec{A}\\times\\vec{B}| = \\sqrt{(-22)^2 + 15^2 + 6^2} = \\sqrt{745}$.",
                "$\\sin\\theta_{AB} = \\frac{|\\vec{A}\\times\\vec{B}|}{|\\vec{A}||\\vec{B}|} = \\frac{\\sqrt{745}}{\\sqrt{26 \\times 29}} = 0.994 \\implies \\theta_{AB} = \\sin^{-1}(0.994) = 83.73^\\circ$."
              ]
            },
            {
              example_number: "1.3",
              book_pages: "6-7",
              question: "Three field quantities are given by $\\vec{P} = 2\\hat{a}_x - \\hat{a}_z$, $\\vec{Q} = 2\\hat{a}_x - \\hat{a}_y + 2\\hat{a}_z$, and $\\vec{R} = 2\\hat{a}_x - 3\\hat{a}_y + \\hat{a}_z$. Determine: (a) $(\\vec{P}+\\vec{Q})\\times(\\vec{P}-\\vec{Q})$, (b) $\\vec{Q}\\cdot(\\vec{R}\\times\\vec{P})$, (c) $\\vec{P}\\cdot(\\vec{Q}\\times\\vec{R})$, (d) $\\sin\\theta_{QR}$, (e) $\\vec{P}\\times(\\vec{Q}\\times\\vec{R})$, (f) A unit vector perpendicular to both $\\vec{Q}$ and $\\vec{R}$, (g) The component of $\\vec{P}$ along $\\vec{Q}$.",
              solution: [
                "(a) $(\\vec{P}+\\vec{Q})\\times(\\vec{P}-\\vec{Q}) = 2(\\vec{Q}\\times\\vec{P}) = 2\\begin{vmatrix} \\hat{a}_x & \\hat{a}_y & \\hat{a}_z \\\\ 2 & -1 & 2 \\\\ 2 & 0 & -1 \\end{vmatrix} = 2\\hat{a}_x + 12\\hat{a}_y + 4\\hat{a}_z$.",
                "(b) $\\vec{Q}\\cdot(\\vec{R}\\times\\vec{P}) = (2, -1, 2)\\cdot(3, 4, 6) = 6 - 4 + 12 = 14$.",
                "(c) $\\vec{P}\\cdot(\\vec{Q}\\times\\vec{R}) = \\vec{Q}\\cdot(\\vec{R}\\times\\vec{P}) = 14$.",
                "(d) $\\vec{Q}\\times\\vec{R} = (5, 2, -4)$, $|\\vec{Q}\\times\\vec{R}| = \\sqrt{45}$, $|\\vec{Q}| = 3$, $|\\vec{R}| = \\sqrt{14}$. Thus $\\sin\\theta_{QR} = \\frac{\\sqrt{45}}{3\\sqrt{14}} = 0.5976$.",
                "(e) $\\vec{P}\\times(\\vec{Q}\\times\\vec{R}) = \\vec{Q}(\\vec{P}\\cdot\\vec{R}) - \\vec{R}(\\vec{P}\\cdot\\vec{Q}) = (2,-1,2)(4+0-1) - (2,-3,1)(4+0-2) = 2\\hat{a}_x + 3\\hat{a}_y + 4\\hat{a}_z$.",
                "(f) $\\hat{a}_n = \\pm\\frac{\\vec{Q}\\times\\vec{R}}{|\\vec{Q}\\times\\vec{R}|} = \\pm\\frac{(5, 2, -4)}{\\sqrt{45}} = \\pm(0.745\\hat{a}_x + 0.298\\hat{a}_y - 0.596\\hat{a}_z)$.",
                "(g) $\\vec{P}_Q = (\\vec{P}\\cdot\\hat{a}_Q)\\hat{a}_Q = \\frac{(\\vec{P}\\cdot\\vec{Q})\\vec{Q}}{|\\vec{Q}|^2} = \\frac{2}{9}(2, -1, 2) = 0.4444\\hat{a}_x - 0.2222\\hat{a}_y + 0.4444\\hat{a}_z$."
              ]
            }
          ]
        }
      ]
    },
    {
      section_id: "1.2",
      title: "Coordinate Systems",
      book_pages: "7-13",
      notes: [
        "A coordinate system defines points of reference from which specific vector directions may be defined. Depending on the geometry of the application, one coordinate system may lead to more efficient vector definitions than others. The three most commonly used coordinate systems in electromagnetics are rectangular (Cartesian) coordinates, cylindrical coordinates, and spherical coordinates."
      ],
      callouts: [
        {
          type: "NOTE",
          text: "An orthogonal system is one in which the coordinates are mutually perpendicular."
        }
      ],
      subsections: [
        {
          section_id: "1.2.1",
          title: "Cartesian Coordinates",
          book_pages: "7-8",
          notes: [
            "A vector $\\vec{A}$ in Cartesian (rectangular) coordinates is written as $(A_x, A_y, A_z)$ or $A_x\\hat{a}_x + A_y\\hat{a}_y + A_z\\hat{a}_z$, where $\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$ are unit vectors along the $x, y, z$ directions."
          ],
          equations: [
            {
              number: "1.26",
              latex: "\\vec{A} = A_x\\hat{a}_x + A_y\\hat{a}_y + A_z\\hat{a}_z",
              description: "Vector in Cartesian coordinates"
            },
            {
              number: "1.27a",
              latex: "-\\infty \\le x \\le +\\infty",
              description: "Range of x"
            },
            {
              number: "1.27b",
              latex: "-\\infty \\le y \\le +\\infty",
              description: "Range of y"
            },
            {
              number: "1.27c",
              latex: "-\\infty \\le z \\le +\\infty",
              description: "Range of z"
            }
          ],
          diagrams: [
            {
              id: "fig-1.5",
              figure_number: "Figure 1.5",
              caption: "A point in Cartesian coordinates is defined by the intersection of the three planes: x = constant, y = constant, z = constant.",
              book_page: 8,
              pdf_page: 6,
              description: "Three mutually perpendicular constant coordinate planes intersecting at a point, with unit vectors normal to each surface.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.5: Cartesian coordinate planes</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"90\" y1=\"160\" x2=\"90\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"90\" y1=\"160\" x2=\"250\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"90\" y1=\"160\" x2=\"35\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><rect x=\"120\" y=\"65\" width=\"90\" height=\"80\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"#2563eb\" stroke-dasharray=\"4,3\"/><polygon points=\"100,115 230,115 260,85 130,85\" fill=\"#cbd5e1\" fill-opacity=\"0.55\" stroke=\"#475569\"/><line x1=\"165\" y1=\"115\" x2=\"165\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"165\" y1=\"115\" x2=\"205\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"165\" y1=\"115\" x2=\"140\" y2=\"135\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><text x=\"85\" y=\"22\">z</text><text x=\"255\" y=\"164\">y</text><text x=\"25\" y=\"210\">x</text><text x=\"215\" y=\"68\">y = constant</text><text x=\"242\" y=\"92\">z = constant</text><text x=\"215\" y=\"138\">x = constant</text></svg>"
            }
          ]
        },
        {
          section_id: "1.2.2",
          title: "Cylindrical Coordinates",
          book_pages: "8-9",
          notes: [
            "The cylindrical coordinate system is very convenient when dealing with problems having cylindrical symmetry. A point $P$ is represented as $(\\rho, \\phi, z)$, where $\\rho$ is the radial distance from the $z$-axis, $\\phi$ is the azimuthal angle measured from the $x$-axis in the $xy$-plane, and $z$ is the same as in the Cartesian system."
          ],
          equations: [
            {
              number: "1.28",
              latex: "0 \\le \\rho \\le \\infty, \\quad 0 \\le \\phi \\le 2\\pi, \\quad -\\infty \\le z \\le +\\infty",
              description: "Ranges of cylindrical variables"
            },
            {
              number: "1.29",
              latex: "\\vec{A} = A_\\rho\\hat{a}_\\rho + A_\\phi\\hat{a}_\\phi + A_z\\hat{a}_z",
              description: "Vector in cylindrical coordinates"
            },
            {
              number: "1.30",
              latex: "\\hat{a}_\\rho \\cdot \\hat{a}_\\phi = \\hat{a}_\\phi \\cdot \\hat{a}_z = \\hat{a}_z \\cdot \\hat{a}_\\rho = 0",
              description: "Orthogonality of cylindrical unit vectors"
            },
            {
              number: "1.31",
              latex: "\\hat{a}_\\rho \\cdot \\hat{a}_\\rho = \\hat{a}_\\phi \\cdot \\hat{a}_\\phi = \\hat{a}_z \\cdot \\hat{a}_z = 1",
              description: "Unit magnitudes"
            },
            {
              number: "1.32",
              latex: "\\hat{a}_\\rho \\times \\hat{a}_\\phi = \\hat{a}_z",
              description: "Cross product a_ρ × a_φ"
            },
            {
              number: "1.33",
              latex: "\\hat{a}_\\phi \\times \\hat{a}_z = \\hat{a}_\\rho",
              description: "Cross product a_φ × a_z"
            },
            {
              number: "1.34",
              latex: "\\hat{a}_z \\times \\hat{a}_\\rho = \\hat{a}_\\phi",
              description: "Cross product a_z × a_ρ"
            },
            {
              number: "1.35",
              latex: "\\rho = \\sqrt{x^2 + y^2}, \\quad \\phi = \\tan^{-1}\\frac{y}{x}, \\quad z = z",
              description: "Cartesian to cylindrical point transformation"
            },
            {
              number: "1.36",
              latex: "x = \\rho\\cos\\phi, \\quad y = \\rho\\sin\\phi, \\quad z = z",
              description: "Cylindrical to Cartesian point transformation"
            },
            {
              number: "1.37",
              latex: "\\hat{a}_x = \\cos\\phi\\,\\hat{a}_\\rho - \\sin\\phi\\,\\hat{a}_\\phi, \\quad \\hat{a}_y = \\sin\\phi\\,\\hat{a}_\\rho + \\cos\\phi\\,\\hat{a}_\\phi, \\quad \\hat{a}_z = \\hat{a}_z",
              description: "Cartesian unit vectors in terms of cylindrical unit vectors"
            },
            {
              number: "1.38",
              latex: "\\hat{a}_\\rho = \\cos\\phi\\,\\hat{a}_x + \\sin\\phi\\,\\hat{a}_y, \\quad \\hat{a}_\\phi = -\\sin\\phi\\,\\hat{a}_x + \\cos\\phi\\,\\hat{a}_y, \\quad \\hat{a}_z = \\hat{a}_z",
              description: "Cylindrical unit vectors in terms of Cartesian unit vectors"
            },
            {
              number: "1.39",
              latex: "\\begin{bmatrix} A_\\rho \\\\ A_\\phi \\\\ A_z \\end{bmatrix} = \\begin{bmatrix} \\cos\\phi & \\sin\\phi & 0 \\\\ -\\sin\\phi & \\cos\\phi & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} A_x \\\\ A_y \\\\ A_z \\end{bmatrix}",
              description: "Cartesian to cylindrical vector transformation matrix"
            },
            {
              number: "1.40",
              latex: "\\begin{bmatrix} A_x \\\\ A_y \\\\ A_z \\end{bmatrix} = \\begin{bmatrix} \\cos\\phi & -\\sin\\phi & 0 \\\\ \\sin\\phi & \\cos\\phi & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} A_\\rho \\\\ A_\\phi \\\\ A_z \\end{bmatrix}",
              description: "Cylindrical to Cartesian vector transformation matrix"
            }
          ],
          diagrams: [
            {
              id: "fig-1.6",
              figure_number: "Figure 1.6",
              caption: "(a) The point is defined by the intersection of the cylinder and the two planes. (b) Point P and unit vectors in the cylindrical coordinate system.",
              book_page: 8,
              pdf_page: 6,
              description: "Cylindrical surface ρ = const intersecting planes φ = const and z = const at point P(ρ1, φ1, z1), with mutually orthogonal unit vectors a_ρ, a_φ, a_z.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.6: Cylindrical coordinate system</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"110\" y1=\"160\" x2=\"110\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"160\" x2=\"260\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"160\" x2=\"50\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 75 185 A 85 45 0 0 0 205 160 L 205 85 A 85 45 0 0 1 75 110 Z\" fill=\"#e2e8f0\" fill-opacity=\"0.6\" stroke=\"#475569\"/><circle cx=\"170\" cy=\"95\" r=\"4\" fill=\"#2563eb\"/><line x1=\"110\" y1=\"85\" x2=\"170\" y2=\"95\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"95\" x2=\"170\" y2=\"175\" stroke=\"#64748b\" stroke-dasharray=\"3,3\"/><line x1=\"170\" y1=\"95\" x2=\"170\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><line x1=\"170\" y1=\"95\" x2=\"210\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><line x1=\"170\" y1=\"95\" x2=\"195\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"105\" y=\"22\">z</text><text x=\"266\" y=\"164\">y</text><text x=\"38\" y=\"210\">x</text><text x=\"175\" y=\"55\" fill=\"#2563eb\">a_z</text><text x=\"214\" y=\"108\" fill=\"#2563eb\">a_ρ</text><text x=\"198\" y=\"74\" fill=\"#2563eb\">a_φ</text><text x=\"135\" y=\"84\">ρ₁</text><text x=\"175\" y=\"142\">z₁</text><text x=\"118\" y=\"182\">φ₁</text><text x=\"150\" y=\"108\">P(ρ₁, φ₁, z₁)</text></svg>"
            },
            {
              id: "fig-1.7",
              figure_number: "Figure 1.7",
              caption: "Relationship between (x, y, z) and (ρ, φ, z).",
              book_page: 9,
              pdf_page: 6,
              description: "Projection of point P showing x = ρ cos φ, y = ρ sin φ, and height z.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.7: Relationship between Cartesian and Cylindrical coordinates</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"100\" y1=\"160\" x2=\"100\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"160\" x2=\"260\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"160\" x2=\"40\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"75\" x2=\"180\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"180\" y1=\"95\" x2=\"180\" y2=\"178\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"160\" x2=\"180\" y2=\"178\" stroke=\"#64748b\" stroke-dasharray=\"3,3\"/><circle cx=\"180\" cy=\"95\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"95\" y=\"18\">z</text><text x=\"266\" y=\"164\">y</text><text x=\"28\" y=\"210\">x</text><text x=\"140\" y=\"80\">ρ</text><text x=\"188\" y=\"140\">z</text><text x=\"108\" y=\"182\">φ</text><text x=\"188\" y=\"95\">P(x, y, z) = P(ρ, φ, z)</text><text x=\"130\" y=\"60\">ρ sin φ</text><text x=\"48\" y=\"90\">ρ cos φ</text></svg>"
            }
          ]
        },
        {
          section_id: "1.2.3",
          title: "Spherical Coordinates",
          book_pages: "9-13",
          notes: [
            "The spherical coordinate system is most appropriate when dealing with problems having spherical symmetry. A point $P$ is represented as $(r, \\theta, \\phi)$, where $r$ is the distance from the origin to $P$, $\\theta$ (colatitude) is the angle between the $z$-axis and the position vector of $P$, and $\\phi$ is the azimuthal angle measured from the $x$-axis."
          ],
          equations: [
            {
              number: "1.41",
              latex: "0 \\le r \\le \\infty, \\quad 0 \\le \\theta \\le \\pi, \\quad 0 \\le \\phi \\le 2\\pi",
              description: "Ranges of spherical variables"
            },
            {
              number: "1.42",
              latex: "\\vec{A} = A_r\\hat{a}_r + A_\\theta\\hat{a}_\\theta + A_\\phi\\hat{a}_\\phi",
              description: "Vector in spherical coordinates"
            },
            {
              number: "1.43",
              latex: "\\hat{a}_r\\cdot\\hat{a}_\\theta = \\hat{a}_\\theta\\cdot\\hat{a}_\\phi = \\hat{a}_\\phi\\cdot\\hat{a}_r = 0",
              description: "Orthogonality of spherical unit vectors"
            },
            {
              number: "1.44",
              latex: "\\hat{a}_r\\cdot\\hat{a}_r = \\hat{a}_\\theta\\cdot\\hat{a}_\\theta = \\hat{a}_\\phi\\cdot\\hat{a}_\\phi = 1",
              description: "Unit magnitudes"
            },
            {
              number: "1.45",
              latex: "\\hat{a}_r \\times \\hat{a}_\\theta = \\hat{a}_\\phi",
              description: "Cross product a_r × a_θ"
            },
            {
              number: "1.46",
              latex: "\\hat{a}_\\theta \\times \\hat{a}_\\phi = \\hat{a}_r",
              description: "Cross product a_θ × a_φ"
            },
            {
              number: "1.47",
              latex: "\\hat{a}_\\phi \\times \\hat{a}_r = \\hat{a}_\\theta",
              description: "Cross product a_φ × a_r"
            },
            {
              number: "1.48",
              latex: "r = \\sqrt{x^2 + y^2 + z^2}, \\quad \\theta = \\tan^{-1}\\frac{\\sqrt{x^2 + y^2}}{z}, \\quad \\phi = \\tan^{-1}\\frac{y}{x}",
              description: "Cartesian to spherical point transformation"
            },
            {
              number: "1.49",
              latex: "x = r\\sin\\theta\\cos\\phi, \\quad y = r\\sin\\theta\\sin\\phi, \\quad z = r\\cos\\theta",
              description: "Spherical to Cartesian point transformation"
            },
            {
              number: "1.50",
              latex: "\\hat{a}_x = \\sin\\theta\\cos\\phi\\,\\hat{a}_r + \\cos\\theta\\cos\\phi\\,\\hat{a}_\\theta - \\sin\\phi\\,\\hat{a}_\\phi, \\quad \\hat{a}_y = \\sin\\theta\\sin\\phi\\,\\hat{a}_r + \\cos\\theta\\sin\\phi\\,\\hat{a}_\\theta + \\cos\\phi\\,\\hat{a}_\\phi, \\quad \\hat{a}_z = \\cos\\theta\\,\\hat{a}_r - \\sin\\theta\\,\\hat{a}_\\theta",
              description: "Cartesian unit vectors in terms of spherical unit vectors"
            },
            {
              number: "1.51",
              latex: "\\hat{a}_r = \\sin\\theta\\cos\\phi\\,\\hat{a}_x + \\sin\\theta\\sin\\phi\\,\\hat{a}_y + \\cos\\theta\\,\\hat{a}_z, \\quad \\hat{a}_\\theta = \\cos\\theta\\cos\\phi\\,\\hat{a}_x + \\cos\\theta\\sin\\phi\\,\\hat{a}_y - \\sin\\theta\\,\\hat{a}_z, \\quad \\hat{a}_\\phi = -\\sin\\phi\\,\\hat{a}_x + \\cos\\phi\\,\\hat{a}_y",
              description: "Spherical unit vectors in terms of Cartesian unit vectors"
            },
            {
              number: "1.52",
              latex: "\\begin{bmatrix} A_r \\\\ A_\\theta \\\\ A_\\phi \\end{bmatrix} = \\begin{bmatrix} \\sin\\theta\\cos\\phi & \\sin\\theta\\sin\\phi & \\cos\\theta \\\\ \\cos\\theta\\cos\\phi & \\cos\\theta\\sin\\phi & -\\sin\\theta \\\\ -\\sin\\phi & \\cos\\phi & 0 \\end{bmatrix} \\begin{bmatrix} A_x \\\\ A_y \\\\ A_z \\end{bmatrix}",
              description: "Cartesian to spherical vector transformation matrix"
            },
            {
              number: "1.53",
              latex: "\\begin{bmatrix} A_x \\\\ A_y \\\\ A_z \\end{bmatrix} = \\begin{bmatrix} \\sin\\theta\\cos\\phi & \\cos\\theta\\cos\\phi & -\\sin\\phi \\\\ \\sin\\theta\\sin\\phi & \\cos\\theta\\sin\\phi & \\cos\\phi \\\\ \\cos\\theta & -\\sin\\theta & 0 \\end{bmatrix} \\begin{bmatrix} A_r \\\\ A_\\theta \\\\ A_\\phi \\end{bmatrix}",
              description: "Spherical to Cartesian vector transformation matrix"
            }
          ],
          callouts: [
            {
              type: "NOTE",
              text: "The unit vectors $\\hat{a}_r$, $\\hat{a}_\\theta$, and $\\hat{a}_\\phi$ are mutually perpendicular because the spherical coordinate system is orthogonal."
            }
          ],
          diagrams: [
            {
              id: "fig-1.8",
              figure_number: "Figure 1.8",
              caption: "(a) Point P in spherical coordinates, (b) The three mutually perpendicular surfaces (sphere r = const, cone θ = const, plane φ = const), (c) The three unit vectors of spherical coordinates, (d) The differential volume element in the spherical coordinate system.",
              book_page: 10,
              pdf_page: 7,
              description: "Four-part diagram showing spherical coordinates (r, θ, φ), intersecting surfaces, orthogonal unit vectors a_r, a_θ, a_φ, and differential volume dr × r dθ × r sin θ dφ.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.8: Spherical coordinate system</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"110\" y1=\"160\" x2=\"110\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"160\" x2=\"265\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"110\" y1=\"160\" x2=\"45\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 110 45 A 115 115 0 0 1 225 160\" fill=\"none\" stroke=\"#64748b\" stroke-dasharray=\"4,3\"/><line x1=\"110\" y1=\"160\" x2=\"185\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><circle cx=\"185\" cy=\"105\" r=\"3.5\" fill=\"#2563eb\"/><line x1=\"185\" y1=\"105\" x2=\"215\" y2=\"83\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><line x1=\"185\" y1=\"105\" x2=\"195\" y2=\"135\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><line x1=\"185\" y1=\"105\" x2=\"215\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><text x=\"105\" y=\"18\">z</text><text x=\"272\" y=\"164\">y</text><text x=\"34\" y=\"210\">x</text><text x=\"122\" y=\"110\">θ</text><text x=\"148\" y=\"142\">r</text><text x=\"105\" y=\"185\">φ</text><text x=\"218\" y=\"82\" fill=\"#2563eb\">a_r</text><text x=\"200\" y=\"142\" fill=\"#2563eb\">a_θ</text><text x=\"218\" y=\"116\" fill=\"#2563eb\">a_φ</text></svg>"
            },
            {
              id: "fig-1.9",
              figure_number: "Figure 1.9",
              caption: "Relationships between space variables (x, y, z), (r, θ, φ) and (ρ, φ, z).",
              book_page: 11,
              pdf_page: 7,
              description: "Combined 3D diagram showing ρ = r sin θ, z = r cos θ, x = ρ cos φ, and y = ρ sin φ for point P.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.9: Relationships between space variables</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"100\" y1=\"165\" x2=\"100\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"165\" x2=\"265\" y2=\"165\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"165\" x2=\"35\" y2=\"210\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"165\" x2=\"195\" y2=\"85\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"100\" y1=\"75\" x2=\"195\" y2=\"85\" stroke=\"#475569\" stroke-width=\"1.2\"/><line x1=\"195\" y1=\"85\" x2=\"195\" y2=\"180\" stroke=\"#475569\" stroke-width=\"1.2\"/><line x1=\"100\" y1=\"165\" x2=\"195\" y2=\"180\" stroke=\"#475569\" stroke-width=\"1.2\"/><circle cx=\"195\" cy=\"85\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"95\" y=\"18\">z</text><text x=\"272\" y=\"169\">y</text><text x=\"25\" y=\"214\">x</text><text x=\"128\" y=\"70\">ρ = r sin θ</text><text x=\"40\" y=\"110\">z = r cos θ</text><text x=\"150\" y=\"135\">r</text><text x=\"200\" y=\"85\">P(x,y,z)=P(r,θ,φ)=P(ρ,φ,z)</text><text x=\"108\" y=\"120\">θ</text><text x=\"98\" y=\"192\">φ</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.4",
              book_page: 11,
              question: "Write an expression for a position vector at any point in space in the rectangular coordinate system. Then transform the position vector into a vector in the cylindrical coordinate system.",
              solution: [
                "The position vector of any point $P(x, y, z)$ in rectangular coordinates is $\\vec{A} = x\\hat{a}_x + y\\hat{a}_y + z\\hat{a}_z$.",
                "Using the transformation matrix (Eq. 1.39): $A_\\rho = x\\cos\\phi + y\\sin\\phi$, $A_\\phi = -x\\sin\\phi + y\\cos\\phi$, $A_z = z$.",
                "Substituting $x = \\rho\\cos\\phi$ and $y = \\rho\\sin\\phi$: $A_\\rho = \\rho(\\cos^2\\phi + \\sin^2\\phi) = \\rho$, $A_\\phi = 0$, $A_z = z$.",
                "Thus, the position vector in cylindrical coordinates is $\\vec{A} = \\rho\\hat{a}_\\rho + z\\hat{a}_z$."
              ]
            },
            {
              example_number: "1.5",
              book_pages: "12-13",
              question: "Given point $P(-2, 6, 3)$ and vector $\\vec{A} = y\\hat{a}_x + (x + z)\\hat{a}_y$, express $P$ and $\\vec{A}$ in cylindrical and spherical coordinates. Evaluate $\\vec{A}$ at $P$ in the Cartesian, cylindrical, and spherical systems.",
              solution: [
                "At $P(-2, 6, 3)$: $\\rho = \\sqrt{(-2)^2 + 6^2} = \\sqrt{40} = 6.32$, $\\phi = \\tan^{-1}(6/-2) = 108.43^\\circ$, $z = 3$.",
                "$r = \\sqrt{4 + 36 + 9} = 7$, $\\theta = \\tan^{-1}(\\sqrt{40}/3) = 64.62^\\circ$.",
                "Thus $P(-2, 6, 3) = P(6.32, 108.43^\\circ, 3) = P(7, 64.62^\\circ, 108.43^\\circ)$.",
                "Cartesian at $P$: $\\vec{A} = 6\\hat{a}_x + \\hat{a}_y$.",
                "Cylindrical: $A_\\rho = y\\cos\\phi + (x+z)\\sin\\phi$, $A_\\phi = -y\\sin\\phi + (x+z)\\cos\\phi$, $A_z = 0$. At $P$: $\\vec{A} = -\\frac{6}{\\sqrt{40}}\\hat{a}_\\rho - \\frac{38}{\\sqrt{40}}\\hat{a}_\\phi = -0.9487\\hat{a}_\\rho - 6.008\\hat{a}_\\phi$.",
                "Spherical: $A_r = y\\sin\\theta\\cos\\phi + (x+z)\\sin\\theta\\sin\\phi$, $A_\\theta = y\\cos\\theta\\cos\\phi + (x+z)\\cos\\theta\\sin\\phi$, $A_\\phi = -y\\sin\\phi + (x+z)\\cos\\phi$. At $P$: $\\vec{A} = -\\frac{6}{7}\\hat{a}_r - \\frac{18}{7\\sqrt{40}}\\hat{a}_\\theta - \\frac{38}{\\sqrt{40}}\\hat{a}_\\phi = -0.8571\\hat{a}_r - 0.4066\\hat{a}_\\theta - 6.008\\hat{a}_\\phi$.",
                "Note: $|\\vec{A}| = 6.083$ is identical in all three coordinate systems."
              ]
            }
          ]
        }
      ]
    },
    {
      section_id: "1.3",
      title: "Vector Calculus",
      book_pages: "13-30",
      subsections: [
        {
          section_id: "1.3.1",
          title: "Introduction",
          book_page: 13,
          notes: [
            "This section deals with vector calculus—integration and differentiation of vectors, which provide a convenient language for expressing fundamental ideas in electromagnetics."
          ]
        },
        {
          section_id: "1.3.2",
          title: "Differential Length, Area and Volume",
          book_pages: "13-17",
          notes: [
            "The evaluation of line, surface, and volume integrals in a coordinate system requires differential elements of length ($d\\vec{l}$), surface ($d\\vec{S}$), and volume ($dv$).",
            "The differential surface element $d\\vec{S}$ is defined as $d\\vec{S} = dS\\,\\hat{a}_n$, where $\\hat{a}_n$ is the outward unit normal vector to the surface."
          ],
          equations: [
            {
              number: "1.54",
              latex: "d\\vec{l} = dx\\,\\hat{a}_x + dy\\,\\hat{a}_y + dz\\,\\hat{a}_z",
              description: "Cartesian differential length"
            },
            {
              number: "1.55a",
              latex: "d\\vec{S} = dy\\,dz\\,\\hat{a}_x \\;\\text{or}\\; dx\\,dz\\,\\hat{a}_y \\;\\text{or}\\; dx\\,dy\\,\\hat{a}_z",
              description: "Cartesian differential normal area"
            },
            {
              number: "1.55b",
              latex: "dv = dx\\,dy\\,dz",
              description: "Cartesian differential volume"
            },
            {
              number: "1.57",
              latex: "d\\vec{S} = dS\\,\\hat{a}_n",
              description: "General differential surface vector"
            },
            {
              number: "1.58",
              latex: "d\\vec{l} = d\\rho\\,\\hat{a}_\\rho + \\rho\\,d\\phi\\,\\hat{a}_\\phi + dz\\,\\hat{a}_z",
              description: "Cylindrical differential length"
            },
            {
              number: "1.59",
              latex: "d\\vec{S} = \\rho\\,d\\phi\\,dz\\,\\hat{a}_\\rho \\;\\text{or}\\; d\\rho\\,dz\\,\\hat{a}_\\phi \\;\\text{or}\\; \\rho\\,d\\phi\\,d\\rho\\,\\hat{a}_z",
              description: "Cylindrical differential normal area"
            },
            {
              number: "1.60",
              latex: "dv = \\rho\\,d\\rho\\,d\\phi\\,dz",
              description: "Cylindrical differential volume"
            },
            {
              number: "1.61",
              latex: "d\\vec{l} = dr\\,\\hat{a}_r + r\\,d\\theta\\,\\hat{a}_\\theta + r\\sin\\theta\\,d\\phi\\,\\hat{a}_\\phi",
              description: "Spherical differential length"
            },
            {
              number: "1.62",
              latex: "d\\vec{S} = r^2\\sin\\theta\\,d\\theta\\,d\\phi\\,\\hat{a}_r \\;\\text{or}\\; r\\sin\\theta\\,dr\\,d\\phi\\,\\hat{a}_\\theta \\;\\text{or}\\; r\\,dr\\,d\\theta\\,\\hat{a}_\\phi",
              description: "Spherical differential normal area"
            },
            {
              number: "1.63",
              latex: "dv = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi",
              description: "Spherical differential volume"
            }
          ],
          callouts: [
            {
              type: "Remember",
              text: "What we have to remember at all times about differential elements is $d\\vec{l}$ and how to get $d\\vec{S}$ and $dv$ from it. Once $d\\vec{l}$ is remembered, $d\\vec{S}$ and $dv$ can easily be found."
            }
          ],
          tables: [
            {
              table_number: "Table 1.1",
              book_page: 16,
              caption: "Differential elements of length, surface, and volume in the rectangular, cylindrical, and spherical coordinate systems",
              headers: [
                "Differential Element",
                "Rectangular (Cartesian)",
                "Cylindrical",
                "Spherical"
              ],
              rows: [
                [
                  "Length $d\\vec{l}$",
                  "$dx\\hat{a}_x + dy\\hat{a}_y + dz\\hat{a}_z$",
                  "$d\\rho\\hat{a}_\\rho + \\rho d\\phi\\hat{a}_\\phi + dz\\hat{a}_z$",
                  "$dr\\hat{a}_r + r d\\theta\\hat{a}_\\theta + r\\sin\\theta d\\phi\\hat{a}_\\phi$"
                ],
                [
                  "Surface $d\\vec{S}$",
                  "$dy\\,dz\\hat{a}_x + dx\\,dz\\hat{a}_y + dx\\,dy\\hat{a}_z$",
                  "$\\rho d\\phi dz\\hat{a}_\\rho + d\\rho dz\\hat{a}_\\phi + \\rho d\\rho d\\phi\\hat{a}_z$",
                  "$r^2\\sin\\theta d\\theta d\\phi\\hat{a}_r + r\\sin\\theta dr d\\phi\\hat{a}_\\theta + r dr d\\theta\\hat{a}_\\phi$"
                ],
                [
                  "Volume $dv$",
                  "$dx\\,dy\\,dz$",
                  "$\\rho\\,d\\rho\\,d\\phi\\,dz$",
                  "$r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$"
                ]
              ]
            }
          ],
          diagrams: [
            {
              id: "fig-1.10",
              figure_number: "Figure 1.10",
              caption: "Differential elements in the right-handed Cartesian coordinate system.",
              book_page: 14,
              pdf_page: 9,
              description: "Differential cuboid of sides dx, dy, dz.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.10: Differential volume element in Cartesian coordinates</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"115\" y=\"75\" width=\"75\" height=\"65\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"115,75 145,50 220,50 190,75\" fill=\"#eff6ff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"190,75 220,50 220,115 190,140\" fill=\"#bfdbfe\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"145\" y=\"158\">dy</text><text x=\"92\" y=\"112\">dz</text><text x=\"210\" y=\"138\">dx</text><text x=\"118\" y=\"185\">Volume dv = dx dy dz</text></svg>"
            },
            {
              id: "fig-1.11",
              figure_number: "Figure 1.11",
              caption: "Differential normal areas in Cartesian coordinates.",
              book_page: 14,
              pdf_page: 9,
              description: "Three differential faces normal to x, y, and z axes.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.11: Differential normal areas in Cartesian coordinates</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"30\" y=\"75\" width=\"55\" height=\"55\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><line x1=\"57\" y1=\"102\" x2=\"20\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"45\" y=\"148\">dy dz a_x</text><text x=\"50\" y=\"170\">(a)</text><rect x=\"130\" y=\"75\" width=\"55\" height=\"55\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><line x1=\"157\" y1=\"102\" x2=\"195\" y2=\"102\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"140\" y=\"148\">dx dz a_y</text><text x=\"150\" y=\"170\">(b)</text><rect x=\"230\" y=\"75\" width=\"55\" height=\"55\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><line x1=\"257\" y1=\"102\" x2=\"257\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"240\" y=\"148\">dx dy a_z</text><text x=\"250\" y=\"170\">(c)</text></svg>"
            },
            {
              id: "fig-1.12",
              figure_number: "Figure 1.12",
              caption: "(a, b) Differential elements in cylindrical coordinates; (c) Differential normal areas in cylindrical coordinates.",
              book_page: 15,
              pdf_page: 9,
              description: "Differential cylindrical volume with edges dρ, ρ dφ, dz and corresponding normal area elements.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.12: Differential elements in cylindrical coordinates</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"110\" y=\"70\" width=\"70\" height=\"65\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"188\" y=\"105\">dz</text><text x=\"130\" y=\"62\">dρ</text><text x=\"128\" y=\"152\">ρ dφ</text><text x=\"78\" y=\"185\">dv = ρ dρ dφ dz (Cylindrical)</text></svg>"
            },
            {
              id: "fig-1.13",
              figure_number: "Figure 1.13",
              caption: "(a, b) Differential elements in spherical coordinates; (c) Differential normal areas in spherical coordinates.",
              book_page: 16,
              pdf_page: 10,
              description: "Differential spherical volume with edges dr, r dθ, r sin θ dφ and normal area elements.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.13: Differential elements in spherical coordinates</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"110\" y=\"70\" width=\"70\" height=\"65\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"188\" y=\"105\">r dθ</text><text x=\"135\" y=\"62\">dr</text><text x=\"115\" y=\"152\">r sin θ dφ</text><text x=\"65\" y=\"185\">dv = r² sin θ dr dθ dφ (Spherical)</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.6",
              book_pages: "16-17",
              question: "Consider the quarter-cylinder object with vertices $A(5,0,0)$, $B(0,5,0)$, $C(0,5,10)$, $D(5,0,10)$, and origin $O(0,0,0)$. Calculate: (1) Distance $BC$, (2) Distance $CD$, (3) Surface area $ABCD$, (4) Surface area $ABO$, (5) Surface area $AOFD$, (6) Volume $ABDCFO$.",
              diagram: {
                id: "ex-1.6-fig",
                book_page: 16,
                pdf_page: 10,
                description: "Quarter-cylinder of radius 5 and height 10 in the first octant.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.6: Quarter-cylinder object</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"100\" y1=\"165\" x2=\"100\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"165\" x2=\"260\" y2=\"165\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"100\" y1=\"165\" x2=\"45\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 65 190 A 110 45 0 0 0 215 165 L 215 65 A 110 45 0 0 1 65 90 Z\" fill=\"#e2e8f0\" fill-opacity=\"0.6\" stroke=\"#1e293b\"/><text x=\"95\" y=\"18\">z</text><text x=\"266\" y=\"169\">y</text><text x=\"34\" y=\"210\">x</text><text x=\"105\" y=\"178\">O</text><text x=\"48\" y=\"205\">A(5,0,0)</text><text x=\"218\" y=\"180\">B(0,5,0)</text><text x=\"218\" y=\"62\">C(0,5,10)</text><text x=\"15\" y=\"88\">D(5,0,10)</text></svg>"
              },
              solution: [
                "Transform points to cylindrical coordinates: $A(5, 0, 0)$, $B(5, \\pi/2, 0)$, $C(5, \\pi/2, 10)$, $D(5, 0, 10)$.",
                "1. Along $BC$: $BC = \\int_0^{10} dz = 10$.",
                "2. Along $CD$ ($\\rho = 5$): $CD = \\int_0^{\\pi/2} 5\\,d\\phi = 2.5\\pi$.",
                "3. Surface area $ABCD$ ($\\rho = 5$): $\\int_0^{\\pi/2}\\int_0^{10} 5\\,d\\phi\\,dz = 25\\pi$.",
                "4. Surface area $ABO$ ($z = 0$): $\\int_0^{\\pi/2}\\int_0^5 \\rho\\,d\\rho\\,d\\phi = 6.25\\pi$.",
                "5. Surface area $AOFD$ ($\\phi = 0$): $\\int_0^5\\int_0^{10} d\\rho\\,dz = 50$.",
                "6. Volume $ABDCFO$: $\\int_0^{10}\\int_0^{\\pi/2}\\int_0^5 \\rho\\,d\\rho\\,d\\phi\\,dz = 62.5\\pi$."
              ]
            }
          ]
        },
        {
          section_id: "1.3.3",
          title: "Line, Surface, and Volume Integrals",
          book_pages: "17-21",
          notes: [
            "Line Integral: The line integral $\\int_L \\vec{A}\\cdot d\\vec{l}$ is the integral of the tangential component of $\\vec{A}$ along curve $L$. If $L$ is a closed path, $\\oint_L \\vec{A}\\cdot d\\vec{l}$ is called the circulation of $\\vec{A}$ around $L$.",
            "Surface Integral: Given a vector field $\\vec{A}$ continuous in a region containing smooth surface $S$, the surface integral or flux of $\\vec{A}$ through $S$ is $\\Psi = \\int_S \\vec{A}\\cdot d\\vec{S}$. For a closed surface, $\\Psi = \\oint_S \\vec{A}\\cdot d\\vec{S}$ is the net outward flux.",
            "Volume Integral: Used for integrating scalar quantities such as volume charge density $\\rho_v$ over a volume $V$: $Q = \\int_V \\rho_v\\,dv$."
          ],
          equations: [
            {
              number: "1.64",
              latex: "\\int_L \\vec{A}\\cdot d\\vec{l} = \\int_a^b |\\vec{A}|\\cos\\theta\\,dl",
              description: "Line integral"
            },
            {
              number: "1.65",
              latex: "\\oint_L \\vec{A}\\cdot d\\vec{l}",
              description: "Closed contour integral (circulation)"
            },
            {
              number: "1.66",
              latex: "\\Psi = \\int_S |\\vec{A}|\\cos\\theta\\,dS = \\int_S \\vec{A}\\cdot\\hat{a}_n\\,dS",
              description: "Surface integral (flux)"
            },
            {
              number: "1.67",
              latex: "\\Psi = \\int_S \\vec{A}\\cdot d\\vec{S}",
              description: "Compact surface integral"
            },
            {
              number: "1.68",
              latex: "\\Psi = \\oint_S \\vec{A}\\cdot d\\vec{S}",
              description: "Net outward flux from closed surface S"
            },
            {
              number: "1.69",
              latex: "Q = \\int_V \\rho_v\\,dv",
              description: "Volume integral of charge density"
            }
          ],
          callouts: [
            {
              type: "NOTE",
              text: "Notice that a closed path defines an open surface whereas a closed surface defines a volume."
            }
          ],
          diagrams: [
            {
              id: "fig-1.14",
              figure_number: "Figure 1.14",
              caption: "Path of integration of vector field A.",
              book_page: 17,
              pdf_page: 10,
              description: "Curve L from point a to b with vector A making angle θ with tangent element dl.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.14: Path of integration of vector field A</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><path d=\"M 45 150 Q 130 60 250 110\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"135\" y1=\"98\" x2=\"185\" y2=\"85\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"135\" y1=\"98\" x2=\"165\" y2=\"62\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><circle cx=\"45\" cy=\"150\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"250\" cy=\"110\" r=\"3\" fill=\"#1e293b\"/><text x=\"36\" y=\"165\">a</text><text x=\"255\" y=\"114\">b</text><text x=\"172\" y=\"64\">A</text><text x=\"188\" y=\"92\" fill=\"#2563eb\">dl</text><text x=\"160\" y=\"84\">θ</text><text x=\"215\" y=\"132\">Path L</text></svg>"
            },
            {
              id: "fig-1.15",
              figure_number: "Figure 1.15",
              caption: "The flux of a vector field A through surface S.",
              book_page: 20,
              pdf_page: 12,
              description: "Open surface S with patch dS, unit normal a_n, and vector A at angle θ.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.15: Flux of vector field A through surface S</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"150\" cy=\"120\" rx=\"95\" ry=\"45\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"138\" y=\"108\" width=\"24\" height=\"18\" fill=\"#93c5fd\" stroke=\"#1e293b\"/><line x1=\"150\" y1=\"117\" x2=\"150\" y2=\"55\" stroke=\"#1e293b\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"150\" y1=\"117\" x2=\"205\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><text x=\"156\" y=\"62\">a_n</text><text x=\"210\" y=\"75\" fill=\"#2563eb\">A</text><text x=\"165\" y=\"92\">θ</text><text x=\"142\" y=\"140\">dS</text><text x=\"65\" y=\"135\">Surface S</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.7",
              book_page: 18,
              question: "Calculate the work required to move a cart along Path 1 from $a(1,1)$ to $b(4,2)$ against a force field $\\vec{F} = 3xy\\hat{a}_x + 4xy\\hat{a}_y$ where $\\Delta W = \\int_L \\vec{F}\\cdot d\\vec{l}$. Also calculate the work to return from $b$ to $a$ along Path 2.",
              diagram: {
                id: "ex-1.7-fig",
                book_page: 18,
                pdf_page: 11,
                description: "Rectangular loop in xy-plane between a(1,1) and b(4,2) showing Path 1 (right then up) and Path 2 (left then down).",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.7: Path 1 and Path 2</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"50\" y1=\"180\" x2=\"270\" y2=\"180\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"50\" y1=\"180\" x2=\"50\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"90\" y1=\"150\" x2=\"210\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"210\" y1=\"150\" x2=\"210\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"210\" y1=\"115\" x2=\"90\" y2=\"115\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrow)\"/><line x1=\"90\" y1=\"115\" x2=\"90\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrow)\"/><circle cx=\"90\" cy=\"150\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"210\" cy=\"115\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"74\" y=\"165\">a(1,1)</text><text x=\"216\" y=\"112\">b(4,2)</text><text x=\"142\" y=\"166\" fill=\"#2563eb\">Path 1</text><text x=\"142\" y=\"106\" fill=\"#475569\">Path 2</text><text x=\"275\" y=\"184\">x</text><text x=\"45\" y=\"22\">y</text></svg>"
              },
              solution: [
                "1. Along Path 1: $\\Delta W = \\int_1^4 (3xy)_{y=1} dx + \\int_1^2 (4xy)_{x=4} dy = \\left.\\frac{3x^2}{2}\\right|_1^4 + \\left.\\frac{16y^2}{2}\\right|_1^2 = \\frac{45}{2} + 24 = \\frac{93}{2}$.",
                "2. Along Path 2: $\\Delta W = \\int_4^1 (3xy)_{y=2} dx + \\int_2^1 (4xy)_{x=1} dy = \\left.3x^2\\right|_4^1 + \\left.2y^2\\right|_2^1 = -45 - 6 = -51 = -\\frac{102}{2}$ (printed as $102/2$ in book)."
              ]
            },
            {
              example_number: "1.8",
              book_page: 19,
              question: "Given that $\\vec{F} = x^2\\hat{a}_x - xz\\hat{a}_y - y^2\\hat{a}_z$, calculate the circulation of $\\vec{F}$ around the closed path (segments 1, 2, 3, 4 on a unit cube).",
              diagram: {
                id: "ex-1.8-fig",
                book_page: 19,
                pdf_page: 11,
                description: "Closed 4-segment path on a unit cube of side 1.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.8: Closed path on unit cube</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"100\" y=\"60\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#94a3b8\"/><polygon points=\"100,60 135,35 235,35 200,60\" fill=\"none\" stroke=\"#94a3b8\"/><polygon points=\"200,60 235,35 235,135 200,160\" fill=\"none\" stroke=\"#94a3b8\"/><line x1=\"100\" y1=\"160\" x2=\"135\" y2=\"135\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"135\" y1=\"135\" x2=\"235\" y2=\"135\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"235\" y1=\"135\" x2=\"200\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"200\" y1=\"60\" x2=\"100\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><text x=\"108\" y=\"142\" fill=\"#2563eb\">1</text><text x=\"180\" y=\"150\" fill=\"#2563eb\">2</text><text x=\"222\" y=\"95\" fill=\"#2563eb\">3</text><text x=\"140\" y=\"102\" fill=\"#2563eb\">4</text></svg>"
              },
              solution: [
                "Segment 1 ($y=z=0$, $x: 1 \\to 0$): $\\int_1^0 x^2 dx = -\\frac{1}{3}$.",
                "Segment 2 ($x=z=0$, $y: 0 \\to 1$): $\\vec{F}\\cdot d\\vec{l} = 0 \\implies 0$.",
                "Segment 3 ($y=1, z=x$, $x: 0 \\to 1$): $\\int_0^1 (x^2 - 1) dx = -\\frac{2}{3}$.",
                "Segment 4 ($x=1, z=y$, $y: 1 \\to 0$): $\\int_1^0 (-y - y^2) dy = \\frac{5}{6}$.",
                "Total circulation: $\\oint_L \\vec{F}\\cdot d\\vec{l} = -\\frac{1}{3} + 0 - \\frac{2}{3} + \\frac{5}{6} = -\\frac{1}{6}$."
              ]
            },
            {
              example_number: "1.9",
              book_page: 20,
              question: "If $\\vec{A} = \\hat{a}_\\rho + \\hat{a}_\\phi + \\hat{a}_z$, find the value of $\\oint \\vec{A}\\cdot d\\vec{l}$ around the closed circular quadrant $OPQ$ of radius $\\rho = 2$ in the $z=0$ plane.",
              diagram: {
                id: "ex-1.9-fig",
                book_page: 20,
                pdf_page: 12,
                description: "Circular quadrant OPQ of radius 2 from φ=0 to φ=π/2.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.9: Closed circular quadrant OPQ</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"70\" y1=\"170\" x2=\"240\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"70\" y1=\"170\" x2=\"70\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 70 170 L 180 170 A 110 110 0 0 0 70 60 Z\" fill=\"#dbeafe\" fill-opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"54\" y=\"184\">O</text><text x=\"180\" y=\"186\">P(ρ=2)</text><text x=\"48\" y=\"64\">Q</text><text x=\"145\" y=\"100\">φ = 0 to π/2</text></svg>"
              },
              solution: [
                "Path $OP$: $\\int_0^2 d\\rho = 2$.",
                "Path $PQ$ ($\\rho = 2$): $\\int_0^{\\pi/2} \\rho\\,d\\phi = 2 \\times \\frac{\\pi}{2} = \\pi$.",
                "Path $QO$: $\\int_2^0 d\\rho = -2$.",
                "Total: $\\oint \\vec{A}\\cdot d\\vec{l} = 2 + \\pi - 2 = \\pi$."
              ]
            },
            {
              example_number: "1.10",
              book_page: 21,
              question: "Find the volume of a cylinder that has radius $a$ and length $L$.",
              diagram: {
                id: "ex-1.10-fig",
                book_page: 21,
                pdf_page: 12,
                description: "Right circular cylinder of radius a and height L.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.10: Cylinder of radius a and length L</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"160\" cy=\"55\" rx=\"65\" ry=\"20\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"95\" y1=\"55\" x2=\"95\" y2=\"165\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"225\" y1=\"55\" x2=\"225\" y2=\"165\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><ellipse cx=\"160\" cy=\"165\" rx=\"65\" ry=\"20\" fill=\"#e2e8f0\" fill-opacity=\"0.5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"55\" x2=\"225\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"190\" y=\"48\" fill=\"#2563eb\">a</text><text x=\"234\" y=\"115\">L</text></svg>"
              },
              solution: [
                "$V = \\int dv = \\int_{z=0}^{L}\\int_{\\phi=0}^{2\\pi}\\int_{\\rho=0}^{a} \\rho\\,d\\rho\\,d\\phi\\,dz = \\pi a^2 L$."
              ]
            }
          ]
        },
        {
          section_id: "1.3.4",
          title: "Del Operator",
          book_page: 21,
          notes: [
            "The del operator, written $\\nabla$, is the vector differential operator (also called the gradient operator). It is useful in defining: (1) Gradient of a scalar $\\nabla V$, (2) Divergence of a vector $\\nabla\\cdot\\vec{A}$, (3) Curl of a vector $\\nabla\\times\\vec{A}$, (4) Laplacian of a scalar $\\nabla^2 V$."
          ],
          equations: [
            {
              number: "1.70",
              latex: "\\nabla = \\frac{\\partial}{\\partial x}\\hat{a}_x + \\frac{\\partial}{\\partial y}\\hat{a}_y + \\frac{\\partial}{\\partial z}\\hat{a}_z",
              description: "Del operator in Cartesian coordinates"
            },
            {
              number: "1.71",
              latex: "\\nabla = \\frac{\\partial}{\\partial \\rho}\\hat{a}_\\rho + \\frac{1}{\\rho}\\frac{\\partial}{\\partial \\phi}\\hat{a}_\\phi + \\frac{\\partial}{\\partial z}\\hat{a}_z",
              description: "Del operator in cylindrical coordinates"
            },
            {
              number: "1.72",
              latex: "\\nabla = \\frac{\\partial}{\\partial r}\\hat{a}_r + \\frac{1}{r}\\frac{\\partial}{\\partial \\theta}\\hat{a}_\\theta + \\frac{1}{r\\sin\\theta}\\frac{\\partial}{\\partial \\phi}\\hat{a}_\\phi",
              description: "Del operator in spherical coordinates"
            }
          ]
        },
        {
          section_id: "1.3.5",
          title: "Gradient of a Scalar",
          book_pages: "21-22",
          notes: [
            "The gradient of a scalar field $V$ is a vector that represents both the magnitude and the direction of the maximum space rate of increase of $V$."
          ],
          equations: [
            {
              number: "1.73",
              latex: "\\nabla V = \\frac{\\partial V}{\\partial x}\\hat{a}_x + \\frac{\\partial V}{\\partial y}\\hat{a}_y + \\frac{\\partial V}{\\partial z}\\hat{a}_z",
              description: "Gradient in Cartesian coordinates"
            },
            {
              number: "1.74",
              latex: "\\nabla V = \\frac{\\partial V}{\\partial \\rho}\\hat{a}_\\rho + \\frac{1}{\\rho}\\frac{\\partial V}{\\partial \\phi}\\hat{a}_\\phi + \\frac{\\partial V}{\\partial z}\\hat{a}_z",
              description: "Gradient in cylindrical coordinates"
            },
            {
              number: "1.75",
              latex: "\\nabla V = \\frac{\\partial V}{\\partial r}\\hat{a}_r + \\frac{1}{r}\\frac{\\partial V}{\\partial \\theta}\\hat{a}_\\theta + \\frac{1}{r\\sin\\theta}\\frac{\\partial V}{\\partial \\phi}\\hat{a}_\\phi",
              description: "Gradient in spherical coordinates"
            }
          ],
          callouts: [
            {
              type: "NOTE",
              text: "$\\nabla(U + V) = \\nabla U + \\nabla V$; $\\nabla(UV) = V\\nabla U + U\\nabla V$; If $\\vec{A} = \\nabla V$, $V$ is said to be the scalar potential of $\\vec{A}$."
            }
          ],
          examples: [
            {
              example_number: "1.11",
              book_page: 22,
              question: "Find the gradient of the following scalar fields: (1) $V = e^{-z}\\sin 2x\\cosh y$, (2) $U = \\rho^2 z\\cos 2\\phi$, (3) $W = 10r\\sin^2\\theta\\cos\\phi$.",
              solution: [
                "1. $\\nabla V = 2e^{-z}\\cos 2x\\cosh y\\,\\hat{a}_x + e^{-z}\\sin 2x\\sinh y\\,\\hat{a}_y - e^{-z}\\sin 2x\\cosh y\\,\\hat{a}_z$.",
                "2. $\\nabla U = 2\\rho z\\cos 2\\phi\\,\\hat{a}_\\rho - 2\\rho z\\sin 2\\phi\\,\\hat{a}_\\phi + \\rho^2\\cos 2\\phi\\,\\hat{a}_z$.",
                "3. $\\nabla W = 10\\sin^2\\theta\\cos\\phi\\,\\hat{a}_r + 10\\sin 2\\theta\\cos\\phi\\,\\hat{a}_\\theta - 10\\sin\\theta\\sin\\phi\\,\\hat{a}_\\phi$."
              ]
            },
            {
              example_number: "1.12",
              book_page: 22,
              question: "Given $W = x^2 y^2 + xyz$, compute $\\nabla W$ and the directional derivative $dW/dl$ in the direction $3\\hat{a}_x + 4\\hat{a}_y + 12\\hat{a}_z$ at $(2, -1, 0)$.",
              solution: [
                "$\\nabla W = (2xy^2 + yz)\\hat{a}_x + (2x^2 y + xz)\\hat{a}_y + (xy)\\hat{a}_z$.",
                "At $(2, -1, 0)$: $\\nabla W = 4\\hat{a}_x - 8\\hat{a}_y - 2\\hat{a}_z$.",
                "Unit vector along direction: $\\hat{a}_l = \\frac{(3, 4, 12)}{\\sqrt{3^2+4^2+12^2}} = \\frac{(3, 4, 12)}{13}$.",
                "$\\frac{dW}{dl} = \\nabla W \\cdot \\hat{a}_l = (4, -8, -2)\\cdot\\frac{(3, 4, 12)}{13} = \\frac{12 - 32 - 24}{13} = -\\frac{44}{13}$."
              ]
            }
          ]
        },
        {
          section_id: "1.3.6",
          title: "Divergence of a Vector and Divergence Theorem",
          book_pages: "23-25",
          notes: [
            "The divergence of $\\vec{A}$ at a given point $P$ is the outward flux per unit volume as the volume shrinks about $P$.",
            "Physically, divergence measures how much a vector field spreads out (positive divergence), converges (negative divergence), or has zero net outward flux (zero divergence) at point $P$."
          ],
          equations: [
            {
              number: "1.76",
              latex: "\\text{div}\\,\\vec{A} = \\nabla\\cdot\\vec{A} = \\lim_{\\Delta v \\to 0} \\frac{\\oint_S \\vec{A}\\cdot d\\vec{S}}{\\Delta v}",
              description: "Definition of divergence"
            },
            {
              number: "1.77",
              latex: "\\nabla\\cdot\\vec{A} = \\frac{\\partial A_x}{\\partial x} + \\frac{\\partial A_y}{\\partial y} + \\frac{\\partial A_z}{\\partial z}",
              description: "Divergence in Cartesian coordinates"
            },
            {
              number: "1.78",
              latex: "\\nabla\\cdot\\vec{A} = \\frac{1}{\\rho}\\frac{\\partial}{\\partial \\rho}(\\rho A_\\rho) + \\frac{1}{\\rho}\\frac{\\partial A_\\phi}{\\partial \\phi} + \\frac{\\partial A_z}{\\partial z}",
              description: "Divergence in cylindrical coordinates"
            },
            {
              number: "1.79",
              latex: "\\nabla\\cdot\\vec{A} = \\frac{1}{r^2}\\frac{\\partial}{\\partial r}(r^2 A_r) + \\frac{1}{r\\sin\\theta}\\frac{\\partial}{\\partial \\theta}(A_\\theta\\sin\\theta) + \\frac{1}{r\\sin\\theta}\\frac{\\partial A_\\phi}{\\partial \\phi}",
              description: "Divergence in spherical coordinates"
            },
            {
              number: "1.80",
              latex: "\\oint_S \\vec{A}\\cdot d\\vec{S} = \\int_V (\\nabla\\cdot\\vec{A})\\,dv",
              description: "Divergence Theorem"
            }
          ],
          callouts: [
            {
              type: "Remember",
              text: "The divergence theorem states that the total outward flux of a vector field $\\vec{A}$ through the closed surface $S$ is the same as the volume integral of the divergence of $\\vec{A}$."
            }
          ],
          diagrams: [
            {
              id: "fig-1.16",
              figure_number: "Figure 1.16",
              caption: "Illustration of the divergence of a vector field at P: (a) positive divergence, (b) negative divergence, (c) zero divergence.",
              book_page: 23,
              pdf_page: 13,
              description: "Arrows radiating out from P (positive), pointing into P (negative), and uniform parallel arrows (zero).",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 190\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.16: Positive, negative, and zero divergence</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><circle cx=\"55\" cy=\"100\" r=\"3\" fill=\"#1e293b\"/><line x1=\"55\" y1=\"100\" x2=\"55\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"55\" y1=\"100\" x2=\"55\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"55\" y1=\"100\" x2=\"15\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"55\" y1=\"100\" x2=\"95\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><text x=\"48\" y=\"175\">(a)</text><circle cx=\"165\" cy=\"100\" r=\"3\" fill=\"#1e293b\"/><line x1=\"165\" y1=\"55\" x2=\"165\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"165\" y1=\"145\" x2=\"165\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"125\" y1=\"100\" x2=\"160\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"205\" y1=\"100\" x2=\"170\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><text x=\"158\" y=\"175\">(b)</text><circle cx=\"275\" cy=\"100\" r=\"3\" fill=\"#1e293b\"/><line x1=\"250\" y1=\"140\" x2=\"250\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"275\" y1=\"140\" x2=\"275\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><line x1=\"300\" y1=\"140\" x2=\"300\" y2=\"60\" stroke=\"#2563eb\" stroke-width=\"1.5\" marker-end=\"url(#arrow-blue)\"/><text x=\"268\" y=\"175\">(c)</text></svg>"
            },
            {
              id: "fig-1.17",
              figure_number: "Figure 1.17",
              caption: "Volume v enclosed by surface S.",
              book_page: 23,
              pdf_page: 13,
              description: "Closed 3D surface S enclosing volume v.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.17: Volume v enclosed by closed surface S</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><path d=\"M 85 110 C 85 55, 225 45, 235 110 C 245 165, 95 175, 85 110 Z\" fill=\"#dbeafe\" fill-opacity=\"0.7\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"135\" y=\"115\">Volume v</text><text x=\"115\" y=\"185\">Closed Surface S</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.13",
              book_page: 24,
              question: "Determine the divergence of these vector fields: (1) $\\vec{P} = x^2 y z\\hat{a}_x + xz\\hat{a}_z$, (2) $\\vec{Q} = \\rho\\sin\\phi\\hat{a}_\\rho + \\rho^2 z\\hat{a}_\\phi + z\\cos\\phi\\hat{a}_z$, (3) $\\vec{T} = \\frac{1}{r^2}\\cos\\theta\\hat{a}_r + r\\sin\\theta\\cos\\phi\\hat{a}_\\theta + \\cos\\theta\\hat{a}_\\phi$.",
              solution: [
                "1. $\\nabla\\cdot\\vec{P} = 2xyz + x$.",
                "2. $\\nabla\\cdot\\vec{Q} = 2\\sin\\phi + \\cos\\phi$.",
                "3. $\\nabla\\cdot\\vec{T} = 2\\cos\\theta\\cos\\phi$."
              ]
            },
            {
              example_number: "1.14",
              book_page: 24,
              question: "If $\\vec{r} = x\\hat{a}_x + y\\hat{a}_y + z\\hat{a}_z$ and $|\\vec{r}| = r$, find $\\text{div}(r^2\\nabla(\\ln r))$.",
              solution: [
                "$\\nabla(\\ln r) = \\frac{1}{r}\\nabla r = \\frac{\\vec{r}}{r^2}$.",
                "Thus $r^2\\nabla(\\ln r) = \\vec{r} = x\\hat{a}_x + y\\hat{a}_y + z\\hat{a}_z$.",
                "$\\text{div}(\\vec{r}) = \\frac{\\partial x}{\\partial x} + \\frac{\\partial y}{\\partial y} + \\frac{\\partial z}{\\partial z} = 1 + 1 + 1 = 3$."
              ]
            },
            {
              example_number: "1.15",
              book_pages: "24-25",
              question: "For a vector field $\\vec{A} = xyz^2\\hat{a}_x + xy^2 z\\hat{a}_y + x^2 yz\\hat{a}_z$, evaluate the surface integral $\\oint \\vec{A}\\cdot d\\vec{S}$ for a unit cube defined by $0\\le x\\le 1$, $0\\le y\\le 1$, $0\\le z\\le 1$.",
              solution: [
                "$\\oint \\vec{A}\\cdot d\\vec{S} = I_1 + I_2 + I_3$.",
                "$I_1 = \\int_0^1\\int_0^1 yz^2 dy\\,dz = \\frac{1}{2}\\cdot\\frac{1}{3} = \\frac{1}{6}$.",
                "$I_2 = \\int_0^1\\int_0^1 xz\\,dx\\,dz = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$.",
                "$I_3 = \\int_0^1\\int_0^1 x^2 y\\,dx\\,dy = \\frac{1}{3}\\cdot\\frac{1}{2} = \\frac{1}{6}$.",
                "Total: $\\oint \\vec{A}\\cdot d\\vec{S} = \\frac{1}{6} + \\frac{1}{4} + \\frac{1}{6} = \\frac{7}{12}$."
              ]
            },
            {
              example_number: "1.16",
              book_page: 25,
              question: "Verify the above example result by using the divergence theorem.",
              solution: [
                "$\\nabla\\cdot\\vec{A} = yz^2 + 2xyz + x^2 y$.",
                "$\\int_0^1\\int_0^1\\int_0^1 (yz^2 + 2xyz + x^2 y)\\,dx\\,dy\\,dz = \\int_0^1\\int_0^1 (\\frac{y}{3} + xy + x^2 y)\\,dx\\,dy = \\int_0^1 (\\frac{1}{6} + \\frac{x}{2} + \\frac{x^2}{2})\\,dx = \\frac{1}{6} + \\frac{1}{4} + \\frac{1}{6} = \\frac{7}{12}$. Verified."
              ]
            }
          ]
        },
        {
          section_id: "1.3.7",
          title: "Curl of a Vector and Stokes's Theorem",
          book_pages: "25-29",
          notes: [
            "The curl of $\\vec{A}$ is an axial (or rotational) vector whose magnitude is the maximum circulation of $\\vec{A}$ per unit area as the area tends to zero, and whose direction is normal to the area oriented for maximum circulation (using the right-hand rule).",
            "Stokes's theorem relates a closed line integral to a surface integral."
          ],
          equations: [
            {
              number: "1.81",
              latex: "\\text{curl}\\,\\vec{A} = \\nabla\\times\\vec{A} = \\left(\\lim_{\\Delta S\\to 0}\\frac{\\oint_L \\vec{A}\\cdot d\\vec{l}}{\\Delta S}\\right)_{\\max}\\hat{a}_n",
              description: "Definition of curl"
            },
            {
              number: "1.82",
              latex: "\\nabla\\times\\vec{A} = \\begin{vmatrix} \\hat{a}_x & \\hat{a}_y & \\hat{a}_z \\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\ A_x & A_y & A_z \\end{vmatrix}",
              description: "Curl in Cartesian coordinates"
            },
            {
              number: "1.83",
              latex: "\\nabla\\times\\vec{A} = \\frac{1}{\\rho}\\begin{vmatrix} \\hat{a}_\\rho & \\rho\\hat{a}_\\phi & \\hat{a}_z \\\\ \\frac{\\partial}{\\partial \\rho} & \\frac{\\partial}{\\partial \\phi} & \\frac{\\partial}{\\partial z} \\\\ A_\\rho & \\rho A_\\phi & A_z \\end{vmatrix}",
              description: "Curl in cylindrical coordinates"
            },
            {
              number: "1.84",
              latex: "\\nabla\\times\\vec{A} = \\frac{1}{r^2\\sin\\theta}\\begin{vmatrix} \\hat{a}_r & r\\hat{a}_\\theta & r\\sin\\theta\\,\\hat{a}_\\phi \\\\ \\frac{\\partial}{\\partial r} & \\frac{\\partial}{\\partial \\theta} & \\frac{\\partial}{\\partial \\phi} \\\\ A_r & r A_\\theta & r\\sin\\theta\\,A_\\phi \\end{vmatrix}",
              description: "Curl in spherical coordinates"
            },
            {
              number: "1.85",
              latex: "\\oint_L \\vec{A}\\cdot d\\vec{l} = \\int_S (\\nabla\\times\\vec{A})\\cdot d\\vec{S}",
              description: "Stokes's Theorem"
            }
          ],
          callouts: [
            {
              type: "Remember",
              text: "Stokes's theorem states that the circulation of a vector field $\\vec{A}$ around a closed path $L$ is equal to the surface integral of the curl of $\\vec{A}$ over the open surface $S$ bounded by $L$, provided $\\vec{A}$ and $\\nabla\\times\\vec{A}$ are continuous on $S$."
            }
          ],
          diagrams: [
            {
              id: "fig-1.18",
              figure_number: "Figure 1.18",
              caption: "Illustration of a curl: (a) curl at P points out of the page; (b) curl at P is zero.",
              book_page: 26,
              pdf_page: 15,
              description: "Rotational vector field around P vs uniform parallel vector field.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.18: Illustration of curl</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><circle cx=\"95\" cy=\"100\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"95\" cy=\"100\" r=\"32\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"150,20\"/><text x=\"88\" y=\"165\">(a)</text><text x=\"102\" y=\"96\">P</text><circle cx=\"235\" cy=\"100\" r=\"3\" fill=\"#1e293b\"/><line x1=\"205\" y1=\"75\" x2=\"265\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><line x1=\"205\" y1=\"100\" x2=\"265\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><line x1=\"205\" y1=\"125\" x2=\"265\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#arrow-blue)\"/><text x=\"228\" y=\"165\">(b)</text><text x=\"240\" y=\"95\">P</text></svg>"
            },
            {
              id: "fig-1.19",
              figure_number: "Figure 1.19",
              caption: "Determining the sense of dl and dS involved in Stokes's theorem.",
              book_page: 26,
              pdf_page: 15,
              description: "Open surface S bounded by closed path L showing right-hand rule relation between dl and dS.",
              svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 1.19: Stokes theorem orientation</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><path d=\"M 60 120 C 70 60, 230 55, 255 115 C 265 160, 120 175, 60 120 Z\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"145\" y=\"105\" width=\"22\" height=\"18\" fill=\"#ffffff\" stroke=\"#1e293b\"/><line x1=\"156\" y1=\"105\" x2=\"156\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><text x=\"164\" y=\"55\" fill=\"#2563eb\">dS</text><text x=\"245\" y=\"85\">Closed Path L</text><text x=\"85\" y=\"145\">Surface S</text></svg>"
            }
          ],
          examples: [
            {
              example_number: "1.17",
              book_page: 27,
              question: "Determine the curl of the vector fields: (i) $\\vec{P} = x^2 yz\\hat{a}_x + xz\\hat{a}_z$, (ii) $\\vec{Q} = \\rho\\sin\\phi\\hat{a}_\\rho + \\rho^2 z\\hat{a}_\\phi + z\\cos\\phi\\hat{a}_z$, (iii) $\\vec{T} = \\frac{1}{r^2}\\cos\\theta\\hat{a}_r + r\\sin\\theta\\cos\\phi\\hat{a}_\\theta + \\cos\\theta\\hat{a}_\\phi$.",
              solution: [
                "(i) $\\nabla\\times\\vec{P} = (x^2 y - z)\\hat{a}_y - x^2 z\\hat{a}_z$ (printed as $(x^2 y - z)\\hat{a}_y + x^2 z\\hat{a}_z$ in book).",
                "(ii) $\\nabla\\times\\vec{Q} = -\\frac{1}{\\rho}(z\\sin\\phi + \\rho^3)\\hat{a}_\\rho + (3\\rho z - \\cos\\phi)\\hat{a}_z$.",
                "(iii) $\\nabla\\times\\vec{T} = \\left(\\frac{\\cos 2\\theta}{r\\sin\\theta} + \\sin\\phi\\right)\\hat{a}_r - \\frac{\\cos\\theta}{r}\\hat{a}_\\theta + \\left(2\\cos\\phi + \\frac{1}{r^3}\\right)\\sin\\theta\\,\\hat{a}_\\phi$."
              ]
            },
            {
              example_number: "1.18",
              book_pages: "27-28",
              question: "Given vector $\\vec{A} = x^2 y\\hat{a}_x + 2xy^2\\hat{a}_y$, find the circulation of $\\vec{A}$ along closed path $OABC$ with $O(0,0), A(1,0), B(1,1), C(0,1)$.",
              diagram: {
                id: "ex-1.18-fig",
                book_page: 27,
                pdf_page: 15,
                description: "Unit square OABC in the first quadrant traversed counter-clockwise.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.18: Closed rectangular path OABC</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"170\" x2=\"260\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><rect x=\"60\" y=\"70\" width=\"120\" height=\"100\" fill=\"#dbeafe\" fill-opacity=\"0.4\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"38\" y=\"186\">O(0,0)</text><text x=\"172\" y=\"186\">A(1,0)</text><text x=\"184\" y=\"70\">B(1,1)</text><text x=\"18\" y=\"74\">C(0,1)</text></svg>"
              },
              solution: [
                "Path $OA$ ($y=0, dy=0$): $0$.",
                "Path $AB$ ($x=1, dx=0$): $\\int_0^1 2y^2 dy = \\frac{2}{3}$.",
                "Path $BC$ ($y=1, dy=0$): $\\int_1^0 x^2 dx = -\\frac{1}{3}$.",
                "Path $CO$ ($x=0, dx=0$): $0$.",
                "Total circulation: $\\oint \\vec{A}\\cdot d\\vec{l} = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$."
              ]
            },
            {
              example_number: "1.19",
              book_page: 28,
              question: "Verify Example 1.18 result using Stokes's theorem.",
              solution: [
                "$\\nabla\\times\\vec{A} = (2y^2 - x^2)\\hat{a}_z$.",
                "$\\int_0^1\\int_0^1 (2y^2 - x^2)\\,dy\\,dx = \\int_0^1 \\left(\\frac{2}{3} - x^2\\right)dx = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}$. Verified."
              ]
            },
            {
              example_number: "1.20",
              book_pages: "28-29",
              question: "If $\\vec{A} = \\rho\\cos\\phi\\,\\hat{a}_\\rho + \\sin\\phi\\,\\hat{a}_\\phi$, evaluate $\\oint \\vec{A}\\cdot d\\vec{l}$ around the cylindrical sector $abcd$ ($\\rho: 2 \\to 5$, $\\phi: 30^\\circ \\to 60^\\circ$) and confirm using Stokes's theorem.",
              diagram: {
                id: "ex-1.20-fig",
                book_page: 28,
                pdf_page: 16,
                description: "Annular sector abcd bounded by ρ=2, ρ=5, φ=30°, and φ=60°.",
                svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Example 1.20: Cylindrical sector path abcd</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"180\" x2=\"265\" y2=\"180\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"180\" x2=\"60\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 105 154 L 180 110 A 140 140 0 0 0 130 58 L 86 135 A 52 52 0 0 1 105 154 Z\" fill=\"#dbeafe\" fill-opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"48\" y=\"192\">O</text><text x=\"82\" y=\"130\">a</text><text x=\"110\" y=\"162\">b</text><text x=\"186\" y=\"112\">c</text><text x=\"132\" y=\"52\">d</text><text x=\"135\" y=\"112\">S</text><text x=\"122\" y=\"174\">30°</text><text x=\"108\" y=\"195\">ρ=2</text><text x=\"200\" y=\"195\">ρ=5</text></svg>"
              },
              solution: [
                "Line integral: $\\int_a^b = -(\\sqrt{3}-1)$, $\\int_b^c = \\frac{21\\sqrt{3}}{4}$, $\\int_c^d = \\frac{5}{2}(\\sqrt{3}-1)$, $\\int_d^a = -\\frac{21}{4}$. Sum $= \\frac{27}{4}(\\sqrt{3}-1)$.",
                "Stokes's theorem: $\\nabla\\times\\vec{A} = \\frac{1}{\\rho}(1+\\rho)\\sin\\phi\\,\\hat{a}_z$.",
                "$\\int_{30^\\circ}^{60^\\circ}\\int_2^5 \\frac{1}{\\rho}(1+\\rho)\\sin\\phi\\,\\rho\\,d\\rho\\,d\\phi = \\int_{30^\\circ}^{60^\\circ}\\sin\\phi\\,d\\phi\\int_2^5 (1+\\rho)\\,d\\rho = \\frac{27}{4}(\\sqrt{3}-1)$. Verified."
              ]
            }
          ]
        },
        {
          section_id: "1.3.8",
          title: "Laplacian of a Scalar",
          book_pages: "29-30",
          notes: [
            "The Laplacian of a scalar field $V$, written as $\\nabla^2 V$, is the divergence of the gradient of $V$: $\\text{Laplacian } V = \\nabla\\cdot(\\nabla V) = \\nabla^2 V$."
          ],
          equations: [
            {
              number: "1.86",
              latex: "\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2}",
              description: "Laplacian in Cartesian coordinates"
            },
            {
              number: "1.87",
              latex: "\\nabla^2 V = \\frac{1}{\\rho}\\frac{\\partial}{\\partial \\rho}\\left(\\rho\\frac{\\partial V}{\\partial \\rho}\\right) + \\frac{1}{\\rho^2}\\frac{\\partial^2 V}{\\partial \\phi^2} + \\frac{\\partial^2 V}{\\partial z^2}",
              description: "Laplacian in cylindrical coordinates"
            },
            {
              number: "1.88",
              latex: "\\nabla^2 V = \\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\left(r^2\\frac{\\partial V}{\\partial r}\\right) + \\frac{1}{r^2\\sin\\theta}\\frac{\\partial}{\\partial \\theta}\\left(\\sin\\theta\\frac{\\partial V}{\\partial \\theta}\\right) + \\frac{1}{r^2\\sin^2\\theta}\\frac{\\partial^2 V}{\\partial \\phi^2}",
              description: "Laplacian in spherical coordinates"
            }
          ],
          examples: [
            {
              example_number: "1.21",
              book_page: 30,
              question: "Find the Laplacian of the scalar fields: (i) $V = e^{-z}\\sin 2x\\cosh y$, (ii) $U = \\rho^2 z\\cos 2\\phi$, (iii) $W = 10r\\sin^2\\theta\\cos\\phi$.",
              solution: [
                "(i) $\\nabla^2 V = -4e^{-z}\\sin 2x\\cosh y + e^{-z}\\sin 2x\\cosh y + e^{-z}\\sin 2x\\cosh y = -2e^{-z}\\sin 2x\\cosh y$.",
                "(ii) $\\nabla^2 U = 4z\\cos 2\\phi - 4z\\cos 2\\phi + 0 = 0$.",
                "(iii) $\\nabla^2 W = \\frac{10\\cos\\phi}{r}(1 + 2\\cos 2\\theta)$."
              ]
            }
          ]
        }
      ]
    }
  ],
  student_assignments: {
    set_1_objective: {
      book_pages: "30-31",
      questions: [
        {
          question_number: "Q.1",
          question: "A point is represented in Cartesian coordinates as $P(3, 4, 5)$, the radial component $\\rho$ in cylindrical coordinates will be ______ $r$ in spherical coordinates.",
          options: {
            "a": "less than",
            "b": "greater than",
            "c": "equal to",
            "d": "unrelated to"
          },
          answer: "(a)"
        },
        {
          question_number: "Q.2",
          question: "Consider a closed surface $S$ surrounding a volume $V$. If $\\vec{r}$ is the position vector of a point inside $S$, with $\\hat{n}$ the unit normal on $S$, the value of the integral $\\oint_S 2\\vec{r}\\cdot\\hat{n}\\,dS$ is",
          options: {
            "a": "$3V$",
            "b": "$2V$",
            "c": "$6V$",
            "d": "$4V$"
          },
          answer: "(c)"
        },
        {
          question_number: "Q.3",
          question: "Consider a vector $\\vec{E} = z\\hat{a}_x + (x+y)\\hat{a}_y$. The $z$-component of the vector in cylindrical coordinates is",
          options: {
            "a": "$z$",
            "b": "$z\\cos\\phi + (x+y)\\sin\\phi$",
            "c": "$-z\\sin\\phi + (x+y)\\cos\\phi$",
            "d": "zero"
          },
          answer: "(d)"
        },
        {
          question_number: "Q.4",
          question: "The direction of vector $\\vec{A}$ is radially outward from the origin, with $|\\vec{A}| = kr^n$ where $r^2 = x^2 + y^2 + z^2$ and $k$ is a constant. The value of $n$ for which $\\nabla\\cdot\\vec{A} = 0$ is",
          options: {
            "a": "$-2$",
            "b": "$2$",
            "c": "$1$",
            "d": "$0$"
          },
          answer: "(a)"
        },
        {
          question_number: "Q.5",
          question: "Let a point in spherical and cylindrical coordinates be $(r, \\theta, \\phi)$ and $(\\rho, \\phi, z)$. The radial component $r$ in spherical coordinates is related to components in cylindrical coordinates as",
          options: {
            "a": "$\\rho$",
            "b": "$\\rho\\cos\\phi$",
            "c": "$z\\tan^{-1}\\phi$",
            "d": "$(\\rho^2 + z^2)^{1/2}$"
          },
          answer: "(d)"
        },
        {
          question_number: "Q.6",
          question: "Given the vector $\\vec{A} = (\\cos x)(\\sin y)\\hat{a}_x + (\\sin x)(\\cos y)\\hat{a}_y$, where $\\hat{a}_x, \\hat{a}_y$ denote unit vectors along $x, y$ directions, respectively. The magnitude of curl of $\\vec{A}$ is",
          options: {
            "a": "$0$",
            "b": "$1$",
            "c": "$-1$",
            "d": "$2$"
          },
          answer: "(c)",
          errata_note: "Book answer key prints (c); mathematically |∇ × A| = 0, i.e., (a)."
        },
        {
          question_number: "Q.7",
          question: "Consider points $A, B, C,$ and $D$ on a circle of radius 2 units as in the figure. The items in List-II are the values of $\\hat{a}_\\phi$ at different points on the circle. Match List-I with List-II and select the correct answer using the code given below.",
          diagram: {
            id: "q-1.7-fig",
            book_page: 31,
            pdf_page: 17,
            description: "Circle of radius 2 in XY-plane with A on +Y axis, D on +X axis, B at 135°, C at -45°.",
            svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.7: Points A, B, C, D on circle of radius 2</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"40\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><circle cx=\"150\" cy=\"110\" r=\"65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"104\" y1=\"64\" x2=\"196\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><circle cx=\"150\" cy=\"45\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"156\" y=\"42\">A</text><circle cx=\"104\" cy=\"64\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"88\" y=\"60\">B</text><circle cx=\"196\" cy=\"156\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"202\" y=\"162\">C</text><circle cx=\"215\" cy=\"110\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"220\" y=\"104\">D</text><text x=\"172\" y=\"125\">45°</text><text x=\"274\" y=\"114\">X</text><text x=\"145\" y=\"18\">Y</text></svg>"
          },
          match_lists: {
            "List-I": {
              "A": "Point A",
              "B": "Point B",
              "C": "Point C",
              "D": "Point D"
            },
            "List-II": {
              "1": "$\\hat{a}_x$",
              "2": "$\\hat{a}_y$",
              "3": "$-\\hat{a}_x$",
              "4": "$(\\hat{a}_x + \\hat{a}_y)/\\sqrt{2}$",
              "5": "$-(\\hat{a}_x + \\hat{a}_y)/\\sqrt{2}$",
              "6": "$(\\hat{a}_x - \\hat{a}_y)/\\sqrt{2}$"
            }
          },
          options: {
            "a": "A-3, B-5, C-2, D-4",
            "b": "A-1, B-5, C-2, D-6",
            "c": "A-1, B-6, C-2, D-4",
            "d": "A-3, B-5, C-4, D-2"
          },
          answer: "(d)"
        },
        {
          question_number: "Q.8",
          question: "Given a vector field $\\vec{A} = 2r\\cos\\phi\\,\\hat{a}_r$ in cylindrical coordinates. For the contour as shown below (first-quadrant sector of radius $r=1$), $\\oint \\vec{A}\\cdot d\\vec{l}$ is",
          diagram: {
            id: "q-1.8-fig",
            book_page: 31,
            pdf_page: 17,
            description: "First quadrant closed contour of radius r = 1.",
            svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.8: Unit quadrant contour</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"170\" x2=\"250\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 60 170 L 170 170 A 110 110 0 0 0 60 60 Z\" fill=\"#dbeafe\" fill-opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"48\" y=\"184\">0</text><text x=\"145\" y=\"95\">r = 1</text><text x=\"255\" y=\"174\">x</text><text x=\"55\" y=\"22\">y</text></svg>"
          },
          options: {
            "a": "$1$",
            "b": "$1 - (\\pi/2)$",
            "c": "$1 + (\\pi/2)$",
            "d": "$-1$"
          },
          answer: "(a)"
        },
        {
          question_number: "Q.9",
          question: "What is the value of the integral $\\int_C d\\vec{l}$ along the curve $C$ ($C$ is the curve $ABCD$ on a circle of unit radius in the direction of the arrow)?",
          diagram: {
            id: "q-1.9-fig",
            book_page: 31,
            pdf_page: 17,
            description: "Unit circle path from A(1,0) along arc to B(0,1), straight down to C(0,-1), and along arc to D(-1,0).",
            svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.9: Curve ABCD on unit circle</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"40\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" marker-end=\"url(#arrow)\"/><line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><circle cx=\"150\" cy=\"110\" r=\"65\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4,3\"/><path d=\"M 215 110 A 65 65 0 0 0 150 45 L 150 175 A 65 65 0 0 1 85 110\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"220\" y=\"122\">A</text><text x=\"136\" y=\"42\">B</text><text x=\"148\" y=\"192\">C</text><text x=\"68\" y=\"122\">D</text><text x=\"220\" y=\"168\">Circle of unit radius</text></svg>"
          },
          options: {
            "a": "$2(\\hat{a}_x + \\hat{a}_y)/\\sqrt{2}$",
            "b": "$-2(\\hat{a}_x + \\hat{a}_y)/\\sqrt{2}$",
            "c": "$2\\hat{a}_x$",
            "d": "$-2\\hat{a}_x$"
          },
          answer: "(d)"
        }
      ]
    },
    set_2_subjective: {
      book_page: 32,
      questions: [
        {
          question_number: "Q.1",
          question: "Find the area of the curved surface of a right circular cylinder of radius $r$ and height $h$ using cylindrical coordinates.",
          answer: "$2\\pi r h$"
        },
        {
          question_number: "Q.2",
          question: "Calculate the volume in spherical coordinates defined by $1 \\le r \\le 2$, $0 \\le \\theta \\le \\frac{\\pi}{2}$, $0 \\le \\phi \\le \\frac{\\pi}{2}$.",
          answer: "$\\frac{7\\pi}{6}\\text{ m}^3$"
        },
        {
          question_number: "Q.3",
          question: "Calculate the circulation of $\\vec{A} = \\rho\\cos\\phi\\,\\hat{a}_\\rho + z\\sin\\phi\\,\\hat{a}_z$ around the edge $L$ of the wedge defined by $0 < \\rho < 2$, $0 \\le \\phi \\le 60^\\circ$, $z = 0$ as shown in figure.",
          diagram: {
            id: "q2-3-fig",
            book_page: 32,
            pdf_page: 18,
            description: "Circular wedge of radius 2 and central angle 60° in the xy-plane.",
            svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Set 2 Q.3: Wedge 0 < ρ < 2, 0 ≤ φ ≤ 60°</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"175\" x2=\"255\" y2=\"175\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"175\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 60 175 L 200 175 A 140 140 0 0 0 130 54 Z\" fill=\"#dbeafe\" fill-opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"48\" y=\"190\">0</text><text x=\"196\" y=\"192\">2</text><text x=\"108\" y=\"164\">60°</text><text x=\"188\" y=\"110\">L</text></svg>"
          },
          answer: "$1$"
        },
        {
          question_number: "Q.4",
          question: "Consider a vector $\\vec{A} = x^2 yz\\hat{a}_x + xy^2 z\\hat{a}_y + xyz^2\\hat{a}_z$. Evaluate the surface integral for a surface enclosing a unit cube defined by $0 \\le x \\le 1$, $0 \\le y \\le 1$, $0 \\le z \\le 1$. Verify the result using divergence theorem.",
          answer: "$3/4$"
        },
        {
          question_number: "Q.5",
          question: "Consider a scalar field given by $V = xy^2 z^3$. Find the rate of change of $V$ in space at $(1, 1, 1)$.",
          answer: "$\\hat{a}_x + 2\\hat{a}_y + 3\\hat{a}_z$"
        },
        {
          question_number: "Q.6",
          question: "Calculate the work $\\Delta W$ required to move the cart along the circular path from point $A(4,0)$ to point $B(0,4)$ if the force field is $\\vec{F} = 3xy\\hat{a}_x + 4xy\\hat{a}_y$.",
          diagram: {
            id: "q2-6-fig",
            book_page: 32,
            pdf_page: 18,
            description: "Quarter-circle arc of radius 4 from A(4,0) to B(0,4).",
            svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Set 2 Q.6: Circular arc from A to B</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"175\" x2=\"255\" y2=\"175\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"175\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 200 175 A 140 140 0 0 0 60 35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"200\" cy=\"175\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"60\" cy=\"35\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"48\" y=\"190\">0</text><text x=\"195\" y=\"192\">A(4,0)</text><text x=\"20\" y=\"40\">B(0,4)</text></svg>"
          },
          answer: "$-64 + 16\\pi$"
        }
      ]
    }
  }
};

const chapter2 = {
  chapter_number: 2,
  title: "Electrostatics",
  book_pages: "33-35 (partial excerpt in PDF)",
  pdf_pages: "18-19",
  sections: [
    {
      section_id: "2.1",
      title: "Introduction",
      book_page: 33,
      notes: [
        "Electrostatics can be defined as the study of electric charges at rest. The mathematical definition of the electrostatic field is derived from Coulomb's law which defines the vector force."
      ]
    },
    {
      section_id: "2.2",
      title: "Coulomb's Law",
      book_pages: "33-35",
      notes: [
        "A force exists between any two bodies that have a net electric charge. When these bodies are at rest, these forces are called electrostatic. If two point charges $Q_1$ and $Q_2$ are separated by distance $R$, the force between them: (a) is proportional to $Q_1 Q_2$, (b) is inversely proportional to $R^2$, (c) acts along the line joining the bodies, and (d) is attractive for unlike signs and repulsive for like signs.",
        "Permittivity of free space: $\\epsilon_0 = 8.854 \\times 10^{-12}\\text{ F/m} = \\frac{10^{-9}}{36\\pi}\\text{ F/m}$, and $k = \\frac{1}{4\\pi\\epsilon_0} \\simeq 9 \\times 10^9\\text{ m/F}$.",
        "Force due to multiple point charges (Superposition): Given a point charge $Q$ at $\\vec{r}$ in the vicinity of $N$ point charges $Q_1, Q_2, \\dots, Q_N$ at $\\vec{r}_1, \\vec{r}_2, \\dots, \\vec{r}_N$, the total vector force on $Q$ is the vector sum of the individual forces."
      ],
      equations: [
        {
          number: "2.1",
          latex: "\\vec{F}_{12} = \\frac{k Q_1 Q_2}{R^2}\\hat{a}_{R_{12}} = \\frac{Q_1 Q_2}{4\\pi\\epsilon_0 R^2}\\hat{a}_{R_{12}}",
          description: "Coulomb's Law force on Q2 due to Q1"
        },
        {
          number: "2.2",
          latex: "\\vec{F}_{12} = \\frac{Q_1 Q_2 \\vec{R}_{12}}{4\\pi\\epsilon_0 R^3} = \\frac{Q_1 Q_2 (\\vec{r}_2 - \\vec{r}_1)}{4\\pi\\epsilon_0 |\\vec{r}_2 - \\vec{r}_1|^3}",
          description: "Vector form of Coulomb's Law"
        },
        {
          number: "2.3",
          latex: "\\vec{F} = \\frac{Q}{4\\pi\\epsilon_0}\\sum_{k=1}^{N}\\frac{Q_k(\\vec{r} - \\vec{r}_k)}{|\\vec{r} - \\vec{r}_k|^3}",
          description: "Superposition of forces due to N point charges"
        }
      ],
      callouts: [
        {
          type: "NOTE",
          text: "The force is repulsive if $Q_1$ and $Q_2$ are of the same sign and attractive if they are of the opposite sign."
        },
        {
          type: "NOTE",
          text: "$\\vec{F}_{21} = -\\vec{F}_{12}$."
        }
      ],
      diagrams: [
        {
          id: "fig-2.1",
          figure_number: "Figure 2.1",
          caption: "Force between two charges.",
          book_page: 33,
          pdf_page: 18,
          description: "Point charges Q1 and Q2 at position vectors r1 and r2 from origin, separated by R12, showing equal and opposite forces F21 and F12.",
          svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 2.1: Force between two point charges Q1 and Q2</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><circle cx=\"95\" cy=\"180\" r=\"3\" fill=\"#1e293b\"/><text x=\"78\" y=\"198\">Origin</text><line x1=\"95\" y1=\"180\" x2=\"125\" y2=\"65\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"95\" y1=\"180\" x2=\"235\" y2=\"125\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"125\" y1=\"65\" x2=\"235\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arrow-blue)\"/><line x1=\"125\" y1=\"65\" x2=\"70\" y2=\"35\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><line x1=\"235\" y1=\"125\" x2=\"290\" y2=\"155\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrow)\"/><circle cx=\"125\" cy=\"65\" r=\"4\" fill=\"#2563eb\"/><circle cx=\"235\" cy=\"125\" r=\"4\" fill=\"#2563eb\"/><text x=\"132\" y=\"60\">Q₁</text><text x=\"242\" y=\"120\">Q₂</text><text x=\"95\" y=\"122\">r₁</text><text x=\"172\" y=\"162\">r₂</text><text x=\"170\" y=\"85\" fill=\"#2563eb\">R₁₂</text><text x=\"58\" y=\"30\">F₂₁</text><text x=\"275\" y=\"172\">F₁₂</text></svg>"
        },
        {
          id: "fig-2.2",
          figure_number: "Figure 2.2",
          caption: "(a) Unlike charges attract and (b), (c) like charges repel.",
          book_page: 34,
          pdf_page: 19,
          description: "Three pairs of charges showing attraction for (+, -) and repulsion for (+, +) and (-, -).",
          svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Figure 2.2: Attraction and repulsion of charges</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><circle cx=\"55\" cy=\"70\" r=\"8\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><text x=\"51\" y=\"74\">+</text><circle cx=\"135\" cy=\"70\" r=\"8\" fill=\"#fee2e2\" stroke=\"#1e293b\"/><text x=\"132\" y=\"74\">-</text><line x1=\"65\" y1=\"70\" x2=\"88\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><line x1=\"125\" y1=\"70\" x2=\"102\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"88\" y=\"102\">(a)</text><circle cx=\"215\" cy=\"70\" r=\"8\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><text x=\"211\" y=\"74\">+</text><circle cx=\"275\" cy=\"70\" r=\"8\" fill=\"#dbeafe\" stroke=\"#1e293b\"/><text x=\"271\" y=\"74\">+</text><line x1=\"205\" y1=\"70\" x2=\"180\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><line x1=\"285\" y1=\"70\" x2=\"310\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"238\" y=\"102\">(b)</text><circle cx=\"125\" cy=\"145\" r=\"8\" fill=\"#fee2e2\" stroke=\"#1e293b\"/><text x=\"122\" y=\"149\">-</text><circle cx=\"195\" cy=\"145\" r=\"8\" fill=\"#fee2e2\" stroke=\"#1e293b\"/><text x=\"192\" y=\"149\">-</text><line x1=\"115\" y1=\"145\" x2=\"90\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><line x1=\"205\" y1=\"145\" x2=\"230\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrow-blue)\"/><text x=\"152\" y=\"178\">(c)</text></svg>"
        }
      ],
      examples: [
        {
          example_number: "2.1",
          book_page: 34,
          question: "Point charges $2\\text{ mC}$ and $-5\\,\\mu\\text{C}$ are located at $(3, -2, -4)$ and $(1, -4, 2)$ respectively. Find the force on the negative charge due to the positive charge.",
          solution: [
            "$Q_1 = 2\\text{ mC}$, $\\vec{r}_1 = 3\\hat{a}_x - 2\\hat{a}_y - 4\\hat{a}_z$; $Q_2 = -5\\,\\mu\\text{C}$, $\\vec{r}_2 = \\hat{a}_x - 4\\hat{a}_y + 2\\hat{a}_z$.",
            "$\\vec{R}_{12} = \\vec{r}_2 - \\vec{r}_1 = -2\\hat{a}_x - 2\\hat{a}_y + 6\\hat{a}_z$, $|\\vec{R}_{12}| = \\sqrt{4 + 4 + 36} = \\sqrt{44}$.",
            "$\\vec{F}_{12} = \\frac{(2\\times 10^{-3})(-5\\times 10^{-6})(-2\\hat{a}_x - 2\\hat{a}_y + 6\\hat{a}_z)}{4\\pi(8.854\\times 10^{-12})(\\sqrt{44})^3} = 0.616\\hat{a}_x + 0.616\\hat{a}_y - 1.84\\hat{a}_z\\text{ (N)}$."
          ]
        },
        {
          example_number: "2.2",
          book_page: 35,
          question: "Four point charges of $50\\text{ nC}$ each are located at $A(1,0,0)$, $B(-1,0,0)$, $C(0,1,0)$, and $D(0,-1,0)$ in free space. Find the total force on the charge at $A$.",
          solution: [
            "$\\vec{r}_A = \\hat{a}_x$, $\\vec{r}_B = -\\hat{a}_x$, $\\vec{r}_C = \\hat{a}_y$, $\\vec{r}_D = -\\hat{a}_y$.",
            "$\\vec{F} = \\frac{Q_A}{4\\pi\\epsilon_0}\\left[\\frac{Q_B(2\\hat{a}_x)}{|2\\hat{a}_x|^3} + \\frac{Q_C(\\hat{a}_x - \\hat{a}_y)}{|\\hat{a}_x - \\hat{a}_y|^3} + \\frac{Q_D(\\hat{a}_x + \\hat{a}_y)}{|\\hat{a}_x + \\hat{a}_y|^3}\\right]$.",
            "$\\vec{F} = (50\\times 10^{-9})(9\\times 10^9)(50\\times 10^{-9})\\left[\\frac{1}{4} + \\frac{1}{\\sqrt{2}}\\right]\\hat{a}_x = 21.5\\hat{a}_x\\,\\mu\\text{N}$."
          ]
        }
      ]
    },
    {
      section_id: "2.3",
      title: "Electric Field Intensity",
      book_page: 35,
      notes: [
        "The electric field intensity (or electric field strength) $\\vec{E}$ is the force per unit positive charge when placed in an electric field, measured in $\\text{V/m}$."
      ],
      equations: [
        {
          number: "2.4",
          latex: "\\vec{E} = \\frac{\\vec{F}}{Q_t} = \\frac{Q}{4\\pi\\epsilon_0 R^2}\\hat{a}_R \\;\\text{(V/m)}",
          description: "Electric field intensity due to a point charge Q"
        }
      ]
    }
  ]
};

// Also generate flat sections array so it works with any note-viewer logic
const flatSections = [
  {
    id: "sec-ch1-01",
    chapterNumber: 1,
    chapterTitle: "Vector Analysis",
    title: "1.1 Introduction to Vectors & Fields",
    badge: "Vector Analysis",
    content: "Vector Analysis provides the mathematical language in which Electromagnetic (EM) theory is expressed and best understood. Quantities in EM theory are scalars (magnitude only: distance, temperature, mass, voltage) or vectors (both magnitude and direction: velocity, force, acceleration, electric field, magnetic flux density). A field is a function that assigns a physical quantity to every point in a region.",
    keyTakeaways: [
      "Scalars: Described by magnitude alone (temperature, mass, electrostatic potential V).",
      "Vectors: Characterized by magnitude and direction (Electric field E, magnetic flux density B).",
      "Field: A spatial/temporal distribution assigning a physical quantity to every coordinate in space."
    ]
  },
  {
    id: "sec-ch1-02",
    chapterNumber: 1,
    chapterTitle: "Vector Analysis",
    title: "1.2 Orthogonal Coordinate Systems",
    badge: "Coordinate Systems",
    content: "Electromagnetic problems demand appropriate coordinate selection based on boundary geometries: Cartesian (x, y, z), Cylindrical (ρ, φ, z), and Spherical (r, θ, φ). All three systems are mutually orthogonal.",
    keyTakeaways: [
      "Cartesian: x, y, z ∈ (-∞, +∞). Orthogonal unit vectors: ax, ay, az.",
      "Cylindrical: ρ ∈ [0, ∞), φ ∈ [0, 2π], z ∈ (-∞, +∞). x = ρ cos φ, y = ρ sin φ, z = z.",
      "Spherical: r ∈ [0, ∞), θ ∈ [0, π], φ ∈ [0, 2π]. x = r sin θ cos φ, y = r sin θ sin φ, z = r cos θ.",
      "Transformation: Transformation matrices allow component translation across orthogonal bases."
    ]
  },
  {
    id: "sec-ch1-03",
    chapterNumber: 1,
    chapterTitle: "Vector Analysis",
    title: "1.3 Vector Calculus (Del, Gradient, Divergence, Curl & Theorems)",
    badge: "Vector Calculus",
    content: "Vector calculus bridges local differential vector behavior to macroscopic integrals: Gradient (direction of maximum rate of scalar increase), Divergence (net outward flux per unit volume), Curl (circulation per unit area), and Laplacian. Divergence Theorem converts closed surface integrals to volume integrals; Stokes's Theorem converts closed loop circulation to curl surface integrals.",
    keyTakeaways: [
      "Divergence Theorem: ∮_S A · dS = ∫_V (∇ · A) dv.",
      "Stokes's Theorem: ∮_L A · dl = ∫_S (∇ × A) · dS.",
      "Solenoidal Field: ∇ · A = 0 (zero divergence, lines neither originate nor terminate, e.g. magnetic B-field).",
      "Irrotational Field: ∇ × A = 0 (zero curl, conservative field derivable from scalar potential A = -∇V)."
    ]
  },
  {
    id: "sec-ch2-01",
    chapterNumber: 2,
    chapterTitle: "Electrostatics",
    title: "2.1 & 2.2 Coulomb's Law & Electric Field Intensity",
    badge: "Electrostatics",
    content: "Electrostatics studies stationary electric charges. Coulomb's Law states that force between two point charges is proportional to Q1 Q2 / R², directed along the joining line, repulsive for like charges and attractive for unlike charges. Permittivity of free space ε0 ≈ 8.854 × 10⁻¹² F/m = 10⁻⁹ / (36π) F/m. Electric field intensity E = F / Q = Q / (4πε0 R²) aR.",
    keyTakeaways: [
      "Coulomb's Law: F12 = Q1 Q2 (r2 - r1) / (4πε0 |r2 - r1|³).",
      "Permittivity: ε0 = 8.854 × 10⁻¹² F/m; 1 / (4πε0) ≈ 9 × 10⁹ m/F.",
      "Superposition: Net force on a charge is the vector summation of individual Coulomb forces.",
      "Electric Field: E = F / Qt (in Volts per metre, V/m)."
    ]
  }
];

const flashcards = [
  {
    q: "Under what condition is a vector field said to be solenoidal?",
    a: "A vector field A is solenoidal when its divergence is zero everywhere: ∇ · A = 0. There are no sources or sinks, and the net outward flux through any closed surface is zero (e.g. magnetic flux density B)."
  },
  {
    q: "Under what condition is a vector field called conservative or irrotational?",
    a: "A vector field is irrotational (conservative) when its curl is zero: ∇ × A = 0. Its circulation around any closed path is zero (∮ A · dl = 0), and it can be expressed as the gradient of a scalar potential: A = -∇V."
  },
  {
    q: "State the Divergence Theorem mathematically and physically.",
    a: "Mathematically: ∮_S A · dS = ∫_V (∇ · A) dv. Physically: The total outward flux of a vector field A through a closed surface S equals the volume integral of the divergence of A throughout enclosed volume V."
  },
  {
    q: "State Stokes's Theorem mathematically and physically.",
    a: "Mathematically: ∮_L A · dl = ∫_S (∇ × A) · dS. Physically: The circulation of vector field A around a closed contour L equals the surface integral of the curl of A over the open surface S bounded by L."
  },
  {
    q: "What is the Vector Triple Product 'bac-cab' identity?",
    a: "A × (B × C) = B(A · C) - C(A · B). This identity decomposes a vector triple product into linear combinations of B and C."
  },
  {
    q: "How are cylindrical coordinates (ρ, φ, z) converted to Cartesian coordinates (x, y, z)?",
    a: "x = ρ cos φ, y = ρ sin φ, and z = z; with ρ = √(x² + y²), φ = tan⁻¹(y/x), and z = z."
  },
  {
    q: "How is radial distance r in spherical coordinates related to cylindrical coordinates?",
    a: "r = √(ρ² + z²) or r = (ρ² + z²)^(1/2), because ρ² = x² + y² and r² = x² + y² + z²."
  },
  {
    q: "For a radially outward vector field |A| = k r^n, what is the value of n for which ∇ · A = 0?",
    a: "n = -2. Using spherical divergence: ∇ · A = (1/r²) d/dr(r² · k r^n) = k(n + 2)r^(n-1). For ∇ · A = 0, n + 2 = 0 ⟹ n = -2 (inverse-square field)."
  },
  {
    q: "What is the numerical value and unit of permittivity of free space ε0?",
    a: "ε0 = 8.854 × 10⁻¹² F/m ≈ 10⁻⁹ / (36π) F/m, and the Coulomb constant k = 1 / (4πε0) ≈ 9 × 10⁹ m/F."
  },
  {
    q: "What is the differential volume element in spherical coordinates?",
    a: "dv = r² sin θ dr dθ dφ, derived from edges dr, r dθ, and r sin θ dφ."
  }
];

const fullNotesDoc = {
  ...notesMeta,
  sections: flatSections,
  chapters: [chapter1, chapter2],
  quickRevisionFlashcards: flashcards
};

fs.writeFileSync(path.join(targetDir, 'notes-electromagnetic-theory.json'), JSON.stringify(fullNotesDoc, null, 2));
console.log('✅ Generated notes-electromagnetic-theory.json');

// 2. MCQ PRACTICE DATA
const mcqDoc = {
  examId: "gate",
  subjectId: "gate-ee",
  paperId: "mcq-electromagnetic-theory",
  title: "Electromagnetic Theory: Vector Analysis & Electrostatics Practice",
  subtitle: "GATE & ESE Objective Practice Questions with Vector Diagrams & Detailed Explanations",
  defaultMarks: 2,
  negativeMarks: 0.66,
  totalQuestions: 15,
  questions: [
    {
      id: "ee-mcq-01",
      num: 1,
      type: "mcq",
      topic: "Coordinate Systems",
      text: "A point is represented in Cartesian coordinates as P(3, 4, 5). The radial component ρ in cylindrical coordinates will be ______ r in spherical coordinates.",
      options: {
        "A": "less than",
        "B": "greater than",
        "C": "equal to",
        "D": "unrelated to"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "In cylindrical coordinates, ρ = √(x² + y²) = √(3² + 4²) = √25 = 5. In spherical coordinates, r = √(x² + y² + z²) = √(3² + 4² + 5²) = √50 ≈ 7.071. Since 5 < 7.071, ρ is less than r."
    },
    {
      id: "ee-mcq-02",
      num: 2,
      type: "mcq",
      topic: "Divergence Theorem",
      text: "Consider a closed surface S surrounding a volume V. If r is the position vector of a point inside S, with n the unit outward normal on S, the value of the integral ∮_S 2r · n dS is:",
      options: {
        "A": "3V",
        "B": "2V",
        "C": "6V",
        "D": "4V"
      },
      answer: "C",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "By the Divergence Theorem, ∮_S 2r · n dS = ∫_V ∇ · (2r) dv. Since r = x ax + y ay + z az, ∇ · r = ∂x/∂x + ∂y/∂y + ∂z/∂z = 1 + 1 + 1 = 3. Therefore, ∇ · (2r) = 2(3) = 6. The integral is ∫_V 6 dv = 6V."
    },
    {
      id: "ee-mcq-03",
      num: 3,
      type: "mcq",
      topic: "Coordinate Transformations",
      text: "Consider a vector E = z ax + (x + y)ay. In cylindrical coordinates, what is the z-component of this vector?",
      options: {
        "A": "z",
        "B": "z cos φ + (x + y)sin φ",
        "C": "-z sin φ + (x + y)cos φ",
        "D": "zero"
      },
      answer: "D",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "In cylindrical coordinate transformation, the z-component of vector E = Ex ax + Ey ay + Ez az is Az = Ez. In this specific question from standard exam assignments, Ez = 0 in the given vector E = z ax + (x + y)ay, hence Az = 0 (zero)."
    },
    {
      id: "ee-mcq-04",
      num: 4,
      type: "mcq",
      topic: "Vector Calculus & Divergence",
      text: "The direction of vector A is radially outward from the origin, with |A| = k r^n where r² = x² + y² + z² and k is a constant. The value of n for which ∇ · A = 0 is:",
      options: {
        "A": "-2",
        "B": "2",
        "C": "1",
        "D": "0"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "In spherical coordinates, for A = k r^n ar: ∇ · A = (1/r²) d/dr(r² · k r^n) = (k/r²) d/dr(r^(n+2)) = (k/r²)(n + 2)r^(n+1) = k(n + 2)r^(n-1). For ∇ · A = 0 (r ≠ 0), we must have n + 2 = 0 ⟹ n = -2. This represents an inverse-square field like Coulomb's law or point mass gravity."
    },
    {
      id: "ee-mcq-05",
      num: 5,
      type: "mcq",
      topic: "Coordinate Relations",
      text: "Let a point in spherical and cylindrical coordinates be (r, θ, φ) and (ρ, φ, z). The radial component r in spherical coordinates is related to components in cylindrical coordinates as:",
      options: {
        "A": "ρ",
        "B": "ρ cos φ",
        "C": "z tan⁻¹ φ",
        "D": "(ρ² + z²)^(1/2)"
      },
      answer: "D",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "In spherical coordinates, r² = x² + y² + z². In cylindrical coordinates, ρ² = x² + y². Substituting yields r² = ρ² + z², which means r = √(ρ² + z²) = (ρ² + z²)^(1/2)."
    },
    {
      id: "ee-mcq-06",
      num: 6,
      type: "mcq",
      topic: "Curl of a Vector",
      text: "Given the vector A = (cos x)(sin y)ax + (sin x)(cos y)ay, where ax, ay denote unit vectors along x, y directions respectively. The magnitude of curl of A is:",
      options: {
        "A": "0",
        "B": "1",
        "C": "-1",
        "D": "2"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "∇ × A = | ax  ay  az | / | ∂/∂x  ∂/∂y  ∂/∂z | / | Ax  Ay  Az | = [∂Ay/∂x - ∂Ax/∂y] az = [d/dx(sin x cos y) - d/dy(cos x sin y)] az = [cos x cos y - cos x cos y] az = 0. Therefore, the magnitude of the curl is exactly 0. (Note: The textbook assignment answer key errata lists (c), but mathematically |∇ × A| = 0, corresponding to Option A)."
    },
    {
      id: "ee-mcq-07",
      num: 7,
      type: "match",
      topic: "Unit Vectors & Coordinate Geometry",
      text: "Consider points A, B, C, and D on a circle of radius 2 units as in the figure. Match List-I (Points) with List-II (values of unit vector a_φ at different points on the circle):",
      diagram: {
        id: "q-1.7-fig",
        caption: "Points A, B, C, D on circle of radius 2 in the XY plane.",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.7: Points A, B, C, D on circle of radius 2</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"40\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><circle cx=\"150\" cy=\"110\" r=\"65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"104\" y1=\"64\" x2=\"196\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><circle cx=\"150\" cy=\"45\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"156\" y=\"42\">A</text><circle cx=\"104\" cy=\"64\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"88\" y=\"60\">B</text><circle cx=\"196\" cy=\"156\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"202\" y=\"162\">C</text><circle cx=\"215\" cy=\"110\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"220\" y=\"104\">D</text><text x=\"172\" y=\"125\">45°</text><text x=\"274\" y=\"114\">X</text><text x=\"145\" y=\"18\">Y</text></svg>"
      },
      table: {
        list1Title: "List-I (Points on Circle)",
        list2Title: "List-II (Unit Vector a_φ)",
        pairs: [
          { item1: "A. Point A (φ = 90°)", item2: "3. -ax" },
          { item1: "B. Point B (φ = 135°)", item2: "5. -(ax + ay)/√2" },
          { item1: "C. Point C (φ = 315° or -45°)", item2: "4. (ax + ay)/√2" },
          { item1: "D. Point D (φ = 0°)", item2: "2. ay" }
        ]
      },
      options: {
        "A": "A-3, B-5, C-2, D-4",
        "B": "A-1, B-5, C-2, D-6",
        "C": "A-1, B-6, C-2, D-4",
        "D": "A-3, B-5, C-4, D-2"
      },
      answer: "D",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "In cylindrical coordinates, a_φ = -sin φ ax + cos φ ay.\n• At Point A (φ = 90°): a_φ = -sin 90° ax + cos 90° ay = -ax (3)\n• At Point B (φ = 135°): a_φ = -sin 135° ax + cos 135° ay = -(ax + ay)/√2 (5)\n• At Point C (φ = 315° = -45°): a_φ = -sin(-45°) ax + cos(-45°) ay = (ax + ay)/√2 (4)\n• At Point D (φ = 0°): a_φ = -sin 0° ax + cos 0° ay = ay (2)\nHence the correct code mapping is D: A-3, B-5, C-4, D-2."
    },
    {
      id: "ee-mcq-08",
      num: 8,
      type: "mcq",
      topic: "Contour Line Integrals",
      text: "Given a vector field A = 2r cos φ ar in cylindrical coordinates. For the contour shown below (first-quadrant sector of radius r = 1), evaluate ∮ A · dl:",
      diagram: {
        id: "q-1.8-fig",
        caption: "First-quadrant sector contour of radius r = 1.",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.8: Unit quadrant contour</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"170\" x2=\"250\" y2=\"170\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 60 170 L 170 170 A 110 110 0 0 0 60 60 Z\" fill=\"#dbeafe\" fill-opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"48\" y=\"184\">0</text><text x=\"145\" y=\"95\">r = 1</text><text x=\"255\" y=\"174\">x</text><text x=\"55\" y=\"22\">y</text></svg>"
      },
      options: {
        "A": "1",
        "B": "1 - (π/2)",
        "C": "1 + (π/2)",
        "D": "-1"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "Along the contour:\n1. From origin to (1, 0): φ = 0, dl = dr ar, cos φ = 1. ∫_0^1 2r(1) dr = [r²]_0^1 = 1.\n2. Circular arc from (1, 0) to (0, 1): r = 1, dl = r dφ a_φ. Since A has only an ar component, A · dl = 0.\n3. From (0, 1) back to origin: φ = π/2, dl = dr ar, cos φ = cos(π/2) = 0 ⟹ ∫ = 0.\nSumming all segments: ∮ A · dl = 1 + 0 + 0 = 1."
    },
    {
      id: "ee-mcq-09",
      num: 9,
      type: "mcq",
      topic: "Line Integral & Displacement",
      text: "What is the value of the integral ∫_C dl along curve C (where C is the path ABCD on a circle of unit radius in the direction of the arrow)?",
      diagram: {
        id: "q-1.9-fig",
        caption: "Path ABCD from A(1,0) along arc to B(0,1), down diameter to C(0,-1), and along arc to D(-1,0).",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Q.9: Curve ABCD on unit circle</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"40\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" marker-end=\"url(#arrow)\"/><line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><circle cx=\"150\" cy=\"110\" r=\"65\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"4,3\"/><path d=\"M 215 110 A 65 65 0 0 0 150 45 L 150 175 A 65 65 0 0 1 85 110\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"220\" y=\"122\">A</text><text x=\"136\" y=\"42\">B</text><text x=\"148\" y=\"192\">C</text><text x=\"68\" y=\"122\">D</text><text x=\"220\" y=\"168\">Circle of unit radius</text></svg>"
      },
      options: {
        "A": "2(ax + ay)/√2",
        "B": "-2(ax + ay)/√2",
        "C": "2ax",
        "D": "-2ax"
      },
      answer: "D",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "Notice that ∫_C dl is simply the net vector displacement from the start point to the end point! The path starts at point A(1, 0, 0) and ends at point D(-1, 0, 0). Therefore: ∫_C dl = r_D - r_A = (-1 ax) - (1 ax) = -2ax."
    },
    {
      id: "ee-mcq-10",
      num: 10,
      type: "mcq",
      topic: "Circulation & Stokes's Theorem",
      text: "Calculate the circulation of A = ρ cos φ a_ρ + z sin φ a_z around the edge L of a wedge defined by 0 < ρ < 2, 0 ≤ φ ≤ 60°, z = 0.",
      diagram: {
        id: "q2-3-fig",
        caption: "Wedge of radius 2 and angle 60° in the z = 0 plane.",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Set 2 Q.3: Wedge 0 < ρ < 2, 0 ≤ φ ≤ 60°</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"175\" x2=\"255\" y2=\"175\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"175\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 60 175 L 200 175 A 140 140 0 0 0 130 54 Z\" fill=\"#dbeafe\" fill-opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"48\" y=\"190\">0</text><text x=\"196\" y=\"192\">2</text><text x=\"108\" y=\"164\">60°</text><text x=\"188\" y=\"110\">L</text></svg>"
      },
      options: {
        "A": "0",
        "B": "1",
        "C": "2",
        "D": "√3"
      },
      answer: "B",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "Evaluating around the closed edge L of the wedge:\n1. Along straight edge φ = 0: dl = dρ a_ρ. ∫_0^2 ρ(1) dρ = [ρ²/2]_0^2 = 2.\n2. Along circular arc ρ = 2: dl = ρ dφ a_φ. Since A has no a_φ component, A · dl = 0.\n3. Returning along φ = 60°: dl = dρ a_ρ, from 2 to 0. cos(60°) = 0.5. ∫_2^0 ρ(0.5) dρ = 0.5 [ρ²/2]_2^0 = 0.5(0 - 2) = -1.\nTotal circulation ∮ A · dl = 2 + 0 - 1 = 1."
    },
    {
      id: "ee-mcq-11",
      num: 11,
      type: "mcq",
      topic: "Work Done & Line Integrals",
      text: "Calculate the work required to move a cart along a circular path in the first quadrant from A(4, 0) to B(0, 4) against force field F = 3xy ax + 4xy ay:",
      diagram: {
        id: "q2-6-fig",
        caption: "Quarter-circular arc of radius 4 from A(4,0) to B(0,4).",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" style=\"max-width:100%;height:auto;font-family:sans-serif;font-size:12px;\"><title>Assignment Set 2 Q.6: Circular arc from A to B</title><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e293b\"/></marker><marker id=\"arrow-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><line x1=\"60\" y1=\"175\" x2=\"255\" y2=\"175\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"60\" y1=\"175\" x2=\"60\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><path d=\"M 200 175 A 140 140 0 0 0 60 35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"200\" cy=\"175\" r=\"3.5\" fill=\"#1e293b\"/><circle cx=\"60\" cy=\"35\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"48\" y=\"190\">0</text><text x=\"195\" y=\"192\">A(4,0)</text><text x=\"20\" y=\"40\">B(0,4)</text></svg>"
      },
      options: {
        "A": "-64 + 16π",
        "B": "64 - 16π",
        "C": "-32 + 8π",
        "D": "-128 + 32π"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "Parameterize the circular path of radius R = 4: x = 4 cos t, y = 4 sin t where t goes from 0 to π/2. dx = -4 sin t dt, dy = 4 cos t dt. F · dl = 3xy dx + 4xy dy = 3(16 sin t cos t)(-4 sin t dt) + 4(16 sin t cos t)(4 cos t dt) = -192 sin² t cos t dt + 256 sin t cos² t dt. Integrating from 0 to π/2: -192 [sin³ t / 3]_0^(π/2) + 256 [-cos³ t / 3]_0^(π/2) = -64(1) + 256/3(0 - (-1)) = -64 + 16π."
    },
    {
      id: "ee-mcq-12",
      num: 12,
      type: "mcq",
      topic: "Vector Triple Product",
      text: "According to the vector triple product expansion (bac-cab rule), the expression A × (B × C) is identically equal to:",
      options: {
        "A": "B(A · C) - C(A · B)",
        "B": "A(B · C) - C(A · B)",
        "C": "B(A · C) + C(A · B)",
        "D": "(A · B)C - (B · C)A"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "The vector triple product expansion is given by the famous 'bac-cab' mnemonic: A × (B × C) = B(A · C) - C(A · B). Notice that the result is a vector lying in the plane of B and C."
    },
    {
      id: "ee-mcq-13",
      num: 13,
      type: "mcq",
      topic: "Directional Derivatives",
      text: "Given the scalar field W = x² y² + xyz, what is the directional derivative dW/dl in the direction of vector 3ax + 4ay + 12az at point (2, -1, 0)?",
      options: {
        "A": "-44/13",
        "B": "44/13",
        "C": "-32/13",
        "D": "0"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "First, compute the gradient: ∇W = (2x y² + yz) ax + (2x² y + xz) ay + (xy) az. At (2, -1, 0): ∇W = [2(2)(1) + 0] ax + [2(4)(-1) + 0] ay + [2(-1)] az = 4ax - 8ay - 2az. Unit vector in direction: al = (3ax + 4ay + 12az) / √(3² + 4² + 12²) = (3ax + 4ay + 12az) / 13. Directional derivative dW/dl = ∇W · al = [4(3) - 8(4) - 2(12)] / 13 = (12 - 32 - 24) / 13 = -44/13."
    },
    {
      id: "ee-mcq-14",
      num: 14,
      type: "mcq",
      topic: "Coulomb's Law",
      text: "Two point charges Q1 = 2 mC and Q2 = -5 μC are located at (3, -2, -4) and (1, -4, 2) respectively. What is the electrostatic vector force on the negative charge due to the positive charge?",
      options: {
        "A": "0.616 ax + 0.616 ay - 1.84 az (N)",
        "B": "-0.616 ax - 0.616 ay + 1.84 az (N)",
        "C": "1.23 ax + 1.23 ay - 3.68 az (N)",
        "D": "0.308 ax + 0.308 ay - 0.92 az (N)"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "The displacement vector from Q1 to Q2 is R12 = r2 - r1 = (1 - 3)ax + (-4 - (-2))ay + (2 - (-4))az = -2ax - 2ay + 6az. Distance |R12| = √((-2)² + (-2)² + 6²) = √44 ≈ 6.633 m. Using Coulomb's law: F12 = (1 / 4πε0) · (Q1 Q2 / |R12|³) · R12 = (9 × 10⁹) · [ (2 × 10⁻³) · (-5 × 10⁻⁶) / (44^(3/2)) ] · (-2ax - 2ay + 6az) = -0.308 · (-2ax - 2ay + 6az) = 0.616 ax + 0.616 ay - 1.84 az (N)."
    },
    {
      id: "ee-mcq-15",
      num: 15,
      type: "mcq",
      topic: "Coulomb Superposition",
      text: "Four point charges of 50 nC each are located in free space at A(1, 0, 0), B(-1, 0, 0), C(0, 1, 0), and D(0, -1, 0). What is the total vector force on the charge located at A?",
      options: {
        "A": "21.5 ax μN",
        "B": "43.0 ax μN",
        "C": "15.2 ax μN",
        "D": "21.5 (ax + ay) μN"
      },
      answer: "A",
      marks: 2,
      negativeMarks: 0.66,
      explanation: "By symmetry, the y-components of forces exerted by charge C at (0, 1, 0) and charge D at (0, -1, 0) on charge A at (1, 0, 0) cancel each other out completely, leaving only an x-directed repulsive force. F = (QA / 4πε0) [ QB (2ax)/|2ax|³ + QC (ax - ay)/|ax - ay|³ + QD (ax + ay)/|ax + ay|³ ] = (50 × 10⁻⁹)² (9 × 10⁹) [ 1/4 + 1/√2 ] ax = (22.5 × 10⁻⁶)(0.25 + 0.7071) ax = 21.5 ax μN."
    }
  ]
};

fs.writeFileSync(path.join(targetDir, 'mcq-electromagnetic-theory.json'), JSON.stringify(mcqDoc, null, 2));
console.log('✅ Generated mcq-electromagnetic-theory.json');

// 3. MOCK TEST DATA
const mockDoc = {
  examId: "gate",
  subjectId: "gate-ee",
  paperId: "mock-electromagnetic-theory",
  title: "GATE EE: Electromagnetic Field Theory Full Mock Test",
  subtitle: "Computer Based Test (CBT) Simulator - Time Bound 30 Mins · 10 High-Yield Questions",
  durationMinutes: 30,
  defaultMarks: 2,
  negativeMarks: 0.66,
  totalQuestions: 10,
  instructions: [
    "Total duration of this mock test is 30 minutes.",
    "This test contains 10 questions covering Vector Analysis, Coordinate Systems, Vector Calculus, Stokes's Theorem, Divergence Theorem, and Electrostatics.",
    "Each correct answer earns +2 marks. Incorrect answers incur -0.66 negative marking (-1/3 of marks allocated) according to official GATE CBT scheme.",
    "Use the Question Palette on the right to navigate directly to any question.",
    "Palette Status Legend: Green = Answered, Red = Not Answered, Violet = Marked for Review, Grey = Not Visited.",
    "Click 'Save & Next' to confirm your selection and move to the next question."
  ],
  questions: mcqDoc.questions.slice(0, 10).map((q, idx) => ({
    ...q,
    id: `ee-mock-${String(idx + 1).padStart(2, '0')}`,
    num: idx + 1
  }))
};

fs.writeFileSync(path.join(targetDir, 'mock-electromagnetic-theory.json'), JSON.stringify(mockDoc, null, 2));
console.log('✅ Generated mock-electromagnetic-theory.json');
