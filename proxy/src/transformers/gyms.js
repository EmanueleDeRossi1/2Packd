import { BRAND_LOGOS } from '../logos.js';

// brand: null means the gym is excluded from the list
const RSG_BRAND_RULES = [
    { prefix: 'McFIT',                      brand: 'McFIT' },
    { prefix: 'KLUB McFIT',                 brand: 'KLUB McFIT' },
    { prefix: 'JOHN REED',                  brand: 'John Reed' },
    { prefix: 'John Reed',                  brand: 'John Reed' },
    { prefix: "Gold's Gym",                 brand: "Gold's Gym" },
    { prefix: "JOHN & JANE'S",              brand: null },
    { prefix: 'Klub McFIT Berlin-Neukölln', brand: null },
    { prefix: 'High5 Ghost Studio',         brand: null },
    { prefix: 'ALDI SPORTS',                brand: null },
    { prefix: 'HEIMAT',                     brand: null },
    { prefix: 'RSG Group',                  brand: null },
    { prefix: 'Zentrale',                   brand: null },
  ];

  const BESTFIT_BRAND_RULES = [
    { prefix: 'Ai Fitness',            brand: 'Ai Fitness' },
    { prefix: 'AI Fitness',            brand: 'Ai Fitness' },
    { prefix: 'all inclusive Fitness', brand: 'Ai Fitness' },
    { prefix: 'FIT STAR',              brand: null },
    { prefix: 'Testing',               brand: null },
    { prefix: 'Ai Verwaltung',         brand: null },
    { prefix: '',                      brand: 'Ai Fitness' }, // catch-all, must stay last (some gyms don't have the 'all inclusive' prefix in the name)
  ];

  const CLEVERFIT_BRAND_RULES = [
    { prefix: 'Clever Fit',                         brand: 'Clever Fit' },
    { prefix: 'Clever fit',                         brand: 'Clever Fit' },
    { prefix: 'clever fit',                         brand: 'Clever Fit' },
    { prefix: 'clever Fit',                         brand: 'Clever Fit' },
    { prefix: 'CleverFit',                          brand: 'Clever Fit' },
    { prefix: 'clever-fit',                         brand: 'Clever Fit' },
    { prefix: 'cf',                                 brand: 'Clever Fit' },
    { prefix: 'PureClub',                           brand: 'Clever Fit' }, // 6 new gyms are now called PureClub, kept under Clever Fit for simplicity
    { prefix: 'Social Club',                        brand: 'Clever Fit' }, // 1 new gym is now called Social Club, kept under Clever Fit for simplicity
    { prefix: 'PRIME CLUB',                         brand: 'Clever Fit' }, // 1 new gym is now called PRIME CLUB, kept under Clever Fit for simplicity
    { prefix: 'ϲlever fit Partnerstudio',           brand: null },
    { prefix: 'CF',                                 brand: null },
    { prefix: 'clever fit Österreich - Verwaltung', brand: null },
    { prefix: 'VK BODYFIT',                         brand: null },
    { prefix: 'PK Fitness',                         brand: null },
    { prefix: 'Headquarter',                        brand: null },
  ]
  
  function extractBrand(studioName, rules) {
    const match = rules.find(r => studioName.startsWith(r.prefix));
    return match ? match.brand : 'unknown';
  }
  
  function extractLocation(studioName, rules) {
    const match = rules.find(r => studioName.startsWith(r.prefix));
    return match ? studioName.slice(match.prefix.length).trim() : studioName;
  }

  export function transformRSG(rawData) {
    return rawData
      .map(gym => {
        const brand = extractBrand(gym.studioName, RSG_BRAND_RULES);
        return {
          gymId: gym.id,
          gymName: gym.studioName,
          location: extractLocation(gym.studioName, RSG_BRAND_RULES),
          city: gym.address.city,
          operatorId: 'rsg-group',
          brand,
          logoUrl: BRAND_LOGOS[brand] ?? null,
        };
      })
      .filter(gym => gym.brand !== null);
  }

  export function transformBestFit(rawData) {
    return rawData
      .map(gym => {
        const brand = extractBrand(gym.studioName, BESTFIT_BRAND_RULES);
        return {
          gymId: gym.id,
          gymName: gym.studioName,
          location: extractLocation(gym.studioName, BESTFIT_BRAND_RULES),
          city: gym.address.city,
          operatorId: 'bestfit',
          brand,
          logoUrl: BRAND_LOGOS[brand] ?? null,
        };
      })
      .filter(gym => gym.brand !== null);
  }

  export function transformFitnessFirst(rawData) {
    const brand = 'fitness-first';
    return rawData.map(gym => ({
      gymId: gym.attributes.field_magicline_studio_id,
      gymName: `Fitness First ${gym.attributes.title}`,
      location: gym.attributes.title,
      city: gym.attributes.field_address.locality,
      operatorId: 'fitness-first',
      brand,
      logoUrl: BRAND_LOGOS[brand] ?? null,
    }));
  }

  export function transformFitX(rawData) {
    const brand = 'fitx';
    return rawData.map(gym => ({
      gymId: gym.id,
      gymName: gym.name,
      location: gym.name.replace(/^FitX\s+/i, ''),
      city: gym.address.city,
      operatorId: 'fitx',
      brand,
      logoUrl: BRAND_LOGOS[brand] ?? null,
    }));
  }

  export function transformCleverFit(rawData) {
    return rawData
      .map(gym => {
        const brand = extractBrand(gym.studioName, CLEVERFIT_BRAND_RULES);
        return {
          gymId: gym.id,
          gymName: gym.studioName,
          location: extractLocation(gym.studioName, CLEVERFIT_BRAND_RULES),
          city: gym.address.city,
          operatorId: 'clever-fit',
          brand,
          logoUrl: BRAND_LOGOS[brand] ?? null,
        };
      })
      .filter(gym => gym.brand !== null);
  }