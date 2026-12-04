import React from 'react'

function withAuth(Component) {
  return function (props) {
    let isLoggedIn = true
    if (isLoggedIn) {
      return <Component {...props} />
    }
   return <p>Please Login first....</p>

  }
}

export default withAuth