import * as actionTypes from '../actionTypes/actionTypes';
let lastId = 0




// Reducer is a pure function that takes the current state and an action and returns the new state.
function reducer(state = [],action){
    if(action.type === actionTypes.BUG_ADDED){
        lastId++;
        return [
            ...state,
            {
                id: ++lastId,
                description: action.payload.description,
                resolved: false,
                id: lastId,
            },
        ];
    }else if(action.type === actionTypes.BUG_REMOVED){
        return [ state.filter(bug => bug.id !== action.payload.id) ];
    }else if(action.type=== actionTypes.BUG_RESOLVED){
        return [
            ...state.map(bug=> bug.id === action.payload.id ? {...bug , resolved : true} : bug)
        ];

    }else{
        return state;
    }
}

export default reducer;