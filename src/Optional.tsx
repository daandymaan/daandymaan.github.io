import { Component, type ReactNode } from 'react'

/** Shows nothing if a child fails, so that the rest of the page stays. React logs the error. */
export class Optional extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
