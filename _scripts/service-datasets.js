'use strict';

// Build a separate view for each service without changing the next page's input.
module.exports = function serviceDatasets(datasets, service) {
  const matches = [];
  datasets.forEach((dataset) => {
    if (!dataset.DataAtWork || !dataset.DataAtWork.Tutorials) { return; }
    const tutorials = dataset.DataAtWork.Tutorials.filter((tutorial) =>
      tutorial.Services && tutorial.Services.includes(service)
    );
    if (tutorials.length) {
      matches.push({...dataset, DataAtWork: {Tutorials: tutorials}});
    }
  });
  return matches;
};
