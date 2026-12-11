// SPDX-License-Identifier: MPL-2.0

import ElkConstructor, { type ELK } from 'elkjs/lib/elk.bundled.js';
import { acquireElk, elkLayer } from '../elk_service/impl';

export function createBrowserElk(): ELK {
  return new ElkConstructor();
}

export const acquireBrowserElk = acquireElk(createBrowserElk);
export const ElkBrowserLive = elkLayer(createBrowserElk);
