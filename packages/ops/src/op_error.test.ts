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

  test('nested OpError cause keeps its message', () => {
    const inner = opError('watch', 'load', { message: 'm' });
    const err = opError('watch', 'initial_render', inner);
    expect(err.message).toBe('initial_render: load: m');
  });

  test('PipelineError-like cause (stage + detail) prints the detail once', () => {
    const err = opError('render', 'tokens', { _tag: 'PipelineError', stage: 'tokens', detail: 'x' });
    expect(err.message).toBe('tokens: x');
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

  test('OpError with a nested OpError cause -> outer message', () => {
    const err = opError('watch', 'initial_render', opError('watch', 'load', new Error('m')));
    expect(describeError(err)).toBe('initial_render: load: m');
  });

  test('PipelineError-like object (stage + detail) -> "stage: detail"', () => {
    expect(describeError({ _tag: 'PipelineError', stage: 'tokens', detail: 'x' })).toBe('tokens: x');
  });

  test('plain Error -> message', () => {
    expect(describeError(new Error('e'))).toBe('e');
  });

  test('string -> itself', () => {
    expect(describeError('s')).toBe('s');
  });
});
