export interface PublicationLinks {
  doi?: string
  arxiv?: string
  biorxiv?: string
  code?: string
  video?: string
  website?: string
}

export interface Publication {
  slug: string
  title: string
  authors: string
  proceeding: string
  year: number | null
  links: PublicationLinks
  hasPdf: boolean
  pdfPath: string
}

export const publications: Publication[] = [
  {
    "slug": "biondi-body-morphologies",
    "title": "Individual and Alzheimer’s disease-related differences in Biondi body amyloid 3-D morphologies in human choroid plexus epithelial cells",
    "authors": "Michael J. Neel, Todd J. Soo, Irene Nguyen, Natarsha Vukalovich, William Huang, Sam Ghahremani, Kimia Keshvardoost, Shuhao Chen, Zohaer Muttalib, Seongjoon Won, Sara Khan, Michael Phelan, Brett A. Johnson, Edwin S. Monuki",
    "proceeding": "bioRxiv preprint",
    "year": 2026,
    "links": {
      "biorxiv": "https://www.biorxiv.org/content/10.64898/2026.12.02.770912v1"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/biondi-body-morphologies.pdf"
  },
  {
    "slug": "biondi-body",
    "title": "Midlife nonlinearities across scale in Biondi body amyloid formation in the human choroid plexus",
    "authors": "Michael J. Neel, Natarsha Vukalovich, Parastou Porahang, Chenyu Zhao, William Huang, Sam Ghahremani, Andy Lin, Olivia Sandhu, Binh Nguyen, Kasra Pejhanfar, Erfan Zolfaghari, Eunice Shin, Carol A. Church, Joni L. Ricks-Oddie, John M. Ringman, Samuel Guzman, Peter D. Chang, Brett A. Johnson, Edwin S. Monuki",
    "proceeding": "bioRxiv preprint",
    "year": 2026,
    "links": {
      "biorxiv": "https://www.biorxiv.org/content/10.64898/2026.11.04.764372v1"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/biondi-body.pdf"
  },
  {
    "slug": "stromal-fibrosis",
    "title": "Negative association between nodular stromal fibrosis and large lipid droplets in human choroid plexus epithelial cells",
    "authors": "Michael J. Neel, N. Victoria Espericueta, Aarij Gora, Jessica M. Yeung, Ashley A. Nguyen, Juslyn Z. Chan, William Huang, Sam Ghahremani, Eunice Shin, Jonathan Zebroski, Jackson Sousa, Nathan Schacherl, Kean Ehsani, Christina M. Magana-Ramirez, Daniel Gillen, Peter Chang, Brett A. Johnson, Edwin S. Monuki",
    "proceeding": "bioRxiv preprint",
    "year": 2026,
    "links": {
      "biorxiv": "https://www.biorxiv.org/content/10.64898/2026.11.12.766290v1"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/stromal-fibrosis.pdf"
  },
  {
    "slug": "genxr-bench",
    "title": "GenXR-Bench: Benchmarking Coding Agents for Interactive XR Development",
    "authors": "William Huang, David Li, Xiang 'Anthony' Chen, Xun Qian, Nels Numan, Zhongyi Zhou, Hyunsung Cho, Salman Muin Kayser Chishti, Ding Xia, Xincheng Huang, Jiahao Ren, Faraz Faruqi, Tianyu Xu, Yang Zhang, David Kim, Ruofei Du",
    "proceeding": "arXiv preprint",
    "year": 2026,
    "links": {
      "arxiv": "https://arxiv.org/abs/2610.29014",
      "code": "https://github.com/whuang37/genxr-bench",
      "website": "https://whuang37.github.io/genxr-bench/"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/genxr-bench.pdf"
  },
  {
    "slug": "alteratlas",
    "title": "AlterAtlas: Shifting Travel Planning from AI Generation to Validation via Persona-Driven Simulations",
    "authors": "William Huang, Ruofei Du, Yang Zhang",
    "proceeding": "arXiv preprint",
    "year": 2026,
    "links": {
      "arxiv": "https://arxiv.org/abs/2607.16565",
      "code": "https://github.com/hilab-open-source/alteratlas"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/alteratlas.pdf"
  },
  {
    "slug": "deltadorsal",
    "title": "DeltaDorsal: Enhancing Hand Pose Estimation with Dorsal Features in Egocentric Views",
    "authors": "William Huang, Siyou Pei, Leyi Zou, Eric J. Gonzalez, Ishan Chatterjee, Yang Zhang",
    "proceeding": "Proceedings of CHI 2026",
    "year": 2026,
    "links": {
      "doi": "https://doi.org/10.1145/3772318.3790493",
      "arxiv": "https://arxiv.org/abs/2601.15516",
      "code": "https://github.com/hilab-open-source/deltadorsal",
      "video": "https://www.youtube.com/watch?v=JCXHf3rGmwQ",
      "website": "https://hilab-open-source.github.io/deltadorsal/"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/deltadorsal.pdf"
  },
  {
    "slug": "choroid-plexus",
    "title": "Inducible lipid storage and steatosis in the human choroid plexus associated with age and adiposity",
    "authors": "N. Victoria Espericueta, Michael J. Neel, Yao Wang, Todd J. Soo, Parastou Porahang, Frances A. Goyokpin, Ryan S. Salehi, Sara Khan, Jasmine Lee, Nicolas B. Maramica, Guillermo Flores, Aditi Kulkarni, Sahil S. Plaha, Sam Ghahremani, William Huang, Quinton Smith, Peter Chang, Brett A. Johnson, Edwin S. Monuki",
    "proceeding": "bioRxiv preprint",
    "year": 2026,
    "links": {
      "biorxiv": "https://www.biorxiv.org/content/10.64898/2026.05.21.725559v1"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/choroid-plexus.pdf"
  },
  {
    "slug": "does-cafe",
    "title": "\"Does the Cafe Entrance Look Accessible? Where Is the Door?\" Towards Geospatial AI Agents for Visual Inquiries",
    "authors": "Jon E. Froehlich, Jared Hwang, Zeyu Wang, John S. O'Meara, Xia Su, William Huang, Yang Zhang, Alex Fiannaca, Philip Nelson, Shaun Kane",
    "proceeding": "ICCV CV4A11y Workshop 2025",
    "year": 2025,
    "links": {
      "arxiv": "https://arxiv.org/abs/2508.15752"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/does-cafe.pdf"
  },
  {
    "slug": "accessibility-scout",
    "title": "Accessibility Scout: Personalized Accessibility Scans of Built Environments",
    "authors": "William Huang, Xia Su, Jon E. Froehlich, Yang Zhang",
    "proceeding": "Proceedings of UIST 2025",
    "year": 2025,
    "links": {
      "doi": "https://doi.org/10.1145/3746059.3747624",
      "arxiv": "https://arxiv.org/abs/2507.23190",
      "code": "https://github.com/hilab-open-source/accessibility-scout",
      "video": "https://youtu.be/prrUQ9Kjl-Q",
      "website": "https://hilab-open-source.github.io/accessibility-scout/"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/accessibility-scout.pdf"
  },
  {
    "slug": "wheelpose",
    "title": "WheelPose: Data Synthesis Techniques to Improve Pose Estimation Performance on Wheelchair Users",
    "authors": "William Huang, Sam Ghahremani, Siyou Pei, Yang Zhang",
    "proceeding": "Proceedings of CHI 2024",
    "year": 2024,
    "links": {
      "doi": "https://doi.org/10.1145/3613904.3642555",
      "arxiv": "https://arxiv.org/abs/2404.17063",
      "code": "https://github.com/hilab-open-source/wheelpose",
      "video": "https://youtu.be/KWVG5bVYwd4?si=muJQLxq3d26das-3",
      "website": "https://hilab-open-source.github.io/wheelpose/"
    },
    "hasPdf": true,
    "pdfPath": "/content/pdfs/publications/wheelpose.pdf"
  }
]
