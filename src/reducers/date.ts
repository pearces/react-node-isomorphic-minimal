import { GET_DATE } from 'actions/date';

export interface DateState {
  status?: string;
  message?: string;
  error?: string;
}

export const DEFAULT_STATE: DateState = {};

export const CALL_STATUS = {
  PENDING: 'pending',
  COMPLETE: 'complete',
  FAILED: 'failed'
} as const;

export interface DateAction {
  type: string;
  payload?: string | number;
  error?: { message?: string };
}

const date = (state = DEFAULT_STATE, action: DateAction): DateState => {
  const { PENDING, COMPLETE, FAILED } = CALL_STATUS;

  switch (action.type) {
    case `${GET_DATE}_REQUESTED`:
      return { ...state, status: PENDING, message: '' };
    case `${GET_DATE}_SUCCESS`:
      return {
        ...state,
        status: COMPLETE,
        message: String(new Date(action.payload ?? ''))
      };
    case `${GET_DATE}_FAILED`:
      return {
        ...state,
        status: FAILED,
        message: action.error?.message ?? ''
      };
    default:
      return state;
  }
};

export default date;
