export const DEFAULTS = {
  provider: 'deepseek',
  claudeApiKey: '',
  claudeModel: 'claude-haiku-5-5',
  claudeWorkspace: '',
  apiKey: '',
  model: 'deepseek-flash',
  prompt: 'Melhore a clareza, a gramática e a fluidez do texto abaixo. Preserve o sentido, o idioma, os fatos e o tom original. Não acrescente informações. Retorne apenas o texto melhorado, sem explicações, aspas ou blocos de código.',
  thinking: false,
  reasoningEffort: 'high',
  buttonVertical: 'top',
  buttonAlignment: 'left',
  excludedPorts: '',
  excludedDomains: '',
  minimizedDomains: ''
};

export function parseExcludedDomains(value) {
  const patterns = String(value ?? '').toLowerCase().trim().split(/[\s,;]+/).filter(Boolean);
  if (patterns.some(pattern => pattern.length > 253 || !pattern.split('.').every(label =>
    label.length > 0 && label.length <= 63 && /^[a-z0-9*](?:[a-z0-9*-]*[a-z0-9*])?$/.test(label)))) {
    throw new Error('Informe apenas domínios, sem protocolo, porta ou caminho. Ex.: exemplo.com, *.exemplo.com ou app-*.exemplo.com.');
  }
  return [...new Set(patterns)];
}

export function isExcludedDomain(url, patterns) {
  try {
    const hostname = new URL(url).hostname.toLowerCase().replace(/\.$/, '');
    if (!hostname) return false;
    return patterns.some(pattern => {
      // *.dominio inclui também o domínio principal, sem aceitar falsos sufixos.
      if (pattern.startsWith('*.') && hostname === pattern.slice(2)) return true;
      const expression = pattern.split('*').map(part => part.replace(/\./g, '\\.')).join('.*');
      return new RegExp(`^${expression}$`).test(hostname);
    });
  } catch { return false; }
}

export function parseExcludedPorts(value) {
  const ports = String(value ?? '').trim().split(/[\s,;]+/).filter(Boolean);
  if (ports.some(port => !/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535)) {
    throw new Error('Informe portas de 1 a 65535, separadas por vírgula, espaço ou ponto e vírgula.');
  }
  return [...new Set(ports.map(Number))];
}

export function isExcludedUrl(url, ports) {
  try {
    const parsed = new URL(url);
    const port = parsed.port || ({ 'http:': '80', 'https:': '443' })[parsed.protocol];
    return Boolean(port) && ports.includes(Number(port));
  } catch { return false; }
}

export async function getSettings() {
  return { ...DEFAULTS, ...await chrome.storage.local.get(Object.keys(DEFAULTS)) };
}
