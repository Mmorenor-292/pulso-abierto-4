export function respuestaExitosa(datos: unknown) {
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(datos) });
}

export function respuestaConError(status: number) {
  return Promise.resolve({ ok: false, status, json: () => Promise.resolve<unknown>({}) });
}
