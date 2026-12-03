import { DEFAULTS, getSettings, parseExcludedPorts, parseExcludedDomains } from './settings.js';
const ids = ['provider', 'claudeApiKey', 'claudeModel', 'claudeWorkspace', 'apiKey', 'model', 'prompt', 'thinking', 'reasoningEffort', 'buttonVertical', 'buttonAlignment', 'excludedPorts', 'excludedDomains', 'minimizedDomains'];
const fields = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
const status = document.getElementById('status');
try {
  const settings = await getSettings();
  for (const id of ids) fields[id][id === 'thinking' ? 'checked' : 'value'] = settings[id];
} catch { status.textContent = 'Não foi possível carregar as configurações.'; }
function updateThinking() { fields.reasoningEffort.disabled = !fields.thinking.checked; }
updateThinking();
fields.thinking.addEventListener('change', updateThinking);
function updateProvider() {
  const claude = fields.provider.value === 'claude';
  document.getElementById('claudeSettings').hidden = !claude;
  document.getElementById('deepseekSettings').hidden = claude;
  document.getElementById('deepseekThinking').hidden = claude;
  fields.claudeModel.required = claude;
}
updateProvider();
fields.provider.addEventListener('change', updateProvider);
document.getElementById('toggleClaudeKey').addEventListener('click', event => {
  const show = fields.claudeApiKey.type === 'password';
  fields.claudeApiKey.type = show ? 'text' : 'password';
  event.target.textContent = show ? 'Ocultar' : 'Mostrar';
});
document.getElementById('toggleKey').addEventListener('click', event => {
  const show = fields.apiKey.type === 'password';
  fields.apiKey.type = show ? 'text' : 'password';
  event.target.textContent = show ? 'Ocultar' : 'Mostrar';
});
document.getElementById('resetPrompt').addEventListener('click', () => { fields.prompt.value = DEFAULTS.prompt; status.textContent = 'Prompt restaurado. Salve para confirmar.'; });
document.getElementById('settings').addEventListener('submit', async event => {
  event.preventDefault();
  const settings = Object.fromEntries(ids.map(id => [id, id === 'thinking' ? fields[id].checked : fields[id].value.trim()]));
  if (!settings.prompt) { status.textContent = 'Preencha o pré-prompt.'; return; }
  if (settings.provider === 'claude' && !settings.claudeModel) { status.textContent = 'Preencha o modelo do Claude.'; fields.claudeModel.focus(); return; }
  try {
    settings.excludedPorts = parseExcludedPorts(settings.excludedPorts).join(', ');
  } catch (error) {
    status.textContent = error.message;
    fields.excludedPorts.focus();
    return;
  }
  try {
    settings.excludedDomains = parseExcludedDomains(settings.excludedDomains).join('\n');
  } catch (error) {
    status.textContent = error.message;
    fields.excludedDomains.focus();
    return;
  }
  try {
    settings.minimizedDomains = parseExcludedDomains(settings.minimizedDomains).join('\n');
  } catch (error) {
    status.textContent = error.message;
    fields.minimizedDomains.focus();
    return;
  }
  try {
    await chrome.storage.local.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
    await chrome.storage.local.set(settings);
    status.textContent = 'Configurações salvas.';
  } catch { status.textContent = 'Não foi possível salvar. Tente novamente.'; }
});
