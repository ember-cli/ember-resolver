import Application from '../app';
import config from '../config/environment';
import { setApplication } from '@ember/test-helpers';
import { setupEmberOnerrorValidation, start } from 'ember-qunit';
import { loadTests } from 'ember-qunit/test-loader';

setApplication(Application.create(config.APP));

setupEmberOnerrorValidation();
loadTests();
start();
