// import { createServerClient } from '@supabase/ssr'
// import { NextResponse } from 'next/server'

// export async function updateSession(request) {
//   let supabaseResponse = NextResponse.next({ request })

//   const supabase = createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
//     {
//       cookies: {
//         getAll() {
//           return request.cookies.getAll()
//         },
//         setAll(cookiesToSet) {
//           cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
//           supabaseResponse = NextResponse.next({ request })
//           cookiesToSet.forEach(({ name, value, options }) =>
//             supabaseResponse.cookies.set(name, value, options)
//           )
//         },
//       },
//     }
//   )

//   const {
//     data: { user },
//   } = await supabase.auth.getUser()

//   const pathname = request.nextUrl.pathname

//   // 1. Define ONLY your protected routes
//   const protectedRoutes = ['/dashboard', '/profile', '/settings', '/admin']

//   // 2. Check if current path matches any protected route
//   const isProtectedRoute = protectedRoutes.some((route) =>
//     pathname.startsWith(route)
//   )

//   // Rule A: If trying to access a protected route without being logged in -> Redirect to /login
//   if (!user && isProtectedRoute) {
//     const url = request.nextUrl.clone()
//     url.pathname = '/login'
//     return NextResponse.redirect(url)
//   }

//   // Rule B: If logged in and visiting /login or /signup -> Redirect to /dashboard
//   const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/signup')
//   if (user && isAuthRoute) {
//     const url = request.nextUrl.clone()
//     url.pathname = '/dashboard'
//     return NextResponse.redirect(url)
//   }

//   return supabaseResponse
// }