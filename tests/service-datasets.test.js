'use strict';

const serviceDatasets = require('../_scripts/service-datasets');

test('service pages keep all matching tutorials independently of page order', () => {
  const athena = {Title: 'Query', Services: ['Athena']};
  const shared = {Title: 'Explore', Services: ['Athena', 'QuickSight']};
  const quickSight = {Title: 'Visualize', Services: ['QuickSight']};
  const tutorials = [athena, shared, quickSight, {Title: 'Unclassified'}];
  const datasets = [
    {Slug: 'empty'},
    {Slug: 'tools', DataAtWork: {Tools: [{Title: 'Tool'}]}},
    {Slug: 'example', DataAtWork: {Tutorials: tutorials, Tools: [], Publications: []}},
  ];

  expect(serviceDatasets(datasets, 'Athena')).toEqual([
    {Slug: 'example', DataAtWork: {Tutorials: [athena, shared]}},
  ]);
  expect(serviceDatasets(datasets, 'QuickSight')).toEqual([
    {Slug: 'example', DataAtWork: {Tutorials: [shared, quickSight]}},
  ]);
  expect(serviceDatasets(datasets, 'Unknown')).toEqual([]);
  expect(datasets[2].DataAtWork.Tutorials).toHaveLength(4);
});
