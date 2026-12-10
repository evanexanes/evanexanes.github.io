/*
Program name : withLogger.jsx
Description  : Record a page view while forwarding the original props.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { useEffect } from 'react'

// Attach a view log to a route component's mount.
export function withLogger(WrappedComponent, componentName) {
  function LoggedPage(props) {
    useEffect(() => { console.info('[view] ' + componentName) }, [])
    return <WrappedComponent {...props} />
  }
  LoggedPage.displayName = 'withLogger(' + componentName + ')'
  return LoggedPage
}
