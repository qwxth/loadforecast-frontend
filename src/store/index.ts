import { configureStore, createSlice, isFulfilled, isPending, isRejected, type PayloadAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { EMPTY_FILTER } from '../constants';
import type { PatternFilterValues } from '../types';

const auth = createSlice({
  name: 'auth',
  initialState: { username: null as string | null, busy: false },
  reducers: {
    setAuthBusy(state, action: PayloadAction<boolean>) { state.busy = action.payload; },
    signedIn(state, action: PayloadAction<string>) { state.username = action.payload; },
    signedOut(state) { state.username = null; },
  },
});

const filter = createSlice({
  name: 'filter',
  initialState: { draft: EMPTY_FILTER, applied: EMPTY_FILTER },
  reducers: {
    editFilter(state, action: PayloadAction<PatternFilterValues>) { state.draft = action.payload; },
    applyFilter(state) { state.applied = state.draft; },
    resetFilter: () => ({ draft: EMPTY_FILTER, applied: EMPTY_FILTER }),
  },
  extraReducers: (builder) => builder.addCase(auth.actions.signedOut, () => ({ draft: EMPTY_FILTER, applied: EMPTY_FILTER })),
});

const requests = createSlice({
  name: 'requests',
  initialState: { pending: {} as Record<string, true> },
  reducers: {},
  extraReducers: (builder) => builder
    .addMatcher(isPending, (state, action) => { state.pending[action.meta.requestId] = true; })
    .addMatcher(isFulfilled, (state, action) => { delete state.pending[action.meta.requestId]; })
    .addMatcher(isRejected, (state, action) => { delete state.pending[action.meta.requestId]; }),
});

export const store = configureStore({ reducer: { auth: auth.reducer, filter: filter.reducer, requests: requests.reducer } });
export const { setAuthBusy, signedIn, signedOut } = auth.actions;
export const { editFilter, applyFilter, resetFilter } = filter.actions;
export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
