/* ==========================================================================
   Estim360 by Sri Varu & Co. — 11 Division Service Details & Renderer
   ========================================================================== */

(() => {
  'use strict';

  const DIVISIONS = {
    'division-03': {
      code: 'Division 03',
      title: 'Concrete',
      subtitle: 'Concrete, Formwork & Rebar Detailing',
      lead: 'Accurate cast-in-place, flatwork, structural concrete, formwork and rebar detailing quantity take-offs and cost estimates built for contractors.',
      overview: 'Our estimators review structural, architectural and civil sheets together—flagging footing step-downs, slab thickenings, rebar splices and spec conflicts in an RFI log before takeoff begins. Every quantity is organized by pour sequence, PSI strength and bar mark.',
      images: [
        'assets/services/scopes/concrete/01.jpg',
        'assets/services/scopes/rebar-detailing/01.jpg',
        'assets/services/scopes/concrete/03.jpg'
      ],
      scope: [
        'Spread footings, continuous wall footings, grade beams, mat slabs and pile caps',
        'Slabs-on-grade, elevated slabs, thickened edges, ramps, piers, columns and walls',
        'Formwork contact areas, edge forms, vapor barriers, expansion joints and anchor bolts',
        'Complete reinforcing steel takeoffs, bar bending schedules (BBS), lap splices and dowels',
        'Welded wire fabric (WWF / WWM), bar supports, chairs and epoxy-coated bar breakouts',
        'Sidewalks, curbs, gutters, concrete mix designs by PSI, curing and surface finishes'
      ],
      deliverables: [
        'Itemized Excel concrete, formwork & rebar takeoff workbook',
        'Bar bending schedules & weight summaries by bar size',
        'Pre-takeoff RFI & clarification log for engineers/architects',
        'Local ready-mix & steel supplier RFQ tabulation (4+ vendors)',
        'Material pricing & labour production rate build-ups',
        'Addenda revision tracking within 1–2 days'
      ]
    },
    'division-04': {
      code: 'Division 04',
      title: 'Masonry',
      subtitle: 'Brick, Block & Stone Masonry',
      lead: 'Accurate brick, CMU block, architectural stone, mortar, grout and reinforcement take-offs organized by wall type and elevation.',
      overview: 'We measure gross and net masonry areas with opening deductions, lintels, bond beams, control joints and flashing details—giving your estimators dependable unit counts and mason crew hours.',
      images: [
        'assets/services/scopes/masonry/01.jpg',
        'assets/services/scopes/masonry/02.jpg',
        'assets/services/scopes/masonry/03.jpg'
      ],
      scope: [
        'Standard, split-face, burnished and acoustic CMU block by width (4"–12")',
        'Face brick, thin brick, cast stone, cultured stone and natural stone veneer',
        'Bond beams, precast/steel lintels, sills, copings and masonry columns',
        'Mortar, grout fill (solid & partial), masonry rebar and joint reinforcement',
        'Wall ties, anchors, cavity insulation, weep holes and thru-wall flashing',
        'Scaffolding, masonry cleaning, sealers and protection allowances'
      ],
      deliverables: [
        'Elevation & wall-type masonry takeoff workbook (block/brick counts)',
        'Mortar, grout & reinforcement volume summaries',
        'Pre-takeoff RFI log for structural & architectural masonry details',
        'Local masonry yard & supplier RFQ comparison',
        'Material & mason labour production rate cost estimate',
        'Bid summary & addenda delta updates'
      ]
    },
    'division-06': {
      code: 'Division 06',
      title: 'Wood, Plastics and Composites',
      subtitle: 'Wood Stud Framing',
      lead: 'Detailed rough carpentry and wood stud framing take-offs organized by wall type, floor level, lumber grade and member size.',
      overview: 'We cross-check architectural floor plans, framing plans and wall sections to quantify every stud, plate, header, trimmer, joist, blocking and sheathing sheet cleanly for material orders and crew scheduling.',
      images: [
        'assets/services/scopes/drywall-studwall/01.jpg',
        'assets/services/scopes/drywall-studwall/02.jpg',
        'assets/services/scopes/roofing-siding/02.jpg'
      ],
      scope: [
        'Exterior and interior wood stud framing (2x4, 2x6, 2x8) by wall height and spacing',
        'Bottom plates (pressure-treated & standard), double top plates and sill plates',
        'Window and door headers, king studs, jack studs, cripples and framing connectors',
        'Floor joists, rim boards, beams, LVLs, blocking, bridging and fire-blocking',
        'Wall and roof sheathing (OSB / plywood), subflooring and nail/hanger schedules',
        'Interior wood backing for cabinets, grab bars, fixtures and millwork'
      ],
      deliverables: [
        'Level-by-level wood framing & lumber list Excel workbook',
        'Sheathing, hardware & fastener quantity summaries',
        'Pre-takeoff RFI log for framing & structural plan conflicts',
        'Local lumberyard RFQ tabulation (4+ vendors)',
        'Material pricing & framing crew labour production rates',
        'Fast addenda & revision delta updates'
      ]
    },
    'division-07': {
      code: 'Division 07',
      title: 'Thermal and Moisture Protection',
      subtitle: 'Roofing, Siding, Insulation & Waterproofing',
      lead: 'Slope-adjusted roofing, exterior siding, thermal/acoustic insulation and waterproofing take-offs for complete building envelopes.',
      overview: 'Our estimators account for roof pitch factors, flashing details, continuous insulation R-values, vapor barriers and below-grade waterproofing so every square foot of the building envelope is covered accurately.',
      images: [
        'assets/services/scopes/roofing-siding/01.jpg',
        'assets/services/scopes/insulation/01.jpg',
        'assets/services/scopes/roofing-siding/03.jpg'
      ],
      scope: [
        'Asphalt shingles, standing-seam metal, TPO, EPDM, PVC membranes and underlayment',
        'Drip edge, step flashing, counterflashing, copings, fascia, soffits and gutters',
        'Fiber-cement, vinyl, wood, metal panel and architectural composite siding',
        'Fiberglass/mineral wool batts, rigid polyiso/XPS/EPS boards and spray foam (SPF)',
        'Below-grade foundation waterproofing, dampproofing, air barriers and WRB wraps',
        'Joint sealants, caulking, expansion joint covers and firestopping assemblies'
      ],
      deliverables: [
        'Pitch-adjusted roofing, siding & insulation takeoff workbooks',
        'Envelope waterproofing & flashing linear summaries',
        'Pre-takeoff RFI log for wall-section & flashing discrepancies',
        'Local distributor RFQ comparison (4+ vendors per material)',
        'Material pricing & crew labour production rate estimates',
        'Addenda impact summary & revised bid numbers'
      ]
    },
    'division-08': {
      code: 'Division 08',
      title: 'Openings',
      subtitle: 'Doors, Windows, Glazing & Hardware',
      lead: 'Comprehensive door, frame, hardware, window and storefront glazing take-offs verified against schedules, elevations and plan tags.',
      overview: 'We reconcile door schedules, floor plans and elevations to catch fire-rating, hardware-set or glazing discrepancies early and log RFIs before pricing.',
      images: [
        'assets/services/scopes/doors-windows/01.jpg',
        'assets/services/scopes/doors-windows/02.jpg',
        'assets/services/scopes/doors-windows/03.jpg'
      ],
      scope: [
        'Hollow-metal doors & frames, architectural wood doors and fiberglass doors',
        'Finish hardware sets, closers, panic devices, access control prep and weather seals',
        'Aluminum storefront entrances, curtain walls, sidelites and transoms',
        'Vinyl, aluminum, fiberglass and wood windows verified by mark and size',
        'Overhead sectional doors, coiling grilles, access doors and architectural louvers',
        'Insulated, tempered, laminated, fire-rated and specialty glazing breakouts'
      ],
      deliverables: [
        'Opening-by-opening Excel schedule reconciled with plans & elevations',
        'Glazing area & perimeter framing summaries',
        'Pre-takeoff RFI log flagging schedule vs. plan conflicts',
        'Distributor & glazing supplier RFQ tabulation',
        'Complete material & installation labour cost estimate',
        'Bid-ready package & addenda revision tracking'
      ]
    },
    'division-09': {
      code: 'Division 09',
      title: 'Finishes',
      subtitle: 'Drywall, Flooring, Painting & Nonstructural Stud Framing',
      lead: 'Room-by-room drywall, nonstructural metal stud framing, flooring, ceilings and painting take-offs aligned with finish schedules.',
      overview: 'We measure every partition type to deck or ceiling height alongside floor plans, reflected ceiling plans and interior elevations—capturing board types, finish levels, flooring waste and paint coats cleanly.',
      images: [
        'assets/services/scopes/painting-finishes/01.jpg',
        'assets/services/scopes/flooring/01.jpg',
        'assets/services/scopes/drywall-studwall/03.jpg'
      ],
      scope: [
        'Nonstructural metal stud framing, tracks, soffits, bulkheads and acoustic assemblies',
        'Gypsum board (regular, Type X, moisture/mold/impact resistant) and Level 1–5 finishes',
        'Ceramic/porcelain tile, LVT, VCT, carpet, hardwood, epoxy flooring and wall base',
        'Interior & exterior primers, finish paint coats, accent walls and specialty coatings',
        'Acoustical ceiling tile (ACT), grid systems and gypsum board ceilings',
        'Corner beads, transitions, floor prep, surface preparation and wallcoverings'
      ],
      deliverables: [
        'Room-by-room & wall-type finish takeoff workbook',
        'Net areas, pattern waste, sheet counts & paint coverage summaries',
        'Marked-up color-coded finish plans on request',
        'Local supplier RFQ comparison (4+ vendors per material)',
        'Material pricing & trade labour production rate estimates',
        'Clean bid summary & addenda revision updates'
      ]
    },
    'division-10': {
      code: 'Division 10',
      title: 'Specialities',
      subtitle: 'Signage, Toilet Partitions, Restroom Accessories, Wall & Door Protection, Lockers & Fire Extinguisher Cabinets',
      lead: 'Itemized architectural specialties take-offs reconciled against floor plans, enlarged restroom plans, interior elevations and spec sections.',
      overview: 'Specialty items are frequently scattered across architectural plans, schedules and written specifications. We compile every count, mounting type, ADA compliance item and model reference into a clean procurement-ready schedule.',
      images: [
        'assets/services/scopes/doors-windows/02.jpg',
        'assets/services/scopes/painting-finishes/02.jpg',
        'assets/services/scopes/flooring/02.jpg'
      ],
      scope: [
        'Interior & exterior signage, ADA room signs, plaques and wayfinding directories',
        'Toilet partitions, urinal screens and privacy hardware by material and mounting style',
        'Restroom accessories: grab bars, mirrors, soap/towel dispensers, hand dryers and baby changers',
        'Wall & door protection: corner guards, crash rails, bumper guards and kick plates',
        'Metal, wood and phenolic lockers, benches, shelving and cubbies',
        'Fire extinguishers, recessed/semi-recessed fire extinguisher cabinets and AED cabinets'
      ],
      deliverables: [
        'Room-by-room specialties count & model schedule workbook',
        'Enlarged restroom & corridor cross-check with RFI log',
        'Marked-up specialty location plans on request',
        'Specialty distributor RFQ tabulation (4+ vendors)',
        'Material pricing & installation labour estimates',
        'Fast addenda & revision tracking'
      ]
    },
    'division-26': {
      code: 'Division 26',
      title: 'Electrical',
      subtitle: 'Lighting, Wiring, Conduits & Electrical Systems',
      lead: 'Fixture counts, distribution gear, conduit and branch-circuit wiring take-offs structured for commercial, site and renovation bids.',
      overview: 'Our estimators review lighting, power, single-line diagrams, panel schedules and site electrical drawings to build clean, traceable counts and feeder/branch-run measurements.',
      images: [
        'assets/services/scopes/electrical/01.jpg',
        'assets/services/scopes/electrical/02.jpg',
        'assets/services/scopes/electrical/03.jpg'
      ],
      scope: [
        'Interior & exterior lighting fixtures, poles, bases, exit signs and lighting controls',
        'Switchgear, main distribution panels, sub-panels, transformers and disconnects',
        'Conduit (EMT, PVC, rigid), wireways, cable trays and feeder conductors',
        'Receptacles, switches, GFCI/AFCI devices, floor boxes and occupancy sensors',
        'Branch-circuit homerun & device-to-device wiring measurements',
        'Fire alarm, data/telecom rough-in, grounding and trenching coordination'
      ],
      deliverables: [
        'Itemized electrical takeoff by fixture type, gear & circuit run',
        'Marked-up lighting & power plans on request',
        'Pre-takeoff RFI log for panel schedule & fixture conflicts',
        'Electrical supply house RFQ tabulation (4+ vendors)',
        'Material pricing & labour-unit cost estimating',
        'Fast addenda updates within 1–2 days'
      ]
    },
    'division-31': {
      code: 'Division 31',
      title: 'Earthwork',
      subtitle: 'Excavation, Grading, Trenching & Backfilling',
      lead: 'Site clearing, cut-and-fill volumes, grading, foundation excavation, utility trenching and engineered backfill take-offs.',
      overview: 'We analyze existing and proposed contours, spot elevations, boring logs and civil cross-sections to quantify cut/fill balances, topsoil stripping, structural excavation and haul-off/import volumes accurately.',
      images: [
        'assets/services/scopes/paving/01.jpg',
        'assets/services/scopes/pipelines/01.jpg',
        'assets/services/scopes/paving/02.jpg'
      ],
      scope: [
        'Site clearing, grubbing, tree removal, demolition and topsoil stripping/respreading',
        'Mass grading, rough & fine grading, cut-and-fill volume calculations and haul-off/import',
        'Structural excavation for footings, foundations, slabs, basements and retaining walls',
        'Utility trenching, pipe bedding, haunching and compacted select backfill',
        'Erosion & sediment control: silt fence, inlet protection, construction entrances and riprap',
        'Subgrade preparation, soil stabilization, proof-rolling and geotextile fabrics'
      ],
      deliverables: [
        'Cut/fill & trench excavation volume summary workbook',
        'Marked-up civil grading & erosion-control sheets on request',
        'Pre-takeoff RFI log for grading & geotechnical discrepancies',
        'Aggregate, import fill & trucking RFQ comparisons',
        'Equipment, material & crew production rate cost estimate',
        'Addenda revision updates within 1–2 days'
      ]
    },
    'division-32': {
      code: 'Division 32',
      title: 'Exterior Improvements',
      subtitle: 'Landscaping, Irrigation, Asphalt & Concrete Paving',
      lead: 'End-to-end quantity take-offs, vendor RFQs and cost estimating for landscaping, irrigation, asphalt & concrete paving, hardscape and site amenities.',
      overview: 'We estimate the way landscape and site contractors do. Before takeoff, we send RFIs to your team, the Civil Engineer or the Landscape Architect. For RFQs, we reach out from your company domain to 10–13 local plant nurseries and 4+ material suppliers near the project location for competitive pricing.',
      images: [
        'assets/services/scopes/landscape/01.jpg',
        'assets/services/scopes/paving/03.jpg',
        'assets/services/scopes/landscape/03.jpg'
      ],
      scope: [
        'Trees, shrubs, perennials, groundcovers, sod, hydroseeding, mulch and planting soil',
        'Irrigation mainlines, laterals, valves, rotors, heads, drip zones, controllers and as-built IRR drawings',
        'Aggregate base, asphalt paving, concrete paving, sidewalks, curbs, gutters and striping',
        'Unit pavers, natural stone, retaining walls, landscape steps, edging and decorative gravel',
        'Sports fields (Baseball, Softball, Football), infield/outfield areas, fencing and field amenities',
        'Dog park areas with fiber mulch, synthetic turf, playground amenities and slope-adjusted takeoffs'
      ],
      deliverables: [
        'Itemized Division 32 takeoff workbook in your template or ours',
        'Plant & material RFQ tabulation (10–13 plant vendors, 4+ per material)',
        'Irrigation zone & paving section quantity schedules',
        'Material pricing & labour production rate cost estimate',
        'Clarification log, assumptions, exclusions and RFI register',
        'Bid-ready proposal & addenda updates in 1–2 days'
      ]
    },
    'division-33': {
      code: 'Division 33',
      title: 'Utilities',
      subtitle: 'Water, Sewer & Storm Drainage Pipelines',
      lead: 'Complete underground utility, water main, sanitary sewer, storm drainage and subdrainage pipeline take-offs with structures and trenching.',
      overview: 'We trace every pipe run, invert elevation, slope, fitting, valve, manhole and catch basin across civil utility sheets—calculating pipe lengths, trench excavation, bedding, select backfill and tie-in details.',
      images: [
        'assets/services/scopes/pipelines/01.jpg',
        'assets/services/scopes/pipelines/02.jpg',
        'assets/services/scopes/pipelines/03.jpg'
      ],
      scope: [
        'Storm drainage piping, perforated subdrainage and underdrain systems',
        'Sanitary sewer mains, laterals, cleanouts, manholes and lift-station tie-ins',
        'Potable water & fire-line piping, valves, hydrants, tees, bends and thrust blocks',
        'Catch basins, drop inlets, headwalls, junction boxes and detention structures',
        'Trench excavation, pipe bedding, haunching, select backfill and spoil haul-off',
        'Testing, disinfection, dewatering and utility crossing allowances'
      ],
      deliverables: [
        'Pipe-by-pipe utility takeoff organized by size, material & depth',
        'Structure schedule for manholes, inlets, valves & fittings',
        'Pre-takeoff RFI log for invert or utility-crossing conflicts',
        'Pipe & precast supplier RFQ tabulation (4+ vendors)',
        'Material pricing & utility crew labour production rates',
        'Bid-ready estimate & addenda updates in 1–2 days'
      ]
    }
  };

  function renderServiceDetail() {
    const root = document.getElementById('service-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('service') || 'division-03';
    const data = DIVISIONS[slug] || DIVISIONS['division-03'];

    document.title = `${data.code} — ${data.title} | Estim360 by Sri Varu & Co.`;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('sd-breadcrumb', `${data.code} — ${data.title}`);
    setText('sd-number', `${data.code} · ${data.subtitle}`);
    setText('sd-title', data.title);
    setText('sd-lead', data.lead);
    setText('sd-overview', data.overview);

    const galleryEl = document.getElementById('sd-gallery');
    if (galleryEl && data.images) {
      galleryEl.innerHTML = data.images
        .map(
          (src, idx) =>
            `<div class="scope-gallery__item">` +
            `<img src="${src}" alt="${data.title} project scope photo ${idx + 1}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" />` +
            `</div>`
        )
        .join('');
    }

    const scopeEl = document.getElementById('sd-scope-list');
    if (scopeEl) {
      scopeEl.innerHTML = data.scope.map((item) => `<li>${item}</li>`).join('');
    }

    const delivEl = document.getElementById('sd-deliverables-list');
    if (delivEl) {
      delivEl.innerHTML = data.deliverables
        .map(
          (item) =>
            `<li class="deliverable-item">` +
            `<span class="check-circle" aria-hidden="true">` +
            `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` +
            `</span><span>${item}</span></li>`
        )
        .join('');
    }

    const ctaBtn = document.getElementById('sd-request-btn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        try {
          sessionStorage.setItem('srivaru_service_note', `Requested Scope: ${data.code} — ${data.title} (${data.subtitle})`);
        } catch (_err) {
          // Ignore storage errors
        }
      });
    }

    const otherEl = document.getElementById('sd-other-services');
    if (otherEl) {
      otherEl.innerHTML = Object.entries(DIVISIONS)
        .map(([key, item]) => {
          const active = key === slug ? ' is-active' : '';
          return `<a class="filter-tab${active}" href="service-detail.html?service=${key}">${item.code} · ${item.title}</a>`;
        })
        .join('');
    }
  }

  document.addEventListener('DOMContentLoaded', renderServiceDetail);
})();
