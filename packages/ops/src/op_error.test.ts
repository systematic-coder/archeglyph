// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import { describeError, opError, OpError } from './op_error';

describe('opError', () => {
  test('wraps a thrown Error with op, stage, and message', () => {
    const cause = new Error('boom');
    const err = opError('x', 'load', cause);
    expect(err._tag).toBe('OpError');
    expect(err.op).toBe('x');
    expect(err.stage).toBe('load');
    expect(err.message).toBe('load: boom');
    expect(err.cause).toBe(cause);
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(OpError);
  });

  test('nested legacy cause is described, not [object Object]', () => {
    const err = opError('watch', 'initial_render', { stage: 'load', cause: { message: 'm' } });
    expect(err.message).toBe('initial_render: load: m');
  });

  test('core-style {message} cause', () => {
    expect(opError('x', 'load', { message: 'bad json' }).message).toBe('load: bad json');
  });

  test('no cause gives the bare stage as message', () => {
    expect(opError('x', 'exists').message).toBe('exists');
  });

  test('plain string cause', () => {
    expect(opError('x', 's', 'text').message).toBe('s: text');
  });
});

describe('describeError', () => {
  test('OpError -> its message', () => {
    expect(describeError(opError('x', 'load', new Error('boom')))).toBe('load: boom');
  });

  test('legacy error with cause {message}', () => {
    expect(describeError({ stage: 'load', cause: { message: 'm' } })).toBe('load: m');
  });

  test('legacy error with detail', () => {
    expect(describeError({ stage: 'stage', detail: 'd' })).toBe('stage: d');
  });

  test('legacy error with no cause', () => {
    expect(describeError({ stage: 'stage' })).toBe('stage');
  });

  test('plain Error -> message', () => {
    expect(describeError(new Error('e'))).toBe('e');
  });

  test('string -> itself', () => {
    expect(describeError('s')).toBe('s');
  });
});
