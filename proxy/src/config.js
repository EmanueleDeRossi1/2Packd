export const OPERATORS = [
    {
      id: 'fitness-first',
      name: 'Fitness First',
      gymListUrl: 'https://files.fittec.io/files/fitcloud-configs/data/fitness-first/studios/all-studios.json',
      occupancyUrl: 'https://www.fitnessfirst.de/club/api/checkins/{gymId}',
      gymListHeaders: {},
      occupancyHeaders: {},
      timeout: 10000
    },
    {
      id: 'fitx',
      name: 'FitX',
      gymListUrl: 'https://mein.fitx.de/nox/public/v1/studios',
      occupancyUrl: 'https://mein.fitx.de/nox/public/v1/studios/{gymId}/utilization',
      gymListHeaders: {
        'x-tenant': 'fitx'
      },
      occupancyHeaders: {
        'x-tenant': 'fitx'
      },
      timeout: 10000
    },
    {
      id: 'rsg-group',
      name: 'RSG Group',
      gymListUrl: 'https://rsg-group.api.magicline.com/connect/v1/studio',
      occupancyUrl: 'https://my.mcfit.com/nox/public/v1/studios/{gymId}/utilization/v2/today',
      occupancyHeaders: {
        'x-tenant': 'rsg-group',
        'Accept': 'application/json'
      },
      timeout: 10000
    },
    {
      id: 'bestfit',
      name: 'BestFit',
      gymListUrl: 'https://bestfit.api.magicline.com/connect/v1/studio',
      occupancyUrl: 'https://bestfit.api.magicline.com/connect/v1/studio/{gymId}/utilization',
      gymListHeaders: {},
      occupancyHeaders: {},
      timeout: 10000
    },
    {
      id: 'clever-fit',
      name: 'Clever Fit',
      gymListUrl: 'https://clever-fit.api.magicline.com/connect/v2/studio',
      occupancyUrl: 'https://clever-fit.api.magicline.com/connect/v1/studio/{gymId}/utilization',
      gymListHeaders: {
        'Accept': 'application/json'
      },
      occupancyHeaders: {
        'Accept': 'application/json'
      },
      timeout: 10000
    }
  ];