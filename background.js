import { getSettings, parseExcludedPorts, isExcludedUrl, parseExcludedDomains, isExcludedDomain } from './settings.js';

// A chave fica disponível somente nos contextos confiáveis da extensão.
const storageReady = chrome.storage.local.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());

async function improve(text) {
  await storageReady;
  if (typeof text !== 'string' || !text.trim()) throw new Error('Digite um texto antes de melhorar.');
  if (text.length > 30000) throw new Error('O limite é de 30.000 caracteres por solicitação.');
  const config = await getSettings();
  const claude = config.provider === 'claude';
  const provider = claude ? 'Claude' : 'DeepSeek';
  const apiKey = (claude ? config.claudeApiKey : config.apiKey).trim();
  if (!apiKey) throw new Error(`Configure sua chave de API ${claude ? 'do Claude' : 'da DeepSeek'} no ícone da extensão.`);
  if (claude && !config.claudeModel.trim()) throw new Error('Configure o modelo do Claude no ícone da extensão.');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90000);
  try {
    const response = await fetch(claude ? 'https://api.anthropic.com/v1/messages' : 'https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(claude ? {
          'x-api-key': apiKey,
          'anthropic-version': '2026-10-21',
          'anthropic-dangerous-direct-browser-access': 'true',
          ...(config.claudeWorkspace.trim() ? { 'anthropic-workspace-id': config.claudeWorkspace.trim() } : {})
        } : { Authorization: `Bearer ${apiKey}` })
      },
      signal: controller.signal,
      body: JSON.stringify(claude ? {
        model: config.claudeModel.trim(),
        max_tokens: 16384,
        system: config.prompt,
        messages: [{ role: 'user', content: text }],
        stream: false
      } : {
        model: config.model,
        messages: [{ role: 'system', content: config.prompt }, { role: 'user', content: text }],
        thinking: { type: config.thinking ? 'enabled' : 'disabled' },
        ...(config.thinking ? { reasoning_effort: config.reasoningEffort } : {}),
        stream: false
      })
    });
    if (!response.ok) {
      const errors = {
        400: `A API ${provider} recusou a solicitação. Confira o modelo e as configurações da conta.`,
        401: `Falha de autenticação na API ${provider}. Confira a chave e as permissões da conta.`,
        402: `Saldo insuficiente na API ${provider}.`,
        403: `Sua conta não tem permissão para acessar este recurso na API ${provider}.`,
        404: `Modelo ou recurso não encontrado na API ${provider}. Confira o modelo configurado.`,
        429: 'Limite de solicitações atingido. Tente novamente em instantes.',
        529: 'A API está sobrecarregada. Tente novamente em instantes.'
      };
      throw new Error(errors[response.status] || `A API ${provider} retornou um erro (${response.status}). Tente novamente.`);
    }
    const data = await response.json();
    const result = claude
      ? (Array.isArray(data.content) ? data.content.filter(block => block.type === 'text' && typeof block.text === 'string').map(block => block.text).join('\n') : '')
      : data.choices?.[0]?.message?.content;
    if (claude ? ['max_tokens', 'model_context_window_exceeded'].includes(data.stop_reason) : data.choices?.[0]?.finish_reason === 'length') throw new Error('A resposta foi cortada. Tente um texto menor.');
    if (claude && data.stop_reason !== 'end_turn') throw new Error('O Claude não concluiu a melhoria do texto. Tente novamente.');
    if (typeof result !== 'string' || !result.trim()) throw new Error('A IA não retornou um texto. Tente novamente.');
    return result.trim();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('A solicitação demorou demais. Tente novamente.');
    if (error instanceof TypeError) throw new Error(`Não foi possível conectar à API ${provider}. Verifique sua conexão.`);
    throw error;
  } finally { clearTimeout(timeout); }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === 'EXCLUDE_SITE' && sender.tab) {
    (async () => {
      await storageReady;
      const url = new URL(sender.tab.url || sender.url);
      const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
      if (!hostname || !['http:', 'https:'].includes(url.protocol)) throw new Error('Site não suportado.');
      const config = await getSettings();
      const domains = [...new Set([...parseExcludedDomains(config.excludedDomains), hostname])];
      await chrome.storage.local.set({ excludedDomains: domains.join('\n') });
      sendResponse({ ok: true });
    })().catch(() => sendResponse({ ok: false }));
    return true;
  }
  if (message?.type === 'SET_SITE_MINIMIZED' && sender.tab) {
    (async () => {
      await storageReady;
      const url = new URL(sender.tab.url || sender.url);
      const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
      if (!hostname || !['http:', 'https:'].includes(url.protocol) || typeof message.minimized !== 'boolean') throw new Error('Site não suportado.');
      const config = await getSettings();
      let domains = parseExcludedDomains(config.minimizedDomains);
      if (message.minimized) domains = [...new Set([...domains, hostname])];
      else domains = domains.filter(pattern => !isExcludedDomain(url.href, [pattern]));
      await chrome.storage.local.set({ minimizedDomains: domains.join('\n') });
      sendResponse({ ok: true, minimized: message.minimized });
    })().catch(() => sendResponse({ ok: false }));
    return true;
  }
  if (message?.type === 'GET_BUTTON_POSITION' && sender.tab) {
    storageReady.then(() => getSettings()).then(config => sendResponse({
      excluded: [sender.url, sender.tab.url].some(url =>
        isExcludedUrl(url, parseExcludedPorts(config.excludedPorts)) ||
        isExcludedDomain(url, parseExcludedDomains(config.excludedDomains))),
      minimized: isExcludedDomain(sender.tab.url || sender.url, parseExcludedDomains(config.minimizedDomains)),
      buttonVertical: config.buttonVertical === 'bottom' ? 'bottom' : 'top',
      buttonAlignment: ['left', 'center', 'right'].includes(config.buttonAlignment) ? config.buttonAlignment : 'left'
    })).catch(() => sendResponse({ buttonVertical: 'top', buttonAlignment: 'left', excluded: true }));
    return true;
  }
  if (message?.type !== 'IMPROVE_TEXT' || !sender.tab) return;
  improve(message.text).then(text => sendResponse({ ok: true, text }), error => sendResponse({ ok: false, error: error.message }));
  return true;
});
