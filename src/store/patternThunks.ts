import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { MAX_EXPECTED } from '../constants';
import { mockPatterns } from '../mocks/patterns';
import { apiError, canUseMocks, mockOnly, patternsApi } from '../api/client';
import type { PatternAttributeResponse, PatternPublishRequest } from '../api/generated/Api';
import type { LoadPattern, PatternFilterValues } from '../types';
import { filterPatterns } from '../utils/filterPatterns';
import { signedOut, type RootState } from './index';

const patternThunk = createAsyncThunk.withTypes<{ state: RootState; rejectValue: string }>();
type Source = 'mock' | 'api';
export type Result<T> = { data: T; source: Source };
type AttributeChanges = NonNullable<PatternPublishRequest['attributes']>;

function fromMock<T>(data: T): Result<T> { return { data, source: 'mock' }; }
function fromApi<T>(data: T): Result<T> { return { data, source: 'api' }; }

export const loadPatterns = patternThunk<Result<LoadPattern[]>, PatternFilterValues>(
  'patterns/list', async (filter, { getState, signal, rejectWithValue }) => {
    if (mockOnly) return fromMock(filterPatterns(mockPatterns, filter));
    try {
      const params = {
        max_expected: filter.maxExpected < MAX_EXPECTED ? filter.maxExpected / 1_000_000 : undefined,
        search: filter.search.trim() || undefined,
        min_rps: filter.minRps === '' ? undefined : Number(filter.minRps),
        max_rps: filter.maxRps === '' ? undefined : Number(filter.maxRps),
      };
      return fromApi((await patternsApi.listPatterns(params, { signal })).data.items);
    } catch (error) {
      if (!getState().auth.username && canUseMocks(error)) return fromMock(filterPatterns(mockPatterns, filter));
      return rejectWithValue(apiError(error));
    }
  },
);

export const loadFeed = patternThunk<Result<LoadPattern | null>, number | undefined>(
  'patterns/feed', async (after, { getState, signal, rejectWithValue }) => {
    const mocks = () => {
      const sorted = [...mockPatterns].sort((a, b) => a.id - b.id);
      return fromMock(sorted.find((item) => after === undefined || item.id > after) ?? sorted[0] ?? null);
    };
    if (mockOnly) return mocks();
    try {
      const params = after === undefined ? {} : { id: after, next: true };
      return fromApi((await patternsApi.readPatternFeed(params, { signal })).data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) return fromApi(null);
      if (!getState().auth.username && canUseMocks(error)) return mocks();
      return rejectWithValue(apiError(error));
    }
  },
);

export const loadPattern = patternThunk<Result<LoadPattern | null>, number>(
  'patterns/detail', async (id, { getState, signal, rejectWithValue }) => {
    const mocks = () => fromMock(mockPatterns.find((item) => item.id === id) ?? null);
    if (mockOnly) return mocks();
    try {
      return fromApi((await patternsApi.readPatternFeed({ id }, { signal })).data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) return fromApi(null);
      if (!getState().auth.username && canUseMocks(error)) return mocks();
      return rejectWithValue(apiError(error));
    }
  },
);

function handleCreatorError(error: unknown, dispatch: (action: ReturnType<typeof signedOut>) => unknown) {
  if (axios.isAxiosError(error) && error.response?.status === 401) dispatch(signedOut());
  return apiError(error);
}

export const loadAttributeDefinitions = patternThunk<PatternAttributeResponse[], void>(
  'patterns/attributeDefinitions', async (_, { signal, rejectWithValue }) => {
    try { return (await patternsApi.listPatternAttributes({ signal })).data; }
    catch (error) { return rejectWithValue(apiError(error)); }
  },
);

export const loadPatternAttributes = patternThunk<PatternAttributeResponse[], number>(
  'patterns/attributes', async (id, { signal, rejectWithValue }) => {
    try { return (await patternsApi.getPatternAttributes({ patternId: id }, { signal })).data; }
    catch (error) { return rejectWithValue(apiError(error)); }
  },
);

export const savePatternAttributes = patternThunk<PatternAttributeResponse[], { id: number; changes: AttributeChanges }>(
  'patterns/saveAttributes', async ({ id, changes }, { dispatch, signal, rejectWithValue }) => {
    try { return (await patternsApi.updatePatternAttributes({ patternId: id }, changes, { signal })).data; }
    catch (error) { return rejectWithValue(handleCreatorError(error, dispatch)); }
  },
);

export const loadDraft = patternThunk<LoadPattern | null, void>(
  'patterns/draft', async (_, { dispatch, signal, rejectWithValue }) => {
    try { return (await patternsApi.getPatternDraft({ signal })).data; }
    catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) return null;
      return rejectWithValue(handleCreatorError(error, dispatch));
    }
  },
);

export const createDraft = patternThunk<LoadPattern, {
  pattern_name: string;
  image?: File;
  video?: File;
  attributes?: AttributeChanges;
}>(
  'patterns/create', async ({ pattern_name, image, video, attributes }, { dispatch, signal, rejectWithValue }) => {
    const body = {
      pattern_name,
      ...(image && { image }),
      ...(video && { video }),
      ...(attributes?.length && { attributes: JSON.stringify(attributes) }),
    };
    try { return (await patternsApi.createPatternDraft(body, { signal })).data; }
    catch (error) { return rejectWithValue(handleCreatorError(error, dispatch)); }
  },
);

export const publishDraft = patternThunk<LoadPattern, { id: number; body: PatternPublishRequest }>(
  'patterns/publish', async ({ id, body }, { dispatch, signal, rejectWithValue }) => {
    try { return (await patternsApi.publishPattern({ patternId: id }, body, { signal })).data; }
    catch (error) { return rejectWithValue(handleCreatorError(error, dispatch)); }
  },
);

export const deletePattern = patternThunk<void, number>(
  'patterns/delete', async (id, { dispatch, signal, rejectWithValue }) => {
    try { await patternsApi.deletePattern({ patternId: id }, { signal }); }
    catch (error) { return rejectWithValue(handleCreatorError(error, dispatch)); }
  },
);

export const toggleLike = patternThunk<LoadPattern, { id: number; liked: boolean }>(
  'patterns/like', async ({ id, liked }, { dispatch, signal, rejectWithValue }) => {
    try {
      await patternsApi.likePattern({ patternId: id }, { value: liked ? 0 : 1 }, { signal });
      return (await patternsApi.readPatternFeed({ id }, { signal })).data;
    } catch (error) { return rejectWithValue(handleCreatorError(error, dispatch)); }
  },
);
