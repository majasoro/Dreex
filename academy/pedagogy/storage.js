// guarda las evidencias en un registro nuevo por perfil, sin reescribir los datos de la v1.
const pedagogyStorage = (() => {
  const key = email => 'dreex:learning:v1:' + email;

  function load(storage, email) {
    const saved = storage.getItem(key(email));
    const parsed = saved ? JSON.parse(saved) : null;
    if (saved && (parsed?.version !== 1 || !Array.isArray(parsed.events))) throw new Error('Historial incompatible');
    const profile = pedagogyEngine.migrate(parsed);
    if (parsed && profile.events.length !== parsed.events.length) throw new Error('Historial inválido');
    return profile;
  }

  function save(storage, email, profile) {
    storage.setItem(key(email), JSON.stringify(profile));
  }

  return { load, save };
})();
