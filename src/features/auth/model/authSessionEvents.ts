const unauthorizedEventName = 'orator:unauthorized'

export function notifyUnauthorized() {
  window.dispatchEvent(new CustomEvent(unauthorizedEventName))
}

export function subscribeUnauthorized(listener: () => void) {
  window.addEventListener(unauthorizedEventName, listener)

  return () => {
    window.removeEventListener(unauthorizedEventName, listener)
  }
}
