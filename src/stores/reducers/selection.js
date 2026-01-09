import { SELECT_TASK, DESELECT_TASK } from '../actions/selection'

const initialState = {
  selectedIds: []
}

export function selectionReducer(state = initialState, action) {
  switch (action.type) {
    case SELECT_TASK: {
      const id = action.payload
      if (state.selectedIds.includes(id)) {
        return state
      }
      return {
        ...state,
        selectedIds: [...state.selectedIds, id]
      }
    }

    case DESELECT_TASK: {
      const id = action.payload
      return {
        ...state,
        selectedIds: state.selectedIds.filter(sid => sid !== id)
      }
    }

    default:
      return state
  }
}
