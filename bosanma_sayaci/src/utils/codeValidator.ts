// src/utils/codeValidator.ts
const CONTROL_CODES = ['AKA-91', 'CTRL-ADMIN'];
const DISPLAY_CODES = ['FA-007', 'DISP-SCREEN'];

export function validateCode(codeRaw: string) {
  const code = (codeRaw || '').trim().toUpperCase();
  if (CONTROL_CODES.includes(code)) return { ok:true, role:'control' };
  if (DISPLAY_CODES.includes(code)) return { ok:true, role:'display' };
  return { ok:false, reason:'Geçersiz kod' };
}
