/* Events for the Cluega website pixel (the pixel itself is installed in src/app/layout.tsx). */
type Cluega = { track?: (event: string, params?: object, options?: { order_id?: string }) => void };

/** `value` in VND. Never throws: tracking must not break the shop. */
export function track(event: 'AddToCart', value: number) {
  try {
    (window as unknown as { cluega?: Cluega }).cluega?.track?.(event, { value, currency: 'VND' });
  } catch {}
}
