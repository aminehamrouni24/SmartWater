// LocalStorage utility functions for SmartWater app
export const ACTORS_KEY = 'sw_actors';
export const CURRENT_ACTOR_KEY = 'sw_currentActor';
export const PARCELLES_KEY = 'sw_parcelles';
export const ALERTS_KEY = 'sw_alerts';
export const INTERVENTIONS_KEY = 'sw_interventions';
export const ACTIONS_KEY = 'sw_actions';

// Default actors to initialize on first launch
const DEFAULT_ACTORS = [];

// Get all actors from localStorage
export const getActors = () => {
  try {
    const actors = localStorage.getItem(ACTORS_KEY);
    return actors ? JSON.parse(actors) : [];
  } catch (error) {
    console.error('Error reading actors from localStorage:', error);
    return [];
  }
};

// Save actors to localStorage
export const saveActors = (actors) => {
  try {
    localStorage.setItem(ACTORS_KEY, JSON.stringify(actors));
  } catch (error) {
    console.error('Error saving actors to localStorage:', error);
  }
};

// Get current logged-in actor
export const getCurrentActor = () => {
  try {
    const currentActor = localStorage.getItem(CURRENT_ACTOR_KEY);
    return currentActor ? JSON.parse(currentActor) : null;
  } catch (error) {
    console.error('Error reading current actor from localStorage:', error);
    return null;
  }
};

// Set current logged-in actor
export const setCurrentActor = (actor) => {
  try {
    localStorage.setItem(CURRENT_ACTOR_KEY, JSON.stringify(actor));
  } catch (error) {
    console.error('Error saving current actor to localStorage:', error);
  }
};

// Remove current actor (logout)
export const removeCurrentActor = () => {
  try {
    localStorage.removeItem(CURRENT_ACTOR_KEY);
  } catch (error) {
    console.error('Error removing current actor from localStorage:', error);
  }
};

// Parcelles management
export const getParcelles = () => {
  try {
    const parcelles = localStorage.getItem(PARCELLES_KEY);
    return parcelles ? JSON.parse(parcelles) : [];
  } catch (error) {
    console.error('Error reading parcelles from localStorage:', error);
    return [];
  }
};

export const saveParcelles = (parcelles) => {
  try {
    localStorage.setItem(PARCELLES_KEY, JSON.stringify(parcelles));
  } catch (error) {
    console.error('Error saving parcelles to localStorage:', error);
  }
};

// Alerts management
export const getAlerts = () => {
  try {
    const alerts = localStorage.getItem(ALERTS_KEY);
    return alerts ? JSON.parse(alerts) : [];
  } catch (error) {
    console.error('Error reading alerts from localStorage:', error);
    return [];
  }
};

export const saveAlerts = (alerts) => {
  try {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
  } catch (error) {
    console.error('Error saving alerts to localStorage:', error);
  }
};

// Interventions management
export const getInterventions = () => {
  try {
    const interventions = localStorage.getItem(INTERVENTIONS_KEY);
    return interventions ? JSON.parse(interventions) : [];
  } catch (error) {
    console.error('Error reading interventions from localStorage:', error);
    return [];
  }
};

export const saveInterventions = (interventions) => {
  try {
    localStorage.setItem(INTERVENTIONS_KEY, JSON.stringify(interventions));
  } catch (error) {
    console.error('Error saving interventions to localStorage:', error);
  }
};

// Actions history
export const getActions = () => {
  try {
    const actions = localStorage.getItem(ACTIONS_KEY);
    return actions ? JSON.parse(actions) : [];
  } catch (error) {
    console.error('Error reading actions from localStorage:', error);
    return [];
  }
};

export const saveActions = (actions) => {
  try {
    localStorage.setItem(ACTIONS_KEY, JSON.stringify(actions));
  } catch (error) {
    console.error('Error saving actions to localStorage:', error);
  }
};

export const addAction = (action) => {
  const actions = getActions();
  actions.push({
    ...action,
    timestamp: new Date().toISOString(),
    id: Date.now()
  });
  saveActions(actions);
};

// Initialize localStorage with default actors if empty
export const seedLocalStorage = () => {
  const actors = getActors();
  if (actors.length === 0 && DEFAULT_ACTORS.length > 0) {
    saveActors(DEFAULT_ACTORS);
  }
};
