// SPDX-License-Identifier: MPL-2.0

import ElkConstructor, { type ELK } from 'elkjs';
import { createRequire } from 'node:module';
import { acquireElk, elkLayer } from '../elk_service/impl';

const require = createRequire(import.meta.url);

export function createNodeElk(): ELK {
  return new ElkConstructor({
    workerUrl: require.resolve('elkjs/lib/elk-worker.min.js'),
  });
}

export const acquireNodeElk = acquireElk(createNodeElk);
export const ElkNodeLive = elkLayer(createNodeElk);
