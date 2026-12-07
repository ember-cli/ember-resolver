'use strict';

const getChannelURL = require('ember-source-channel-url');

const embroiderDependencies = {
  '@embroider/core': '^3.5.10',
  '@embroider/webpack': '^4.1.2',
  '@embroider/compat': '^3.9.4',
  '@embroider/test-setup': '^4.0.0',
};
const embroider = {
  safe: {
    name: 'embroider-safe',
    npm: {
      devDependencies: embroiderDependencies,
    },
    env: {
      EMBROIDER_TEST_SETUP_OPTIONS: 'safe',
    },
  },

  optimized: {
    name: 'embroider-optimized',
    npm: {
      devDependencies: embroiderDependencies,
    },
    env: {
      EMBROIDER_TEST_SETUP_OPTIONS: 'optimized',
    },
  },
};

// Older ember-cli, ember-cli-htmlbars and ember-auto-import look up files that
// Ember 7 no longer ships, and @ember/test-waiters 3 imports `ember`.
const ember7 = {
  'ember-cli': '^7.4.0',
  'ember-cli-htmlbars': '^7.0.1',
  'ember-auto-import': '^2.13.1',
  '@ember/test-waiters': '^4.1.2',
};

module.exports = async function () {
  return {
    usePnpm: true,

    scenarios: [
      {
        name: 'ember-lts-4.12',
        npm: {
          devDependencies: {
            'ember-source': '~4.12.0',
          },
        },
      },
      {
        name: 'ember-lts-5.4',
        npm: {
          devDependencies: {
            'ember-source': '~5.4.0',
          },
        },
      },
      {
        name: 'ember-lts-5.8',
        npm: {
          devDependencies: {
            'ember-source': '~5.8.0',
          },
        },
      },
      {
        name: 'ember-release',
        npm: {
          devDependencies: {
            ...ember7,
            'ember-source': await getChannelURL('release'),
          },
        },
      },
      {
        name: 'ember-beta',
        npm: {
          devDependencies: {
            ...ember7,
            'ember-source': await getChannelURL('beta'),
          },
        },
      },
      {
        name: 'ember-canary',
        npm: {
          devDependencies: {
            ...ember7,
            'ember-source': await getChannelURL('canary'),
          },
        },
      },
      // The default `.travis.yml` runs this scenario via `yarn test`,
      // not via `ember try`. It's still included here so that running
      // `ember try:each` manually or from a customized CI config will run it
      // along with all the other scenarios.
      {
        name: 'ember-default',
        npm: {
          devDependencies: {},
        },
      },
      embroider.safe,
      embroider.optimized,
    ],
  };
};
